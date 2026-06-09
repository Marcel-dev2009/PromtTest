import ComingSoon from "@/components/coming-soon"
import ProjectsHero from "@/components/projects/projects-hero"
import ProjectGrid from "@/components/projects/project-grid"
import { getComingSoonPage } from "@/lib/content/coming-soon"
import { listProjects } from "@/lib/content/projects"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function ProjectsPage() {
  const comingSoon = await getComingSoonPage("/projects")
  if (comingSoon.enabled) {
    return (
      <ComingSoon
        title={comingSoon.title ?? undefined}
        description={comingSoon.description ?? undefined}
        estimatedDate={comingSoon.estimated_date ?? undefined}
        showNotifyMe={comingSoon.show_notify_me ?? undefined}
      />
    )
  }

  const projects = await listProjects(0, 250)
  return (
    <>
      <ProjectsHero />
      <ProjectGrid
        initialProjects={projects.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          description: p.description,
          category: p.category,
          type: p.type,
          status: p.status,
          image_url: p.image_url,
          link: p.link,
          external_link: p.external_link,
          github_link: p.github_link,
          code_link: p.code_link,
          tags: p.tags || [],
        }))}
      />
    </>
  )
}
