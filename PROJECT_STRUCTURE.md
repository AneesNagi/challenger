# Challenger - Complete Project Structure

```
challenger/
├── .env.local                    # Environment variables
├── .env.example                  # Example env file
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── components.json               # shadcn/ui config
├── README.md
│
├── app/                          # Next.js 15 App Router
│   ├── layout.tsx               # Root layout with WalletConnect
│   ├── page.tsx                 # Home feed (TikTok-style)
│   ├── globals.css              # Global styles + gradients
│   ├── api/
│   │   ├── route.ts
│   │   ├── twitter/
│   │   │   ├── webhook/route.ts # X bot webhook handler
│   │   │   ├── parse/route.ts   # Tweet parsing logic
│   │   │   └── reply/route.ts   # Generate challenge card reply
│   │   ├── challenges/
│   │   │   ├── create/route.ts  # Create challenge
│   │   │   ├── accept/route.ts  # Accept challenge
│   │   │   └── [id]/route.ts    # Get challenge details
│   │   ├── polymarket/
│   │   │   ├── search/route.ts  # Search Polymarket markets
│   │   │   └── resolve/route.ts # Check resolution
│   │   ├── azuro/
│   │   │   ├── conditions/route.ts
│   │   │   └── resolve/route.ts
│   │   └── settlement/
│   │       └── check/route.ts   # Settlement listener
│   │
│   ├── challenge/
│   │   ├── create/page.tsx      # Challenge creation (3 taps)
│   │   ├── [id]/page.tsx        # Challenge detail view
│   │   └── accept/[id]/page.tsx # Accept flow (one tap)
│   │
│   ├── profile/
│   │   └── [address]/page.tsx   # User profile with stats
│   │
│   └── x/
│       └── [id]/page.tsx        # X mini-app embed view
│
├── components/
│   ├── ui/                      # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── slider.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   │
│   ├── challenge/
│   │   ├── ChallengeCard.tsx    # Challenge card component
│   │   ├── ChallengeFeed.tsx    # Vertical scroll feed
│   │   ├── CreateForm.tsx       # Creation form
│   │   ├── AcceptButtons.tsx    # YES/NO animated buttons
│   │   └── ResolutionBox.tsx    # Yellow resolution criteria box
│   │
│   ├── wallet/
│   │   ├── WalletConnect.tsx    # WalletConnect v2 wrapper
│   │   └── WalletButton.tsx
│   │
│   ├── twitter/
│   │   ├── TweetCard.tsx        # Challenge card for X
│   │   └── ShareButton.tsx
│   │
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts            # Supabase client
│   │   ├── server.ts            # Server-side client
│   │   └── schema.sql           # Database schema
│   │
│   ├── contracts/
│   │   ├── abis/
│   │   │   ├── Escrow.json
│   │   │   ├── Challenge.json
│   │   │   └── Azuro.json
│   │   ├── addresses.ts         # Contract addresses (Base/Polygon)
│   │   └── hooks.ts             # Wagmi hooks
│   │
│   ├── polymarket/
│   │   ├── client.ts            # Polymarket API client
│   │   ├── subgraph.ts          # Subgraph queries
│   │   └── types.ts
│   │
│   ├── azuro/
│   │   ├── client.ts            # Azuro SDK
│   │   ├── subgraph.ts
│   │   └── types.ts
│   │
│   ├── chainlink/
│   │   └── feeds.ts             # Chainlink feed addresses
│   │
│   ├── twitter/
│   │   ├── client.ts            # Twitter API v2 client
│   │   ├── parser.ts            # Parse challenge tweets
│   │   └── card-generator.ts    # Generate challenge card image
│   │
│   ├── settlement/
│   │   ├── listener.ts          # Settlement listener
│   │   └── resolver.ts          # Resolution logic
│   │
│   └── utils/
│       ├── cn.ts                # Class name utility
│       ├── format.ts            # Formatting utilities
│       └── constants.ts         # App constants
│
├── contracts/                   # Solidity smart contracts
│   ├── contracts/
│   │   ├── ChallengeEscrow.sol  # Main escrow contract
│   │   ├── ChallengeFactory.sol # Factory for challenges
│   │   └── interfaces/
│   │       ├── IAzuro.sol
│   │       └── IOracle.sol
│   ├── scripts/
│   │   ├── deploy.ts            # Deployment script
│   │   └── verify.ts
│   ├── hardhat.config.ts
│   └── package.json
│
├── public/
│   ├── images/
│   └── icons/
│
└── types/
    ├── challenge.ts
    ├── user.ts
    └── index.ts
```

