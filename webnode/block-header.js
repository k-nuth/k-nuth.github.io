(() => {
    function decode(item) {
        if (!/^[0-9a-f]{160}$/i.test(item.hex) || !/^[0-9a-f]{64}$/i.test(item.hash)) throw new Error('The index returned an incomplete block.');
        const bytes = Uint8Array.from(item.hex.match(/../g), byte => parseInt(byte, 16));
        const data = new DataView(bytes.buffer);
        const reverse = (start, end) => Array.from(bytes.slice(start, end)).reverse().map(byte => byte.toString(16).padStart(2, '0')).join('');
        return { ...item, version: data.getUint32(0, true), previous: reverse(4, 36), merkle: reverse(36, 68), timestamp: data.getUint32(68, true), bits: data.getUint32(72, true).toString(16).padStart(8, '0'), nonce: data.getUint32(76, true) };
    }
    window.KnuthBlockHeader = { decode };
})();
