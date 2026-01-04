export const MUMBAI_NETWORK = {
  chainId: `0x${(80001).toString(16)}`, // 0x13881 in hex
  chainName: 'Mumbai Testnet',
  nativeCurrency: {
    name: 'MATIC',
    symbol: 'MATIC',
    decimals: 18,
  },
  rpcUrls: ['https://rpc-mumbai.maticvigil.com'],
  blockExplorerUrls: ['https://mumbai.polygonscan.com'],
};

export const REQUIRED_CHAIN_ID = parseInt(
  process.env.NEXT_PUBLIC_CHAIN_ID || '80001',
  10
);

export const BLOCK_EXPLORER_URL =
  process.env.NEXT_PUBLIC_BLOCK_EXPLORER ||
  'https://mumbai.polygonscan.com';

