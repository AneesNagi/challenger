import { APP_CONFIG } from "@/lib/utils/constants"
import type { CreateChallengeInput } from "@/types"

interface ParsedChallenge {
  title: string
  stakeAmount: number
  creatorSide: "yes" | "no"
  opponentUsername?: string
  description?: string
}

/**
 * Parse a tweet to extract challenge information
 * Example: "@challengerbot I bet $500 SOL hits $1000 by Christmas, challenging @cobie"
 */
export function parseChallengeTweet(tweetText: string): ParsedChallenge | null {
  const botHandle = APP_CONFIG.xBotHandle.replace("@", "")
  const normalizedText = tweetText.toLowerCase()

  // Check if tweet mentions the bot
  if (!normalizedText.includes(botHandle.toLowerCase())) {
    return null
  }

  // Extract stake amount (e.g., "$500", "$1,000", "500 USD")
  const stakeMatch = tweetText.match(/\$?([\d,]+)\s*(?:usd|dollars?)?/i)
  if (!stakeMatch) {
    return null
  }

  const stakeAmount = parseInt(stakeMatch[1].replace(/,/g, ""), 10)

  // Extract opponent username (e.g., "challenging @cobie", "vs @username")
  const opponentMatch = tweetText.match(/(?:challenging|vs|against)\s*@?(\w+)/i)
  const opponentUsername = opponentMatch ? `@${opponentMatch[1]}` : undefined

  // Extract prediction/title (everything between stake and opponent)
  // Try to find the main prediction text
  let title = tweetText
    .replace(new RegExp(`@?${botHandle}`, "gi"), "")
    .replace(/\$?[\d,]+/g, "")
    .replace(/(?:challenging|vs|against)\s*@?\w+/gi, "")
    .replace(/\b(bet|wager|predict)\b/gi, "")
    .trim()

  // Clean up title
  title = title
    .replace(/^[,\s-]+|[,\s-]+$/g, "")
    .replace(/\s+/g, " ")
    .trim()

  if (!title) {
    // Fallback: use a generic title
    title = "Custom prediction challenge"
  }

  // Determine side (default to "yes" if not specified)
  const creatorSide: "yes" | "no" = normalizedText.includes(" won't ") ||
    normalizedText.includes(" will not ") ||
    normalizedText.includes(" doesn't ")
    ? "no"
    : "yes"

  return {
    title: title.charAt(0).toUpperCase() + title.slice(1),
    stakeAmount,
    creatorSide,
    opponentUsername,
    description: tweetText,
  }
}

/**
 * Convert parsed challenge to CreateChallengeInput
 */
export function parsedToChallengeInput(
  parsed: ParsedChallenge,
  creatorAddress: string
): Partial<CreateChallengeInput> {
  return {
    title: parsed.title,
    description: parsed.description,
    stakeAmount: parsed.stakeAmount,
    creatorSide: parsed.creatorSide,
    opponentUsername: parsed.opponentUsername,
    isPublic: true,
    expiresInHours: 24,
  }
}

