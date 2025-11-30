import { TwitterApi } from "twitter-api-v2"

export const twitterClient = new TwitterApi({
  appKey: process.env.TWITTER_API_KEY!,
  appSecret: process.env.TWITTER_API_SECRET!,
  accessToken: process.env.TWITTER_ACCESS_TOKEN!,
  accessSecret: process.env.TWITTER_ACCESS_TOKEN_SECRET!,
})

export const twitterBearer = new TwitterApi(process.env.TWITTER_BEARER_TOKEN!)

export async function replyToTweet(tweetId: string, text: string, mediaId?: string) {
  try {
    const response = await twitterClient.v2.reply(text, tweetId, {
      media: mediaId ? { media_ids: [mediaId] } : undefined,
    })
    return response.data
  } catch (error) {
    console.error("Error replying to tweet:", error)
    throw error
  }
}

export async function uploadMedia(buffer: Buffer, mimeType: string = "image/png") {
  try {
    const mediaId = await twitterClient.v1.uploadMedia(buffer, { mimeType })
    return mediaId
  } catch (error) {
    console.error("Error uploading media:", error)
    throw error
  }
}

export async function getUserByUsername(username: string) {
  try {
    const user = await twitterBearer.v2.userByUsername(username.replace("@", ""))
    return user.data
  } catch (error) {
    console.error("Error fetching user:", error)
    return null
  }
}

