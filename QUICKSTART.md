# Challenger - Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
cd contracts && npm install && cd ..
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in:

**Required:**
- `NEXT_PUBLIC_SUPABASE_URL` - Get from Supabase dashboard
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Get from Supabase dashboard
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - Get from [WalletConnect Cloud](https://cloud.walletconnect.com)

**Twitter/X Bot:**
- `TWITTER_API_KEY` - Twitter API v2 credentials
- `TWITTER_API_SECRET`
- `TWITTER_ACCESS_TOKEN`
- `TWITTER_ACCESS_TOKEN_SECRET`
- `TWITTER_BEARER_TOKEN`
- `TWITTER_WEBHOOK_SECRET` - For webhook verification

**Blockchain (after deployment):**
- `NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS`
- `NEXT_PUBLIC_CHALLENGE_FACTORY_ADDRESS`

### 3. Set Up Supabase

1. Create a new Supabase project
2. Go to SQL Editor
3. Run the schema from `lib/supabase/schema.sql`
4. Copy your project URL and anon key to `.env.local`

### 4. Set Up Twitter Webhook

1. Register your webhook URL with Twitter API v2
2. Webhook endpoint: `https://your-domain.com/api/twitter/webhook`
3. Set up webhook secret for verification

### 5. Deploy Smart Contracts

```bash
cd contracts
# Set PRIVATE_KEY and RPC URLs in .env
npm run deploy:base  # Deploy to Base
# or
npm run deploy:polygon  # Deploy to Polygon
```

Copy the deployed contract addresses to `.env.local`

### 6. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## 📁 Key Files

- **X Bot**: `app/api/twitter/webhook/route.ts`
- **Challenge Creation**: `app/challenge/create/page.tsx`
- **Accept Flow**: `app/challenge/accept/[id]/page.tsx`
- **Smart Contract**: `contracts/contracts/ChallengeEscrow.sol`
- **Database Schema**: `lib/supabase/schema.sql`

## 🔧 Next Steps

1. **Complete Supabase Integration**: Replace TODO comments in API routes with actual database calls
2. **Deploy Contracts**: Deploy to Base mainnet and update addresses
3. **Set Up Settlement Listener**: Configure cron job or webhook to check resolutions
4. **Add Profile Pages**: Build user profile with stats
5. **Build Live Feed**: Implement TikTok-style vertical scroll feed
6. **Add Notifications**: Push notifications on challenge events

## 🐛 Troubleshooting

- **Canvas errors**: Make sure `canvas` package is installed (may need system dependencies)
- **WalletConnect errors**: Verify project ID is correct
- **Twitter webhook**: Check webhook secret matches
- **Contract deployment**: Ensure you have enough gas on Base/Polygon

## 📚 Documentation

- [Next.js 15 Docs](https://nextjs.org/docs)
- [RainbowKit Docs](https://rainbowkit.com)
- [Supabase Docs](https://supabase.com/docs)
- [Twitter API v2 Docs](https://developer.twitter.com/en/docs/twitter-api)

