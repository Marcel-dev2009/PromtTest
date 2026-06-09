export function extractYouTubeId(url: string): string | null {
  if (!url) return null
  const value = url.trim()
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#/]+)/,
    /youtube\.com\/shorts\/([^&\n?#/]+)/,
  ]

  for (const pattern of patterns) {
    const match = value.match(pattern)
    if (match?.[1]) return match[1]
  }

  return null
}

export function toYouTubeEmbedUrl(url: string): string | null {
  const id = extractYouTubeId(url)
  if (!id) return null
  return `https://www.youtube.com/embed/${id}`
}

export function toPlayableVideoUrl(url: string): string {
  if (!url) return ""
  const ytEmbed = toYouTubeEmbedUrl(url)
  return ytEmbed || url
}

export function getVideoThumbnailUrl(url: string): string | null {
  if (!url) return null

  const ytId = extractYouTubeId(url)
  if (ytId) return `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`

  if (url.includes("res.cloudinary.com") && url.includes("/video/upload/")) {
    const base = url
      .replace("/video/upload/", "/video/upload/so_1,f_jpg,q_auto/")
      .replace(/\.[a-zA-Z0-9]+(\?.*)?$/, "")
    return `${base}.jpg`
  }

  return null
}
