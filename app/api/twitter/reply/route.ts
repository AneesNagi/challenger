import { NextRequest, NextResponse } from "next/server"
import { replyToTweet, uploadMedia } from "@/lib/twitter/client"
import { generateChallengeCard } from "@/lib/twitter/card-generator"
import type { Challenge } from "@/types"

/**
 * API endpoint to generate and post a challenge card reply
 */
export async function POST(request: NextRequest) {
  try {
    const { tweetId, challenge } = await request.json()

    if (!tweetId || !challenge) {
      return NextResponse.json(
        { error: "tweetId and challenge are required" },
        { status: 400 }
      )
    }

    // Generate challenge card
    const cardBuffer = await generateChallengeCard(challenge as Challenge)

    // Upload to Twitter
    const mediaId = await uploadMedia(cardBuffer, "image/png")

    // Create reply text
    const challengeUrl = `${process.env.NEXT_PUBLIC_APP_URL}/x/${challenge.id}`
    const replyText = `🎯 Challenge created!\n\n${challenge.title}\n💰 $${challenge.stakeAmount}\n\nAccept: ${challengeUrl}`

    // Reply to tweet
    const reply = await replyToTweet(tweetId, replyText, mediaId)

    return NextResponse.json({ data: reply })
  } catch (error) {
    console.error("Reply error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

