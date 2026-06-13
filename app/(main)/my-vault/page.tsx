import ComingSoon from "@/components/coming-soon"
import { getComingSoonPage } from "@/lib/content/coming-soon"
import VaultHero from "@/components/vault/vault-hero"
import FeaturedProducts from "@/components/vault/featured-products"
import ProductCategories from "@/components/vault/product-categories"
import StoreExperience from "@/components/vault/store-experience"
import InstructorSection from "@/components/vault/instructor-section"
import TestimonialSlider from "@/components/vault/testimonial-slider"
import VaultFaqSection from "@/components/vault/faq-section"
import NewsletterSignup from "@/components/vault/newsletter-signup"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata = {
  title: "My Vault | Owoh Rejoice",
  description: "Explore premium digital and physical products by Owoh Rejoice to enhance your skills and lifestyle.",
}

export default async function VaultPage() {
  // const comingSoon = await getComingSoonPage("/my-vault")
  // if (comingSoon.enabled) {
  //   return (
  //     <ComingSoon
  //       title={comingSoon.title ?? undefined}
  //       description={comingSoon.description ?? undefined}
  //       estimatedDate={comingSoon.estimated_date ?? undefined}
  //       showNotifyMe={comingSoon.show_notify_me ?? undefined}
  //     />
  //   )
  // }

  const storefrontUrl = process.env.SQUADCO_STOREFRONT_URL ?? "https://pay.squadco.com/ZCYEVSHX"

  return (
    <main className="min-h-screen bg-white">
      <VaultHero />
      <FeaturedProducts />
      <ProductCategories />
      <StoreExperience storefrontUrl={storefrontUrl} />
      <InstructorSection />
      <TestimonialSlider />
      <VaultFaqSection />
      <NewsletterSignup />
    </main>
  )
}
