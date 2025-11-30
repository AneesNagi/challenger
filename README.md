# Challenger 🎯

**Polymarket, but personal** — Challenge friends, wallets, or influencers on any prediction with real money, 100% automatic escrow + settlement.

## 🚀 Features

- **X/Twitter Bot Integration**: Create challenges via tweets, get instant challenge cards
- **Polymarket Integration**: Search and use existing Polymarket markets
- **Custom Oracles**: Azuro + Chainlink for custom price predictions
- **Automatic Escrow**: Smart contracts handle all funds securely
- **One-Tap Accept**: Accept challenges in under 10 seconds
- **Mobile-First**: Optimized for X mini-app and PWA
- **Viral Features**: Public feed, profiles, win tracking

## 🛠 Tech Stack

- **Frontend**: Next.js 15 + Tailwind CSS + shadcn/ui + TypeScript
- **Backend**: Next.js API Routes
- **Database**: Supabase Postgres
- **Auth**: WalletConnect v2 (RainbowKit)
- **Smart Contracts**: Solidity on Base + Polygon
- **Oracles**: Polymarket, Azuro, Chainlink

## 📦 Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd challenger
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Fill in your API keys and configuration
```

4. Set up Supabase:
- Create a new Supabase project
- Run the schema from `lib/supabase/schema.sql`
- Add your Supabase URL and keys to `.env.local`

5. Run the development server:
```bash
npm run dev
```

## 🔧 Configuration

### Required Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `TWITTER_API_KEY` - Twitter API v2 key
- `TWITTER_API_SECRET` - Twitter API v2 secret
- `TWITTER_ACCESS_TOKEN` - Twitter access token
- `TWITTER_ACCESS_TOKEN_SECRET` - Twitter access token secret
- `TWITTER_BEARER_TOKEN` - Twitter bearer token
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - WalletConnect project ID
- `NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS` - Deployed escrow contract address
- `NEXT_PUBLIC_CHALLENGE_FACTORY_ADDRESS` - Deployed factory contract address

## 📱 Usage

### Creating a Challenge

1. Go to `/challenge/create`
2. Search for a Polymarket market or select a price template
3. Set your stake amount and side (YES/NO)
4. Tag your opponent (@username, ENS, or wallet address)
5. Create and share!

### Accepting a Challenge

1. Click the challenge link (from X, DM, or feed)
2. Connect your wallet
3. Select your side (YES/NO)
4. Set your counter-stake
5. Accept and sign!

### X Bot Flow

Tweet: `@challengerbot I bet $500 SOL hits $1000 by Christmas, challenging @cobie`

The bot will:
- Parse your challenge
- Create the challenge
- Reply with a beautiful challenge card
- Send a DM to the opponent

## 🏗 Project Structure

See `PROJECT_STRUCTURE.md` for the complete file structure.

## 🚧 TODO

- [ ] Deploy smart contracts to Base mainnet
- [ ] Complete Supabase integration
- [ ] Implement settlement listeners
- [ ] Add profile pages
- [ ] Build live feed
- [ ] Add push notifications
- [ ] Deploy to production

## 📄 License

MIT

