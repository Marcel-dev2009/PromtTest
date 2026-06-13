"use client"

import { motion } from "framer-motion"
import { Clock, FileText, Package, ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { products, type Product } from "@/data/vault-data"
import { useState } from "react"
import DownloadModal from "@/components/vault/download-modal"

const featuredProducts = products.filter((p) => p.featured)
const USD_TO_NGN = 1500

const formatNairaPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency", currency: "NGN",
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(price * USD_TO_NGN)

export default function FeaturedProducts() {
  const [downloadTarget, setDownloadTarget] = useState<Product | null>(null)

  const handleDownloadComplete = (product: Product, _format: string) => {
    window.open(product.squadcoLink, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="featured-products" className="bg-white py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-3 border-purple-200 bg-purple-50 text-purple-800">
            Featured Products
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Handpicked Resources for You
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Explore these carefully selected resources designed to help you achieve your professional goals.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <Link href={`/my-vault/product/${product.id}`} className="block">
                <div className="relative h-48 overflow-hidden sm:h-56">
                  <Image
                    src={product.image || "/placeholder.svg?height=500&width=800&query=digital product"}
                    alt={product.title}
                    width={500} height={300}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.salePrice && (
                    <div className="absolute right-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-medium text-white">
                      Sale
                    </div>
                  )}
                </div>
              </Link>

              <div className="p-5">
                <div className="mb-2 flex items-center justify-between">
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">{product.category}</Badge>
                </div>

                <Link href={`/my-vault/product/${product.id}`} className="block">
                  <h3 className="mb-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-purple-600">
                    {product.title}
                  </h3>
                </Link>

                <p className="mb-4 text-sm text-slate-600 line-clamp-2">{product.description}</p>

                <div className="mb-4 flex items-center text-sm text-slate-500">
                  {product.details?.duration && (
                    <div className="mr-4 flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      <span>{product.details.duration}</span>
                    </div>
                  )}
                  {product.details?.pages && (
                    <div className="mr-4 flex items-center">
                      <FileText className="mr-1 h-4 w-4" />
                      <span>{product.details.pages} pages</span>
                    </div>
                  )}
                  {product.type === "physical" && (
                    <div className="flex items-center">
                      <Package className="mr-1 h-4 w-4" />
                      <span>Physical Product</span>
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  {product.salePrice ? (
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-slate-900">${product.salePrice}</span>
                        <span className="ml-2 text-sm text-slate-500 line-through">${product.price}</span>
                      </div>
                      <div className="text-sm text-slate-600">
                        {formatNairaPrice(product.salePrice)}{" "}
                        <span className="text-xs text-slate-500 line-through">{formatNairaPrice(product.price)}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-slate-900">${product.price}</div>
                      <div className="text-sm text-slate-600">{formatNairaPrice(product.price)}</div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button asChild className="flex-1 bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                    <Link href={`/my-vault/product/${product.id}`} className="flex items-center justify-center">
                      <span>View Details</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    title="Download"
                    className="shrink-0 border-slate-200 text-slate-600 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                    onClick={() => setDownloadTarget(product)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
          >
            <Link href="/my-vault/store" className="inline-flex items-center">
              <span>View Full Store</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* ── Download Modal (shared across cards) ── */}
      {downloadTarget && (
        <DownloadModal
          product={downloadTarget}
          open={!!downloadTarget}
          onOpenChange={(open) => { if (!open) setDownloadTarget(null) }}
          onComplete={(format) => handleDownloadComplete(downloadTarget, format)}
        />
      )}
    </section>
  )
}
