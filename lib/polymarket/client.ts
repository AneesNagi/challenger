import axios from "axios"

const POLYMARKET_API_URL = "https://clob.polymarket.com"
const POLYMARKET_SUBGRAPH_URL =
  process.env.POLYMARKET_SUBGRAPH_URL ||
  "https://api.thegraph.com/subgraphs/name/polymarket"

export interface PolymarketMarket {
  id: string
  question: string
  description: string
  conditionId: string
  endDate: string
  resolutionSource: string
  outcomes: string[]
  volume: string
  liquidity: string
}

/**
 * Search Polymarket markets by query
 */
export async function searchMarkets(query: string): Promise<PolymarketMarket[]> {
  try {
    // Using Polymarket's public API
    const response = await axios.get(`${POLYMARKET_API_URL}/markets`, {
      params: {
        active: true,
        closed: false,
        search: query,
        limit: 10,
      },
    })

    return response.data || []
  } catch (error) {
    console.error("Error searching Polymarket:", error)
    return []
  }
}

/**
 * Get market by ID
 */
export async function getMarketById(marketId: string): Promise<PolymarketMarket | null> {
  try {
    const response = await axios.get(`${POLYMARKET_API_URL}/markets/${marketId}`)
    return response.data || null
  } catch (error) {
    console.error("Error fetching market:", error)
    return null
  }
}

/**
 * Check if market is resolved via subgraph
 */
export async function isMarketResolved(marketId: string): Promise<boolean> {
  try {
    const query = `
      query {
        condition(id: "${marketId}") {
          resolved
          resolutionTimestamp
        }
      }
    `

    const response = await axios.post(POLYMARKET_SUBGRAPH_URL, { query })
    const condition = response.data?.data?.condition

    return condition?.resolved === true
  } catch (error) {
    console.error("Error checking market resolution:", error)
    return false
  }
}

/**
 * Get market resolution outcome
 */
export async function getMarketResolution(marketId: string): Promise<"yes" | "no" | null> {
  try {
    const query = `
      query {
        condition(id: "${marketId}") {
          resolved
          resolutionTimestamp
          outcomeSlotCount
          payouts
        }
      }
    `

    const response = await axios.post(POLYMARKET_SUBGRAPH_URL, { query })
    const condition = response.data?.data?.condition

    if (!condition?.resolved) {
      return null
    }

    // Determine outcome based on payouts
    // Payouts array: [payoutForYes, payoutForNo]
    if (condition.payouts && condition.payouts.length >= 2) {
      return condition.payouts[0] > condition.payouts[1] ? "yes" : "no"
    }

    return null
  } catch (error) {
    console.error("Error getting market resolution:", error)
    return null
  }
}

