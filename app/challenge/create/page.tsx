"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { formatCurrency } from "@/lib/utils/format"
import { APP_CONFIG } from "@/lib/utils/constants"
import type { CreateChallengeInput, OracleType } from "@/types"
import { Search, TrendingUp, DollarSign, TrendingDown, Coins, Sparkles } from "lucide-react"

export default function CreateChallengePage() {
  const router = useRouter()
  const [step, setStep] = useState<"search" | "template" | "details">("search")
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [selectedMarket, setSelectedMarket] = useState<any>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [stakeAmount, setStakeAmount] = useState<number>(APP_CONFIG.defaultStake)
  const [opponentInput, setOpponentInput] = useState("")
  const [message, setMessage] = useState("")
  const [isPublic, setIsPublic] = useState(true)
  const [creatorSide, setCreatorSide] = useState<"yes" | "no">("yes")

  // Search Polymarket markets
  useEffect(() => {
    if (searchQuery.length > 2) {
      const timeoutId = setTimeout(async () => {
        try {
          const response = await fetch(`/api/polymarket/search?q=${encodeURIComponent(searchQuery)}`)
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
          }
          const data = await response.json()
          setSearchResults(data.data || [])
        } catch (error) {
          // Silently fail - this is expected if API is not configured
          console.debug("Search error (expected if API not configured):", error)
          setSearchResults([])
        }
      }, 300)

      return () => clearTimeout(timeoutId)
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const handleMarketSelect = (market: any) => {
    setSelectedMarket(market)
    setStep("details")
  }

  const handleTemplateSelect = (template: string) => {
    setSelectedTemplate(template)
    setStep("details")
  }

  const handleCreate = async () => {
    setLoading(true)
    try {
      const challengeInput: CreateChallengeInput = {
        title: selectedMarket?.question || getTemplateTitle(selectedTemplate || ""),
        description: message || undefined,
        stakeAmount,
        creatorSide,
        opponentUsername: opponentInput.startsWith("@") ? opponentInput : undefined,
        opponentAddress: opponentInput.startsWith("0x") ? opponentInput : undefined,
        opponentEns: opponentInput.endsWith(".eth") ? opponentInput : undefined,
        oracleType: selectedMarket ? "polymarket" : "azuro",
        marketId: selectedMarket?.id,
        resolutionCriteria: selectedMarket?.question || getTemplateCriteria(selectedTemplate || ""),
        isPublic,
        expiresInHours: 24,
      }

      const response = await fetch("/api/challenges/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(challengeInput),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || "Failed to create challenge")
      }

      const { data } = await response.json()
      router.push(`/challenge/${data.id}`)
    } catch (error) {
      console.error("Error creating challenge:", error)
      const errorMessage = error instanceof Error ? error.message : "Failed to create challenge. Please try again."
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-teal-500 to-orange-500 p-4">
      <div className="max-w-2xl mx-auto">
        <Card className="glass border-white/20 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">Create Challenge</CardTitle>
            <CardDescription className="text-white/80">
              Challenge friends, wallets, or influencers on any prediction
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: Search or Template */}
            {step === "search" && (
              <div className="space-y-4">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search Polymarket markets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-lg"
                  />
                </div>

                {/* Search Results */}
                {searchResults.length > 0 && (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {searchResults.map((market) => (
                      <Card
                        key={market.id}
                        className="cursor-pointer hover:bg-accent transition-colors"
                        onClick={() => handleMarketSelect(market)}
                      >
                        <CardContent className="p-4">
                          <h3 className="font-semibold">{market.question}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            Volume: {formatCurrency(parseFloat(market.volume || "0"))}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Divider */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-white/20" />
                  <span className="text-white/60 text-sm">OR</span>
                  <div className="flex-1 h-px bg-white/20" />
                </div>

                {/* Price Templates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {PRICE_TEMPLATES.map((template) => (
                    <Card
                      key={template.id}
                      className="cursor-pointer hover:scale-105 transition-transform glass border-white/20"
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <CardContent className="p-4 flex items-center gap-3">
                        {template.icon}
                        <div>
                          <h3 className="font-semibold text-white">{template.name}</h3>
                          <p className="text-xs text-white/60">{template.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Details */}
            {step === "details" && (
              <div className="space-y-6">
                {/* Back Button */}
                <Button
                  variant="ghost"
                  onClick={() => setStep("search")}
                  className="text-white hover:text-white/80"
                >
                  ← Back
                </Button>

                {/* Challenge Title */}
                <div>
                  <label className="text-sm font-medium text-white/90 mb-2 block">
                    Challenge
                  </label>
                  <div className="p-4 bg-yellow-400/20 border-2 border-yellow-400 rounded-lg">
                    <p className="font-semibold text-white">
                      {selectedMarket?.question || getTemplateTitle(selectedTemplate || "")}
                    </p>
                    <p className="text-xs text-white/70 mt-2">
                      Resolution: {selectedMarket?.resolutionSource || "Chainlink Oracle"}
                    </p>
                  </div>
                </div>

                {/* Side Selection */}
                <div>
                  <label className="text-sm font-medium text-white/90 mb-2 block">
                    Your Side
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant={creatorSide === "yes" ? "gradient" : "outline"}
                      onClick={() => setCreatorSide("yes")}
                      className="h-16 text-lg"
                    >
                      YES
                    </Button>
                    <Button
                      variant={creatorSide === "no" ? "gradient" : "outline"}
                      onClick={() => setCreatorSide("no")}
                      className="h-16 text-lg"
                    >
                      NO
                    </Button>
                  </div>
                </div>

                {/* Stake Amount Slider */}
                <div>
                  <label className="text-sm font-medium text-white/90 mb-2 block">
                    Stake Amount: {formatCurrency(stakeAmount)}
                  </label>
                  <Slider
                    value={[stakeAmount]}
                    onValueChange={([value]) => setStakeAmount(value)}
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

                {/* Opponent Input */}
                <div>
                  <label className="text-sm font-medium text-white/90 mb-2 block">
                    Opponent (@username, ENS, or wallet)
                  </label>
                  <Input
                    type="text"
                    placeholder="@cobie or 0x..."
                    value={opponentInput}
                    onChange={(e) => setOpponentInput(e.target.value)}
                    className="h-12"
                  />
                </div>

                {/* Optional Message */}
                <div>
                  <label className="text-sm font-medium text-white/90 mb-2 block">
                    Optional Message
                  </label>
                  <Input
                    type="text"
                    placeholder="Add some spice..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="h-12"
                  />
                </div>

                {/* Public/Private Toggle */}
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
                  <div>
                    <p className="font-medium text-white">Public Challenge</p>
                    <p className="text-xs text-white/60">
                      Visible in the feed and shareable
                    </p>
                  </div>
                  <Button
                    variant={isPublic ? "gradient" : "outline"}
                    onClick={() => setIsPublic(!isPublic)}
                    size="sm"
                  >
                    {isPublic ? "Public" : "Private"}
                  </Button>
                </div>

                {/* Create Button */}
                <Button
                  onClick={handleCreate}
                  disabled={loading || !opponentInput}
                  className="w-full h-14 text-lg bg-gradient-viral"
                  size="lg"
                >
                  {loading ? "Creating..." : "Create Challenge"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const PRICE_TEMPLATES = [
  {
    id: "token-price",
    name: "Token Price",
    description: "Token ≥ $X by date",
    icon: <TrendingUp className="w-6 h-6 text-teal-400" />,
  },
  {
    id: "fdv",
    name: "FDV",
    description: "Fully Diluted Value ≥ $X",
    icon: <DollarSign className="w-6 h-6 text-purple-400" />,
  },
  {
    id: "stock-price",
    name: "Stock Price",
    description: "Stock ≥ $X by date",
    icon: <TrendingDown className="w-6 h-6 text-orange-400" />,
  },
  {
    id: "market-cap",
    name: "Market Cap",
    description: "Market Cap ≥ $X",
    icon: <Coins className="w-6 h-6 text-pink-400" />,
  },
  {
    id: "custom",
    name: "Custom",
    description: "Create custom condition",
    icon: <Sparkles className="w-6 h-6 text-yellow-400" />,
  },
]

function getTemplateTitle(templateId: string): string {
  const template = PRICE_TEMPLATES.find((t) => t.id === templateId)
  return template?.name || "Custom Prediction"
}

function getTemplateCriteria(templateId: string): string {
  // In production, this would generate actual criteria based on template
  return "Custom oracle condition"
}

