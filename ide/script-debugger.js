function readScriptBytecode(input) {
    const start = input.match(/^\s*0x/i)?.[0].length ?? 0;
    const payload = input.slice(start).trim();
    // A prefix explicitly requests hex. Without one, require whole bytes
    // so assembly mnemonics such as "add" remain assembly.
    const pattern = start ? /^[0-9a-f\s]*$/i : /^(?:[0-9a-f]{2})+(?:\s+(?:[0-9a-f]{2})+)*$/i;
    if (pattern.test(payload)) return {hex: payload.replace(/\s/g, ''), start};
}

(() => {
    const byId = id => document.getElementById('script-' + id);
    const runBatchSize = 128;
    const maxTransactionBytes = 1_000_000;
    let library, script, program, debug, describeNativeError;
    const engine = byId('engine');
    const source = byId('source');
    const example = byId('example');
    const rulesButton = byId('rules');
    const selectedRules = createScriptRules(onEdit);
    const transactionButton = byId('open-transaction');
    const transactionDialog = byId('transaction-dialog');
    const txSource = byId('transaction');
    const txInput = byId('input-index');
    const spentValueInput = byId('spent-value');
    const parseTx = byId('parse-tx');
    const clearTx = byId('transaction-clear');
    const applyTx = byId('transaction-apply');
    let transactionContext, transactionDraft, vmBudget;
    let cleanStack = false;
    let history = [], operations = [], operationLines = [], position = 0, loading = false;
    let activeLine, bytecode;

    function loadSdk() {
        library ??= new Promise((resolve, reject) => {
            engine.textContent = 'Loading…';
            const tag = document.createElement('script');
            const version = '?v=4.5.0';
            tag.src = 'script-sdk.js' + version;
            tag.onerror = () => reject(new Error('Unable to load the Script SDK.'));
            tag.onload = async () => {
                try {
                    const sdk = globalThis.__KTH_MODULE__;
                    await sdk.loadLib('script-sdk.wasm' + version, tag.src);
                    showRuntimeVersion(sdk.Kth.getLibconfig());
                    describeNativeError = sdk.Kth.errorMessage?.bind(sdk.Kth);
                    resolve(sdk);
                } catch (error) { reject(error); }
            };
            document.head.append(tag);
        }).catch(error => {
            engine.textContent = 'Unavailable';
            library = undefined;
            throw error;
        });
        return library;
    }

    function showRuntimeVersion(config) {
        const fields = [
            ['Knuth Core', 'v' + config.cppapiVersion],
            ['C API', config.capiVersion],
            ['JS-WASM', config.wasmLibraryVersion],
            ['Emscripten', config.emscriptenVersion],
            ['Compiler', config.compilerVersion?.split(' (')[0]],
            ['Target', config.typeSizesPointer * 8 + '-bit WebAssembly'],
            ['Build', [config.debugMode ? 'Debug' : 'Release', config.optimizationLevel].filter(Boolean).join(' · ')]
        ];
        if (config.wasmBuildTimestamp > 0) {
            const formatter = new Intl.DateTimeFormat('en-GB', {dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC'});
            fields.push(['WASM built', formatter.format(config.wasmBuildTimestamp) + ' UTC']);
        }
        byId('version-fields').replaceChildren(...fields.filter(([, value]) => value).map(([label, value]) => {
            const row = document.createElement('div');
            const term = document.createElement('dt');
            const description = document.createElement('dd');
            term.textContent = label;
            description.textContent = value;
            row.append(term, description);
            return row;
        }));
        engine.textContent = 'v' + config.cppapiVersion;
        engine.setAttribute('aria-label', 'Runtime details for Knuth ' + engine.textContent);
        engine.disabled = false;
    }

    class ScriptError extends Error {
        constructor(origin, message, code) {
            super(message);
            this.origin = origin;
            this.code = code;
        }
    }

    function nativeErrorMessage(code) {
        const message = describeNativeError?.(code);
        return message && message !== 'invalid code' ? message : 'Unknown native error';
    }

    function decodeHex(sdk, hex) {
        // Knuth decodes the payload of an explicit PUSHDATA4 mnemonic. Check
        // that its assembly syntax did not consume anything besides hex bytes.
        const data = sdk.Script.fromString('[4.' + hex + ']')?.operations[0]?.data;
        return data && data.length * 2 === hex.length ? data : undefined;
    }

    function updateContext() {
        rulesButton.disabled = transactionButton.disabled = loading;
        const tx = transactionContext?.transaction;
        const txLabel = tx ? `Input ${transactionContext.inputIndex} · ${tx.inputs.length} in / ${tx.outputs.length} out`
            : transactionContext ? 'Example transaction' : 'No transaction';
        byId('transaction-value').textContent = txLabel;
        transactionButton.title = txLabel;
        rulesButton.title = selectedRules().label;
    }

    function transactionError(message = '') {
        const error = byId('transaction-error');
        error.textContent = message;
        error.hidden = !message;
    }

    function readTransaction(sdk, raw) {
        const hex = raw.replace(/\s/g, '').replace(/^0x/i, '').toLowerCase();
        if (hex.length > maxTransactionBytes * 2) {
            throw new ScriptError('Editor', 'Transaction hex exceeds the 1 MB input limit.');
        }
        const data = decodeHex(sdk, hex);
        if (!data) throw new ScriptError('Knuth', 'Expected complete hexadecimal bytes for the transaction.');
        const transaction = sdk.Transaction.fromData(data);
        if (!transaction || sdk.bytesToHexStr(transaction.toData(true)) !== hex) {
            throw new ScriptError('Knuth', 'Invalid BCH transaction. Paste one complete wire-format transaction.');
        }
        if (!transaction.inputs.length) {
            throw new ScriptError('Editor', 'This transaction has no inputs to select.');
        }

        return {hex, transaction, txid: sdk.encodeHash(transaction.hash)};
    }

    function showTransactionDetails(parsed, inputIndex = 0, spentValue) {
        byId('transaction-details').hidden = !parsed;
        spentValueInput.value = spentValue?.toString() ?? '';
        if (!parsed) {
            txInput.replaceChildren();
            return;
        }
        const {transaction, txid} = parsed;
        byId('transaction-id').textContent = txid;
        byId('transaction-inputs').textContent = transaction.inputs.length;
        byId('transaction-outputs').textContent = transaction.outputs.length;
        byId('transaction-version').textContent = transaction.version;
        byId('transaction-locktime').textContent = transaction.locktime;
        txInput.replaceChildren(...transaction.inputs.map((_, index) => new Option(index, index)));
        txInput.value = inputIndex;
    }

    function updateTransactionForm() {
        const empty = !txSource.value.trim();
        const {parsed, loading} = transactionDraft;
        txSource.readOnly = txInput.disabled = spentValueInput.disabled = loading;
        clearTx.disabled = loading || empty;
        parseTx.hidden = Boolean(parsed);
        parseTx.disabled = loading || empty;
        applyTx.disabled = loading || (empty && !transactionContext);
        applyTx.textContent = empty && transactionContext ? 'Remove transaction' : 'Apply transaction';
    }

    function applyTransaction(next) {
        const previous = transactionContext;
        const changed = previous?.hex !== next?.hex || previous?.inputIndex !== next?.inputIndex
            || previous?.spentValue !== next?.spentValue;
        // The spent output of a sample belongs to its transaction, input and value.
        transactionContext = next && {...next, sample: !changed && previous?.sample,
            spentOutput: changed ? undefined : previous?.spentOutput};
        transactionDialog.close();
        if (changed) onEdit();
        else updateContext();
    }

    async function inspectTransaction(apply) {
        const draft = transactionDraft;
        if (draft.loading) return;
        if (!txSource.value.trim()) {
            if (apply) applyTransaction(undefined);
            return;
        }
        draft.loading = true;
        updateTransactionForm();
        transactionError();
        try {
            if (!draft.parsed) {
                const sdk = await loadSdk();
                if (!transactionDialog.open || transactionDraft !== draft) return;
                draft.parsed = readTransaction(sdk, txSource.value);
                const previous = transactionContext?.hex === draft.parsed.hex ? transactionContext : undefined;
                showTransactionDetails(draft.parsed, previous?.inputIndex, previous?.spentValue);
            }
            if (apply) {
                const inputIndex = Number(txInput.value);
                const spentValue = readSpentValue();
                applyTransaction({...draft.parsed, inputIndex, spentValue});
            }
        } catch (error) {
            if (transactionDraft === draft && transactionDialog.open) transactionError(error.message);
        } finally {
            draft.loading = false;
            if (transactionDraft === draft && transactionDialog.open) {
                updateTransactionForm();
                if (!apply && draft.parsed) txInput.focus({preventScroll: true});
            }
        }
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

    function parse(sdk, input, detectedBytecode) {
        if (input.length > source.maxLength) throw new ScriptError('Editor', 'Script input is too large.');
        if (detectedBytecode) {
            const {hex} = detectedBytecode;
            const data = hex && decodeHex(sdk, hex);
            if (!data) throw new ScriptError('Knuth', 'Expected complete hexadecimal bytes.');
            const parsed = new sdk.Script(data, false);
            if (!parsed.valid || !parsed.isValidOperations) {
                throw new ScriptError('Knuth', 'Invalid or truncated bytecode.');
            }
            const ops = parsed.operations;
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
        example.disabled = loading;
        updateContext();
        byId('prev').disabled = loading || !frame || position === 0;
        byId('next').disabled = loading || !frame || (frame.done && position === history.length - 1);
        byId('run').disabled = byId('next').disabled;
        if (!problem && frame?.done && frame.result) {
            problem = new ScriptError('Knuth', nativeErrorMessage(frame.result), frame.result);
        }
        byId('error').hidden = !problem;
        const origin = problem?.origin || 'Debugger';
        const code = byId('error-code');
        code.hidden = problem?.code === undefined;
        code.textContent = code.hidden ? '' : 'Code ' + problem.code;
        const errorLabel = !code.hidden ? 'Execution error' : origin === 'Knuth' ? 'Error' : 'Error · ' + origin;
        byId('error-origin').textContent = problem ? errorLabel : '';
        byId('error-message').textContent = problem ? problem.message || String(problem) : '';
        byId('status').textContent = message || (frame?.done
            ? frame.result ? 'Execution stopped' : frame.truth ? 'Finished · true' : 'Finished · false'
            : frame ? 'Step ' + frame.step + ' of ' + operations.length : 'Ready');
        let current = '';
        if (line !== undefined) {
            current = 'Line ' + (line + 1);
            if (bytecode) current += ' · ' + operations[frame.step];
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
        byId('vm-note').textContent = !frame ? 'Prepare a script to see usage.'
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
            if (transactionContext && !transactionContext.transaction) {
                transactionContext = {...transactionContext, ...readTransaction(sdk, transactionContext.hex)};
            }
            const {transaction, inputIndex = 0, spentValue} = transactionContext || {};
            bytecode = readScriptBytecode(source.value);
            const formatted = parse(sdk, source.value, bytecode);
            script = formatted.parsed;
            operations = formatted.ops.map(operation => operation.toString(flags));
            operationLines = formatted.instructionLines;
            cleanStack = Boolean(flags & sdk.ScriptFlags.bchCleanstack);
            // Introspection (OP_UTXOVALUE, OP_UTXOBYTECODE, OP_UTXOTOKEN*) reads the spent
            // output from the input's output point. A sample brings the whole output;
            // a transaction pasted by the user only has the value typed next to it.
            const spentFrom = transaction?.inputs?.[inputIndex]?.previousOutput;
            if (spentFrom) {
                const spentOutput = transactionContext?.spentOutput;
                const wholeOutput = spentOutput && sdk.Output.fromData(decodeHex(sdk, spentOutput));
                if (spentOutput && !wholeOutput) throw new ScriptError('Editor', 'The spent output of the sample is not a valid output.');
                spentFrom.cachedOutput = wholeOutput || (spentValue === undefined ? undefined
                    : new sdk.Output(spentValue, new sdk.Script(new Uint8Array(0), false)));
            }
            program = new sdk.Program(script, transaction || new sdk.Transaction(0, 0, [], []), inputIndex, flags, spentValue);
            vmBudget = undefined;
            if (transaction && program.toNative().isChipVmLimitsEnabled()) {
                // CHIP-2021-05: unlocking bytecode length, plus the fixed input credit.
                // The native debugger uses consensus (block-validation) budgets.
                const credit = 41n + BigInt(transaction.inputs[inputIndex].script.toData(false).length);
                vmBudget = {cost: credit * 800n, hash: credit * 7n / 2n};
            }
            const session = sdk.Interpreter.debug(program);
            if (typeof session === 'number') {
                throw new ScriptError('Knuth', 'Could not start the interpreter. ' + nativeErrorMessage(session), session);
            }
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

    async function advance(run) {
        if (loading || !debug || !history.length) return;
        const session = debug;
        let problem;
        try {
            if (run) {
                loading = true;
                render('Running…');
                position = history.length - 1;
                while (debug === session && !history.at(-1).done) {
                    for (let step = 0; step < runBatchSize && !history.at(-1).done; step++) {
                        capture(session.stepForward());
                    }
                    if (!history.at(-1).done) {
                        await new Promise(resolve => setTimeout(resolve, 0));
                    }
                }
            } else if (position < history.length - 1) {
                position++;
            } else if (!history.at(-1).done) {
                capture(session.stepForward());
            }
        } catch (error) {
            release();
            history = [];
            problem = error;
        } finally {
            loading = false;
            render(problem ? 'Execution stopped' : '', !problem, problem);
        }
    }
    function onEdit() {
        if (history.length) release();
        history = [];
        operations = [];
        operationLines = [];
        position = 0;
        vmBudget = undefined;
        render('Select Prepare script to begin.');
    }

    transactionButton.onclick = () => {
        const {hex = '', inputIndex, spentValue, transaction} = transactionContext || {};
        transactionDraft = {parsed: transaction ? transactionContext : undefined, loading: false};
        txSource.value = hex;
        txSource.scrollTop = 0;
        showTransactionDetails(transactionDraft.parsed, inputIndex, spentValue);
        transactionError();
        updateTransactionForm();
        transactionDialog.showModal();
    };
    transactionDialog.addEventListener('click', event => {
        if (event.target !== transactionDialog) return;
        const {left, right, top, bottom} = transactionDialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) transactionDialog.close();
    });
    transactionDialog.addEventListener('close', () => {
        if (!transactionDialog.open) transactionDraft = undefined;
    });
    byId('transaction-cancel').onclick = () => transactionDialog.close();
    byId('transaction-form').onsubmit = event => {
        event.preventDefault();
        inspectTransaction(true);
    };
    parseTx.onclick = () => inspectTransaction(false);
    function editTransactionHex() {
        transactionDraft.parsed = undefined;
        showTransactionDetails();
        transactionError();
        updateTransactionForm();
    }
    clearTx.onclick = () => {
        txSource.value = '';
        editTransactionHex();
        txSource.focus();
    };
    txSource.addEventListener('input', editTransactionHex);
    txInput.addEventListener('change', () => {
        spentValueInput.value = '';
        transactionError();
    });
    spentValueInput.addEventListener('input', () => transactionError());

    createScriptExamples(example, ({source: content, transaction, spentValue = '', spentOutput, upgrade}) => {
        selectedRules(upgrade);
        source.value = content;
        source.scrollTop = 0;
        source.scrollLeft = 0;
        if (transaction || transactionContext?.sample) {
            transactionContext = transaction ? {hex: transaction, inputIndex: 0,
                spentValue: spentValue ? BigInt(spentValue) : undefined, spentOutput, sample: true} : undefined;
        }
        onEdit();
    });

    source.addEventListener('input', onEdit);
    source.addEventListener('scroll', syncEditor);
    byId('prev').onclick = () => { position--; render('', true); };
    byId('next').onclick = () => advance(false);
    byId('run').onclick = () => advance(true);
    updateEditor();
    updateContext();
    // Use the runtime version even before the first script is validated.
    loadSdk().catch(() => {});
    window.addEventListener('pagehide', event => { if (!event.persisted) release(); });
})();
