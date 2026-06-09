import type { Metadata } from "next"
import AboutHero from "@/components/about/about-hero"
import Biography from "@/components/about/biography"
import CareerTimeline from "@/components/about/career-timeline"
import ValuesVision from "@/components/about/values-vision"
import SkillsMatrix from "@/components/about/skills-matrix"
import AwardsRecognition from "@/components/about/awards-recognition"
import DownloadSection from "@/components/about/download-section"
import BackToTop from "@/components/ui/back-to-top"
import EnhancedSkillsMatrix from "@/components/about/enhanced-skills-matrix"
import FeaturedSpeaking from "@/components/about/featured-speaking"

export const metadata: Metadata = {
    title: "About Owoh Rejoice | Tech Expert & Global Changemaker",
    description:
        "Learn about Owoh Rejoice - a visionary youth leader, digital innovator, and changemaker bridging technology, leadership, education, and global impact.",
}

export default function AboutPage() {
    return (
        <main className="relative overflow-hidden">
            {/* Hero Section */}
            <AboutHero />

            {/* Biography Section */}
            <Biography />

            {/* Career Timeline */}
            <CareerTimeline />

            {/* Values & Vision */}
            <ValuesVision />

            {/* Skills Matrix */}
            <div id="skills">
                <EnhancedSkillsMatrix />
            </div>

            {/* Awards & Recognition */}
            <AwardsRecognition />

            {/* Featured Speaking */}
            <FeaturedSpeaking />

            {/* Downloadable CV/Press Kit */}
            <DownloadSection />

            {/* Back to Top Button */}
            <BackToTop />
        </main>
    )
}
