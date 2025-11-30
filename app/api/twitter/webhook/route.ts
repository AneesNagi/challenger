import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { parseChallengeTweet, parsedToChallengeInput } from "@/lib/twitter/parser"
import { replyToTweet, uploadMedia } from "@/lib/twitter/client"
import { generateChallengeCard } from "@/lib/twitter/card-generator"
import { APP_CONFIG } from "@/lib/utils/constants"

/**
 * Twitter Webhook Handler
 * Handles incoming webhooks from Twitter API v2 for mentions and DMs
 */
export async function POST(request: NextRequest) {
  try {
    // Verify webhook signature
    const signature = request.headers.get("x-twitter-webhooks-signature")
    const body = await request.text()
    
    if (signature) {
      const isValid = verifyWebhookSignature(body, signature)
      if (!isValid) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
      }
    }

    const payload = JSON.parse(body)

    // Handle different webhook event types
    if (payload.direct_message_events) {
      // Handle DM events
      return NextResponse.json({ status: "ok" })
    }

    if (payload.tweet_create_events) {
      // Handle tweet mention events
      for (const event of payload.tweet_create_events) {
        await handleTweetMention(event)
      }
    }

    return NextResponse.json({ status: "ok" })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * Handle tweet mention - parse challenge and reply with card
 */
async function handleTweetMention(event: any) {
  try {
    const tweetText = event.text
    const tweetId = event.id_str
    const userId = event.user?.id_str

    // Parse the challenge from the tweet
    const parsed = parseChallengeTweet(tweetText)
    if (!parsed) {
      // Not a valid challenge tweet, ignore
      return
    }

    // For now, we'll create a mock challenge object for the card
    // In production, this would create the actual challenge in the database
    const mockChallenge = {
      id: `temp-${tweetId}`,
      title: parsed.title,
      stakeAmount: parsed.stakeAmount,
      creatorSide: parsed.creatorSide,
      opponentUsername: parsed.opponentUsername,
      status: "pending" as const,
      oracleType: "polymarket" as const,
      resolutionCriteria: parsed.title, // Will be replaced with actual criteria
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Generate challenge card image
    const cardBuffer = await generateChallengeCard(mockChallenge as any)

    // Upload image to Twitter
    const mediaId = await uploadMedia(cardBuffer, "image/png")

    // Create challenge URL
    const challengeUrl = `${APP_CONFIG.url}/x/${mockChallenge.id}`

    // Reply with challenge card
    const replyText = `🎯 Challenge created!\n\n${parsed.title}\n💰 ${parsed.stakeAmount} USD\n\nAccept: ${challengeUrl}`
    
    await replyToTweet(tweetId, replyText, mediaId)

    // TODO: Create actual challenge in database
    // await createChallengeFromTweet(...)
  } catch (error) {
    console.error("Error handling tweet mention:", error)
  }
}

/**
 * Verify Twitter webhook signature
 */
function verifyWebhookSignature(
  body: string,
  signature: string
): boolean {
  const secret = process.env.TWITTER_WEBHOOK_SECRET
  if (!secret) {
    console.warn("TWITTER_WEBHOOK_SECRET not set, skipping signature verification")
    return true
  }

  const hmac = crypto.createHmac("sha256", secret)
  const digest = hmac.update(body).digest("base64")
  const expectedSignature = `sha256=${digest}`

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  )
}

// GET handler for webhook verification (CRC check)
export async function GET(request: NextRequest) {
  const crcToken = request.nextUrl.searchParams.get("crc_token")
  
  if (!crcToken) {
    return NextResponse.json({ error: "Missing crc_token" }, { status: 400 })
  }

  const secret = process.env.TWITTER_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 })
  }

  const hmac = crypto.createHmac("sha256", secret)
  hmac.update(crcToken)
  const responseToken = hmac.digest("base64")

  return NextResponse.json({
    response_token: `sha256=${responseToken}`,
  })
}

