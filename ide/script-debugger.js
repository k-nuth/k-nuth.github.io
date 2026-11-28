(() => {
    const byId = id => document.getElementById('script-' + id);
    const maxOps = 256;
    const maxTransactionBytes = 1_000_000;
    let library, script, program, debug;
    const source = byId('source');
    const format = byId('format');
    const example = byId('example');
    const selectedRules = createScriptRules(onEdit);
    const txSource = byId('transaction');
    const txInput = byId('input-index');
    const spentValueInput = byId('spent-value');
    const parseTx = byId('parse-tx');
    let transactionContext, sampleTransaction, vmBudget;
    let parsingTransaction = false, cleanStack = false;
    let history = [], operations = [], operationLines = [], position = 0, loading = false;
    let activeLine;

    function loadSdk() {
        library ??= new Promise((resolve, reject) => {
            byId('engine').textContent = 'Knuth · Loading…';
            const tag = document.createElement('script');
            const version = '?v=4.1.0';
            tag.src = 'script-sdk.js' + version;
            tag.onerror = () => reject(new Error('Unable to load the Script SDK.'));
            tag.onload = async () => {
                try {
                    const sdk = globalThis.__KTH_MODULE__;
                    await sdk.loadLib('script-sdk.wasm' + version, tag.src);
                    byId('engine').textContent = 'Knuth ' + sdk.Kth.getLibconfig().cppapiVersion;
                    resolve(sdk);
                } catch (error) { reject(error); }
            };
            document.head.append(tag);
        }).catch(error => {
            byId('engine').textContent = 'Knuth · Unavailable';
            library = undefined;
            throw error;
        });
        return library;
    }

    class ScriptError extends Error {
        constructor(origin, message) {
            super(message);
            this.origin = origin;
        }
    }

    function decodeHex(sdk, hex) {
        // Knuth decodes the payload of an explicit PUSHDATA4 mnemonic. Check
        // that its assembly syntax did not consume anything besides hex bytes.
        const data = sdk.Script.fromString('[4.' + hex + ']')?.operations[0]?.data;
        return data && data.length * 2 === hex.length ? data : undefined;
    }

    function updateContext() {
        byId('context-fields').disabled = loading;
        parseTx.disabled = loading || parsingTransaction || !txSource.value.trim();
        const txLabel = transactionContext ? 'Input ' + txInput.value
            + (spentValueInput.value.trim() ? ' · Spent value supplied' : ' · Spent outputs unavailable')
            : txSource.value.trim() ? 'Transaction not parsed' : 'No transaction';
        byId('context-summary').textContent = selectedRules().label + ' · ' + txLabel;
    }

    function transactionError(message = '') {
        const error = byId('transaction-error');
        error.textContent = message;
        error.hidden = !message;
    }

    function readTransaction(sdk) {
        if (transactionContext || !txSource.value.trim()) return transactionContext;

        const hex = txSource.value.replace(/\s/g, '').replace(/^0x/i, '');
        if (hex.length > maxTransactionBytes * 2) {
            throw new ScriptError('Editor', 'Transaction hex exceeds the 1 MB input limit.');
        }
        const data = decodeHex(sdk, hex);
        if (!data) throw new ScriptError('Knuth', 'Expected complete hexadecimal bytes for the transaction.');
        const transaction = sdk.Transaction.fromData(data);
        if (!transaction || sdk.bytesToHexStr(transaction.toData(true)) !== hex.toLowerCase()) {
            throw new ScriptError('Knuth', 'Invalid BCH transaction. Paste one complete wire-format transaction.');
        }
        if (!transaction.inputs.length) {
            throw new ScriptError('Editor', 'This transaction has no inputs to select.');
        }

        const txid = sdk.encodeHash(transaction.hash);
        const result = byId('transaction-result');
        result.textContent = txid + ' · Inputs ' + transaction.inputs.length
            + ' · Outputs ' + transaction.outputs.length + ' · Version ' + transaction.version
            + ' · Locktime ' + transaction.locktime;
        result.hidden = false;
        txInput.replaceChildren(...transaction.inputs.map((_, index) => new Option(index, index)));
        txInput.disabled = false;
        spentValueInput.disabled = false;
        transactionError();
        transactionContext = transaction;
        updateContext();
        return transaction;
    }

    function scriptFlags(sdk) {
        const {upgrade} = selectedRules();
        if (!upgrade) return sdk.ScriptFlags.noRules;
        const features = sdk.ScriptUpgrades[upgrade];
        if (typeof features !== 'bigint') {
            throw new ScriptError('Debugger', 'The loaded Knuth runtime does not expose this ruleset.');
        }
        const {bip16Rule, bip65Rule, bip66Rule, bip112Rule} = sdk.ScriptFlags;
        // These inherited Bitcoin Script flags predate all of the BCH presets.
        return features | bip16Rule | bip65Rule | bip66Rule | bip112Rule;
    }

    function parse(sdk, input, encoding) {
        if (input.length > 20000) throw new ScriptError('Editor', 'Script input is too large.');
        if (encoding === 'hex') {
            const hex = input.replace(/\s/g, '');
            const data = decodeHex(sdk, hex);
            if (!data) throw new ScriptError('Knuth', 'Expected complete hexadecimal bytes.');
            const parsed = new sdk.Script(data, false);
            if (!parsed.valid || !parsed.isValidOperations) {
                throw new ScriptError('Knuth', 'Invalid or truncated bytecode.');
            }
            const ops = parsed.operations;
            if (ops.length > maxOps) throw new ScriptError('Editor', 'Maximum 256 operations.');
            // This SDK can serialize a failed decode as a reserved opcode.
            // Compare with the source to catch a failed push before the last op.
            const lines = ops.map(operation => sdk.bytesToHexStr(operation.toData()));
            if (lines.join('') !== hex.toLowerCase()) {
                throw new ScriptError('Knuth', 'Invalid or truncated bytecode.');
            }
            return {parsed, ops, lines, instructionLines: ops.map((_, i) => i)};
        }

        const mnemonics = [], tokens = [], lines = [], instructionLines = [];
        for (const line of input.split(/\r?\n/)) {
            const commentAt = line.indexOf('#');
            const code = commentAt < 0 ? line : line.slice(0, commentAt);
            for (const token of code.match(/\S+/g) || []) {
                if (mnemonics.length >= maxOps) throw new ScriptError('Editor', 'Maximum 256 operations.');
                mnemonics.push(nativeMnemonic(sdk, token));
                tokens.push(token);
                instructionLines.push(lines.length);
                lines.push(token);
            }
            if (commentAt >= 0) {
                const comment = line.slice(commentAt);
                if (code.trim()) lines[lines.length - 1] += ' ' + comment;
                else lines.push(comment);
            }
        }
        // Send the whole normalized assembly to the Knuth script parser.
        const parsed = sdk.Script.fromString(mnemonics.join(' '));
        if (!parsed?.valid) {
            const rejected = mnemonics.findIndex(mnemonic => !sdk.Script.fromString(mnemonic));
            if (rejected < 0) throw new ScriptError('Knuth', 'Invalid script assembly.');
            const token = tokens[rejected];
            const reason = /^OP_/i.test(token) && token === mnemonics[rejected]
                ? 'Unknown opcode: ' : 'Invalid instruction: ';
            throw new ScriptError('Knuth', reason + token);
        }
        const ops = parsed.operations;
        if (ops.length !== instructionLines.length) {
            throw new ScriptError('Knuth', 'The decoded instruction count does not match the editor.');
        }
        return {parsed, ops, lines, instructionLines};
    }

    function nativeMnemonic(sdk, token) {
        if (/^OP_/i.test(token)) {
            const opcode = opcodeHelp.forToken(token);
            // Keep the prefix on unfamiliar names so Knuth cannot interpret
            // an unknown opcode such as OP_22 as a numeric literal.
            if (opcode?.byte === undefined) return token;
            return '0x' + opcode.byte.toString(16).padStart(2, '0');
        }
        if (token.startsWith('<') && token.endsWith('>')) {
            const hex = token.slice(1, -1);
            const data = decodeHex(sdk, hex);
            if (!data) throw new ScriptError('Knuth', 'Invalid hexadecimal push: ' + token);
            const opcode = sdk.Operation.minimalOpcodeFromData(data);
            return data.length === 0 || sdk.Operation.opcodeIsNumeric(opcode)
                ? sdk.Opcode.toHexadecimal(opcode)
                : '[' + hex + ']';
        }
        const lower = token.toLowerCase();
        if (lower === 'false') return '0';
        if (lower === 'true') return '1';
        // Keep text literals case-sensitive. Knuth parses their contents.
        return token.startsWith("'") ? token : lower;
    }

    function release() {
        debug?.dispose();
        program?.dispose();
        script?.dispose?.();
        debug = program = script = undefined;
    }

    function stackItemHex(bytes) {
        return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
    }

    function readAlternateStack(snapshot) {
        if (snapshot.toNative().emptyAlternate()) return [];

        // The SDK exposes pop, so read from a copy and leave the live VM untouched.
        const copy = snapshot.copy();
        try {
            const native = copy.toNative();
            const values = [];
            while (!native.emptyAlternate()) {
                values.push(stackItemHex(native.popAlternate()));
            }
            return values;
        } finally {
            copy.dispose();
        }
    }

    function capture(status = 0) {
        const snapshot = debug.lastProgram;
        const stack = Array.from({length: snapshot.size}, (_, i) => stackItemHex(snapshot.item(i)));
        const alternateStack = readAlternateStack(snapshot);
        const done = status !== 0 || !debug.stepsAvailable;
        const result = done && status === 0 ? debug.end() : status;
        const native = snapshot.toNative();
        const metrics = native.isChipVmLimitsEnabled() ? native.getMetrics() : undefined;
        const vmUsage = metrics && {
            cost: metrics.compositeOpCostBool(false),
            hash: metrics.hashDigestIterations(),
            sigs: metrics.sigChecks()
        };
        history.push({step: debug.stepNumber, stack, alternateStack, done, status, result, vmUsage,
            truth: done && result === 0 && snapshot.stackResult(cleanStack)});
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

    function render(message = '', reveal = false, problem) {
        const frame = history[position];
        const line = frame && !frame.done ? operationLines[frame.step] : undefined;
        byId('load').disabled = loading;
        source.readOnly = loading;
        format.disabled = loading;
        example.disabled = loading;
        updateContext();
        byId('prev').disabled = !frame || position === 0;
        byId('next').disabled = !frame || (frame.done && position === history.length - 1);
        byId('run').disabled = byId('next').disabled;
        if (!problem && frame?.done && frame.result) {
            problem = new ScriptError('Knuth', 'Execution stopped with error code ' + frame.result + '.');
        }
        byId('error').hidden = !problem;
        const origin = problem?.origin || 'Debugger';
        const errorLabel = origin === 'Knuth' ? 'Error' : 'Error · ' + origin;
        byId('error-origin').textContent = problem ? errorLabel : '';
        byId('error-message').textContent = problem ? problem.message || String(problem) : '';
        byId('status').textContent = message || (frame?.done
            ? frame.result ? 'Execution stopped' : frame.truth ? 'Finished · true' : 'Finished · false'
            : frame ? 'Step ' + frame.step + ' of ' + operations.length : 'Ready');
        let current = '';
        if (line !== undefined) {
            current = 'Line ' + (line + 1);
            if (format.value === 'hex') current += ' · ' + operations[frame.step];
        }
        byId('current').textContent = current;
        updateEditor(line, reveal);

        renderStack(frame?.stack || []);
        renderStack(frame?.alternateStack || [], 'alt-');
        renderVmLimits(frame);
    }

    function renderVmLimits(frame) {
        const group = value => value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");
        const usage = frame?.vmUsage;
        for (const key of ['cost', 'hash', 'sigs']) {
            const cell = byId('vm-' + key);
            const limit = vmBudget?.[key];
            const exceeded = usage && limit !== undefined && usage[key] > limit;
            cell.textContent = usage ? group(usage[key]) + (limit === undefined ? '' : ' / ' + group(limit)) : '—';
            cell.toggleAttribute('data-exceeded', Boolean(exceeded));
        }
        byId('vm-note').textContent = !frame ? 'Validate a script to see usage.'
            : !usage ? 'Requires Galois (2025-May) or later.'
            : !vmBudget ? 'Add a transaction to see per-input budgets.'
            : usage.cost > vmBudget.cost ? 'Operation cost budget exceeded.'
            : usage.hash > vmBudget.hash ? 'Hash iteration budget exceeded.'
            : 'Block validation budget for the selected input';
    }

    function readSpentValue() {
        const input = spentValueInput.value.trim();
        if (!input) return undefined;
        if (!/^\d+$/.test(input) || BigInt(input) > 2_100_000_000_000_000n) {
            throw new ScriptError('Editor', 'Spent value must be a whole number of satoshis within the BCH money range.');
        }
        return BigInt(input);
    }

    function renderStack(values, prefix = '') {
        byId(prefix + 'depth').textContent = values.length + (values.length === 1 ? ' item' : ' items');
        byId(prefix + 'stack-empty').hidden = values.length > 0;
        byId(prefix + 'stack').replaceChildren(...values.map((value, i) => {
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
        let problem;
        try {
            release();
            const sdk = await loadSdk();
            const flags = scriptFlags(sdk);
            const transaction = readTransaction(sdk);
            const inputIndex = transaction ? Number(txInput.value) : 0;
            const formatted = parse(sdk, source.value, format.value);
            script = formatted.parsed;
            operations = formatted.ops.map(operation => operation.toString(flags));
            operationLines = formatted.instructionLines;
            cleanStack = Boolean(flags & sdk.ScriptFlags.bchCleanstack);
            const spentValue = transaction ? readSpentValue() : undefined;
            program = new sdk.Program(script, transaction || new sdk.Transaction(0, 0, [], []), inputIndex, flags, spentValue);
            vmBudget = undefined;
            if (transaction && program.toNative().isChipVmLimitsEnabled()) {
                // CHIP-2021-05: unlocking bytecode length, plus the fixed input credit.
                // The native debugger uses consensus (block-validation) budgets.
                const credit = 41n + BigInt(transaction.inputs[inputIndex].script.toData(false).length);
                vmBudget = {cost: credit * 800n, hash: credit * 7n / 2n};
            }
            const session = sdk.Interpreter.debug(program);
            if (typeof session === 'number') throw new ScriptError('Knuth', 'Could not start the interpreter. Error code ' + session + '.');
            debug = session;
            capture();
            source.value = formatted.lines.join('\n');
            source.scrollTop = 0;
            source.scrollLeft = 0;
        } catch (error) {
            release();
            problem = error;
        } finally {
            loading = false;
            render(problem ? 'Could not load script' : '', true, problem);
        }
    };

    function advance(run) {
        try {
            if (run && history.at(-1).done) position = history.length - 1;
            else if (!run && position < history.length - 1) position++;
            else {
                for (let remaining = run ? maxOps : 1; remaining > 0 && !history.at(-1).done; remaining--) {
                    capture(debug.stepForward());
                }
            }
            render(run && !history.at(-1).done ? 'Paused · click Run to continue' : '', true);
        } catch (error) {
            release();
            history = [];
            render('Execution stopped', false, error);
        }
    }
    function onEdit() {
        if (history.length) release();
        history = [];
        operations = [];
        operationLines = [];
        position = 0;
        vmBudget = undefined;
        render('Validate and format the script to begin.');
    }

    parseTx.onclick = async () => {
        parsingTransaction = true;
        updateContext();
        try {
            readTransaction(await loadSdk());
        } catch (error) {
            const origin = error.origin === 'Knuth' ? '' : error.origin;
            transactionError(origin ? origin + ' · ' + error.message : error.message);
        } finally {
            parsingTransaction = false;
            updateContext();
        }
    };
    function resetTransaction() {
        transactionContext = undefined;
        txInput.replaceChildren(new Option('—', ''));
        txInput.disabled = true;
        spentValueInput.value = '';
        spentValueInput.disabled = true;
        byId('transaction-result').hidden = true;
        transactionError();
    }
    txSource.addEventListener('input', () => {
        sampleTransaction = undefined;
        resetTransaction();
        onEdit();
    });
    txInput.addEventListener('change', () => {
        spentValueInput.value = '';
        onEdit();
    });
    spentValueInput.addEventListener('input', onEdit);

    createScriptExamples(example, ({source: content, format: encoding = 'asm', transaction, spentValue = ''}) => {
        source.value = content;
        format.value = encoding;
        source.scrollTop = 0;
        source.scrollLeft = 0;
        if (transaction || sampleTransaction) {
            resetTransaction();
            txSource.value = transaction || '';
            spentValueInput.value = spentValue;
            sampleTransaction = transaction;
        }
        onEdit();
    });

    source.addEventListener('input', onEdit);
    source.addEventListener('scroll', syncEditor);
    format.addEventListener('change', onEdit);
    byId('prev').onclick = () => { position--; render('', true); };
    byId('next').onclick = () => advance(false);
    byId('run').onclick = () => advance(true);
    updateEditor();
    // Use the runtime version even before the first script is validated.
    loadSdk().catch(() => {});
    window.addEventListener('pagehide', event => { if (!event.persisted) release(); });
})();
