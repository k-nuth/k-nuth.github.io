// Opcode semantics are based on the BCH interpreter in KTH v1.8.0.
// https://github.com/k-nuth/kth/blob/v1.8.0/src/domain/include/kth/domain/impl/machine/interpreter.ipp
const opcodeHelp = (() => {
    const byByte = new Map();
    const byName = new Map();
    const none = '0 items';
    const add = (byte, name, input, action, output, conditions = '', aliases = []) => {
        const entry = {byte, name: 'OP_' + name, input, action, output, conditions};
        byByte.set(byte, entry);
        for (const alias of [name, ...aliases]) byName.set(alias.toLowerCase(), entry);
    };
    const requireFlags = flag => 'Requires ' + flag + ', which this standalone IDE does not enable.';
    const bits = requireFlags('the May 2026 bitwise rules');
    const loops = requireFlags('the May 2026 loops rules');
    const functions = requireFlags('the May 2026 functions rules');
    const integers = 'Numeric operands and results must fit the applicable Script Number and stack item limits.';
    const afterLimits = 'Normal script limits still apply, including maximum stack item size and stack depth.';
    const unary = (byte, name, action, aliases) =>
        add(byte, name, '1 · number', action, '1 · result', integers, aliases);
    const binary = (byte, name, action, conditions = integers) =>
        add(byte, name, '2 · a, b', action, '1 · result', conditions);
    const compare = (byte, name, test) =>
        add(byte, name, '2 · a, b', 'Read both as Script Numbers and test ' + test + '.', '1 · Boolean', integers);
    const reserved = (byte, name = 'RESERVED_' + byte, aliases = []) =>
        add(byte, name, none, 'Reserved bytecode. It has no executable operation.', none,
            'Fails if executed. A skipped conditional branch does not execute it.', aliases);

    add(0x00, '0', none, 'Push an empty byte string, the encoding of zero and false.', '1 · empty bytes', '', ['false', 'zero', 'push_0', 'push_size_0']);
    for (let size = 1; size <= 75; size++) {
        add(size, 'PUSHBYTES_' + size, none, 'Read the next ' + size + (size === 1 ? ' byte' : ' bytes') + ' from the script and push them unchanged.',
            '1 · data bytes', 'The script is malformed if the payload is truncated. Minimal push rules can reject a non-minimal encoding.', ['push_' + size, 'push_size_' + size]);
    }
    for (const [byte, length, alias] of [[0x4c, 1, 'one'], [0x4d, 2, 'two'], [0x4e, 4, 'four']]) {
        add(byte, 'PUSHDATA' + length, none, 'Read a ' + length + '-byte unsigned little-endian length, then push that many payload bytes.',
            '1 · data bytes', 'A truncated length or payload is malformed. Oversized pushes fail. Minimal push rules may require a shorter encoding.', ['push_' + alias, 'push_' + alias + '_size']);
    }
    add(0x4f, '1NEGATE', none, 'Push Script Number −1 (hex 81).', '1 · −1', '', ['-1', 'push_negative_1']);
    reserved(0x50, 'RESERVED', ['reserved_80']);
    for (let value = 1; value <= 16; value++) {
        add(0x50 + value, String(value), none, 'Push Script Number ' + value + '.', '1 · ' + value, '', ['push_positive_' + value, ...(value === 1 ? ['true'] : [])]);
    }

    add(0x61, 'NOP', none, 'Do nothing.', none);
    reserved(0x62, 'VER', ['reserved_98']);
    for (const [byte, name, branch] of [[0x63, 'IF', 'truthy'], [0x64, 'NOTIF', 'falsey']]) {
        add(byte, name, '1 · condition when the enclosing branch runs', 'Pop the condition and enter this branch if it is ' + branch + '.', none,
            'In a skipped outer branch, consumes nothing but still tracks nesting. An active branch needs a condition. With MINIMALIF, it must be empty or exactly 01. The conditional must close.');
    }
    add(0x65, 'BEGIN', none, 'Record the start of a loop at the next instruction.', none,
        loops + ' The loop must close with OP_UNTIL.', ['verif', 'disabled_verif']);
    add(0x66, 'UNTIL', '1 · condition when the enclosing branch runs', 'Pop the condition. Repeat from after OP_BEGIN if false, or leave the loop if true.', none,
        loops + ' Fails without a matching loop scope. An active loop needs a condition.', ['vernotif', 'disabled_vernotif']);
    add(0x67, 'ELSE', none, 'Switch to the other branch of the current conditional.', none, 'Fails without a matching OP_IF or OP_NOTIF.');
    add(0x68, 'ENDIF', none, 'Close the current conditional block.', none, 'Fails without a matching conditional.');
    add(0x69, 'VERIFY', '1 · condition', 'Require the top item to be truthy and remove it on success.', none, 'A falsey item stops execution with an error.');
    add(0x6a, 'RETURN', none, 'Stop script execution with an error.', none, 'Fails whenever executed. An output whose locking script starts with OP_RETURN is unspendable.');

    add(0x6b, 'TOALTSTACK', '1 · x from the main stack', 'Move the top item to the alternate stack.', '0 to main · 1 to alternate');
    add(0x6c, 'FROMALTSTACK', '1 · x from the alternate stack', 'Move the alternate stack’s top item to the main stack.', '1 to main · 0 to alternate', 'Fails if the alternate stack is empty.');
    add(0x6d, '2DROP', '2 · a, b', 'Remove the top two items.', none, '', ['drop2']);
    add(0x6e, '2DUP', '2 · a, b', 'Copy the top pair in order.', 'a, b, a, b · 2 copies added', '', ['dup2']);
    add(0x6f, '3DUP', '3 · a, b, c', 'Copy the top three items in order.', 'a, b, c, a, b, c · 3 copies added', '', ['dup3']);
    add(0x70, '2OVER', '4 · a, b, c, d', 'Copy the pair immediately below the top pair.', 'a, b, c, d, a, b · 2 copies added', '', ['over2']);
    add(0x71, '2ROT', '6 · a, b, c, d, e, f', 'Move the deepest pair of the top three pairs to the top.', 'c, d, e, f, a, b · depth unchanged', '', ['rot2']);
    add(0x72, '2SWAP', '4 · a, b, c, d', 'Swap the top two pairs.', 'c, d, a, b · depth unchanged', '', ['swap2']);
    add(0x73, 'IFDUP', '1 · x', 'Read the top item and duplicate it only if it is truthy.', 'x, x if true · x if false');
    add(0x74, 'DEPTH', none, 'Count the items on the main stack before this instruction.', '1 · item count');
    add(0x75, 'DROP', '1 · x', 'Remove the top item.', none);
    add(0x76, 'DUP', '1 · x', 'Copy the top item.', 'x, x · 1 copy added');
    add(0x77, 'NIP', '2 · a, b', 'Remove the second item from the top.', 'b · depth decreases by 1');
    add(0x78, 'OVER', '2 · a, b', 'Copy the second item from the top.', 'a, b, a · 1 copy added');
    add(0x79, 'PICK', '1 index n, plus at least n + 1 items underneath', 'Pop n and copy the item at depth n. Depth 0 is the new top.', '1 · copy of the selected item', 'Fails if n is negative, out of range or an invalid Script Number.');
    add(0x7a, 'ROLL', '1 index n, plus at least n + 1 items underneath', 'Pop n and move the item at depth n to the top. Depth 0 is the new top.', 'Selected item moves to top · only n is removed', 'Fails if n is negative, out of range or an invalid Script Number.');
    add(0x7b, 'ROT', '3 · a, b, c', 'Move the third item from the top to the top.', 'b, c, a · depth unchanged');
    add(0x7c, 'SWAP', '2 · a, b', 'Exchange the top two items.', 'b, a · depth unchanged');
    add(0x7d, 'TUCK', '2 · a, b', 'Insert a copy of the top item below the second item.', 'b, a, b · 1 copy added');

    add(0x7e, 'CAT', '2 · a, b', 'Concatenate the bytes of a followed by b.', '1 · concatenated bytes', 'Fails if the combined item exceeds the element size limit.');
    add(0x7f, 'SPLIT', '2 · bytes, index', 'Split the byte string at the given zero-based boundary.', '2 · prefix, suffix', 'The index must be a valid Script Number between zero and the byte length, inclusive.');
    add(0x80, 'NUM2BIN', '2 · number bytes, size', 'Encode the signed Script Number in exactly size bytes, padding while preserving the sign.', '1 · fixed-width bytes', 'Fails if size is invalid, exceeds the element limit, or is too small for the number.');
    add(0x81, 'BIN2NUM', '1 · number bytes', 'Normalize a signed-magnitude little-endian encoding to its shortest Script Number form.', '1 · minimally encoded number', 'Fails if the normalized number exceeds the numeric operand size limit.');
    add(0x82, 'SIZE', '1 · bytes (kept)', 'Count bytes in the top item without removing it.', 'bytes, length · 1 number added');
    add(0x83, 'INVERT', '1 · bytes', 'Flip every bit of every byte.', '1 · same-length byte string', bits, ['disabled_invert']);
    for (const [byte, name, description] of [[0x84, 'AND', 'both input bits are set'], [0x85, 'OR', 'at least one input bit is set'], [0x86, 'XOR', 'the input bits differ']]) {
        add(byte, name, '2 · a, b (byte strings)', 'Set each result bit when ' + description + '.', '1 · same-length byte string', 'Fails if the two strings have different lengths.');
    }
    add(0x87, 'EQUAL', '2 · a, b', 'Compare the two items byte for byte.', '1 · Boolean');
    add(0x88, 'EQUALVERIFY', '2 · a, b', 'Require the two items to be identical byte for byte.', none, 'Stops with an error if the items differ.');
    add(0x89, 'DEFINE', '2 · function bytecode, ID', 'Register callable bytecode under a byte-string ID in the function table.', none,
        functions + ' Fails for duplicate IDs, IDs longer than 7 bytes, or oversized code.', ['reserved1', 'reserved_137']);
    add(0x8a, 'INVOKE', '1 · function ID, plus operands used by the function', 'Run the registered function with the current stacks, then resume the caller.', 'Depends on the function',
        functions + ' Fails for an unknown or oversized ID, a call-depth or script limit violation, or a function error.', ['reserved2', 'reserved_138']);

    unary(0x8b, '1ADD', 'Add one to the number.', ['add1']);
    unary(0x8c, '1SUB', 'Subtract one from the number.', ['sub1']);
    add(0x8d, 'LSHIFTNUM', '2 · number, bit count', 'Multiply the signed number by 2 raised to the bit count.', '1 · shifted number',
        bits + ' Also requires BigInt. Negative counts and oversized results fail.', ['2mul', 'mul2', 'disabled_mul2']);
    add(0x8e, 'RSHIFTNUM', '2 · number, bit count', 'Divide the signed number by 2 raised to the bit count, rounding toward negative infinity.', '1 · shifted number',
        bits + ' Also requires BigInt. Negative counts fail.', ['2div', 'div2', 'disabled_div2']);
    unary(0x8f, 'NEGATE', 'Change the sign of the number.');
    unary(0x90, 'ABS', 'Compute the absolute value.');
    unary(0x91, 'NOT', 'Return 1 if the number is zero, otherwise 0.');
    unary(0x92, '0NOTEQUAL', 'Return 1 if the number is nonzero, otherwise 0.', ['nonzero']);
    binary(0x93, 'ADD', 'Add a and b.');
    binary(0x94, 'SUB', 'Subtract b from a.');
    binary(0x95, 'MUL', 'Multiply a by b.', requireFlags('the 64-bit integer rules') + ' ' + integers);
    binary(0x96, 'DIV', 'Compute a ÷ b, truncating toward zero.', 'A zero divisor fails. ' + integers);
    binary(0x97, 'MOD', 'Compute the remainder of a ÷ b with quotient truncated toward zero. A nonzero remainder has the sign of a.', 'A zero divisor fails. ' + integers);
    for (const [byte, direction] of [[0x98, 'left'], [0x99, 'right']]) {
        const suffix = direction === 'left' ? 'lshift' : 'rshift';
        add(byte, suffix.toUpperCase() + 'BIN', '2 · bytes, bit count', 'Shift the big-endian byte string ' + direction + ', filling vacated bits with zeros and discarding overflowing bits.',
            '1 · same-length byte string', bits + ' Negative counts fail. A count at least as large as the bit length gives all zeros.', [suffix, 'disabled_' + suffix]);
    }
    compare(0x9a, 'BOOLAND', 'whether both are nonzero');
    compare(0x9b, 'BOOLOR', 'whether either is nonzero');
    compare(0x9c, 'NUMEQUAL', 'whether a = b');
    add(0x9d, 'NUMEQUALVERIFY', '2 · a, b', 'Require the two Script Numbers to be equal.', none, 'Stops with an error if the numbers differ. ' + integers);
    compare(0x9e, 'NUMNOTEQUAL', 'whether a ≠ b');
    compare(0x9f, 'LESSTHAN', 'whether a < b');
    compare(0xa0, 'GREATERTHAN', 'whether a > b');
    compare(0xa1, 'LESSTHANOREQUAL', 'whether a ≤ b');
    compare(0xa2, 'GREATERTHANOREQUAL', 'whether a ≥ b');
    binary(0xa3, 'MIN', 'Keep the smaller numeric value.');
    binary(0xa4, 'MAX', 'Keep the larger numeric value.');
    add(0xa5, 'WITHIN', '3 · x, minimum, maximum', 'Test whether minimum ≤ x < maximum.', '1 · Boolean', integers);

    for (const [byte, name, formula, length] of [
        [0xa6, 'RIPEMD160', 'RIPEMD-160', 20], [0xa7, 'SHA1', 'SHA-1', 20], [0xa8, 'SHA256', 'SHA-256', 32],
        [0xa9, 'HASH160', 'RIPEMD-160(SHA-256(input))', 20], [0xaa, 'HASH256', 'SHA-256(SHA-256(input))', 32]
    ]) add(byte, name, '1 · bytes', 'Hash the top item using ' + formula + '.', '1 · ' + length + '-byte digest');
    add(0xab, 'CODESEPARATOR', none, 'Mark the next byte as the start of the active bytecode for subsequent signing and introspection.', none);

    const sigRules = 'Invalid encodings can fail under the active rules. With NULLFAIL, a nonempty invalid signature stops execution.';
    const txContext = ' Requires the spending transaction and input context for meaningful verification.';
    for (const [byte, name, input, action, context] of [
        [0xac, 'CHECKSIG', '2 · transaction signature, public key', 'Verify a signature over the current input’s transaction signing digest.', txContext],
        [0xae, 'CHECKMULTISIG', 'Variable · dummy or bitfield, m signatures, m, n public keys, n',
            'Verify m signatures against n public keys. Legacy mode takes an extra dummy item. With Schnorr multisig enabled, a nonempty bitfield selects the keys.', txContext],
        [0xba, 'CHECKDATASIG', '3 · signature, message, public key',
            'Verify an ECDSA or Schnorr signature over SHA-256(message). The signature has no transaction sighash byte.', '']
    ]) {
        const counts = name === 'CHECKMULTISIG' ? ' Counts must satisfy 0 ≤ m ≤ n ≤ 20.' : '';
        add(byte, name, input, action, '1 · Boolean', sigRules + counts + context);
        add(byte + 1, name + 'VERIFY', input, action + ' Require a valid result.', none,
            'Stops if verification is false. ' + sigRules + counts + context);
    }

    for (const n of [1, 4, 5, 6, 7, 8, 9, 10]) {
        add(0xaf + n, 'NOP' + n, none, 'Do nothing. This slot is available for future upgrades.', none,
            'Fails when the discourage-upgradable-NOPs policy flag is set.');
    }
    add(0xb1, 'CHECKLOCKTIMEVERIFY', '1 · locktime (kept when enabled)', 'Require the transaction locktime to meet the requested block height or timestamp.',
        'No push · locktime stays on the stack', 'With BIP65 enabled, fails for an invalid or negative operand, different locktime types, insufficient locktime, or a final input sequence. With no BIP65 flag it acts as a NOP, as in this IDE.', ['nop2']);
    add(0xb2, 'CHECKSEQUENCEVERIFY', '1 · relative locktime (kept when enabled)', 'Require the current input sequence to satisfy the requested height- or time-based relative locktime.',
        'No push · locktime stays on the stack', 'With BIP112 enabled, a disable bit in the operand bypasses the check. Otherwise a version below 2, disabled input locktime, incompatible units or insufficient sequence fail. Invalid or negative operands also fail. With no BIP112 flag it acts as a NOP, as in this IDE.', ['nop3']);
    add(0xbc, 'REVERSEBYTES', '1 · bytes', 'Reverse the byte order of the top item.', '1 · reversed bytes', '', ['reverse_bytes']);

    const introspection = requireFlags('native introspection and the relevant transaction context');
    const indexed = introspection + ' An invalid or out-of-range index fails.';
    for (const [byte, name, field] of [
        [0xc0, 'INPUTINDEX', 'zero-based index of the current input'],
        [0xc1, 'ACTIVEBYTECODE', 'active bytecode after the last executed OP_CODESEPARATOR, or all active bytecode if none was executed'],
        [0xc2, 'TXVERSION', 'transaction version'], [0xc3, 'TXINPUTCOUNT', 'number of transaction inputs'],
        [0xc4, 'TXOUTPUTCOUNT', 'number of transaction outputs'], [0xc5, 'TXLOCKTIME', 'transaction locktime']
    ]) add(byte, name, none, 'Read the ' + field + '.', '1 · ' + (byte === 0xc1 ? 'byte string' : 'Script Number'), introspection);
    for (const [byte, name, indexType, field, result, flags] of [
        [0xc6, 'UTXOVALUE', 'input', 'value in satoshis of the spent output', 'Script Number'],
        [0xc7, 'UTXOBYTECODE', 'input', 'locking bytecode of the spent output, including its serialized token prefix when present and token rules are enabled', 'byte string'],
        [0xc8, 'OUTPOINTTXHASH', 'input', 'hash of the transaction referenced by the input, in outpoint byte order', '32-byte hash'],
        [0xc9, 'OUTPOINTINDEX', 'input', 'output index referenced by the input', 'Script Number'],
        [0xca, 'INPUTBYTECODE', 'input', 'unlocking bytecode of the input', 'byte string'],
        [0xcb, 'INPUTSEQUENCENUMBER', 'input', 'sequence number of the input', 'Script Number'],
        [0xcc, 'OUTPUTVALUE', 'output', 'value in satoshis of the output', 'Script Number'],
        [0xcd, 'OUTPUTBYTECODE', 'output', 'locking bytecode of the output, including its serialized token prefix when present and token rules are enabled', 'byte string'],
        [0xce, 'UTXOTOKENCATEGORY', 'input', 'spent output’s token category ID, with a capability byte for a mutable or minting NFT', 'category bytes, or empty if no token', true],
        [0xcf, 'UTXOTOKENCOMMITMENT', 'input', 'spent output’s NFT commitment', 'commitment bytes, or empty if no NFT', true],
        [0xd0, 'UTXOTOKENAMOUNT', 'input', 'spent output’s fungible token amount', 'Script Number, or zero if none', true],
        [0xd1, 'OUTPUTTOKENCATEGORY', 'output', 'output’s token category ID, with a capability byte for a mutable or minting NFT', 'category bytes, or empty if no token', true],
        [0xd2, 'OUTPUTTOKENCOMMITMENT', 'output', 'output’s NFT commitment', 'commitment bytes, or empty if no NFT', true],
        [0xd3, 'OUTPUTTOKENAMOUNT', 'output', 'output’s fungible token amount', 'Script Number, or zero if none', true]
    ]) {
        add(byte, name, '1 · ' + indexType + ' index', 'Read the ' + field + '.', '1 · ' + result,
            indexed + (flags ? ' Also requires CashTokens rules.' : ''));
    }

    for (const byte of [0xbd, 0xbe, 0xbf]) reserved(byte);
    for (let byte = 0xd4; byte <= 0xff; byte++) reserved(byte);
    byName.set('reserved3', byByte.get(0xd4));
    byName.set('reserved4', byByte.get(0xd5));
    byName.set('invalidopcode', byByte.get(0xff));
    add(0xef, 'SPECIAL_TOKEN_PREFIX', none, 'Marks serialized CashTokens data before the locking script in a transaction output.', none,
        'Only a token-aware transaction parser interprets this marker at the start of the serialized output bytecode. If executed as an instruction, it fails.', ['reserved_239']);

    const literalPush = {name: 'Data push', input: none,
        action: 'Encode the literal as a stack item and push it onto the main stack.',
        output: '1 · encoded literal', conditions: afterLimits};
    return {
        forByte: byte => byByte.get(byte),
        forToken(token) {
            const name = token.replace(/^OP_/i, '').toLowerCase();
            if (/^0x[0-9a-f]{2}$/.test(name)) return byByte.get(parseInt(name.slice(2), 16));
            if (/^<([0-9a-f]{2})*>$/i.test(token) || /^\[(?:(?:0|1|2|4)\.)?(?:[0-9a-f]{2})*\]$/i.test(token) ||
                /^'[^']*'$/.test(token) || /^-?[0-9]+$/.test(name) && !byName.has(name) && !/^OP_/i.test(token)) return literalPush;
            return byName.get(name);
        }
    };
})();
