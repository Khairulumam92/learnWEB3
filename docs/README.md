# Learn WEB3 - Aplikasi Pembelajaran WEB3

Aplikasi WEB3 pembelajaran yang komprehensif dengan fitur wallet connection, transactions, dan NFT viewer. Dibangun dengan Next.js 14, TypeScript, Tailwind CSS, dan ethers.js.

## 🚀 Fitur Utama

- **Wallet Connection**: Terhubung dengan MetaMask wallet
- **Balance Display**: Tampilkan balance MATIC secara real-time
- **Send Transaction**: Kirim MATIC ke address lain
- **NFT Gallery**: Lihat NFT yang dimiliki di wallet
- **Network Switching**: Auto-detect dan switch ke Mumbai Testnet
- **Modern UI**: Desain modern dengan dark mode support
- **Responsive Design**: Optimal di semua device

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: ethers.js v6
- **Wallet**: MetaMask
- **Network**: Polygon Mumbai Testnet

## 📋 Prerequisites

- Node.js 18+ dan npm/yarn
- MetaMask extension terinstall di browser
- MetaMask account dengan Mumbai Testnet configured
- Testnet MATIC (dapat dari faucet)

## 🔧 Setup

1. **Clone repository atau extract files**

2. **Install dependencies**:
   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Setup environment variables**:
   - Copy `.env.example` menjadi `.env.local`
   - Isi API key jika diperlukan (opsional untuk NFT features)

4. **Run development server**:
   ```bash
   npm run dev
   # atau
   yarn dev
   ```

5. **Buka browser**:
   - Navigate ke `http://localhost:3000`

## 📚 Dokumentasi

- [SETUP.md](./SETUP.md) - Panduan setup detail
- [FEATURES.md](./FEATURES.md) - Dokumentasi fitur
- [TUTORIAL.md](./TUTORIAL.md) - Tutorial pembelajaran
- [API.md](./API.md) - Dokumentasi hooks & utilities

## 🎯 Quick Start

1. Install MetaMask extension
2. Buat atau import wallet
3. Tambahkan Mumbai Testnet ke MetaMask
4. Dapatkan testnet MATIC dari faucet
5. Connect wallet di aplikasi
6. Explore fitur-fitur yang tersedia!

## 🌐 Mumbai Testnet Configuration

- **Network Name**: Mumbai Testnet
- **RPC URL**: https://rpc-mumbai.maticvigil.com
- **Chain ID**: 80001
- **Currency Symbol**: MATIC
- **Block Explorer**: https://mumbai.polygonscan.com

## 📝 Scripts

- `npm run dev` - Run development server
- `npm run build` - Build production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔒 Security Notes

- **JANGAN** kirim real funds ke testnet addresses
- Jangan share private keys atau seed phrases
- Selalu verifikasi address sebelum transaksi
- Gunakan testnet untuk pembelajaran

## 🤝 Contributing

Proyek ini dibuat untuk pembelajaran. Feel free to fork dan modifikasi sesuai kebutuhan!

## 📄 License

MIT License - Free to use for learning purposes

## 🙏 Acknowledgments

- Polygon Network untuk testnet
- MetaMask untuk wallet integration
- Next.js team untuk framework yang luar biasa

