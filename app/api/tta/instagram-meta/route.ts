import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"

/**
 * Fetch Instagram post metadata (thumbnail, title) from a post/reel URL
 * Uses multiple fallback strategies for maximum compatibility
 */
export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  
  try {
    const { url } = await req.json()
    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 })
    }

    // Validate Instagram URL
    if (!url.includes('instagram.com')) {
      return NextResponse.json({ error: "Not an Instagram URL" }, { status: 400 })
    }

    const postId = extractPostId(url)
    
    // Try Instagram oEmbed API first (public, no auth required)
    try {
      const oembedUrl = `https://graph.instagram.com/oembed?url=${encodeURIComponent(url)}&maxwidth=640&omitscript=true`
      
      const response = await fetch(oembedUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      })

      if (response.ok) {
        const data = await response.json()
        
        return NextResponse.json({
          data: {
            thumbnail: data.thumbnail_url || `https://www.instagram.com/p/${postId}/media/?size=l`,
            title: data.title || data.author_name || 'Instagram Post',
            videoUrl: url,
          }
        })
      }
    } catch (e) {
      console.log('oEmbed failed, using fallback')
    }

    // Fallback: Generate thumbnail URL from post ID
    return NextResponse.json({
      data: {
        thumbnail: postId ? `https://www.instagram.com/p/${postId}/media/?size=l` : '',
        title: "Instagram Post",
        videoUrl: url,
      }
    })
  } catch (e) {
    console.error('Instagram meta fetch error:', e)
    // Return fallback data instead of error
    try {
      const { url } = await req.json()
      const postId = extractPostId(url)
      return NextResponse.json({
        data: {
          thumbnail: postId ? `https://www.instagram.com/p/${postId}/media/?size=l` : '',
          title: "Instagram Post",
          videoUrl: url,
        }
      })
    } catch {
      return NextResponse.json({ error: "Failed to process Instagram URL" }, { status: 500 })
    }
  }
}

function extractPostId(url: string): string {
  // Extract post ID from Instagram URL
  // Handles: /p/CODE/, /reel/CODE/, /tv/CODE/
  const match = url.match(/\/(p|reel|tv)\/([A-Za-z0-9_-]+)/)
  return match ? match[2] : ''
}
