import { notFound } from "next/navigation"
import type { Metadata } from "next"
import SpeakingDetail from "@/components/speaking/speaking-detail"
import { getSpeakingBySlug, listSpeaking, type DbSpeakingEngagement, type DbSpeakingEngagementWithMedia, type DbSpeakingMedia } from "@/lib/content/speaking"
import type { AccessType, EventStatus, EventType, MediaType, SpeakingEngagement } from "@/types/speaking-engagement"

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const engagement = await getSpeakingBySlug(slug)

  if (!engagement) {
    return {
      title: "Speaking Engagement Not Found | Owoh Rejoice",
      description: "The requested speaking engagement could not be found.",
    }
  }

  return {
    title: `${engagement.title} | Owoh Rejoice Speaking`,
    description: engagement.description,
  }
}

const EVENT_TYPES: EventType[] = [
  "conference",
  "webinar",
  "workshop",
  "panel",
  "keynote",
  "interview",
  "podcast",
  "other",
]

const EVENT_STATUSES: EventStatus[] = ["past", "upcoming", "ongoing"]
const ACCESS_TYPES: AccessType[] = ["free", "paid", "invite"]
const MEDIA_TYPES: MediaType[] = ["video", "image", "slides", "text", "reel", "link"]

function asEventType(v: string | null): EventType {
  return v && (EVENT_TYPES as readonly string[]).includes(v) ? (v as EventType) : "other"
}

function asEventStatus(v: string | null): EventStatus {
  return v && (EVENT_STATUSES as readonly string[]).includes(v) ? (v as EventStatus) : "past"
}

function asAccessType(v: string | null): AccessType {
  return v && (ACCESS_TYPES as readonly string[]).includes(v) ? (v as AccessType) : "free"
}

function asMediaType(v: string | null): MediaType {
  return v && (MEDIA_TYPES as readonly string[]).includes(v) ? (v as MediaType) : "link"
}

function mapDbToAppType(row: DbSpeakingEngagement & { media?: DbSpeakingMedia[] }): SpeakingEngagement {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    event: row.event,
    eventType: asEventType(row.event_type),
    date: row.date ? new Date(row.date).toISOString() : new Date().toISOString(),
    location: row.location || "",
    isVirtual: !!row.is_virtual,
    status: asEventStatus(row.status),
    description: row.description,
    longDescription: row.long_description || undefined,
    audience: row.audience || undefined,
    topics: row.topics || undefined,
    tags: row.tags || undefined,
    featured: !!row.featured,
    accessType: asAccessType(row.access_type),
    eventUrl: row.event_url || undefined,
    media: Array.isArray(row.media)
      ? row.media.map((m) => ({
          type: asMediaType(m.media_type || null),
          url: m.url,
          title: m.title || undefined,
          thumbnail: m.thumbnail || undefined,
          isPrimary: !!m.is_primary,
          duration: m.duration != null ? String(m.duration) : undefined,
          fileSize: m.file_size != null ? String(m.file_size) : undefined,
          fileType: m.file_type || undefined,
        }))
      : [],
  }
}

export default async function SpeakingDetailPage({ params }: Props) {
  const { slug } = await params
  const dbEngagement: DbSpeakingEngagementWithMedia | null = await getSpeakingBySlug(slug)

  if (!dbEngagement) {
    notFound()
  }

  const all: DbSpeakingEngagement[] = await listSpeaking(0, 500)
  const mappedAll = all.map((r) => mapDbToAppType({ ...r, media: [] }))
  return <SpeakingDetail engagement={mapDbToAppType(dbEngagement)} speakingEngagements={mappedAll} />
}
