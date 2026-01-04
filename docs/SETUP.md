# Setup Guide - Learn WEB3

Panduan lengkap untuk setup dan menjalankan aplikasi Learn WEB3.

## Step 1: Install Prerequisites

### Node.js & npm
1. Download Node.js dari [nodejs.org](https://nodejs.org/)
2. Install versi LTS (18.x atau lebih baru)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### MetaMask Extension
1. Install MetaMask untuk browser:
   - Chrome: [Chrome Web Store](https://chrome.google.com/webstore/detail/metamask)
   - Firefox: [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/ether-metamask)
   - Brave: Built-in atau install extension

2. Setup MetaMask wallet:
   - Create new wallet atau import existing
   - Simpan seed phrase dengan aman
   - Buat password untuk MetaMask

## Step 2: Configure Mumbai Testnet

1. **Buka MetaMask** dan klik network dropdown (top)

2. **Klik "Add Network"** atau "Add a network manually"

3. **Isi detail network**:
   - Network Name: `Mumbai Testnet`
   - RPC URL: `https://rpc-mumbai.maticvigil.com`
   - Chain ID: `80001`
   - Currency Symbol: `MATIC`
   - Block Explorer URL: `https://mumbai.polygonscan.com`

4. **Save** dan switch ke Mumbai Testnet

## Step 3: Get Testnet MATIC

1. **Polygon Faucet** (Recommended):
   - Kunjungi [faucet.polygon.technology](https://faucet.polygon.technology/)
   - Pilih Mumbai network
   - Masukkan wallet address
   - Request MATIC (bisa request setiap 24 jam)

2. **Alchemy Faucet**:
   - Kunjungi [alchemy.com/faucets/polygon-mumbai](https://www.alchemy.com/faucets/polygon-mumbai)
   - Connect wallet atau masukkan address
   - Request testnet MATIC

3. **Verify Balance**:
   - Buka MetaMask
   - Pastikan network = Mumbai
   - Cek balance MATIC (minimal 0.01 MATIC untuk testing)

## Step 4: Setup Project

1. **Clone atau extract project files**

2. **Install dependencies**:
   ```bash
   cd learnWEB3
   npm install
   ```

3. **Setup environment variables**:
   ```bash
   # Copy example file
   cp .env.example .env.local
   
   # Edit .env.local (opsional)
   # NEXT_PUBLIC_ALCHEMY_API_KEY=your_key_here
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Open browser**:
   - Navigate ke `http://localhost:3000`

## Step 5: Connect Wallet

1. **Click "Connect Wallet"** button di aplikasi

2. **Approve connection** di MetaMask popup

3. **Approve network switch** jika diperlukan (auto-prompt ke Mumbai)

4. **Verify connection**:
   - Address ditampilkan di Wallet Info
   - Balance MATIC terlihat
   - Network indicator menunjukkan "Mumbai Testnet ✓"

## Troubleshooting

### MetaMask tidak terdeteksi
- Pastikan extension sudah terinstall dan aktif
- Refresh browser page
- Restart browser jika perlu

### Network tidak sesuai
- Klik "Switch Network" button
- Approve di MetaMask popup
- Refresh page setelah switch

### Transaction gagal
- Pastikan balance cukup (include gas fees)
- Pastikan address tujuan valid
- Check network = Mumbai Testnet
- Cek console untuk error details

### NFT tidak muncul
- NFT mungkin tidak ada di wallet tersebut
- Pastikan menggunakan address yang benar
- Cek API rate limits jika menggunakan external API

### Build errors
- Delete `node_modules` dan `.next` folder
- Run `npm install` lagi
- Check Node.js version (18+)

## Next Steps

Setelah setup berhasil:
1. Read [FEATURES.md](./FEATURES.md) untuk memahami fitur
2. Follow [TUTORIAL.md](./TUTORIAL.md) untuk belajar WEB3 concepts
3. Explore code di `src/` folder
4. Customize sesuai kebutuhan!

## Support

Jika mengalami masalah:
1. Check browser console untuk errors
2. Verify MetaMask configuration
3. Ensure testnet MATIC cukup
4. Read documentation files

Happy Learning! 🚀

