function createScriptRules(onChange) {
    const presets = [
        {
            name: 'No rules',
            description: 'Run the editor script without selecting a network upgrade.'
        },
        {
            name: 'UAHF',
            edition: '2017-Aug',
            upgrade: 'bchUahf',
            description: 'Launched BCH with replay-protected signatures (SIGHASH_FORKID) and stricter encodings.'
        },
        {
            name: 'CW-144',
            edition: '2017-Nov · Cash Hard Fork',
            upgrade: 'bchDaaCw144',
            description: 'Replaced emergency difficulty adjustment and introduced low-S signatures and NULLFAIL.'
        },
        {
            name: 'Pythagoras',
            edition: '2018-May · Monolith',
            upgrade: 'bchPythagoras',
            description: 'Restored operations such as OP_CAT and OP_MOD, and added OP_SPLIT for splitting byte strings.'
        },
        {
            name: 'Euclid',
            edition: '2018-Nov · Magnetic Anomaly',
            upgrade: 'bchEuclid',
            description: 'Added OP_CHECKDATASIG and required push-only unlocking scripts and a clean final stack.'
        },
        {
            name: 'Pisano',
            edition: '2019-May · Great Wall',
            upgrade: 'bchPisano',
            description: 'Introduced Schnorr signatures for single-signature checks. Knuth exposes the same flags as Euclid for this preset.'
        },
        {
            name: 'Mersenne',
            edition: '2019-Nov · Graviton',
            upgrade: 'bchMersenne',
            description: 'Enabled Schnorr multisig and required minimal encodings of Script numbers and pushes.'
        },
        {
            name: 'Fermat',
            edition: '2020-May · Phonon',
            upgrade: 'bchFermat',
            description: 'Added OP_REVERSEBYTES and switched from counting signature opcodes to counting actual signature checks.'
        },
        {
            name: 'Euler',
            edition: '2020-Nov · Axion',
            upgrade: 'bchEuler',
            unchanged: true,
            description: 'Replaced CW-144 with ASERT for mining difficulty. The interpreter uses the same rules as Fermat.'
        },
        {
            name: 'Gauss',
            edition: '2022-May · Upgrade 8',
            upgrade: 'bchGauss',
            description: 'Introduced 64-bit Script integers, OP_MUL and opcodes that read transaction fields.'
        },
        {
            name: 'Descartes',
            edition: '2023-May · Upgrade 9',
            upgrade: 'bchDescartes',
            description: 'Added CashTokens, token introspection and support for 32-byte script hashes (P2SH32).'
        },
        {
            name: 'Lobachevsky',
            edition: '2024-May · Upgrade 10',
            upgrade: 'bchLobachevski',
            unchanged: true,
            description: 'ABLA adjusts the block-size limit in response to block usage. The interpreter uses the same rules as Descartes.'
        },
        {
            name: 'Galois',
            edition: '2025-May · Upgrade 11',
            upgrade: 'bchGalois',
            description: 'Added BigInt arithmetic and VM limits that account for the resources a script uses.'
        },
        {
            name: 'Leibniz',
            edition: '2026-May · Upgrade 12',
            upgrade: 'bchLeibniz',
            description: 'Added Pay to Script (P2S), bounded loops, functions and additional bitwise operations.'
        },
        {
            name: 'Cantor',
            edition: '2027-May · Upgrade 2027',
            upgrade: 'bchCantor',
            description: 'CHIP-2025-03 targets one-minute blocks. This Knuth WASM build adds no interpreter behavior for this preset.'
        }
    ].reverse();

    const trigger = document.getElementById('script-rules');
    const value = document.getElementById('script-rules-value');
    const dialog = document.getElementById('script-rules-picker');
    const form = document.getElementById('script-rules-form');
    const list = document.getElementById('script-rules-list');
    const template = document.getElementById('script-rule-option');
    let selected = presets.findIndex(preset => preset.upgrade === 'bchLeibniz');

    function label({name, edition}) {
        return edition ? name + ' · ' + edition : name;
    }

    value.textContent = label(presets[selected]);

    const options = presets.map((preset, index) => {
        const row = template.content.firstElementChild.cloneNode(true);
        const radio = row.querySelector('input');
        const heading = row.querySelector('.rules-choice-heading');
        const description = row.querySelector('.rules-choice-description');
        radio.value = index;
        heading.id = 'script-rule-name-' + index;
        description.id = 'script-rule-description-' + index;
        radio.setAttribute('aria-labelledby', heading.id);
        radio.setAttribute('aria-describedby', description.id);
        row.querySelector('.rules-choice-name').textContent = preset.name;
        row.querySelector('.rules-choice-edition').textContent = preset.edition || '';
        row.querySelector('.rules-choice-unchanged').hidden = !preset.unchanged;
        description.querySelector('.rules-choice-copy').textContent = preset.description;
        list.append(row);
        return radio;
    });

    trigger.addEventListener('click', () => {
        options[selected].checked = true;
        dialog.showModal();
        options[selected].focus();
        options[selected].closest('label').scrollIntoView({block: 'nearest'});
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        const next = Number(new FormData(form).get('preset'));
        dialog.close();
        if (next === selected) return;
        selected = next;
        value.textContent = label(presets[selected]);
        onChange();
    });
    document.getElementById('script-rules-cancel').onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const {left, right, top, bottom} = dialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });

    return upgrade => {
        if (upgrade !== undefined) {
            const index = presets.findIndex(preset => preset.upgrade === upgrade);
            if (index >= 0) {
                selected = index;
                value.textContent = label(presets[selected]);
            }
        }
        return {label: label(presets[selected]), upgrade: presets[selected].upgrade};
    };
}
