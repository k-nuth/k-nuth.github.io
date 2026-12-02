window.KNUTH_SDK_RELEASE = {"name": "@knuth/js-wasm", "version": "4.3.0", "coreVersion": "1.9.0", "coreCommit": "ff4507afd4cb8812239b4a08b7b8c62be8134f3a", "emscriptenVersion": "6.0.13"};
for (const [selector, value] of [['[data-sdk-version]', window.KNUTH_SDK_RELEASE.version], ['[data-core-version]', window.KNUTH_SDK_RELEASE.coreVersion]]) {
    for (const element of document.querySelectorAll(selector)) element.textContent = value;
}
