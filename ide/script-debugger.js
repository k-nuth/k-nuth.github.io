(() => {
    const byId = id => document.getElementById('script-' + id);
    const maxOps = 256;
    const flags = 0n;
    let library, script, tx, program, debug;
    let history = [], operations = [], position = 0, loading = false;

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

    function parse(sdk, source, format) {
        if (source.length > 20000) throw new Error('Script input is too large.');
        if (format === 'hex') return new sdk.Script(bytes(source.replace(/\s/g, '')), false);
        const tokens = source.replace(/#[^\n]*/g, '').match(/\S+/g) || [];
        if (tokens.length > maxOps) throw new Error('Maximum 256 operations.');
        const ops = tokens.map(token => {
            let operation;
            if (token.startsWith('<') && token.endsWith('>')) {
                operation = new sdk.Operation(bytes(token.slice(1, -1)));
            } else {
                const name = token.replace(/^OP_/i, '').toLowerCase();
                operation = sdk.Operation.fromString(name === 'false' ? '0' : name === 'true' ? '1' : name);
            }
            if (!operation?.isValid) throw new Error('Invalid instruction: ' + token);
            return operation;
        });
        return ops.length ? sdk.Script.fromOperations(ops) : new sdk.Script(new Uint8Array(), false);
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

    function render(message = '') {
        const frame = history[position];
        byId('load').disabled = loading;
        byId('prev').disabled = !frame || position === 0;
        byId('next').disabled = !frame || (frame.done && position === history.length - 1);
        byId('run').disabled = !frame || history.at(-1).done;
        byId('status').textContent = message || (frame.done
            ? frame.result ? 'Execution stopped · native error ' + frame.result
                : frame.truth ? 'Finished · true' : 'Finished · false'
            : 'Step ' + frame.step + ' of ' + operations.length);
        byId('ops').replaceChildren(...operations.map((name, i) => {
            const row = document.createElement('li');
            row.textContent = name;
            if (frame && !frame.done && i === frame.step) row.setAttribute('aria-current', 'step');
            return row;
        }));
        const values = frame?.stack || [];
        byId('stack').replaceChildren(...(values.length ? values : ['Empty stack']).map(value => {
            const row = document.createElement('li');
            row.textContent = value || '(empty bytes)';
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
            script = parse(sdk, byId('source').value, byId('format').value);
            if (!script?.valid) throw new Error('Invalid script.');
            const ops = script.operations;
            if (ops.length > maxOps) throw new Error('Maximum 256 operations.');
            operations = ops.map(operation => operation.toString(flags));
            tx = new sdk.Transaction(0, 0, [], []);
            program = new sdk.Program(script, tx, 0, flags, 0n);
            const session = sdk.Interpreter.debug(program);
            if (typeof session === 'number') throw new Error('Native error ' + session);
            debug = session;
            capture();
        } catch (error) {
            release();
            message = error.message || String(error);
        } finally {
            loading = false;
            render(message);
        }
    };

    function advance(run) {
        try {
            if (!run && position < history.length - 1) position++;
            else {
                do { capture(debug.stepForward()); }
                while (run && !history.at(-1).done && history.length <= maxOps);
            }
            render();
        } catch (error) {
            release();
            history = [];
            render(error.message || String(error));
        }
    }
    byId('prev').onclick = () => { position--; render(); };
    byId('next').onclick = () => advance(false);
    byId('run').onclick = () => advance(true);
    window.addEventListener('pagehide', event => { if (!event.persisted) release(); });
})();
