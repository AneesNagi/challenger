export interface User {
  address: string
  username?: string
  ensName?: string
  twitterHandle?: string
  avatarUrl?: string
  totalWagered: number
  totalWon: number
  totalLost: number
  winRate: number
  challengesCreated: number
  challengesAccepted: number
  challengesWon: number
  biggestWin: number
  createdAt: Date
  updatedAt: Date
}

