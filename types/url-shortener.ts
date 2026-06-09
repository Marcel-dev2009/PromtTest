export interface ShortUrl {
  id: string
  slug: string
  destination_url: string
  title: string | null
  description: string | null
  is_active: boolean
  click_count: number
  created_at: string
  updated_at: string | null
}

export interface CreateShortUrlInput {
  slug: string
  destination_url: string
  title?: string
  description?: string
}

export interface UpdateShortUrlInput {
  id: string
  slug?: string
  destination_url?: string
  title?: string | null
  description?: string | null
  is_active?: boolean
}

export interface UrlStats {
  totalUrls: number
  activeUrls: number
  totalClicks: number
}
