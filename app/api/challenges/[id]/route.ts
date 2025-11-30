import { NextRequest, NextResponse } from "next/server"

/**
 * Get challenge by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: challengeId } = await params

    // TODO: Fetch challenge from Supabase
    // const challenge = await getChallengeById(challengeId)

    // For now, return mock data
    return NextResponse.json({
      data: {
        id: challengeId,
        title: "Sample Challenge",
        status: "pending",
      },
    })
  } catch (error) {
    console.error("Error fetching challenge:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

