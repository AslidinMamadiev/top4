export const CONTRACT_ADDRESS = "0x5FbDB2315678afccb333f8a9c36b1d19d4a5bee5"; // Will be updated after deployment
export const CONTRACT_ABI = []; // Will be populated with actual ABI

export const NETWORK_CONFIG = {
  LOCAL: {
    name: "Localhost",
    chainId: 31337,
    rpcUrl: "http://127.0.0.1:8545",
  },
};

export const DEFAULT_NETWORK = NETWORK_CONFIG.LOCAL;
