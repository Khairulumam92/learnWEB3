# Features Documentation

Dokumentasi lengkap fitur-fitur aplikasi Learn WEB3.

## 1. Wallet Connection

### Deskripsi
Sistem untuk menghubungkan MetaMask wallet dengan aplikasi.

### File Terkait
- `src/context/Web3Context.tsx` - State management
- `src/components/Wallet/WalletConnect.tsx` - UI component
- `src/utils/web3.ts` - Web3 utilities

### Cara Kerja
1. User klik "Connect Wallet"
2. Aplikasi check MetaMask installation
3. Request account access via `eth_requestAccounts`
4. Get wallet address dan network info
5. Verify network (harus Mumbai Testnet)
6. Update global state dengan wallet info

### Error Handling
- MetaMask tidak terdeteksi → Tampilkan pesan error
- User reject connection → Reset state
- Wrong network → Tampilkan network switch prompt
- Connection lost → Auto-detect dan update

### API Used
```typescript
// Request connection
window.ethereum.request({ method: 'eth_requestAccounts' })

// Get accounts
window.ethereum.request({ method: 'eth_accounts' })

// Listen to changes
window.ethereum.on('accountsChanged', callback)
window.ethereum.on('chainChanged', callback)
```

## 2. Wallet Info & Balance

### Deskripsi
Menampilkan informasi wallet yang terhubung dan balance MATIC.

### File Terkait
- `src/components/Wallet/WalletInfo.tsx`
- `src/utils/formatting.ts`

### Features
- **Address Display**: Truncated format (0x1234...5678)
- **Copy Address**: One-click copy to clipboard
- **Balance Display**: Real-time MATIC balance
- **Refresh Balance**: Manual refresh button
- **Network Indicator**: Show current network

### Balance Update
- Auto-refresh on connection
- Manual refresh via button
- Auto-refresh setelah transaction
- Real-time via event listeners

### Formatting
```typescript
// Address: truncateAddress(address) → "0x1234...5678"
// Balance: formatBalance(balance) → "1.2345 MATIC"
```

## 3. Network Switching

### Deskripsi
Auto-detect dan prompt user untuk switch ke Mumbai Testnet.

### File Terkait
- `src/components/Wallet/NetworkSwitch.tsx`
- `src/utils/web3.ts` - `requestNetworkSwitch()`

### Flow
1. Check current chain ID setelah connect
2. Compare dengan required chain ID (80001)
3. Jika berbeda → Show warning card
4. User klik "Switch Network"
5. Call `wallet_switchEthereumChain` atau `wallet_addEthereumChain`
6. Refresh page setelah switch

### Network Config
```typescript
{
  chainId: 80001,
  chainName: 'Mumbai Testnet',
  nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
  rpcUrls: ['https://rpc-mumbai.maticvigil.com'],
  blockExplorerUrls: ['https://mumbai.polygonscan.com']
}
```

## 4. Send Transaction

### Deskripsi
Form untuk mengirim MATIC dari wallet ke address lain.

### File Terkait
- `src/components/Transaction/SendTransaction.tsx`
- `src/context/Web3Context.tsx` - `sendTransaction()`

### Features
- **To Address Input**: Validasi format address
- **Amount Input**: Number input dengan step 0.0001
- **Max Button**: Auto-fill dengan max balance
- **Gas Estimation**: Auto-calculated by MetaMask
- **Transaction Status**: Pending → Success/Error
- **Block Explorer Link**: Link ke transaction di Polygonscan

### Validation
- Address format validation (0x...)
- Amount > 0
- Amount <= balance
- Network verification

### Transaction Flow
1. Validate inputs
2. Call `sendTransaction(to, amount)`
3. Show pending state
4. Wait for confirmation
5. Get transaction hash
6. Show success dengan explorer link
7. Refresh balance

### Error Cases
- Invalid address → Toast error
- Insufficient balance → Toast error
- User reject → Catch error
- Network error → Display error message

## 5. NFT Gallery

### Deskripsi
Menampilkan NFT yang dimiliki oleh wallet address.

### File Terkait
- `src/components/NFT/NFTGallery.tsx`
- `src/components/NFT/NFTCard.tsx`
- `src/hooks/useNFT.ts`

### Features
- **Auto-fetch**: Fetch NFT saat wallet connect
- **NFT Cards**: Display dengan image, name, collection
- **Loading State**: Skeleton atau spinner
- **Empty State**: Message jika tidak ada NFT
- **Error Handling**: Display error jika fetch gagal
- **Block Explorer Link**: Link ke NFT di explorer

### NFT Data Structure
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

### API Integration
- Menggunakan OpenSea Testnet API untuk Mumbai
- Alternative: Alchemy API, Moralis API
- Fallback ke placeholder image jika error

### Display Features
- Grid layout (responsive: 1-4 columns)
- Hover effects
- Image lazy loading
- Error image fallback

## 6. UI/UX Features

### Dark Mode
- Toggle button di header
- Persist preference di localStorage
- Smooth transition
- Auto-detect system preference

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Adaptive grid layouts
- Touch-friendly buttons

### Animations
- Fade-in animations
- Slide-up transitions
- Hover effects
- Loading spinners

### Toast Notifications
- Success notifications
- Error notifications
- Info messages
- Auto-dismiss setelah 3 detik

### Loading States
- Button loading spinners
- Skeleton screens untuk NFT
- Progress indicators

## Component Architecture

### State Management
- **Web3Context**: Global wallet state
- **React Hooks**: Local component state
- **Custom Hooks**: Reusable logic (useNFT, useWallet)

### Component Hierarchy
```
App (page.tsx)
├── Header
│   ├── WalletConnect
│   └── DarkModeToggle
├── NetworkSwitch (conditional)
├── WalletInfo (conditional)
├── SendTransaction (conditional)
└── NFTGallery (conditional)
```

### Styling Approach
- Tailwind CSS utility classes
- Custom components (Button, Card)
- CSS animations
- Dark mode via class

## Best Practices

### Security
- Never expose private keys
- Validate all inputs
- Use testnet untuk development
- Verify addresses sebelum transaksi

### Error Handling
- Try-catch blocks
- User-friendly error messages
- Console logging untuk debugging
- Graceful degradation

### Performance
- Lazy loading untuk images
- Memoization untuk expensive computations
- Efficient re-renders
- Code splitting (Next.js auto)

### Code Quality
- TypeScript untuk type safety
- Consistent code style
- Reusable components
- Clear naming conventions

