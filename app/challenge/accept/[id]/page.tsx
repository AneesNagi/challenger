"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAccount } from "wagmi"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { formatCurrency } from "@/lib/utils/format"
import { APP_CONFIG } from "@/lib/utils/constants"
import Confetti from "react-confetti"
import { CheckCircle, XCircle } from "lucide-react"
import type { Challenge } from "@/types"

export default function AcceptChallengePage() {
  const router = useRouter()
  const params = useParams()
  const { address, isConnected } = useAccount()
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [loading, setLoading] = useState(true)
  const [accepting, setAccepting] = useState(false)
  const [opponentStake, setOpponentStake] = useState<number>(APP_CONFIG.defaultStake)
  const [selectedSide, setSelectedSide] = useState<"yes" | "no" | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)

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
    if (!isConnected || !selectedSide || !challenge) {
      alert("Please connect your wallet and select a side")
      return
    }

    setAccepting(true)
    try {
      const response = await fetch("/api/challenges/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          opponentStake,
          opponentSide: selectedSide,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || "Failed to accept challenge")
      }

      // Show confetti
      setShowConfetti(true)
      setTimeout(() => {
        setShowConfetti(false)
        router.push(`/challenge/${challenge.id}`)
      }, 3000)
    } catch (error) {
      console.error("Error accepting challenge:", error)
      const errorMessage = error instanceof Error ? error.message : "Failed to accept challenge. Please try again."
      alert(errorMessage)
    } finally {
      setAccepting(false)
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
      {showConfetti && (
        <Confetti
          width={typeof window !== "undefined" ? window.innerWidth : 0}
          height={typeof window !== "undefined" ? window.innerHeight : 0}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <div className="max-w-2xl mx-auto">
        <Card className="glass border-white/20 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text text-center">
              Accept Challenge
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Challenge Title */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">{challenge.title}</h2>
              <p className="text-white/70">
                Challenged by {challenge.creatorUsername || challenge.creatorAddress}
              </p>
            </div>

            {/* Resolution Criteria Box */}
            <div className="bg-yellow-400/30 border-2 border-yellow-400 rounded-lg p-4">
              <p className="text-sm font-semibold text-yellow-900 mb-2">
                Resolution Criteria
              </p>
              <p className="text-white font-medium">{challenge.resolutionCriteria}</p>
            </div>

            {/* Creator's Side */}
            <div className="text-center">
              <p className="text-white/70 mb-2">Creator bet</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg">
                <span className="text-white font-semibold">
                  {formatCurrency(challenge.stakeAmount)}
                </span>
                <span className="text-white/60">on</span>
                <span className="text-white font-bold text-lg uppercase">
                  {challenge.creatorSide}
                </span>
              </div>
            </div>

            {/* Side Selection - Big Animated Buttons */}
            <div>
              <p className="text-white/90 font-medium mb-4 text-center">
                Choose your side
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant={selectedSide === "yes" ? "gradient" : "outline"}
                  onClick={() => setSelectedSide("yes")}
                  className="h-24 text-2xl font-bold border-2 border-white/20 hover:scale-105 transition-transform"
                  disabled={accepting}
                >
                  <CheckCircle className="w-8 h-8 mr-2" />
                  YES
                </Button>
                <Button
                  variant={selectedSide === "no" ? "gradient" : "outline"}
                  onClick={() => setSelectedSide("no")}
                  className="h-24 text-2xl font-bold border-2 border-white/20 hover:scale-105 transition-transform"
                  disabled={accepting}
                >
                  <XCircle className="w-8 h-8 mr-2" />
                  NO
                </Button>
              </div>
            </div>

            {/* Counter-Stake Slider */}
            <div>
              <label className="text-white/90 font-medium mb-2 block text-center">
                Your Stake: {formatCurrency(opponentStake)}
              </label>
              <Slider
                value={[opponentStake]}
                onValueChange={([value]) => setOpponentStake(value)}
                min={APP_CONFIG.minStake}
                max={APP_CONFIG.maxStake}
                step={10}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-white/60 mt-1">
                <span>${APP_CONFIG.minStake}</span>
                <span>${APP_CONFIG.maxStake}</span>
              </div>
            </div>

            {/* Accept Button */}
            <Button
              onClick={handleAccept}
              disabled={!isConnected || !selectedSide || accepting}
              className="w-full h-14 text-lg bg-gradient-viral"
              size="lg"
            >
              {!isConnected
                ? "Connect Wallet"
                : !selectedSide
                ? "Select a Side"
                : accepting
                ? "Accepting..."
                : "Accept Challenge"}
            </Button>

            {/* Warning */}
            {selectedSide === challenge.creatorSide && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-center">
                <p className="text-sm text-red-200">
                  ⚠️ You're betting on the same side as the creator. Make sure this is intentional!
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

