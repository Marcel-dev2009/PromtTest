import HeroSection from "@/components/hero-section"
import MissionValuesSection from "@/components/mission-values-section"
import IndustryShowcase from "@/components/industry-showcase"
import ProjectsShowcase from "@/components/projects-showcase"
import BrandPartnerships from "@/components/brand-partnerships"
import SpeakingEngagements from "@/components/speaking-engagements"
import BlogSection from "@/components/blog-section"
import QuickMessageForm from "@/components/quick-message-form"
import FaqSection from "@/components/faq-section"
import SkillsHighlight from "@/components/skills-highlight"
// import RecognitionPreview from "@/components/recognition-preview"
// import { getFeaturedRecognitions } from "@/lib/content/recognitions"
import { listFeaturedSpeaking } from "@/lib/content/speaking"
import { listProjects } from "@/lib/content/projects"
import { getSiteContent } from "@/lib/content/site-content"

type HomeHeroContent = {
  headline?: string
  subheadline?: string
  ctaText?: string
  ctaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  profileImage?: string
}

export default async function Home() {
  const heroContent = (await getSiteContent<HomeHeroContent>("home.hero")) || {}
  // const recognitions = await getFeaturedRecognitions(3)
  const speaking = await listFeaturedSpeaking(3)
  const projects = await listProjects(0, 30)
  // const items = recognitions.map((r) => ({
  //   id: r.slug,
  //   type: r.type,
  //   title: r.title,
  //   category: r.category,
  //   year: r.year || undefined,
  //   image: r.image_url || "/placeholder.svg",
  //   description: r.description,
  // }))
  return (
    <>
      <HeroSection {...heroContent} />
      <MissionValuesSection />
      <SkillsHighlight />
      <IndustryShowcase />
      <ProjectsShowcase projects={projects.map(p => ({
        id: p.id,
        title: p.title,
        description: p.description,
        category: p.category,
        status: p.status,
        image_url: p.image_url,
        tags: p.tags || [],
        link: p.link || p.external_link || undefined,
        code_link: p.code_link || p.github_link || undefined,
        showcase_featured: p.showcase_featured,
      }))} />
      {/* <RecognitionPreview items={items} /> */}
      <SpeakingEngagements items={speaking.map((s) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        event: s.event,
        date: s.date || undefined,
        location: s.location || undefined,
        description: s.description,
        media: [],
      }))} />
      {/* <ProductPeek /> */}
      <BrandPartnerships />
      <BlogSection />
      <FaqSection />
      <QuickMessageForm />
    </>
  )
}
