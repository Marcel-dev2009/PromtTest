import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ChevronLeft, ExternalLink, Calendar, Trophy, FileCheck, Newspaper } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getRecognitionBySlug } from "@/lib/content/recognitions"

export default async function RecognitionDetailPage({ params }: { params: Promise<any> | undefined }) {
  const resolved = params ? await params : undefined
  const id: string = ((resolved as any)?.id ?? "") as string
  const recognition = await getRecognitionBySlug(id)

  // If recognition not found, return 404
  if (!recognition) {
    notFound()
  }

  // Determine icon based on recognition type
  const getIcon = () => {
    switch (recognition!.type) {
      case "award":
        return <Trophy className="h-6 w-6" />
      case "certification":
        return <FileCheck className="h-6 w-6" />
      case "press":
        return <Newspaper className="h-6 w-6" />
      default:
        return <Trophy className="h-6 w-6" />
    }
  }

  // Determine color scheme based on recognition type
  const getColorScheme = () => {
    switch (recognition!.type) {
      case "award":
        return {
          bg: "bg-secondary-50",
          accent: "text-secondary-600",
          border: "border-secondary-200",
          iconBg: "bg-secondary-100",
        }
      case "certification":
        return {
          bg: "bg-primary-50",
          accent: "text-primary-600",
          border: "border-primary-200",
          iconBg: "bg-primary-100",
        }
      case "press":
        return {
          bg: "bg-amber-50",
          accent: "text-amber-600",
          border: "border-amber-200",
          iconBg: "bg-amber-100",
        }
      default:
        return {
          bg: "bg-slate-50",
          accent: "text-slate-600",
          border: "border-slate-200",
          iconBg: "bg-slate-100",
        }
    }
  }

  const colors = getColorScheme()

  return (
    <main className={`min-h-screen ${colors.bg}`}>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 pt-32 pb-16">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Link href="/recognitions">
              <Button variant="ghost" className="mb-6 text-slate-300 hover:text-white">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back to All Recognitions
              </Button>
            </Link>

            <div className="flex flex-col items-center md:flex-row md:items-start md:space-x-8">
              <div className="relative mb-6 h-40 w-40 overflow-hidden rounded-xl border border-slate-700 bg-slate-800 p-4 md:mb-0">
                <Image
                  src={recognition!.image_url || "/placeholder.svg"}
                  alt={recognition!.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center space-x-2">
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300">
                    {recognition!.type === "press" ? recognition!.publication : recognition!.category}
                  </span>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300">
                    {recognition!.type === "press" ? new Date(recognition!.date || '').getFullYear() : recognition!.year}
                  </span>
                </div>

                <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">{recognition!.title}</h1>

                <p className="text-lg text-slate-300">{recognition!.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Detailed Description */}
          <div className={`mb-12 overflow-hidden rounded-xl border ${colors.border} bg-white p-8 shadow-sm`}>
            <div className="mb-6 flex items-center space-x-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${colors.iconBg}`}>
                {getIcon()}
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                About This{" "}
                {recognition.type === "press"
                  ? "Feature"
                  : recognition.type === "certification"
                    ? "Certification"
                    : "Award"}
              </h2>
            </div>

            <div className="prose prose-slate max-w-none">
              {recognition!.long_description?.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap gap-4">
              {recognition!.link && (
                <Button asChild variant="outline" className={colors.accent}>
                  <Link href={recognition!.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Details
                  </Link>
                </Button>
              )}
              {recognition!.blog_post && (
                <Button asChild variant="outline" className={colors.accent}>
                  <Link href={recognition!.blog_post} target="_blank" rel="noopener noreferrer">
                    <Calendar className="mr-2 h-4 w-4" />
                    Read Blog Post
                  </Link>
                </Button>
              )}
              {recognition!.verification_link && (
                <Button asChild variant="outline" className={colors.accent}>
                  <Link href={recognition!.verification_link} target="_blank" rel="noopener noreferrer">
                    <FileCheck className="mr-2 h-4 w-4" />
                    Verify Credential
                  </Link>
                </Button>
              )}
            </div>

            {/* Expiry Date for Certifications */}
            {recognition!.expiry_date && (
              <div className="mt-6 rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-600">
                  Valid until: {new Date(recognition!.expiry_date).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>

          {/* Gallery Section */}
          {Array.isArray((recognition as any).gallery) && (recognition as any).gallery.length > 0 && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-slate-900">Gallery</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {(recognition as any).gallery.map((image: string, index: number) => (
                  <div key={index} className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={image}
                      alt={`${recognition!.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Additional Details */}
          {recognition!.type === "certification" && recognition!.expiry_date && (
            <div className={`mb-12 overflow-hidden rounded-xl border ${colors.border} bg-white p-8 shadow-sm`}>
              <h2 className="mb-6 text-2xl font-bold text-slate-900">Certification Details</h2>

              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-slate-500" />
                <span className="text-slate-700">
                  Valid until{" "}
                  {new Date(recognition!.expiry_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          )}

          {/* Back to All Recognitions */}
          <div className="text-center">
            <Button asChild variant="outline" className="border-slate-200 hover:text-primary hover:border-slate-300">
              <Link href="/recognitions">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back to All Recognitions
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
