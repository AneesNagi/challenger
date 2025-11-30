import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { defineChain } from "viem"

// Define Base Sepolia testnet
const baseSepolia = defineChain({
  id: 84532,
  name: "Base Sepolia",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: {
      http: ["https://sepolia.base.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "BaseScan",
      url: "https://sepolia-explorer.base.org",
    },
  },
  testnet: true,
})

// Define Polygon Amoy testnet
const polygonAmoy = defineChain({
  id: 80002,
  name: "Polygon Amoy",
  nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
  rpcUrls: {
    default: {
      http: ["https://rpc-amoy.polygon.technology"],
    },
  },
  blockExplorers: {
    default: {
      name: "PolygonScan",
      url: "https://amoy.polygonscan.com",
    },
  },
  testnet: true,
})

// Use a valid demo project ID format (32 hex characters)
// For development without WalletConnect, we'll disable it if no project ID is set
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || ""

// Use testnets for development
const chains = [baseSepolia, polygonAmoy] as const

// Only configure WalletConnect if project ID is provided
export const config = getDefaultConfig({
  appName: "Challenger",
  projectId: projectId || "00000000000000000000000000000000", // Required but won't work without real ID
  chains,
  ssr: true,
})

// Export chains for use in components
export { chains }

