(() => {
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-command');
    const output = document.getElementById('terminal-output');
    const screen = document.getElementById('terminal-screen');
    const prompt = document.getElementById('terminal-session');
    const terminal = document.getElementById('terminal-view');
    const context = () => window.getNodeConsoleContext();
    const history = [];
    let historyIndex = 0;
    let draft = '';
    let sequence = 0;
    let pending;

    function requireIndex() {
        const { phase, progress } = context();
        if (phase === 'stopped') throw new Error('Run start before querying the local index.');
        if (['stopping', 'resetting', 'error'].includes(phase)) {
            throw new Error('The local index is unavailable while the node is ' + phase + '.');
        }
        if (!progress) throw new Error('The local index is loading or reconnecting. Try again when it is ready.');
        return progress;
    }

    function request(send, type, fields = {}) {
        requireIndex();
        const requestId = 'terminal-' + ++sequence;
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                pending = undefined;
                reject(new Error('Timed out waiting for the local node.'));
            }, 5000);
            pending = { requestId, type, timeout, resolve, reject };
            try {
                send({ requestId, ...fields });
            } catch (error) {
                pending = undefined;
                clearTimeout(timeout);
                reject(error);
            }
        });
    }

    function cancelRequest(message = 'The node session changed. Run the command again when it is ready.') {
        if (!pending) return;
        const { timeout, reject } = pending;
        pending = undefined;
        clearTimeout(timeout);
        reject(new Error(message));
    }

    window.addEventListener('node-message', ({ detail: data }) => {
        if (data.type === 'closed') cancelRequest();
        if (!pending || data.requestId !== pending.requestId || data.type !== pending.type) return;
        const { timeout, resolve, reject } = pending;
        pending = undefined;
        clearTimeout(timeout);
        if (data.error) reject(new Error(data.error));
        else resolve(data);
    });
    window.addEventListener('node-phase', ({ detail: { status } }) => {
        if (['loading', 'stopping', 'resetting', 'error'].includes(status)) cancelRequest();
    });

    function status() {
        const { network, status, peers, progress } = context();
        return {
            network,
            status,
            height: progress?.height ?? null,
            connected_peers: peers.filter(peer => peer.connected).length,
            index_memory_bytes: progress?.bytes ?? null,
            webnode: window.KNUTH_WEB_NODE_VERSION,
            core: window.KNUTH_SDK_RELEASE.coreVersion,
        };
    }

    function tip() {
        const { height, tipHash, tipTimestamp } = requireIndex();
        if (!/^[0-9a-f]{64}$/i.test(tipHash)) throw new Error('No validated tip is available yet.');
        return { height, hash: tipHash, timestamp_utc: utc(tipTimestamp) };
    }

    function utc(seconds) {
        return Number.isFinite(seconds) ? new Date(seconds * 1000).toISOString() : null;
    }

    async function header(heightArg) {
        const height = heightArg === undefined ? null : Number(heightArg);
        if (heightArg !== undefined && (!/^\d+$/.test(heightArg) || !Number.isSafeInteger(height))) {
            throw new Error('Height must be a non-negative integer.');
        }
        const { ready, headers } = await request(window.requestHeaderWindow, 'headerWindow', { height, count: 1 });
        if (!ready) throw new Error('The local index is unavailable.');
        if (!headers.length) throw new Error('That height is absent from the validated index.');
        const item = window.KnuthBlockHeader.decode(headers[0]);
        return {
            height: item.height,
            hash: item.hash,
            previous_block: item.previous,
            merkle_root: item.merkle,
            timestamp_utc: utc(item.timestamp),
            version: item.version,
            bits: '0x' + item.bits,
            nonce: item.nonce,
            header_hex: item.hex,
        };
    }

    async function chainstate() {
        const { state } = await request(window.requestChainState, 'chainState');
        if (state?.error) throw new Error(state.error);
        if (!state) throw new Error('Consensus state is unavailable.');
        return state;
    }

    function mempool() {
        requireIndex();
        const content = context().content;
        if (!content) throw new Error('Transaction observation is unavailable.');
        const { transactions_enabled, transaction_announcements, transactions_received, pending_transactions, observed_transactions } = content;
        return { transactions_enabled, transaction_announcements, transactions_received, pending_transactions, observed_transactions };
    }

    async function transaction(txid) {
        if (!/^[0-9a-f]{64}$/i.test(txid)) throw new Error('Enter a 64-digit hexadecimal transaction ID.');
        const { transactions } = await request(window.requestObservedPool, 'observedPool');
        const hash = txid.toLowerCase();
        const match = transactions.find(tx => tx.txid === hash);
        if (!match) throw new Error('Transaction is absent from this session’s observed mempool.');
        return { txid: match.txid, bytes: match.bytes, first_seen_utc: utc(match.received_at) };
    }

    const commands = new Map([
        ['help', { usage: 'help', description: 'List available commands.', execute: help }],
        ['start', { usage: 'start', description: 'Start the local browser node.', execute: () => window.requestNodeStart() }],
        ['stop', { usage: 'stop', description: 'Save the local chain and stop the node.', execute: () => window.requestNodeStop() }],
        ['status', { usage: 'status', description: 'Network, node phase, local height and versions.', execute: status }],
        ['tip', { usage: 'tip', description: 'Height, hash and timestamp of the validated tip.', execute: tip }],
        ['peers', { usage: 'peers', description: 'Known endpoints and connection states.', execute: () => context().peers }],
        ['header', { usage: 'header [height]', maxArgs: 1, description: 'Decode a validated header. Defaults to the tip.', execute: header }],
        ['chainstate', { usage: 'chainstate', description: 'Consensus state at the current tip.', execute: chainstate }],
        ['mempool', { usage: 'mempool', description: 'Statistics for locally observed transactions.', execute: mempool }],
        ['tx', { usage: 'tx <txid>', minArgs: 1, maxArgs: 1, description: 'Look up a transaction in this session’s observed mempool.', execute: transaction }],
        ['clear', { usage: 'clear', description: 'Clear the output.', execute: clearScreen }],
    ]);

    function help() {
        return Array.from(commands.values(), ({ usage, description }) =>
            usage.padEnd(17) + description).join('\n');
    }

    function updatePrompt() {
        prompt.textContent = 'kth@' + context().network.toLowerCase() + ' $';
    }

    function scrollToLatest() {
        screen.scrollTop = screen.scrollHeight;
    }

    function clearScreen() {
        output.replaceChildren();
        scrollToLatest();
    }

    function appendEcho(line) {
        if (output.children.length >= 80) output.firstElementChild.remove();
        const entry = document.createElement('div');
        entry.className = 'terminal-entry';
        const echo = document.createElement('div');
        const prefix = document.createElement('span');
        prefix.className = 'terminal-prompt';
        prefix.setAttribute('aria-hidden', 'true');
        prefix.textContent = prompt.textContent;
        echo.className = 'terminal-echo';
        echo.append(prefix, ' ' + line);
        entry.append(echo);
        output.append(entry);
        scrollToLatest();
        return entry;
    }

    function showResult(entry, value, error) {
        const result = document.createElement('pre');
        if (error) result.className = 'terminal-error';
        result.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
        entry.append(result);
        scrollToLatest();
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        const line = input.value.trim();
        if (input.readOnly || !line) return;
        if (history.at(-1) !== line) {
            history.push(line);
            if (history.length > 50) history.shift();
        }
        historyIndex = history.length;
        draft = input.value = '';
        const entry = appendEcho(line);

        const [name, ...args] = line.split(/\s+/);
        const command = commands.get(name.toLowerCase());
        input.readOnly = true;
        try {
            if (!command) throw new Error('Unknown command. Type help to see available commands.');
            if (args.length < (command.minArgs ?? 0) || args.length > (command.maxArgs ?? 0)) {
                throw new Error('Usage: ' + command.usage);
            }
            const result = await command.execute(...args);
            if (result !== undefined) showResult(entry, result);
        } catch (error) {
            showResult(entry, error.message, true);
        } finally {
            input.readOnly = false;
        }
    });

    input.addEventListener('keydown', event => {
        if (event.isComposing || event.shiftKey || event.altKey || event.metaKey) return;
        if (event.ctrlKey) {
            if (event.key === 'l' && !input.readOnly) {
                event.preventDefault();
                clearScreen();
            } else if (event.key === 'c' && input.selectionStart === input.selectionEnd && window.getSelection().isCollapsed) {
                event.preventDefault();
                if (pending) {
                    cancelRequest('^C');
                } else if (!input.readOnly) {
                    appendEcho(input.value + '^C');
                    historyIndex = history.length;
                    draft = input.value = '';
                }
            }
            return;
        }
        if (input.readOnly) return;
        if (event.key === 'Tab' && /^[a-z]+$/i.test(input.value) && input.selectionStart === input.value.length) {
            const matches = [...commands.keys()].filter(name => name.startsWith(input.value.toLowerCase()));
            if (matches.length === 1) {
                event.preventDefault();
                input.value = matches[0] + ' ';
            }
            return;
        }
        if (!history.length || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        if (historyIndex === history.length) draft = input.value;
        historyIndex = Math.max(0, Math.min(history.length, historyIndex + (event.key === 'ArrowUp' ? -1 : 1)));
        input.value = history[historyIndex] ?? draft;
        input.setSelectionRange(input.value.length, input.value.length);
    });

    screen.addEventListener('click', event => {
        if (event.target === input || !window.getSelection().isCollapsed) return;
        input.focus({ preventScroll: true });
        scrollToLatest();
    });
    input.addEventListener('focus', scrollToLatest);
    window.addEventListener('node-view-changed', () => {
        if (!terminal.hidden && matchMedia('(pointer: fine)').matches) {
            input.focus({ preventScroll: true });
        }
    });
    window.addEventListener('node-ui-ready', updatePrompt);
    window.addEventListener('node-network-changed', () => {
        cancelRequest();
        updatePrompt();
    });
})();
