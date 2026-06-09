import Image from "next/image"
import Link from "next/link"
// import { Recognition } from "@/components/data/recognitions-data"
import { Recognition } from "@/data/recognitions-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CalendarIcon, ExternalLinkIcon, FileTextIcon } from "@radix-ui/react-icons"

interface RecognitionDetailProps {
  recognition: Recognition
}

export function RecognitionDetail({ recognition }: RecognitionDetailProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Image Section */}
        <div className="relative aspect-square overflow-hidden rounded-lg">
          <Image
            src={recognition.image}
            alt={recognition.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content Section */}
        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-2 bg-secondary-100 text-secondary-800 border-secondary-200">
              {recognition.type}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">{recognition.title}</h1>
            <p className="mt-2 text-lg text-slate-600">{recognition.category}</p>
          </div>

          <div className="flex items-center gap-4 text-sm text-slate-600">
            {recognition.year && (
              <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{recognition.year}</span>
              </div>
            )}
            {recognition.date && (
              <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{recognition.date}</span>
              </div>
            )}
            {recognition.publication && (
              <div className="flex items-center gap-1">
                <FileTextIcon className="h-4 w-4" />
                <span>{recognition.publication}</span>
              </div>
            )}
          </div>

          <p className="text-lg leading-relaxed text-slate-700">{recognition.description}</p>

          {recognition.longDescription && (
            <div className="space-y-4">
              {recognition.longDescription.map((paragraph, index) => (
                <p key={index} className="text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-4">
            {recognition.link && (
              <Button asChild variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                <Link href={recognition.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLinkIcon className="mr-2 h-4 w-4" />
                  View Details
                </Link>
              </Button>
            )}
            {recognition.blogPost && (
              <Button asChild variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                <Link href={recognition.blogPost} target="_blank" rel="noopener noreferrer">
                  <FileTextIcon className="mr-2 h-4 w-4" />
                  Read Blog Post
                </Link>
              </Button>
            )}
            {recognition.verificationLink && (
              <Button asChild variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                <Link href={recognition.verificationLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLinkIcon className="mr-2 h-4 w-4" />
                  Verify Credential
                </Link>
              </Button>
            )}
          </div>

          {recognition.expiryDate && (
            <Card className="border-slate-200">
              <CardContent className="pt-6">
                <p className="text-sm text-slate-600">
                  Valid until: {new Date(recognition.expiryDate).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Gallery Section */}
      {recognition.gallery && recognition.gallery.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Gallery</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recognition.gallery.map((image, index) => (
              <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={image}
                  alt={`${recognition.title} - Image ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
} 