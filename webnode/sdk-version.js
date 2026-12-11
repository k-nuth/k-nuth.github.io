window.KNUTH_SDK_RELEASE = {"name": "@knuth/js-wasm", "version": "4.5.0", "coreVersion": "1.11.0", "coreCommit": "5af8c1da23a5271cd8955a391cf3407dce41e4ce", "emscriptenVersion": "6.0.13"};
for (const [selector, value] of [['[data-sdk-version]', window.KNUTH_SDK_RELEASE.version], ['[data-core-version]', window.KNUTH_SDK_RELEASE.coreVersion]]) {
    for (const element of document.querySelectorAll(selector)) element.textContent = value;
}
