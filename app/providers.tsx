"use client"

import { useEffect } from "react"
import { WagmiProvider } from "wagmi"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { RainbowKitProvider } from "@rainbow-me/rainbowkit"
import "@rainbow-me/rainbowkit/styles.css"
import { config } from "@/lib/wallet/config"

const queryClient = new QueryClient()

// Error handler component
function ErrorHandler() {
  useEffect(() => {
    // Suppress "Failed to fetch" errors from wallet extensions
    const originalError = console.error
    console.error = (...args: any[]) => {
      const errorString = args.join(" ")
      // Suppress common wallet extension fetch errors
      if (
        (errorString.includes("Failed to fetch") &&
          (errorString.includes("chrome-extension") || errorString.includes("injected.js"))) ||
        errorString.includes("not found on Allowlist") ||
        errorString.includes("cloud.reown.com")
      ) {
        // Silently ignore wallet extension fetch errors and WalletConnect errors
        return
      }
      originalError.apply(console, args)
    }

    // Handle unhandled promise rejections
    const handleRejection = (event: PromiseRejectionEvent) => {
      const error = event.reason
      if (
        error?.message?.includes("Failed to fetch") ||
        error?.message?.includes("NetworkError") ||
        error?.message?.includes("not found on Allowlist") ||
        error?.message?.includes("cloud.reown.com")
      ) {
        // Suppress network errors from extensions and WalletConnect
        event.preventDefault()
        return
      }
    }

    window.addEventListener("unhandledrejection", handleRejection)

    return () => {
      console.error = originalError
      window.removeEventListener("unhandledrejection", handleRejection)
    }
  }, [])

  return null
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider modalSize="compact">
          <ErrorHandler />
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

