export const dynamic = "force-dynamic"
export const revalidate = 0

import TTAProjectStoryPageClient from "@/components/tta/tta-project-story-page-client"

export default function TTABlogArchivePage() {
  return <TTAProjectStoryPageClient archiveView="blog" archiveTitle="Blog Archive" />
}
