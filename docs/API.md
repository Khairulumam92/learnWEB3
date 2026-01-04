# API Documentation

Dokumentasi hooks, utilities, dan components yang bisa digunakan.

## Web3Context

### useWeb3()

Hook utama untuk mengakses WEB3 state dan functions.

**Location**: `src/context/Web3Context.tsx`

**Usage**:
```typescript
import { useWeb3 } from '@/context/Web3Context';

function MyComponent() {
  const { wallet, connectWallet, disconnectWallet } = useWeb3();
  // ...
}
```

**Returns**:

#### wallet: WalletState
```typescript
{
  address: string | null;      // Wallet address
  balance: string;              // Balance in MATIC (formatted)
  isConnected: boolean;         // Connection status
  chainId: number | null;       // Current chain ID
  isConnecting: boolean;        // Connecting state
  error: string | null;         // Error message
}
```

#### connectWallet(): Promise<void>
Connect wallet dengan MetaMask.

```typescript
await connectWallet();
```

**Errors**: Throws error jika MetaMask tidak terdeteksi atau user reject.

#### disconnectWallet(): void
Disconnect wallet dan reset state.

```typescript
disconnectWallet();
```

#### refreshBalance(): Promise<void>
Refresh wallet balance.

```typescript
await refreshBalance();
```

#### switchNetwork(): Promise<boolean>
Switch network ke Mumbai Testnet.

```typescript
const success = await switchNetwork();
if (success) {
  // Network switched
}
```

**Returns**: `true` jika berhasil, `false` jika gagal.

#### sendTransaction(to: string, amount: string): Promise<string | null>
Send MATIC transaction.

```typescript
try {
  const txHash = await sendTransaction(
    '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    '0.1'
  );
  console.log('Transaction hash:', txHash);
} catch (error) {
  console.error('Transaction failed:', error);
}
```

**Parameters**:
- `to`: Recipient address (0x...)
- `amount`: Amount in MATIC (string, e.g., "0.1")

**Returns**: Transaction hash string atau `null` jika error.

**Errors**: Throws error jika wallet tidak connected atau transaction failed.

## Custom Hooks

### useNFT(address: string | null)

Fetch NFT data untuk wallet address.

**Location**: `src/hooks/useNFT.ts`

**Usage**:
```typescript
import { useNFT } from '@/hooks/useNFT';

function NFTComponent() {
  const { address } = useWeb3().wallet;
  const { nfts, loading, error } = useNFT(address);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      {nfts.map(nft => (
        <div key={nft.tokenId}>{nft.name}</div>
      ))}
    </div>
  );
}
```

**Parameters**:
- `address`: Wallet address atau `null`

**Returns**:
```typescript
{
  nfts: NFT[];           // Array of NFTs
  loading: boolean;      // Loading state
  error: string | null;  // Error message
}
```

**NFT Type**:
```typescript
{
  tokenId: string;
  name: string;
  description: string;
  image: string;
  collection: string;
  contractAddress: string;
}
```

## Utilities

### Web3 Utilities

**Location**: `src/utils/web3.ts`

#### getProvider(): Promise<ethers.BrowserProvider | null>
Get ethers provider instance.

```typescript
const provider = await getProvider();
if (provider) {
  const balance = await provider.getBalance(address);
}
```

#### getSigner(): Promise<ethers.JsonRpcSigner | null>
Get signer untuk transactions.

```typescript
const signer = await getSigner();
if (signer) {
  const tx = await signer.sendTransaction({...});
}
```

#### requestNetworkSwitch(): Promise<boolean>
Request network switch ke Mumbai.

```typescript
const success = await requestNetworkSwitch();
```

#### isValidAddress(address: string): boolean
Validate Ethereum address format.

```typescript
if (isValidAddress(address)) {
  // Valid address
}
```

#### parseEther(amount: string): bigint
Convert MATIC string ke Wei (bigint).

```typescript
const wei = parseEther("1.5"); // 1500000000000000000n
```

#### formatEther(amount: bigint): string
Convert Wei ke MATIC string.

```typescript
const matic = formatEther(wei); // "1.5"
```

### Formatting Utilities

**Location**: `src/utils/formatting.ts`

#### truncateAddress(address: string, start?: number, end?: number): string
Truncate address dengan ellipsis.

```typescript
truncateAddress("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb")
// "0x742d...f0bEb"
```

#### formatBalance(balance: string, decimals?: number): string
Format balance dengan decimals.

```typescript
formatBalance("1.23456789", 4) // "1.2346"
```

#### copyToClipboard(text: string): Promise<void>
Copy text ke clipboard.

```typescript
await copyToClipboard(address);
```

#### formatDate(timestamp: number): string
Format Unix timestamp ke readable date.

```typescript
formatDate(1633024800) // "10/1/2021, 12:00:00 AM"
```

### Constants

**Location**: `src/utils/constants.ts`

#### MUMBAI_NETWORK
Network configuration object untuk Mumbai Testnet.

```typescript
import { MUMBAI_NETWORK } from '@/utils/constants';
```

#### REQUIRED_CHAIN_ID
Chain ID yang diperlukan (80001).

```typescript
import { REQUIRED_CHAIN_ID } from '@/utils/constants';
```

#### BLOCK_EXPLORER_URL
Block explorer URL untuk Mumbai.

```typescript
import { BLOCK_EXPLORER_URL } from '@/utils/constants';
```

## UI Components

### Button

**Location**: `src/components/UI/Button.tsx`

```typescript
import { Button } from '@/components/UI/Button';

<Button
  variant="primary" | "secondary" | "danger" | "ghost"
  size="sm" | "md" | "lg"
  isLoading={boolean}
  onClick={() => {}}
>
  Click me
</Button>
```

**Props**:
- `variant`: Button style variant
- `size`: Button size
- `isLoading`: Show loading spinner
- Standard button props (onClick, disabled, etc.)

### Card

**Location**: `src/components/UI/Card.tsx`

```typescript
import { Card } from '@/components/UI/Card';

<Card variant="default" | "gradient">
  Content here
</Card>
```

**Props**:
- `variant`: Card style variant
- `className`: Additional CSS classes

## Type Definitions

**Location**: `src/types/web3.d.ts`

### WalletState
```typescript
interface WalletState {
  address: string | null;
  balance: string;
  isConnected: boolean;
  chainId: number | null;
  isConnecting: boolean;
  error: string | null;
}
```

### Transaction
```typescript
interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  status: 'pending' | 'success' | 'failed';
}
```

### NFT
```typescript
interface NFT {
  tokenId: string;
  name: string;
  description: string;
  image: string;
  collection: string;
  contractAddress: string;
}
```

### NetworkConfig
```typescript
interface NetworkConfig {
  chainId: number;
  chainName: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: string[];
  blockExplorerUrls: string[];
}
```

## Examples

### Example 1: Custom Wallet Component

```typescript
'use client';

import { useWeb3 } from '@/context/Web3Context';
import { Button } from '@/components/UI/Button';

export function MyWallet() {
  const { wallet, connectWallet } = useWeb3();
  
  if (!wallet.isConnected) {
    return (
      <Button onClick={connectWallet}>
        Connect
      </Button>
    );
  }
  
  return (
    <div>
      <p>Address: {wallet.address}</p>
      <p>Balance: {wallet.balance} MATIC</p>
    </div>
  );
}
```

### Example 2: Custom Transaction Hook

```typescript
import { useWeb3 } from '@/context/Web3Context';
import { useState } from 'react';

export function useSendTransaction() {
  const { sendTransaction } = useWeb3();
  const [loading, setLoading] = useState(false);
  
  const send = async (to: string, amount: string) => {
    setLoading(true);
    try {
      const hash = await sendTransaction(to, amount);
      return hash;
    } finally {
      setLoading(false);
    }
  };
  
  return { send, loading };
}
```

### Example 3: Custom NFT Display

```typescript
import { useNFT } from '@/hooks/useNFT';
import { useWeb3 } from '@/context/Web3Context';

export function MyNFTs() {
  const { wallet } = useWeb3();
  const { nfts, loading } = useNFT(wallet.address);
  
  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        nfts.map(nft => (
          <img key={nft.tokenId} src={nft.image} alt={nft.name} />
        ))
      )}
    </div>
  );
}
```

## Environment Variables

Available environment variables:

```env
NEXT_PUBLIC_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
NEXT_PUBLIC_CHAIN_ID=80001
NEXT_PUBLIC_ALCHEMY_API_KEY=your_key_here
NEXT_PUBLIC_BLOCK_EXPLORER=https://mumbai.polygonscan.com
```

Access via `process.env.NEXT_PUBLIC_*` (must prefix dengan `NEXT_PUBLIC_` untuk client-side access).

