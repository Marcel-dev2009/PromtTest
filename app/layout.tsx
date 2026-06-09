import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import {ClerkProvider} from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme-provider";
import SoundManager from "@/components/effects/sound-manager"
import { SiteSettingsProvider } from "@/components/context/site-settings"
import IntroWrapper from "./intro-wrapper"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Owoh Rejoice - Tech Expert, Youth Leader & Global Changemaker",
  description:
    "Tech Expert, Youth Leader & Global Changemaker driving digital transformation and empowering the next generation of innovators.",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={inter.variable}>
        <body className={inter.className}>
          <ThemeProvider themes={['light' , 'dark']} enableSystem>
            <SiteSettingsProvider>
              <IntroWrapper>
                {children}
              </IntroWrapper>
              <SoundManager />
            </SiteSettingsProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
