// The browser connects directly to these public P2P/WSS peers.
window.KTH_BROWSER_CONFIG = {
    network: 'mainnet',
    networkRevision: 'mainnet-2026-12-02',
    networks: {
        mainnet: { peer: 'wss://mainnet.kth.cash/p2p' },
        chipnet: { peer: 'wss://chipnet.kth.cash/p2p' }
    },
    discovery: { enabled: true, allowPrivate: false }
};
