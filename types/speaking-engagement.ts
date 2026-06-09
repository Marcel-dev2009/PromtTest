export type MediaType = "video" | "image" | "slides" | "text" | "reel" | "link"
export type EventStatus = "past" | "upcoming" | "ongoing"
export type EventType = "conference" | "webinar" | "workshop" | "panel" | "keynote" | "interview" | "podcast" | "other"
export type AccessType = "free" | "paid" | "invite"

export interface SpeakingMedia {
  type: MediaType
  url: string
  title?: string
  thumbnail?: string
  description?: string
  isPrimary?: boolean
  requiresPayment?: boolean
  paymentUrl?: string
  duration?: string // For videos
  fileSize?: string // For downloadable content
  fileType?: string // For downloadable content
  totalPages?: number // For slides and documents
}

export interface SpeakingEngagement {
  id: string
  title: string
  slug: string
  event: string
  eventType: EventType
  date: string // ISO date string
  endDate?: string // For multi-day events
  location: string
  isVirtual: boolean
  status: EventStatus
  description: string
  longDescription?: string[]
  audience?: string
  topics?: string[]
  tags?: string[]
  featured: boolean
  highlightColor?: string
  accessType: AccessType
  registrationUrl?: string
  eventUrl?: string
  media: SpeakingMedia[]
  testimonials?: {
    quote: string
    author: string
    role?: string
    image?: string
  }[]
  relatedEngagements?: string[] // IDs of related speaking engagements
}
