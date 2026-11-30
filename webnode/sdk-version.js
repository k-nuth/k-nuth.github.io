window.KNUTH_SDK_RELEASE = {"name": "@knuth/js-wasm", "version": "4.2.0", "coreVersion": "1.8.1", "coreCommit": "3f778d5e0261ee24142f4e2b81ee0439e1127b3f", "emscriptenVersion": "6.0.13"};
for (const [selector, value] of [['[data-sdk-version]', window.KNUTH_SDK_RELEASE.version], ['[data-core-version]', window.KNUTH_SDK_RELEASE.coreVersion]]) {
    for (const element of document.querySelectorAll(selector)) element.textContent = value;
}
