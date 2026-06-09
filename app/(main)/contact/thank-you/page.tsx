import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Thank You | Owoh Rejoice",
  description: "Thank you for your message. I'll be in touch soon.",
}

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-white to-slate-50 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-secondary-100 to-primary-100">
          <CheckCircle2 className="h-12 w-12 text-primary-600" />
        </div>

        <h1 className="font-playfair text-3xl font-bold text-slate-900 md:text-4xl">Message Received!</h1>

        <p className="mt-4 text-lg text-slate-600">
          Thank you for reaching out. I'm excited to connect and will get back to you within 24-48 hours.
        </p>

        <div className="mt-8 flex justify-center">
          <Link href="/">
            <Button className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
