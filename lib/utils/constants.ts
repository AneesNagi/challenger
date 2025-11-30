export const APP_CONFIG = {
  name: "Challenger",
  description: "Polymarket, but personal",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  xBotHandle: process.env.NEXT_PUBLIC_X_BOT_HANDLE || "@challengerbot",
  challengeExpiryHours: 24,
  minStake: 10,
  maxStake: 10000,
  defaultStake: 100,
} as const

export const CHAINS = {
  base: {
    id: 84532, // Base Sepolia Testnet
    name: "Base Sepolia",
    rpc: process.env.NEXT_PUBLIC_BASE_RPC_URL || "https://sepolia.base.org",
  },
  polygon: {
    id: 80002, // Polygon Amoy Testnet
    name: "Polygon Amoy",
    rpc: process.env.NEXT_PUBLIC_POLYGON_RPC_URL || "https://rpc-amoy.polygon.technology",
  },
} as const

export const CONTRACT_ADDRESSES = {
  escrow: process.env.NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS || "",
  factory: process.env.NEXT_PUBLIC_CHALLENGE_FACTORY_ADDRESS || "",
} as const

