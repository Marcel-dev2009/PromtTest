import crypto from "crypto"

export function signCloudinaryParams(params: Record<string, string | number>) {
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET
  // Support both CLOUDINARY_CLOUD_NAME (standard) and CLOUDINARY_API_NAME (legacy)
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME ?? process.env.CLOUDINARY_API_NAME

  if (!apiKey || !apiSecret || !cloudName) {
    throw new Error("Missing Cloudinary env vars: set CLOUDINARY_CLOUD_NAME (or CLOUDINARY_API_NAME), CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET")
  }

  // Exclude file and signature from the string to sign
  const filtered = Object.fromEntries(
    Object.entries(params).filter(([k]) => k !== "file" && k !== "signature")
  )

  // Sort params alphabetically and build query string 'key=value&...'
  const toSign = Object.keys(filtered)
    .sort()
    .map((key) => `${key}=${filtered[key]}`)
    .join("&")

  const signature = crypto.createHash("sha1").update(`${toSign}${apiSecret}`).digest("hex")

  return { signature, apiKey, cloudName }
}

/**
 * Generate optimized Cloudinary URL with responsive transformations
 * Automatically serves best format (WebP/AVIF) and quality for any network speed
 */
export function getOptimizedCloudinaryUrl(
  url: string,
  options: {
    width?: number
    height?: number
    quality?: 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low'
    format?: 'auto'
    crop?: 'fill' | 'fit' | 'scale' | 'crop' | 'limit'
    gravity?: 'auto' | 'face' | 'center'
    dpr?: 'auto' | number
  } = {}
): string {
  // If not a Cloudinary URL, return as-is
  if (!url || !url.includes('cloudinary.com')) return url

  const {
    width,
    height,
    quality = 'auto:best',
    format = 'auto',
    crop = 'fill',
    gravity = 'auto',
    dpr = 'auto',
  } = options

  // Parse the Cloudinary URL
  const parts = url.split('/upload/')
  if (parts.length !== 2) return url

  const transformations: string[] = []
  
  // Quality and format optimization
  transformations.push(`q_${quality}`)
  transformations.push(`f_${format}`)
  
  // Responsive sizing
  if (width) transformations.push(`w_${width}`)
  if (height) transformations.push(`h_${height}`)
  if (width || height) {
    transformations.push(`c_${crop}`)
    transformations.push(`g_${gravity}`)
  }
  
  // Device pixel ratio for retina displays
  transformations.push(`dpr_${dpr}`)
  
  // Progressive loading for better UX
  transformations.push('fl_progressive:steep')
  
  // Lossy compression for smaller files
  transformations.push('fl_lossy')

  const transformString = transformations.join(',')
  return `${parts[0]}/upload/${transformString}/${parts[1]}`
}

/**
 * Generate srcset for responsive images across different screen sizes
 */
export function getResponsiveSrcSet(
  url: string,
  widths: number[] = [640, 768, 1024, 1280, 1536, 1920, 2560],
  crop: 'fill' | 'fit' | 'scale' | 'crop' | 'limit' = 'fill'
): string {
  if (!url || !url.includes('cloudinary.com')) return ''
  
  return widths
    .map((w) => `${getOptimizedCloudinaryUrl(url, { width: w, quality: 'auto:best', crop })} ${w}w`)
    .join(', ')
}

/**
 * Generate blur placeholder for instant visual feedback (LQIP - Low Quality Image Placeholder)
 */
export function getBlurPlaceholder(url: string): string {
  if (!url || !url.includes('cloudinary.com')) return ''
  
  return getOptimizedCloudinaryUrl(url, {
    width: 20,
    quality: 'auto:low',
    format: 'auto',
  })
}
