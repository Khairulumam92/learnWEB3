# Learn WEB3 - Aplikasi Pembelajaran WEB3

Aplikasi WEB3 pembelajaran yang komprehensif dengan fitur wallet connection, transactions, dan NFT viewer. Dibangun dengan Next.js 14, TypeScript, Tailwind CSS, dan ethers.js.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📋 Prerequisites

- Node.js 18+
- MetaMask extension
- Mumbai Testnet configured di MetaMask
- Testnet MATIC (dapat dari faucet)

## ✨ Fitur

- ✅ Wallet Connection dengan MetaMask
- ✅ Balance Display & Refresh
- ✅ Send Transactions
- ✅ NFT Gallery
- ✅ Network Auto-switch
- ✅ Modern UI dengan Dark Mode
- ✅ Responsive Design

## 📚 Dokumentasi

Lihat folder `docs/` untuk dokumentasi lengkap:

- **[SETUP.md](docs/SETUP.md)** - Panduan setup detail
- **[FEATURES.md](docs/FEATURES.md)** - Dokumentasi fitur
- **[TUTORIAL.md](docs/TUTORIAL.md)** - Tutorial pembelajaran WEB3
- **[API.md](docs/API.md)** - Dokumentasi hooks & utilities

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: ethers.js v6
- **Network**: Polygon Mumbai Testnet

## 🌐 Mumbai Testnet

- **Chain ID**: 80001
- **RPC URL**: https://rpc-mumbai.maticvigil.com
- **Explorer**: https://mumbai.polygonscan.com
- **Faucet**: https://faucet.polygon.technology

## 📝 Environment Variables

Copy `.env.example` ke `.env.local` dan isi jika diperlukan:

```env
NEXT_PUBLIC_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
NEXT_PUBLIC_CHAIN_ID=80001
NEXT_PUBLIC_ALCHEMY_API_KEY=your_key_here
NEXT_PUBLIC_BLOCK_EXPLORER=https://mumbai.polygonscan.com
```

## 🔒 Security Notes

⚠️ **IMPORTANT**: 
- Jangan kirim real funds ke testnet addresses
- Jangan share private keys atau seed phrases
- Selalu verifikasi address sebelum transaksi
- Gunakan testnet untuk pembelajaran

## 📄 License

MIT License - Free to use for learning purposes

## 🙏 Acknowledgments

- Polygon Network untuk testnet
- MetaMask untuk wallet integration
- Next.js team untuk framework yang luar biasa

---

**Happy Learning WEB3! 🚀**

