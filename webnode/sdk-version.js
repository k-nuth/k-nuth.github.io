window.KNUTH_SDK_RELEASE = {"name": "@knuth/js-wasm", "version": "4.4.0", "coreVersion": "1.10.0", "coreCommit": "521479153db13f1f1a2c038e8092a289e3180458", "emscriptenVersion": "6.0.13"};
for (const [selector, value] of [['[data-sdk-version]', window.KNUTH_SDK_RELEASE.version], ['[data-core-version]', window.KNUTH_SDK_RELEASE.coreVersion]]) {
    for (const element of document.querySelectorAll(selector)) element.textContent = value;
}
