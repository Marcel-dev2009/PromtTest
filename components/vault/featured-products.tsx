"use client"

import { motion } from "framer-motion"
import { Clock, FileText, Package, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { products } from "@/data/vault-data"
import { useState, useEffect } from "react"

// Get only featured products
const featuredProducts = products.filter((product) => product.featured)

// Currency conversion rate (for demonstration)
const USD_TO_NGN = 1500

export default function FeaturedProducts() {
  const [isNigeria, setIsNigeria] = useState(false)

  // Detect if user is from Nigeria (simplified for demo)
  useEffect(() => {
    // In a real implementation, you would use a geolocation API
    // This is just a placeholder for demonstration
    const checkLocation = async () => {
      try {
        // Simulate geolocation check
        // In a real app, you'd use a service like ipinfo.io or similar
        const isFromNigeria = false // Set this based on actual geolocation
        setIsNigeria(isFromNigeria)
      } catch (error) {
        console.error("Error detecting location:", error)
        setIsNigeria(false)
      }
    }

    checkLocation()
  }, [])

  // Format price in Naira
  const formatNairaPrice = (price: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price * USD_TO_NGN)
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
                    width={500}
                    height={300}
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
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                    {product.category}
                  </Badge>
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
                  {/* Dual currency display */}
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

                <div className="flex space-x-3">
                  <Button asChild className="flex-1 bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                    <Link href={`/my-vault/product/${product.id}`} className="flex items-center justify-center">
                      <span>View Details</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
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
    </section>
  )
}
