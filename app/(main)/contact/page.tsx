import type { Metadata } from "next"
import ContactHero from "@/components/contact/contact-hero"
import ContactOptions from "@/components/contact/contact-options"
import EnhancedContactForm from "@/components/contact/enhanced-contact-form"
import ContactFAQ from "@/components/contact/contact-faq"
import ContactAvailability from "@/components/contact/contact-availability"
import ContactTestimonials from "@/components/contact/contact-testimonials"
import ContactMap from "@/components/contact/contact-map"
import BackToTop from "@/components/ui/back-to-top"

export const metadata: Metadata = {
  title: "Contact Owoh Rejoice | Let's Connect",
  description:
    "Reach out to Owoh Rejoice for speaking engagements, collaborations, mentorship, or any other inquiries. I'm excited to connect with you.",
}

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <ContactHero />
      <ContactOptions />
      <EnhancedContactForm />
      <ContactAvailability />
      {/* <ContactTestimonials /> */}
      <ContactFAQ />
      <ContactMap />
      <BackToTop />
    </main>
  )
}
