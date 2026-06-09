export const dynamic = "force-dynamic"
export const revalidate = 0

import TTAProjectStoryPageClient from "@/components/tta/tta-project-story-page-client"

export default function TTAMediaArchivePage() {
  return <TTAProjectStoryPageClient archiveView="media" archiveTitle="Media Coverage" />
}
