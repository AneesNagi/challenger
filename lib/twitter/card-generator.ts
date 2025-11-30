import type { Challenge } from "@/types"
import { formatCurrency } from "@/lib/utils/format"

// Canvas is not available in browser/edge runtime, so we always use SVG fallback
// For production, we'll use the SVG fallback which works everywhere

/**
 * Generate a challenge card image for Twitter
 * Falls back to a simple text-based card if canvas is not available
 */
export async function generateChallengeCard(challenge: Challenge): Promise<Buffer> {
  // Always use SVG fallback for production compatibility
  // Canvas requires native dependencies that don't work in serverless/edge environments
  return generateFallbackCard(challenge)
}

/**
 * Fallback card generator when canvas is not available
 * Returns a simple SVG-based card
 */
function generateFallbackCard(challenge: Challenge): Buffer {
  const expiresAt = new Date(challenge.expiresAt)
  const now = new Date()
  const hoursLeft = Math.max(0, Math.ceil((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60)))
  
  const svg = `
    <svg width="1200" height="675" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#00f2fe;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#fa709a;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#grad)"/>
      <rect width="1200" height="675" fill="rgba(255,255,255,0.1)"/>
      <text x="600" y="150" font-family="Arial" font-size="48" font-weight="bold" fill="white" text-anchor="middle">${escapeXml(challenge.title)}</text>
      <text x="600" y="250" font-family="Arial" font-size="72" font-weight="bold" fill="white" text-anchor="middle">${formatCurrency(challenge.stakeAmount)}</text>
      ${challenge.opponentUsername ? `<text x="600" y="350" font-family="Arial" font-size="36" fill="rgba(255,255,255,0.9)" text-anchor="middle">Challenging ${escapeXml(challenge.opponentUsername)}</text>` : ''}
      <rect x="80" y="475" width="1040" height="80" fill="#ffd700"/>
      <text x="600" y="520" font-family="Arial" font-size="24" fill="black" text-anchor="middle">${escapeXml(challenge.resolutionCriteria)}</text>
      <text x="600" y="600" font-family="Arial" font-size="32" fill="rgba(255,255,255,0.8)" text-anchor="middle">${hoursLeft}h to accept</text>
    </svg>
  `.trim()
  
  return Buffer.from(svg)
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;'
      case '>': return '&gt;'
      case '&': return '&amp;'
      case '\'': return '&apos;'
      case '"': return '&quot;'
      default: return c
    }
  })
}


