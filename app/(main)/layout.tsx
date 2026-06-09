import type React from "react"
import SiteNavbar from "@/components/site-navbar"
import SiteFooter from "@/components/site-footer"
import BackToTop from "@/components/ui/back-to-top"

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <SiteNavbar />
      <main>{children}</main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
