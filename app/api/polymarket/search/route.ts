import { NextRequest, NextResponse } from "next/server"
import { searchMarkets } from "@/lib/polymarket/client"

/**
 * Search Polymarket markets
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q")

    if (!query) {
      return NextResponse.json(
        { error: "Query parameter 'q' is required" },
        { status: 400 }
      )
    }

    const markets = await searchMarkets(query)

    return NextResponse.json({ data: markets })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

