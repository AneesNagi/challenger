import { NextRequest, NextResponse } from "next/server"
import type { CreateChallengeInput } from "@/types"
import { APP_CONFIG } from "@/lib/utils/constants"

/**
 * Create a new challenge
 */
export async function POST(request: NextRequest) {
  try {
    const input: CreateChallengeInput = await request.json()

    // Validate input
    if (!input.title || !input.stakeAmount || !input.resolutionCriteria) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    if (input.stakeAmount < APP_CONFIG.minStake || input.stakeAmount > APP_CONFIG.maxStake) {
      return NextResponse.json(
        { error: `Stake must be between $${APP_CONFIG.minStake} and $${APP_CONFIG.maxStake}` },
        { status: 400 }
      )
    }

    // TODO: Get creator address from wallet session
    const creatorAddress = "0x0000000000000000000000000000000000000000" // Placeholder

    // Calculate expiry
    const expiresInHours = input.expiresInHours || APP_CONFIG.challengeExpiryHours
    const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000)

    // Create challenge object
    const challenge = {
      id: `challenge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      creatorAddress,
      creatorUsername: undefined,
      opponentAddress: input.opponentAddress,
      opponentUsername: input.opponentUsername,
      opponentEns: input.opponentEns,
      title: input.title,
      description: input.description,
      stakeAmount: input.stakeAmount,
      creatorSide: input.creatorSide,
      status: "pending" as const,
      oracleType: input.oracleType,
      marketId: input.marketId,
      conditionId: input.conditionId,
      chainlinkFeed: input.chainlinkFeed,
      resolutionCriteria: input.resolutionCriteria,
      expiresAt,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // TODO: Save to Supabase
    // TODO: Create escrow on-chain
    // TODO: Generate tweet and post to Twitter
    // TODO: Send DM to opponent if username provided

    return NextResponse.json({ data: challenge })
  } catch (error) {
    console.error("Error creating challenge:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

