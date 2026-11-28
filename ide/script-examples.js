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
