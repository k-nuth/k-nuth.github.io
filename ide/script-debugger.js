(() => {
    const byId = id => document.getElementById('script-' + id);
    const maxOps = 256;
    const flags = 0n;
    let library, script, tx, program, debug;
    const source = byId('source');
    const format = byId('format');
    let history = [], operations = [], operationLines = [], position = 0, loading = false;
    let activeLine;

    function loadSdk() {
        library ??= new Promise((resolve, reject) => {
            const tag = document.createElement('script');
            const version = '?v=4.1.0';
            tag.src = 'script-sdk.js' + version;
            tag.onerror = () => reject(new Error('Unable to load the Script SDK.'));
            tag.onload = async () => {
                try {
                    const sdk = globalThis.__KTH_MODULE__;
                    await sdk.loadLib('script-sdk.wasm' + version, tag.src);
                    resolve(sdk);
                } catch (error) { reject(error); }
            };
            document.head.append(tag);
        }).catch(error => { library = undefined; throw error; });
        return library;
    }

    function bytes(hex) {
        if (!/^(?:[a-f0-9]{2})*$/i.test(hex)) throw new Error('Expected complete hexadecimal bytes.');
        return Uint8Array.from(hex.match(/../g) || [], pair => parseInt(pair, 16));
    }

    function parse(sdk, input, encoding) {
        if (input.length > 20000) throw new Error('Script input is too large.');
        if (encoding === 'hex') {
            const hex = input.replace(/\s/g, '');
            const parsed = new sdk.Script(bytes(hex), false);
            if (!parsed.valid) throw new Error('Invalid script.');
            const ops = parsed.operations;
            if (ops.length > maxOps) throw new Error('Maximum 256 operations.');
            let offset = 0;
            const lines = ops.map(operation => {
                const next = offset + operation.serializedSize * 2;
                const line = hex.slice(offset, next);
                offset = next;
                return line;
            });
            if (offset !== hex.length) throw new Error('Unable to locate instruction boundaries.');
            return {parsed, ops, lines, instructionLines: ops.map((_, i) => i)};
        }

        const ops = [], lines = [], instructionLines = [];
        for (const line of input.split(/\r?\n/)) {
            const commentAt = line.indexOf('#');
            const code = commentAt < 0 ? line : line.slice(0, commentAt);
            for (const token of code.match(/\S+/g) || []) {
                if (ops.length >= maxOps) throw new Error('Maximum 256 operations.');
                let operation;
                if (token.startsWith('<') && token.endsWith('>')) {
                    operation = new sdk.Operation(bytes(token.slice(1, -1)));
                } else if (/^OP_/i.test(token)) {
                    const opcode = opcodeHelp.forToken(token);
                    if (opcode?.byte === undefined) throw new Error('Unknown opcode: ' + token);
                    const byte = opcode.byte.toString(16).padStart(2, '0');
                    operation = sdk.Operation.fromString('0x' + byte);
                } else {
                    const name = token.toLowerCase();
                    operation = sdk.Operation.fromString(name === 'false' ? '0' : name === 'true' ? '1' : name);
                }
                if (!operation?.isValid) throw new Error('Invalid instruction: ' + token);
                instructionLines.push(lines.length);
                lines.push(token);
                ops.push(operation);
            }
            if (commentAt >= 0) {
                const comment = line.slice(commentAt);
                if (code.trim()) lines[lines.length - 1] += ' ' + comment;
                else lines.push(comment);
            }
        }
        const parsed = ops.length ? sdk.Script.fromOperations(ops) : new sdk.Script(new Uint8Array(), false);
        return {parsed, ops, lines, instructionLines};
    }

    function release() {
        debug?.dispose();
        program?.dispose();
        tx?.dispose?.();
        script?.dispose?.();
        debug = program = tx = script = undefined;
    }

    function capture(status = 0) {
        const snapshot = debug.lastProgram;
        const stack = Array.from({length: snapshot.size}, (_, i) =>
            Array.from(snapshot.item(i), byte => byte.toString(16).padStart(2, '0')).join(''));
        const done = status !== 0 || !debug.stepsAvailable;
        const result = done && status === 0 ? debug.end() : status;
        history.push({step: debug.stepNumber, stack, done, status, result,
            truth: done && result === 0 && snapshot.stackResult(false)});
        position = history.length - 1;
    }

    function syncEditor() {
        const gutter = byId('lines');
        gutter.style.transform = 'translateY(' + -source.scrollTop + 'px)';
        const highlight = byId('highlight');
        highlight.hidden = activeLine === undefined;
        if (!highlight.hidden) {
            const style = getComputedStyle(source);
            const y = parseFloat(style.paddingTop) + activeLine * parseFloat(style.lineHeight);
            highlight.style.top = (y - source.scrollTop) + 'px';
        }
    }

    function updateEditor(line, reveal) {
        activeLine = line;
        byId('lines').replaceChildren(...Array.from({length: source.value.split('\n').length}, (_, index) => {
            const number = document.createElement('span');
            number.textContent = index + 1;
            number.classList.toggle('active-line', index === line);
            return number;
        }));
        if (reveal && line !== undefined) {
            const style = getComputedStyle(source);
            const rowHeight = parseFloat(style.lineHeight);
            const y = parseFloat(style.paddingTop) + line * rowHeight;
            if (y < source.scrollTop || y + rowHeight > source.scrollTop + source.clientHeight) {
                source.scrollTop = Math.max(0, y - source.clientHeight / 2);
            }
        }
        syncEditor();
    }

    function render(message = '', reveal = false) {
        const frame = history[position];
        const line = frame && !frame.done ? operationLines[frame.step] : undefined;
        byId('load').disabled = loading;
        source.readOnly = loading;
        format.disabled = loading;
        byId('prev').disabled = !frame || position === 0;
        byId('next').disabled = !frame || (frame.done && position === history.length - 1);
        byId('run').disabled = byId('next').disabled;
        byId('status').textContent = message || (frame.done
            ? frame.result ? 'Execution stopped · native error ' + frame.result
                : frame.truth ? 'Finished · true' : 'Finished · false'
            : 'Step ' + frame.step + ' of ' + operations.length);
        let current = '';
        if (line !== undefined) {
            current = 'Line ' + (line + 1);
            if (format.value === 'hex') current += ' · ' + operations[frame.step];
        }
        byId('current').textContent = current;
        updateEditor(line, reveal);

        const values = frame?.stack || [];
        byId('depth').textContent = values.length + (values.length === 1 ? ' item' : ' items');
        byId('stack-empty').hidden = values.length > 0;
        byId('stack').replaceChildren(...values.map((value, i) => {
            const row = document.createElement('li');
            const index = document.createElement('span');
            index.className = 'stack-index';
            index.textContent = i;
            const data = document.createElement('span');
            data.textContent = value || '(empty bytes)';
            row.append(index, data);
            return row;
        }));
    }

    byId('load').onclick = async () => {
        loading = true;
        history = [];
        operations = [];
        position = 0;
        render('Loading interpreter…');
        let message = '';
        try {
            release();
            const sdk = await loadSdk();
            const formatted = parse(sdk, source.value, format.value);
            script = formatted.parsed;
            if (!script?.valid) throw new Error('Invalid script.');
            operations = formatted.ops.map(operation => operation.toString(flags));
            operationLines = formatted.instructionLines;
            tx = new sdk.Transaction(0, 0, [], []);
            program = new sdk.Program(script, tx, 0, flags, 0n);
            const session = sdk.Interpreter.debug(program);
            if (typeof session === 'number') throw new Error('Native error ' + session);
            debug = session;
            capture();
            source.value = formatted.lines.join('\n');
            source.scrollTop = 0;
            source.scrollLeft = 0;
        } catch (error) {
            release();
            message = error.message || String(error);
        } finally {
            loading = false;
            render(message, true);
        }
    };

    function advance(run) {
        try {
            if (run && history.at(-1).done) position = history.length - 1;
            else if (!run && position < history.length - 1) position++;
            else {
                do { capture(debug.stepForward()); }
                while (run && !history.at(-1).done && history.length <= maxOps);
            }
            render('', true);
        } catch (error) {
            release();
            history = [];
            render(error.message || String(error));
        }
    }
    function onEdit() {
        if (history.length) release();
        history = [];
        operations = [];
        operationLines = [];
        position = 0;
        render('Validate and format the script to begin.');
    }
    source.addEventListener('input', onEdit);
    source.addEventListener('scroll', syncEditor);
    format.addEventListener('change', onEdit);
    byId('prev').onclick = () => { position--; render('', true); };
    byId('next').onclick = () => advance(false);
    byId('run').onclick = () => advance(true);
    updateEditor();
    window.addEventListener('pagehide', event => { if (!event.persisted) release(); });
})();
