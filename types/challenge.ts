export type ChallengeStatus = "pending" | "active" | "resolved" | "expired" | "cancelled"

export type ChallengeSide = "yes" | "no"

export type OracleType = "polymarket" | "azuro" | "chainlink"

export interface Challenge {
  id: string
  creatorAddress: string
  creatorUsername?: string
  opponentAddress?: string
  opponentUsername?: string
  title: string
  description?: string
  stakeAmount: number
  creatorSide: ChallengeSide
  opponentSide?: ChallengeSide
  opponentStake?: number
  status: ChallengeStatus
  oracleType: OracleType
  marketId?: string // Polymarket market ID
  conditionId?: string // Azuro condition ID
  chainlinkFeed?: string // Chainlink feed address
  resolutionCriteria: string
  expiresAt: Date
  resolvedAt?: Date
  winnerAddress?: string
  transactionHash?: string
  tweetId?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateChallengeInput {
  title: string
  description?: string
  stakeAmount: number
  creatorSide: ChallengeSide
  opponentUsername?: string
  opponentAddress?: string
  opponentEns?: string
  oracleType: OracleType
  marketId?: string
  conditionId?: string
  chainlinkFeed?: string
  resolutionCriteria: string
  isPublic: boolean
  expiresInHours?: number
}

export interface AcceptChallengeInput {
  challengeId: string
  opponentStake: number
  opponentSide: ChallengeSide
}

