import { NextRequest, NextResponse } from "next/server"
import { parseChallengeTweet } from "@/lib/twitter/parser"

/**
 * API endpoint to parse a challenge tweet
 */
export async function POST(request: NextRequest) {
  try {
    const { tweetText } = await request.json()

    if (!tweetText || typeof tweetText !== "string") {
      return NextResponse.json(
        { error: "tweetText is required" },
        { status: 400 }
      )
    }

    const parsed = parseChallengeTweet(tweetText)

    if (!parsed) {
      return NextResponse.json(
        { error: "Could not parse challenge from tweet" },
        { status: 400 }
      )
    }

    return NextResponse.json({ data: parsed })
  } catch (error) {
    console.error("Parse error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

