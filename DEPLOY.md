# 🚀 Deployment Guide

## Quick Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No**
- Project name? **challenger** (or your choice)
- Directory? **./** (current directory)
- Override settings? **No**

4. **Deploy to Production**:
```bash
vercel --prod
```

### Option 2: Deploy via Vercel Dashboard

1. Go to https://vercel.com
2. Click "New Project"
3. Import your Git repository (GitHub/GitLab/Bitbucket)
4. Configure:
   - Framework Preset: **Next.js**
   - Root Directory: **./**
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Add Environment Variables (see below)
6. Click "Deploy"

## 📝 Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

### Required:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### Optional (for full functionality):
```
TWITTER_API_KEY=your_twitter_key
TWITTER_API_SECRET=your_twitter_secret
TWITTER_ACCESS_TOKEN=your_access_token
TWITTER_ACCESS_TOKEN_SECRET=your_access_token_secret
TWITTER_BEARER_TOKEN=your_bearer_token
TWITTER_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS=your_contract_address
NEXT_PUBLIC_BASE_RPC_URL=https://sepolia.base.org
```

## 🔧 Build Configuration

The app is configured for Vercel:
- ✅ Next.js 15 optimized
- ✅ Serverless functions ready
- ✅ Edge runtime compatible
- ✅ No native dependencies (canvas removed)

## 🐛 If Build Fails

1. **Check build logs** in Vercel dashboard
2. **Common issues**:
   - Missing environment variables
   - TypeScript errors (should be fixed)
   - Node version (Vercel uses Node 18+ by default)

3. **Fix TypeScript errors locally first**:
```bash
npm run build
```

## 📱 After Deployment

1. **Update X Developer Portal**:
   - Add your Vercel URL to allowed origins
   - Update webhook URL: `https://your-app.vercel.app/api/twitter/webhook`

2. **Test the mini-app**:
   - Visit: `https://your-app.vercel.app/x/challenge-123`
   - Should load in mobile view

3. **Test wallet connection**:
   - Connect wallet on Base Sepolia
   - Should work with WalletConnect

## 🔗 Custom Domain (Optional)

1. Go to Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_APP_URL` environment variable

## 📊 Monitoring

- Vercel provides built-in analytics
- Check function logs in Vercel dashboard
- Monitor errors in Vercel dashboard → Logs

## 🚨 Important Notes

- The app will work in demo mode without all env vars
- Wallet connection requires WalletConnect Project ID
- Twitter bot requires Twitter API keys
- Database features require Supabase setup
- Smart contracts need to be deployed separately

