"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatTimeAgo } from "@/lib/utils/format"
import { ConnectButton } from "@rainbow-me/rainbowkit"
import { CheckCircle, XCircle, Clock } from "lucide-react"
import type { Challenge } from "@/types"

/**
 * X Mini-App Page
 * Optimized for embedding in X/Twitter
 */
export default function XMiniAppPage() {
  const params = useParams()
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedSide, setSelectedSide] = useState<"yes" | "no" | null>(null)

  useEffect(() => {
    // TODO: Fetch challenge from API
    // For now, use mock data
    setChallenge({
      id: params.id as string,
      creatorAddress: "0x123...",
      creatorUsername: "@alice",
      title: "SOL hits $1000 by Christmas",
      stakeAmount: 500,
      creatorSide: "yes",
      status: "pending",
      oracleType: "polymarket",
      resolutionCriteria: "SOL price ≥ $1000 on Dec 25, 2024",
      expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    setLoading(false)
  }, [params.id])

  const handleAccept = async () => {
    // TODO: Implement accept logic
    alert("Accept challenge functionality - coming soon!")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 flex items-center justify-center p-4">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading challenge...</p>
        </div>
      </div>
    )
  }

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 flex items-center justify-center p-4">
        <Card className="glass border-white/20 max-w-md w-full">
          <CardContent className="p-6 text-center">
            <p className="text-white text-lg">Challenge not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 p-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Challenger</h1>
          <ConnectButton />
        </div>

        {/* Challenge Card */}
        <Card className="glass border-white/20 shadow-2xl mb-4">
          <CardHeader>
            <CardTitle className="text-2xl text-white mb-2">
              {challenge.title}
            </CardTitle>
            <p className="text-white/70 text-sm">
              by {challenge.creatorUsername || formatAddress(challenge.creatorAddress)}
            </p>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Resolution Criteria */}
            <div className="bg-yellow-400/30 border-2 border-yellow-400 rounded-lg p-3">
              <p className="text-xs font-semibold text-yellow-900 mb-1">
                Resolution Criteria
              </p>
              <p className="text-white font-medium text-sm">
                {challenge.resolutionCriteria}
              </p>
            </div>

            {/* Stake */}
            <div className="text-center">
              <p className="text-white/70 text-sm mb-1">Stake Amount</p>
              <p className="text-3xl font-bold text-white">
                {formatCurrency(challenge.stakeAmount)}
              </p>
            </div>

            {/* Creator's Side */}
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/70 text-sm mb-2">Creator bet</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-white font-semibold uppercase text-lg">
                  {challenge.creatorSide}
                </span>
              </div>
            </div>

            {/* Side Selection */}
            {challenge.status === "pending" && (
              <div>
                <p className="text-white/90 font-medium mb-3 text-center">
                  Choose your side
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={selectedSide === "yes" ? "gradient" : "outline"}
                    onClick={() => setSelectedSide("yes")}
                    className="h-20 text-xl font-bold border-2 border-white/20"
                  >
                    <CheckCircle className="w-6 h-6 mr-2" />
                    YES
                  </Button>
                  <Button
                    variant={selectedSide === "no" ? "gradient" : "outline"}
                    onClick={() => setSelectedSide("no")}
                    className="h-20 text-xl font-bold border-2 border-white/20"
                  >
                    <XCircle className="w-6 h-6 mr-2" />
                    NO
                  </Button>
                </div>
              </div>
            )}

            {/* Expiry */}
            <div className="flex items-center justify-center gap-2 text-white/60 text-sm">
              <Clock className="w-4 h-4" />
              <span>Expires {formatTimeAgo(challenge.expiresAt)}</span>
            </div>

            {/* Accept Button */}
            {challenge.status === "pending" && (
              <Button
                onClick={handleAccept}
                disabled={!selectedSide}
                className="w-full h-12 text-lg bg-gradient-viral"
              >
                {selectedSide ? "Accept Challenge" : "Select a Side"}
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-white/60 text-xs">
          Powered by Challenger • Built on Base
        </p>
      </div>
    </div>
  )
}

function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}


