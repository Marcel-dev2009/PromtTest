"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Star, Clock, FileText, Video, Check, ArrowLeft,
  Share2, Award, BookOpen, Download, Users, ShoppingCart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/data/vault-data"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import DownloadModal from "@/components/vault/download-modal"

const USD_TO_NGN = 1500

const formatNairaPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency", currency: "NGN",
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(price * USD_TO_NGN)

function track(productId: string, productTitle: string, action: string, extra?: Record<string, string>) {
  fetch("/api/product-interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, productTitle, action, ...extra }),
  }).catch(() => {})
}

export default function ProductDetail({ product }: { product: Product }) {
  const [isSharing, setIsSharing]               = useState(false)
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [showDownloadModal, setShowDownloadModal] = useState(false)

  // Track page view on mount
  useEffect(() => {
    track(product.id, product.title, "view")
  }, [product.id, product.title])

  const handleShare = async () => {
    setIsSharing(true)
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, text: product.description, url: window.location.href })
      } else {
        navigator.clipboard.writeText(window.location.href)
        alert("Link copied to clipboard!")
      }
    } catch {}
    finally { setIsSharing(false) }
  }

  const handleBuyNow = () => {
    track(product.id, product.title, "purchase_click")
    setShowPaymentDialog(true)
  }

  // Called when DownloadModal finishes (after format select + optional lead form)
  const handleDownloadComplete = (_format: string) => {
    setShowPaymentDialog(true)
  }

  const blog = product.blogContent

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-gradient-to-r from-slate-900 to-purple-900 py-16 text-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/my-vault" className="group mb-8 mt-8 inline-flex items-center text-white/80 transition-colors hover:text-white">
            <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Back to My Vault
          </Link>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-4 bg-white/10 text-white backdrop-blur-sm">{product.category}</Badge>
              <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">{product.title}</h1>

              {blog ? (
                <p className="mb-4 text-base italic text-primary-300">{blog.tagline}</p>
              ) : null}
              <p className="mb-6 text-lg text-slate-300">{product.description}</p>

              <div className="mb-6 flex items-center space-x-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < 4 ? "fill-amber-400 text-amber-400" : "text-slate-600"}`} />
                  ))}
                  <span className="ml-2 text-white">4.0</span>
                  <span className="ml-1 text-slate-400">(24 reviews)</span>
                </div>
              </div>

              <div className="mb-6 flex flex-wrap gap-4">
                {product.details?.duration && (
                  <div className="flex items-center rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">
                    <Clock className="mr-2 h-4 w-4 text-purple-400" />
                    {product.details.duration}
                  </div>
                )}
                {product.details?.pages && (
                  <div className="flex items-center rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">
                    <FileText className="mr-2 h-4 w-4 text-purple-400" />
                    {product.details.pages} pages
                  </div>
                )}
                {product.details?.level && (
                  <div className="flex items-center rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">
                    <Video className="mr-2 h-4 w-4 text-purple-400" />
                    {product.details.level}
                  </div>
                )}
              </div>

              <div className="mb-8">
                <div className="mb-2 text-sm text-slate-400">Price:</div>
                {product.salePrice ? (
                  <div className="space-y-1">
                    <div className="flex items-center">
                      <span className="text-3xl font-bold text-white">${product.salePrice}</span>
                      <span className="ml-3 text-xl text-slate-500 line-through">${product.price}</span>
                      <Badge className="ml-3 bg-red-500 text-white">
                        Save ${(product.price - product.salePrice).toFixed(2)}
                      </Badge>
                    </div>
                    <div className="text-lg text-slate-300">
                      {formatNairaPrice(product.salePrice)}{" "}
                      <span className="text-slate-500 line-through">{formatNairaPrice(product.price)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="text-3xl font-bold text-white">${product.price}</div>
                    <div className="text-lg text-slate-300">{formatNairaPrice(product.price)}</div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={handleBuyNow} size="lg" className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Buy Now
                </Button>

                <Button
                  onClick={() => setShowDownloadModal(true)}
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
                  onClick={handleShare}
                  disabled={isSharing}
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm"
            >
              <Image
                src={product.image || "/placeholder.svg?height=500&width=800&query=digital product"}
                alt={product.title}
                width={800} height={500}
                className="h-full w-full rounded-lg object-cover"
              />
              {product.salePrice && (
                <div className="absolute right-6 top-6 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white">
                  {Math.round((1 - product.salePrice / product.price) * 100)}% OFF
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tabs ── */}
      <section className="bg-white py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="mb-8 grid w-full grid-cols-2 space-x-2 rounded-lg bg-slate-100 p-1 sm:grid-cols-4 sm:space-x-0">
              <TabsTrigger value="overview" className="rounded-md">Overview</TabsTrigger>
              <TabsTrigger value="curriculum" className="rounded-md">Curriculum</TabsTrigger>
              <TabsTrigger value="instructor" className="rounded-md">Instructor</TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-md">Reviews</TabsTrigger>
            </TabsList>

            {/* ── Overview tab ── */}
            <TabsContent value="overview" className="mt-0">
              <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2">
                  {blog ? (
                    <article className="prose prose-slate max-w-none">
                      <p className="lead text-lg font-medium text-slate-700">{blog.intro}</p>
                      {blog.sections.map((s, i) => (
                        <div key={i}>
                          <h3>{s.heading}</h3>
                          <p>{s.body}</p>
                        </div>
                      ))}
                      <div className="rounded-xl border-l-4 border-primary-400 bg-primary-50/50 p-5 not-prose mt-6">
                        <h4 className="mb-2 font-semibold text-primary-800">Who is this for?</h4>
                        <p className="text-sm text-slate-700">{blog.whoIsThisFor}</p>
                      </div>
                      <div className="mt-6 rounded-xl bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-100 p-5 not-prose">
                        <p className="font-medium text-primary-900">{blog.callToAction}</p>
                        <div className="mt-4 flex gap-3">
                          <Button onClick={handleBuyNow} className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                            <ShoppingCart className="mr-2 h-4 w-4" /> Buy Now
                          </Button>
                          <Button onClick={() => setShowDownloadModal(true)} variant="outline" className="border-primary-200 text-primary-700 hover:bg-primary-50">
                            <Download className="mr-2 h-4 w-4" /> Download
                          </Button>
                        </div>
                      </div>
                    </article>
                  ) : (
                    <div className="prose prose-slate max-w-none">
                      <p>
                        This premium {product.type} is designed to take you from beginner to professional level.
                        Whether you&apos;re just starting out or looking to enhance your existing skills, this resource
                        provides everything you need to succeed.
                      </p>
                      <h3>What You&apos;ll Learn</h3>
                      <ul>
                        <li>Master the fundamentals and advanced concepts</li>
                        <li>Implement industry best practices and techniques</li>
                        <li>Build real-world projects for your portfolio</li>
                        <li>Optimize your workflow and productivity</li>
                        <li>Stay updated with the latest trends and technologies</li>
                      </ul>
                      <h3>Requirements</h3>
                      <ul>
                        <li>Basic computer skills</li>
                        <li>No prior experience required for beginners</li>
                        <li>Intermediate resources may require some foundational knowledge</li>
                      </ul>
                      <h3>Who This Is For</h3>
                      <p>
                        This {product.type} is perfect for beginners, intermediate learners, and professionals
                        looking to upgrade their skills.
                      </p>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                    <h3 className="mb-4 text-lg font-bold text-slate-900">
                      This {product.type.charAt(0).toUpperCase() + product.type.slice(1)} Includes:
                    </h3>
                    <ul className="space-y-3">
                      {product.details?.duration && (
                        <li className="flex items-start">
                          <Clock className="mr-3 h-5 w-5 text-purple-600" />
                          <span>{product.details.duration} of content</span>
                        </li>
                      )}
                      {product.details?.pages && (
                        <li className="flex items-start">
                          <FileText className="mr-3 h-5 w-5 text-purple-600" />
                          <span>{product.details.pages} pages of material</span>
                        </li>
                      )}
                      {product.details?.format && (
                        <li className="flex items-start">
                          <FileText className="mr-3 h-5 w-5 text-purple-600" />
                          <span>Available in {product.details.format.join(", ")}</span>
                        </li>
                      )}
                      <li className="flex items-start">
                        <BookOpen className="mr-3 h-5 w-5 text-purple-600" />
                        <span>Comprehensive resources and examples</span>
                      </li>
                      <li className="flex items-start">
                        <Download className="mr-3 h-5 w-5 text-purple-600" />
                        <span>Downloadable resources</span>
                      </li>
                      {product.type === "course" && (
                        <li className="flex items-start">
                          <Award className="mr-3 h-5 w-5 text-purple-600" />
                          <span>Certificate of completion</span>
                        </li>
                      )}
                      <li className="flex items-start">
                        <Check className="mr-3 h-5 w-5 text-purple-600" />
                        <span>Lifetime access</span>
                      </li>
                    </ul>
                    <div className="mt-6 rounded-lg bg-purple-50 p-4">
                      <h4 className="mb-2 font-medium text-purple-800">Secure Payment</h4>
                      <p className="text-sm text-purple-700">
                        All payments are processed securely through Squadco. Your information is protected with
                        industry-standard encryption.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* ── Curriculum tab ── */}
            <TabsContent value="curriculum" className="mt-0">
              <h2 className="mb-6 text-2xl font-bold text-slate-900">Product Content</h2>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((section) => (
                  <div key={section} className="rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between bg-slate-50 p-4">
                      <h3 className="text-lg font-medium text-slate-900">
                        Section {section}: Introduction to Core Concepts
                      </h3>
                      <span className="text-sm text-slate-500">5 lessons • 45 min</span>
                    </div>
                    <div className="divide-y divide-slate-200">
                      {[1, 2, 3, 4, 5].map((lesson) => (
                        <div key={lesson} className="flex items-center justify-between p-4">
                          <div className="flex items-center">
                            <Video className="mr-3 h-5 w-5 text-slate-400" />
                            <span>Lesson {lesson}: Getting Started with the Basics</span>
                          </div>
                          <span className="text-sm text-slate-500">9 min</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* ── Instructor tab ── */}
            <TabsContent value="instructor" className="mt-0">
              <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1">
                  <div className="overflow-hidden rounded-xl">
                    <Image src="/owoh-rejoice-portrait.png" alt="Owoh Rejoice" width={300} height={400} className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h2 className="mb-4 text-2xl font-bold text-slate-900">About the Creator</h2>
                  <h3 className="mb-2 text-xl font-bold text-slate-900">Owoh Rejoice</h3>
                  <p className="mb-4 text-slate-600">Digital Transformation Expert & Educator</p>
                  <div className="mb-6 flex items-center space-x-4">
                    <div className="flex items-center"><Star className="h-5 w-5 fill-amber-400 text-amber-400" /><span className="ml-1 text-slate-700">4.9 Instructor Rating</span></div>
                    <div className="flex items-center"><Award className="h-5 w-5 text-slate-700" /><span className="ml-1 text-slate-700">15+ Products</span></div>
                    <div className="flex items-center"><Users className="h-5 w-5 text-slate-700" /><span className="ml-1 text-slate-700">10,000+ Students</span></div>
                  </div>
                  <div className="prose prose-slate max-w-none">
                    <p>Owoh Rejoice is a renowned digital transformation expert with over a decade of experience in the tech industry. She specializes in helping individuals and organizations navigate the complexities of the digital landscape through education and strategic guidance.</p>
                    <p>With a background in software development, project management, and business strategy, Rejoice brings a holistic approach to her teaching. Her courses are known for their practical, real-world applications and clear, concise explanations of complex topics.</p>
                    <p>Rejoice has worked with Fortune 500 companies, startups, and government organizations across Africa and beyond. Her mission is to empower the next generation of digital leaders through accessible, high-quality education.</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* ── Reviews tab ── */}
            <TabsContent value="reviews" className="mt-0">
              <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
                    <h3 className="mb-2 text-5xl font-bold text-slate-900">4.0</h3>
                    <div className="mb-4 flex justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-6 w-6 ${i < 4 ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />
                      ))}
                    </div>
                    <p className="text-slate-600">24 reviews</p>
                    <div className="mt-6 space-y-3">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const pct = star === 5 ? 60 : star === 4 ? 30 : star === 3 ? 10 : 0
                        return (
                          <div key={star} className="flex items-center">
                            <span className="mr-2 w-2">{star}</span>
                            <Star className="mr-2 h-4 w-4 fill-amber-400 text-amber-400" />
                            <div className="flex-1"><div className="h-2 w-full rounded-full bg-slate-200"><div className="h-2 rounded-full bg-amber-400" style={{ width: `${pct}%` }} /></div></div>
                            <span className="ml-2 text-sm text-slate-600">{pct}%</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h2 className="mb-6 text-2xl font-bold text-slate-900">Customer Reviews</h2>
                  <div className="space-y-6">
                    {[
                      { name: "Sarah Johnson", date: "2 months ago", rating: 5, comment: "This product exceeded my expectations! The content is well-structured and explained in a way that's easy to understand. I've already started applying what I've learned in my work." },
                      { name: "Michael Chen", date: "3 months ago", rating: 5, comment: "Absolutely worth every penny. The practical examples and exercises helped me grasp the material quickly. I appreciate the responsive support when I had questions." },
                      { name: "Olivia Martinez", date: "1 month ago", rating: 4, comment: "Great product with comprehensive content. The only reason I'm giving 4 stars instead of 5 is that some sections could use more examples. Otherwise, it's excellent and I've learned a lot." },
                    ].map((review, index) => (
                      <div key={index} className="rounded-lg border border-slate-200 p-6">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="mr-4 h-10 w-10 overflow-hidden rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-600">{review.name.charAt(0)}</div>
                            <div><h4 className="font-medium text-slate-900">{review.name}</h4><p className="text-sm text-slate-500">{review.date}</p></div>
                          </div>
                          <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className={`h-5 w-5 ${i < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />)}</div>
                        </div>
                        <p className="text-slate-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* ── Related Products ── */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-slate-900">You May Also Like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
                <Link href="/my-vault/product/web-dev-masterclass">
                  <div className="relative h-40 overflow-hidden">
                    <Image src={`/digital-product-concept.png?height=300&width=500&query=digital product ${index + 1}`} alt={`Related product ${index + 1}`} width={500} height={300} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 font-medium text-slate-900 transition-colors group-hover:text-purple-600">Related Product {index + 1}</h3>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-900">$49.99</p>
                      <p className="text-xs text-slate-600">{formatNairaPrice(49.99)}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Existing Payment Dialog (unchanged) ── */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Purchase</DialogTitle>
            <DialogDescription>You&apos;re about to be redirected to our secure payment processor.</DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-4 py-4">
            <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-slate-200">
              <Image src={product.image || "/placeholder.svg?height=300&width=300&query=digital product"} alt={product.title} width={64} height={64} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-slate-900">{product.title}</h4>
              <p className="text-sm text-slate-500">{product.category}</p>
              <div className="mt-1">
                <p className="font-medium text-slate-900">{product.salePrice ? `$${product.salePrice}` : `$${product.price}`}</p>
                <p className="text-sm text-slate-600">{product.salePrice ? formatNairaPrice(product.salePrice) : formatNairaPrice(product.price)}</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-700">
              You&apos;ll be redirected to our secure payment processor to complete your purchase. After payment, you&apos;ll receive immediate access to your product.
            </p>
          </div>
          <div className="mt-4 flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>Cancel</Button>
            <Button asChild className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
              <a href={product.squadcoLink} target="_blank" rel="noopener noreferrer" onClick={() => { track(product.id, product.title, "purchase_click"); setShowPaymentDialog(false) }}>
                Proceed to Payment
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Download Modal ── */}
      <DownloadModal
        product={product}
        open={showDownloadModal}
        onOpenChange={setShowDownloadModal}
        onComplete={handleDownloadComplete}
      />
    </>
  )
}
