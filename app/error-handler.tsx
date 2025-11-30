"use client"

import { useEffect } from "react"

/**
 * Global error handler to catch and suppress expected errors
 */
export function ErrorHandler() {
  useEffect(() => {
    // Suppress "Failed to fetch" errors from wallet extensions
    const originalError = console.error
    console.error = (...args: any[]) => {
      const errorString = args.join(" ")
      // Suppress common wallet extension fetch errors
      if (
        errorString.includes("Failed to fetch") &&
        (errorString.includes("chrome-extension") || errorString.includes("injected.js"))
      ) {
        // Silently ignore wallet extension fetch errors
        return
      }
      originalError.apply(console, args)
    }

    // Handle unhandled promise rejections
    const handleRejection = (event: PromiseRejectionEvent) => {
      const error = event.reason
      if (
        error?.message?.includes("Failed to fetch") ||
        error?.message?.includes("NetworkError")
      ) {
        // Suppress network errors from extensions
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

