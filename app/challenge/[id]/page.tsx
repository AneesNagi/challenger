"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatTimeAgo } from "@/lib/utils/format"
import { Share2, ExternalLink } from "lucide-react"
import type { Challenge } from "@/types"

export default function ChallengeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch challenge from API
    // For now, use mock data
    setChallenge({
      id: params.id as string,
      creatorAddress: "0x123...",
      creatorUsername: "@alice",
      opponentAddress: "0x456...",
      opponentUsername: "@bob",
      title: "SOL hits $1000 by Christmas",
      stakeAmount: 500,
      opponentStake: 500,
      creatorSide: "yes",
      opponentSide: "no",
      status: "active",
      oracleType: "polymarket",
      marketId: "0x123...",
      resolutionCriteria: "SOL price ≥ $1000 on Dec 25, 2024",
      expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      updatedAt: new Date(),
    })
    setLoading(false)
  }, [params.id])

  const handleShare = async () => {
    if (navigator.share && challenge) {
      try {
        await navigator.share({
          title: challenge.title,
          text: `Check out this challenge: ${challenge.title}`,
          url: window.location.href,
        })
      } catch (error) {
        // User cancelled or error occurred
        console.log("Share cancelled")
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 flex items-center justify-center">
        <div className="text-white text-xl">Loading challenge...</div>
      </div>
    )
  }

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 flex items-center justify-center">
        <div className="text-white text-xl">Challenge not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 p-4">
      <div className="max-w-3xl mx-auto">
        <Card className="glass border-white/20 shadow-2xl">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-3xl text-white mb-2">
                  {challenge.title}
                </CardTitle>
                <div className="flex items-center gap-4 text-white/70 text-sm">
                  <span>
                    {challenge.creatorUsername || formatAddress(challenge.creatorAddress)}
                  </span>
                  {challenge.opponentUsername && (
                    <>
                      <span>vs</span>
                      <span>
                        {challenge.opponentUsername || formatAddress(challenge.opponentAddress || "")}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleShare}
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Status Badge */}
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  challenge.status === "active"
                    ? "bg-green-500/20 text-green-200"
                    : challenge.status === "pending"
                    ? "bg-yellow-500/20 text-yellow-200"
                    : challenge.status === "resolved"
                    ? "bg-blue-500/20 text-blue-200"
                    : "bg-gray-500/20 text-gray-200"
                }`}
              >
                {challenge.status.toUpperCase()}
              </span>
              {challenge.status === "pending" && (
                <span className="text-white/60 text-sm">
                  Expires {formatTimeAgo(challenge.expiresAt)}
                </span>
              )}
            </div>

            {/* Resolution Criteria Box */}
            <div className="bg-yellow-400/30 border-2 border-yellow-400 rounded-lg p-4">
              <p className="text-sm font-semibold text-yellow-900 mb-2">
                Resolution Criteria
              </p>
              <p className="text-white font-medium">{challenge.resolutionCriteria}</p>
            </div>

            {/* Stakes */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="glass border-white/20">
                <CardContent className="p-4">
                  <p className="text-white/70 text-sm mb-1">Creator</p>
                  <p className="text-white font-semibold mb-2">
                    {challenge.creatorUsername || formatAddress(challenge.creatorAddress)}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Stake</span>
                    <span className="text-white font-bold">
                      {formatCurrency(challenge.stakeAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-white/60 text-sm">Side</span>
                    <span className="text-white font-bold uppercase">
                      {challenge.creatorSide}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {challenge.opponentAddress ? (
                <Card className="glass border-white/20">
                  <CardContent className="p-4">
                    <p className="text-white/70 text-sm mb-1">Opponent</p>
                    <p className="text-white font-semibold mb-2">
                      {challenge.opponentUsername || formatAddress(challenge.opponentAddress)}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-sm">Stake</span>
                      <span className="text-white font-bold">
                        {formatCurrency(challenge.opponentStake || 0)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-white/60 text-sm">Side</span>
                      <span className="text-white font-bold uppercase">
                        {challenge.opponentSide}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass border-white/20 border-dashed">
                  <CardContent className="p-4 flex items-center justify-center h-full">
                    <div className="text-center">
                      <p className="text-white/60 text-sm mb-2">Waiting for opponent</p>
                      <Button
                        onClick={() => router.push(`/challenge/accept/${challenge.id}`)}
                        className="bg-gradient-viral"
                      >
                        Accept Challenge
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Oracle Info */}
            <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
              <div>
                <p className="text-white/70 text-sm">Oracle</p>
                <p className="text-white font-semibold capitalize">{challenge.oracleType}</p>
              </div>
              {challenge.marketId && (
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={() => {
                    window.open(
                      `https://polymarket.com/event/${challenge.marketId}`,
                      "_blank"
                    )
                  }}
                >
                  View on Polymarket
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>

            {/* Winner (if resolved) */}
            {challenge.status === "resolved" && challenge.winnerAddress && (
              <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-center">
                <p className="text-green-200 font-semibold text-lg mb-1">Winner!</p>
                <p className="text-white">
                  {challenge.winnerAddress === challenge.creatorAddress
                    ? challenge.creatorUsername || formatAddress(challenge.creatorAddress)
                    : challenge.opponentUsername || formatAddress(challenge.opponentAddress || "")}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

