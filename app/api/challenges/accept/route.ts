import { NextRequest, NextResponse } from "next/server"
import type { AcceptChallengeInput } from "@/types"

/**
 * Accept a challenge
 */
export async function POST(request: NextRequest) {
  try {
    const input: AcceptChallengeInput = await request.json()

    // Validate input
    if (!input.challengeId || !input.opponentStake || !input.opponentSide) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // TODO: Get opponent address from wallet session
    const opponentAddress = "0x0000000000000000000000000000000000000000" // Placeholder

    // TODO: Fetch challenge from database
    // TODO: Validate challenge is still pending and not expired
    // TODO: Update challenge status to "active"
    // TODO: Lock opponent stake in escrow contract
    // TODO: Send notification to creator

    return NextResponse.json({
      data: {
        challengeId: input.challengeId,
        status: "active",
        opponentStake: input.opponentStake,
        opponentSide: input.opponentSide,
      },
    })
  } catch (error) {
    console.error("Error accepting challenge:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

