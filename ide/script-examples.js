const exampleTransaction = (unlockingBytecode = '0151') => '0200000002'
    + '11'.repeat(32) + '00000000' + unlockingBytecode + 'feffffff'
    + '22'.repeat(32) + '030000000152fdffffff'
    + '01e80300000000000001512a000000';

const p2pkhSignature = '30450221008673693b66469ebe9a2f9f9d36da7aacf40337dffd5693d7df2d7778529dcbd502204107bd62b6495b8fe177ff679e9eae3a6fe573302bda4d103657b9a4b27816f941';
const p2pkhPublicKey = '0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798';

const scriptExamples = {
    'Stack & arithmetic': [
        {
            name: 'Add two numbers',
            source: `# Add 2 and 3, then check that the result is 5.
OP_2
OP_3
OP_ADD
OP_5
OP_NUMEQUAL`
        },
        {
            name: 'Swap and subtract',
            source: `# Swap the top two items so that subtraction computes 3 - 2.
OP_2
OP_3
OP_SWAP
OP_SUB
OP_1
OP_NUMEQUAL`
        },
        {
            name: 'Use the alternate stack',
            source: `# Set 7 aside while adding 2 and 3, then bring it back.
OP_7
OP_TOALTSTACK
OP_2
OP_3
OP_ADD
OP_FROMALTSTACK
OP_ADD
OP_12
OP_NUMEQUAL`
        },
        {
            name: 'Check a range',
            source: `# Check whether 5 lies in [2, 8). The upper bound is exclusive.
OP_5
OP_2
OP_8
OP_WITHIN`
        }
    ],
    'Control flow': [
        {
            name: 'If / else branch',
            source: `# A false condition selects the else branch, which pushes 3.
OP_0
OP_IF
OP_2
OP_ELSE
OP_3
OP_ENDIF
OP_3
OP_NUMEQUAL`
        },
        {
            name: 'Verify and continue',
            source: `# EQUALVERIFY checks and removes both items, then execution continues.
OP_4
OP_4
OP_EQUALVERIFY
OP_1`
        }
    ],
    'Bytes & hashing': [
        {
            name: 'Check a byte length',
            source: `# SIZE pushes 3 and leaves the original bytes on the stack.
<aabbcc>
OP_SIZE
OP_3
OP_EQUALVERIFY
OP_DROP
OP_1`
        },
        {
            name: 'SHA-256 hash lock',
            source: `# The supplied preimage must hash to the expected digest.
'abc'
OP_SHA256
<ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad>
OP_EQUAL`
        },
        {
            name: 'Non-minimal push (hex)',
            format: 'hex',
            source: `4c03616263
82
53
9d
75
51`
        }
    ],
    'Loops & functions': [
        {
            name: 'Count up in a loop',
            source: `# Leibniz (2026-May). Start at 1 and repeat until the counter reaches 5.
OP_1
OP_BEGIN
OP_1ADD
OP_DUP
OP_5
OP_NUMEQUAL
OP_UNTIL
OP_5
OP_NUMEQUAL`
        },
        {
            name: 'Call a function twice',
            source: `# Leibniz (2026-May). Define function 1 as OP_DUP OP_ADD.
<7693>
OP_1
OP_DEFINE
# Each OP_INVOKE runs the function in one debugger step.
OP_3
OP_1
OP_INVOKE
OP_1
OP_INVOKE
OP_12
OP_NUMEQUAL`
        }
    ],
    'Payment scripts': [
        {
            name: 'P2PKH signature verification',
            transaction: exampleTransaction('6b48' + p2pkhSignature + '21' + p2pkhPublicKey),
            spentValue: '10000',
            source: `# The example spends a synthetic 10,000-sat output.
# Push the unlocking signature (SIGHASH_ALL | FORKID) and public key.
<${p2pkhSignature}>
<${p2pkhPublicKey}>
# Start the signed bytecode here so the setup pushes are outside the digest.
OP_CODESEPARATOR
# P2PKH locking bytecode
OP_DUP
OP_HASH160
<751e76e8199196d454941c45d1b3a323f1433bd6>
OP_EQUALVERIFY
OP_CHECKSIG`
        },
        {
            name: 'P2SH20 redeem-script hash',
            source: `# Supply the redeem bytecode (OP_2 OP_3 OP_ADD OP_5 OP_EQUAL).
<5253935587>
# P2SH20 locking bytecode checks its HASH160 commitment.
OP_HASH160
<4254e2a76ec94641c2d3e4b5528bbb30a350838c>
OP_EQUAL
# A full spend evaluates the redeem script after this check.`
        },
        {
            name: 'P2SH32 redeem-script hash',
            source: `# Descartes (2023-May). Supply the same redeem bytecode as in P2SH20.
<5253935587>
# P2SH32 uses a 32-byte commitment made with double SHA-256.
OP_HASH256
<d829a3423eaf9e9b77145db51fa56d74c390a15bfa5f4923f2ad13c7e9ef4f82>
OP_EQUAL
# A full spend evaluates the redeem script after this check.`
        },
        {
            name: 'P2S direct payment condition',
            transaction: exampleTransaction(),
            source: `# Leibniz (2026-May). P2S places the contract directly in the output script.
# This contract requires the spending transaction to pay 1,000 satoshis in output 0.
OP_0
OP_OUTPUTVALUE
1000
OP_NUMEQUAL`
        }
    ],
    'Large integers': [
        {
            name: 'Add past 64 bits',
            source: `# Galois (2025-May). These pushes encode Script Numbers in little-endian.
# Verify that 2^64 + 1 is 18,446,744,073,709,551,617.
<000000000000000001>
OP_1ADD
<010000000000000001>
OP_NUMEQUAL`
        },
        {
            name: 'Multiply to 2^80',
            source: `# Galois (2025-May). Multiply 2^40 by itself and compare with 2^80.
<000000000001>
OP_DUP
OP_MUL
<0000000000000000000001>
OP_NUMEQUAL`
        }
    ],
    'Native introspection': [
        {
            name: 'Inspect transaction fields',
            transaction: exampleTransaction(),
            source: `# Gauss (2022-May). This transaction has version 2, two inputs and locktime 42.
OP_TXVERSION
OP_2
OP_NUMEQUALVERIFY
OP_TXINPUTCOUNT
OP_2
OP_NUMEQUALVERIFY
OP_TXLOCKTIME
42
OP_NUMEQUAL`
        },
        {
            name: 'Inspect inputs and outputs',
            transaction: exampleTransaction(),
            source: `# Gauss (2022-May). Input 1 spends output index 3 of an earlier transaction.
OP_1
OP_OUTPOINTINDEX
OP_3
OP_NUMEQUALVERIFY
# Output 0 of the current transaction pays 1,000 satoshis.
OP_0
OP_OUTPUTVALUE
1000
OP_NUMEQUALVERIFY
# Its locking bytecode is OP_1 (hex 51). Use an explicit byte push.
OP_0
OP_OUTPUTBYTECODE
<51>
OP_EQUAL`
        }
    ],
    'VM limits': [
        {
            name: 'Compare hash costs',
            transaction: exampleTransaction(),
            source: `# Galois (2025-May). Step through one SHA-256 and one double SHA-256.
# Watch Hash iterations increase by 1 and then by 2.
'abc'
OP_DUP
OP_SHA256
OP_DROP
OP_HASH256
<4f8b42c22dd3729b519ba6f68d2da7cc5b2d606d05daed5ad5128cc03e6c6358>
OP_EQUAL`
        },
        {
            name: 'Exceed the hash budget',
            transaction: exampleTransaction(),
            source: `# Leibniz (2026-May). Build a 1,024-byte item from a 64-byte seed.
<${'a5'.repeat(64)}>
OP_DUP
OP_CAT
OP_DUP
OP_CAT
OP_DUP
OP_CAT
OP_DUP
OP_CAT
# Keep the loop counter on the alternate stack. Each hash adds 18 iterations.
10
OP_TOALTSTACK
OP_BEGIN
OP_DUP
OP_HASH256
OP_DROP
OP_FROMALTSTACK
OP_1SUB
OP_DUP
OP_TOALTSTACK
OP_NOT
OP_UNTIL
OP_FROMALTSTACK
OP_DROP
OP_DROP
OP_1`
        }
    ],
    'False results & errors': [
        {
            name: 'Finish with false',
            source: `# EQUAL pushes false because 2 and 3 differ.
OP_2
OP_3
OP_EQUAL`
        },
        {
            name: 'Fail a verification',
            source: `# EQUALVERIFY stops execution, so OP_1 is never reached.
OP_2
OP_3
OP_EQUALVERIFY
OP_1`
        },
        {
            name: 'Trigger a stack underflow',
            source: `# ADD requires two stack items, but only one is available.
OP_1
OP_ADD`
        }
    ]
};

function createScriptExamples(trigger, onSelect) {
    const dialog = document.getElementById('script-examples-picker');
    const list = document.getElementById('script-examples-list');
    for (const [index, [label, examples]] of Object.entries(scriptExamples).entries()) {
        const group = document.createElement('section');
        const heading = document.createElement('h3');
        heading.id = 'script-examples-group-' + index;
        heading.textContent = label;
        group.setAttribute('aria-labelledby', heading.id);
        group.append(heading);
        for (const example of examples) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = example.name;
            button.addEventListener('click', () => {
                dialog.close();
                onSelect(example);
            });
            group.append(button);
        }
        list.append(group);
    }

    trigger.addEventListener('click', () => {
        dialog.showModal();
        list.scrollTop = 0;
        list.querySelector('button').focus({preventScroll: true});
    });
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const {left, right, top, bottom} = dialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
}
