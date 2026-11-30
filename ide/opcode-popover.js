(() => {
    const editor = document.getElementById('script-source');
    const dialog = document.getElementById('opcode-popover');
    const hexDigit = /^[0-9a-f]$/i;

    // Textarea caret positions are rounded to a character boundary. Use the
    // character under the pointer for adjacent instructions in hex, and
    // reject clicks on empty space, indentation, and comments.
    function offsetAtPoint(x, y) {
        const rect = editor.getBoundingClientRect();
        const style = getComputedStyle(editor);
        const lineHeight = parseFloat(style.lineHeight);
        const lines = editor.value.split('\n');
        const row = Math.floor((y - rect.top - editor.clientTop - parseFloat(style.paddingTop) + editor.scrollTop) / lineHeight);
        if (row < 0 || row >= lines.length) return -1;
        const left = x - rect.left - editor.clientLeft - parseFloat(style.paddingLeft) + editor.scrollLeft;
        if (left < 0) return -1;
        const canvas = document.createElement('canvas');
        const metrics = canvas.getContext('2d');
        metrics.font = style.fontSize + ' ' + style.fontFamily;
        const cellWidth = metrics.measureText('0').width;
        const column = Math.floor(left / cellWidth);
        const tabWidth = parseInt(style.tabSize, 10) || 4;
        let start = 0;
        for (let i = 0; i < row; i++) start += lines[i].length + 1;
        let cursor = 0;
        for (let i = 0; i < lines[row].length; i++) {
            cursor += lines[row][i] === '\t' ? tabWidth - cursor % tabWidth : 1;
            if (column < cursor) return start + i;
        }
        return -1;
    }

    function assemblyAt(offset) {
        const text = editor.value;
        const start = offset === 0 ? 0 : text.lastIndexOf('\n', offset - 1) + 1;
        const line = text.slice(start).split('\n', 1)[0].split('#', 1)[0];
        for (const token of line.matchAll(/\S+/g)) {
            const begin = start + token.index;
            if (offset >= begin && offset < begin + token[0].length) return opcodeHelp.forToken(token[0]);
        }
    }

    function hexAt(offset, prefixEnd) {
        const text = editor.value;
        if (offset < prefixEnd || !hexDigit.test(text[offset] || '')) return;
        // Retain text offsets while decoding byte boundaries so that a click
        // on a length byte or a payload resolves to its owning push opcode.
        const digits = [];
        const offsets = [];
        for (let i = prefixEnd; i < text.length; i++) {
            if (hexDigit.test(text[i])) {
                digits.push(text[i]);
                offsets.push(i);
            } else if (!/\s/.test(text[i])) {
                return;
            }
        }
        const byteAt = i => parseInt(digits[i] + digits[i + 1], 16);
        const selected = Math.floor(offsets.indexOf(offset) / 2) * 2;
        for (let start = 0; start + 1 < digits.length;) {
            if (start > selected) return;
            const code = byteAt(start);
            const lengthBytes = code === 0x4c ? 1 : code === 0x4d ? 2 : code === 0x4e ? 4 : 0;
            const payload = start + 2 + lengthBytes * 2;
            let size = code <= 75 ? code : 0;
            for (let i = 0; i < lengthBytes && start + 3 + i * 2 < digits.length; i++) {
                size += byteAt(start + 2 + i * 2) * 256 ** i;
            }
            const end = payload + size * 2;
            if (selected < end) return opcodeHelp.forByte(code);
            start = end;
        }
    }

    function show(entry, point) {
        if (!entry) return;
        for (const field of ['input', 'action', 'output', 'conditions']) {
            document.getElementById('opcode-' + field).textContent = entry[field];
        }
        document.getElementById('opcode-title').textContent = entry.name;
        document.getElementById('opcode-byte').textContent = entry.byte === undefined
            ? '' : '0x' + entry.byte.toString(16).padStart(2, '0');
        document.getElementById('opcode-condition-row').hidden = !entry.conditions;

        dialog.style.left = '';
        dialog.style.top = '';
        dialog.toggleAttribute('data-anchored', Boolean(point));
        dialog.showModal();
        if (point) {
            const gap = 12;
            const width = dialog.offsetWidth;
            const height = dialog.offsetHeight;
            dialog.style.left = Math.max(gap, Math.min(point.x, document.documentElement.clientWidth - width - gap)) + 'px';
            const below = point.y + gap;
            dialog.style.top = Math.max(gap, below + height <= innerHeight - gap
                ? below : Math.min(point.y - height - gap, innerHeight - height - gap)) + 'px';
        }
    }

    function entryAt(offset) {
        const bytecode = readScriptBytecode(editor.value);
        return bytecode ? hexAt(offset, bytecode.start) : assemblyAt(offset);
    }
    editor.addEventListener('click', event => {
        if (editor.selectionStart !== editor.selectionEnd) return;
        const offset = offsetAtPoint(event.clientX, event.clientY);
        if (offset >= 0) show(entryAt(offset), {x: event.clientX, y: event.clientY});
    });
    editor.addEventListener('keydown', event => {
        if (event.key !== 'F1') return;
        const offset = editor.selectionStart;
        const entry = entryAt(offset) || (offset > 0 && entryAt(offset - 1));
        if (entry) {
            event.preventDefault();
            show(entry);
        }
    });
    // Backdrop events target the dialog. Check the box as well so clicks
    // on its own padding or scrollbar never dismiss the panel.
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const {left, right, top, bottom} = dialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
})();
