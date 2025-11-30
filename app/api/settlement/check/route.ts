import { NextRequest, NextResponse } from "next/server"
import { settlementListener } from "@/lib/settlement/listener"

/**
 * Manual trigger to check challenge resolutions
 * Can be called by cron job or webhook
 */
export async function POST(request: NextRequest) {
  try {
    // TODO: Get challenge ID from request body if checking specific challenge
    // Otherwise check all active challenges

    // For now, just return success
    return NextResponse.json({ status: "ok", message: "Resolution check triggered" })
  } catch (error) {
    console.error("Settlement check error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

