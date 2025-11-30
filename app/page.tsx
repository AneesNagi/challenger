"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ConnectButton } from "@rainbow-me/rainbowkit"
import { Plus, TrendingUp, Clock } from "lucide-react"
import { formatCurrency, formatTimeAgo } from "@/lib/utils/format"
import type { Challenge } from "@/types"

export default function HomePage() {
  const router = useRouter()
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch challenges from API
    // For now, use mock data
    setChallenges([
      {
        id: "1",
        creatorAddress: "0x123...",
        creatorUsername: "@alice",
        title: "SOL hits $1000 by Christmas",
        stakeAmount: 500,
        creatorSide: "yes",
        status: "active",
        oracleType: "polymarket",
        resolutionCriteria: "SOL price ≥ $1000 on Dec 25, 2024",
        expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        updatedAt: new Date(),
      },
    ])
    setLoading(false)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20 backdrop-blur-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Challenger</h1>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => router.push("/challenge/create")}
              className="bg-gradient-viral"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create
            </Button>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Feed */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center text-white/80 py-12">Loading challenges...</div>
        ) : challenges.length === 0 ? (
          <div className="text-center py-12">
            <Card className="glass border-white/20 max-w-md mx-auto">
              <CardContent className="p-8">
                <TrendingUp className="w-16 h-16 mx-auto mb-4 text-white/60" />
                <h2 className="text-xl font-semibold text-white mb-2">
                  No challenges yet
                </h2>
                <p className="text-white/60 mb-6">
                  Be the first to create a challenge!
                </p>
                <Button
                  onClick={() => router.push("/challenge/create")}
                  className="bg-gradient-viral w-full"
                >
                  Create Challenge
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-4">
            {challenges.map((challenge) => (
              <Card
                key={challenge.id}
                className="glass border-white/20 cursor-pointer hover:scale-[1.02] transition-transform"
                onClick={() => router.push(`/challenge/${challenge.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {challenge.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-white/70">
                        <span>{challenge.creatorUsername || formatAddress(challenge.creatorAddress)}</span>
                        {challenge.opponentUsername && (
                          <>
                            <span>vs</span>
                            <span>{challenge.opponentUsername}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {formatCurrency(challenge.stakeAmount)}
                      </div>
                      <div className="text-xs text-white/60 mt-1">
                        {challenge.status === "active" ? "Active" : challenge.status}
                      </div>
                    </div>
                  </div>

                  {/* Resolution Criteria */}
                  <div className="bg-yellow-400/20 border border-yellow-400/50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-white font-medium">
                      {challenge.resolutionCriteria}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{formatTimeAgo(challenge.expiresAt)}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

