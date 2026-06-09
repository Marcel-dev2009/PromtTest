import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, Github } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "@/components/ui/external-link"
import { getProjectBySlug, listProjects, type Project } from "@/lib/content/projects"
import remarkBreaks from "remark-breaks"
import { ProjectGallery } from "@/components/projects/project-gallery"

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  // Related by category or overlapping tags
  const all = await listProjects(0, 100)
  const relatedProjects = all
    .filter(p => p.slug !== project.slug && (p.category === project.category || (p.tags||[]).some(t => (project.tags||[]).includes(t))))
    .slice(0, 3)

  return <ProjectPageClient project={project} relatedProjects={relatedProjects} />
}

function ProjectPageClient({ project, relatedProjects }: { project: Project, relatedProjects: Project[] }) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24 md:py-32">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/10 to-slate-950" />

          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

          {/* Decorative elements */}
          <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
          <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge className="bg-secondary-700/80 text-white backdrop-blur-sm">{project.category}</Badge>
                <Badge
                  className={`flex items-center gap-1 backdrop-blur-sm ${
                    project.status === "Completed"
                      ? "bg-green-700/80 text-white"
                      : project.status === "Ongoing"
                        ? "bg-blue-700/80 text-white"
                        : "bg-amber-700/80 text-white"
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  <span>{project.status}</span>
                </Badge>
                <Badge variant="outline" className="border-primary-800/50 bg-slate-900/50 text-white backdrop-blur-sm">
                  {project.type}
                </Badge>
              </div>

              <h1 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">{project.title}</h1>
              <p className="mt-6 text-lg text-slate-300">{project.description}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {(project.tags ?? []).map((tag: string, index: number) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="border-primary-800/50 bg-slate-900/50 text-white backdrop-blur-sm"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                {project.external_link && (
                  <Button
                    asChild
                    className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white hover:shadow-lg hover:shadow-primary-900/20"
                  >
                    <ExternalLink href={project.external_link}>
                      <span>Visit Project</span>
                    </ExternalLink>
                  </Button>
                )}

                {project.github_link && (
                  <Button
                    asChild
                    variant="outline"
                    className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  >
                    <ExternalLink href={project.github_link}>
                      <Github className="mr-2 h-4 w-4" />
                      <span>View Code</span>
                    </ExternalLink>
                  </Button>
                )}
              </div>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm md:aspect-square">
              <Image src={project.image_url || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="bg-white py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 font-playfair text-2xl font-bold text-slate-900 md:text-3xl">Project Overview</h2>

              {/* Render description with Markdown */}
              <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-ul:text-slate-700 prose-li:text-slate-700 prose-strong:text-slate-900 prose-em:text-slate-700 prose-code:text-slate-900 prose-pre:text-slate-900 prose-blockquote:text-slate-700 prose-hr:border-slate-300 [&>*]:text-slate-700 [&>h1]:text-slate-900 [&>h2]:text-slate-900 [&>h3]:text-slate-900 [&>h4]:text-slate-900 [&>h5]:text-slate-900 [&>h6]:text-slate-900">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="mb-4 text-slate-700">{children}</p>,
                    br: () => <br />,
                  }}
                  remarkPlugins={[remarkBreaks]}
                  rehypePlugins={[]}
                >
                  {project.full_description || project.description}
                </ReactMarkdown>
              </div>

              {/* Project Gallery */}
              <ProjectGallery project={{
                title: project.title,
                image_url: project.image_url,
                gallery: (project.gallery||[]).map(g => ({ image_url: g.image_url }))
              }} />
            </div>

            {/* Sidebar */}
            <div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="mb-4 font-playfair text-xl font-bold text-slate-900">Project Details</h3>
                <div className="space-y-4">
                  {project.client && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-500">Client</h4>
                      <p className="text-slate-900">{project.client}</p>
                    </div>
                  )}
                  {project.duration && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-500">Duration</h4>
                      <p className="text-slate-900">{project.duration}</p>
                    </div>
                  )}
                  {project.year && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-500">Year</h4>
                      <p className="text-slate-900">{project.year}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500">Category</h4>
                    <p className="text-slate-900">{project.category}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500">Type</h4>
                    <p className="text-slate-900">{project.type}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500">Status</h4>
                    <p className="text-slate-900">{project.status}</p>
                  </div>
                  {project.team && project.team.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-500">Team</h4>
                      <ul className="list-inside list-disc text-slate-900">
                        {project.team.map((member: string, index: number) => (
                          <li key={index}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Related Projects */}
              {relatedProjects.length > 0 && (
                <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
                  <h3 className="mb-4 font-playfair text-xl font-bold text-slate-900">Related Projects</h3>
                  <div className="space-y-4">
                    {relatedProjects.map((rp) => (
                      <Link
                        key={rp.id}
                        href={`/projects/${rp.slug}`}
                        className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-slate-100"
                      >
                        <div className="relative h-12 w-12 overflow-hidden rounded-md">
                          <Image
                            src={rp.image_url || "/placeholder.svg"}
                            alt={rp.title}
                            width={100}
                            height={100}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">{rp.title}</h4>
                          <p className="text-sm text-slate-500">{rp.category}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-100 py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-gradient-to-r from-primary-900 to-secondary-900 p-8 md:p-12">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-playfair text-2xl font-bold text-white md:text-3xl">
                Interested in collaborating on a similar project?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Let's discuss how we can work together to bring your ideas to life.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-white text-primary-900 hover:bg-white/90">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
                <Button asChild variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  <Link href="/projects">View More Projects</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
