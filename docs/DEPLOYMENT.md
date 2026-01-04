# Deployment Guide

Panduan deploy aplikasi Learn WEB3 ke production.

## Platform Options

### 1. Vercel (Recommended)

Vercel adalah platform optimal untuk Next.js applications.

#### Setup via Vercel Dashboard

1. **Push code ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import ke Vercel**:
   - Login ke [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import GitHub repository
   - Configure project settings

3. **Environment Variables**:
   - Add di Vercel dashboard → Settings → Environment Variables
   - Set variables dari `.env.example`
   - Redeploy setelah add variables

4. **Deploy**:
   - Vercel akan auto-deploy pada setiap push ke main branch
   - Build command: `npm run build` (auto-detected)
   - Output directory: `.next` (auto-detected)

#### Setup via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

### 2. Netlify

#### Setup via Netlify Dashboard

1. **Push code ke GitHub** (sama seperti Vercel)

2. **Import ke Netlify**:
   - Login ke [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect GitHub repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`

3. **Environment Variables**:
   - Site settings → Environment variables
   - Add variables dari `.env.example`

4. **Next.js Plugin**:
   - Install Netlify Next.js plugin
   - Netlify akan auto-detect Next.js

#### netlify.toml (Optional)

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### 3. Other Platforms

#### Railway
- Connect GitHub repository
- Auto-detect Next.js
- Set environment variables
- Deploy

#### Render
- Connect GitHub repository
- Build command: `npm run build`
- Start command: `npm start`
- Set environment variables

#### Self-hosted (VPS)

1. **Setup server** (Ubuntu/Debian):
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2
   npm install -g pm2
   ```

2. **Clone dan build**:
   ```bash
   git clone <your-repo-url>
   cd learnWEB3
   npm install
   npm run build
   ```

3. **Run dengan PM2**:
   ```bash
   pm2 start npm --name "learn-web3" -- start
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx reverse proxy** (optional):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## Environment Variables

Set environment variables di platform deployment:

```env
NEXT_PUBLIC_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
NEXT_PUBLIC_CHAIN_ID=80001
NEXT_PUBLIC_ALCHEMY_API_KEY=your_key_here
NEXT_PUBLIC_BLOCK_EXPLORER=https://mumbai.polygonscan.com
```

**Note**: Variables dengan prefix `NEXT_PUBLIC_` akan di-expose ke client-side.

## Build Optimization

### 1. Optimize Images
- Use Next.js Image component
- Optimize images sebelum upload
- Use CDN untuk static assets

### 2. Bundle Size
- Check bundle size: `npm run build`
- Use dynamic imports untuk heavy components
- Remove unused dependencies

### 3. Performance
- Enable Next.js caching
- Use ISR (Incremental Static Regeneration) jika applicable
- Optimize API calls

## Pre-deployment Checklist

- [ ] Test semua fitur di local environment
- [ ] Verify environment variables
- [ ] Check build success (`npm run build`)
- [ ] Test di production preview
- [ ] Verify MetaMask connection works
- [ ] Test transactions di testnet
- [ ] Check responsive design
- [ ] Verify dark mode works
- [ ] Test error handling
- [ ] Update documentation jika perlu

## Post-deployment

1. **Verify deployment**:
   - Check semua pages load correctly
   - Test wallet connection
   - Verify transactions work
   - Check console untuk errors

2. **Monitor**:
   - Monitor error logs
   - Check analytics (jika ada)
   - Monitor API usage

3. **Updates**:
   - Set up auto-deployment dari main branch
   - Update environment variables jika perlu
   - Keep dependencies updated

## Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Verify all dependencies installed
- Check for TypeScript errors
- Review build logs

### Runtime Errors
- Check environment variables set correctly
- Verify API endpoints accessible
- Check browser console untuk client errors
- Review server logs

### MetaMask Connection Issues
- Verify HTTPS enabled (required untuk MetaMask)
- Check if site di-allow di MetaMask
- Clear browser cache
- Check network configuration

## Security Considerations

1. **HTTPS Required**:
   - MetaMask requires HTTPS untuk production
   - Enable SSL certificate (auto di Vercel/Netlify)

2. **Environment Variables**:
   - Jangan commit `.env.local` ke Git
   - Use secure storage untuk secrets
   - Rotate API keys regularly

3. **Content Security Policy**:
   - Configure CSP headers
   - Whitelist MetaMask domains
   - Restrict inline scripts

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add custom domain
3. Configure DNS records
4. SSL auto-provisioned

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS
4. SSL auto-provisioned

## Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      # Add deployment steps sesuai platform
```

## Performance Monitoring

- Use Vercel Analytics (built-in)
- Integrate Google Analytics
- Use Sentry untuk error tracking
- Monitor API response times

## Rollback

Jika ada issues setelah deployment:

1. **Vercel**: 
   - Go to Deployments
   - Click previous deployment
   - Click "Promote to Production"

2. **Netlify**:
   - Go to Deployments
   - Click "Publish deploy" pada previous version

Happy Deploying! 🚀

