"use client"
import { motion } from "framer-motion"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
// import { products } from "@/components/data/vault-data"
import { products } from "@/data/vault-data"
// Get only featured products (limit to 3 for the peek)
const featuredProducts = products.filter((product) => product.featured).slice(0, 3)

// Currency conversion rate (for demonstration)
const USD_TO_NGN = 1500

// Format price in Naira
const formatNairaPrice = (price: number) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price * USD_TO_NGN)
}

export default function ProductPeek() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-3 border-primary-400/30 bg-primary-900/20 text-primary-400">
            Digital Products
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="relative inline-block">
              <span className="relative z-10">Explore My Digital Vault</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Discover premium resources designed to help you excel in today&apos;s digital landscape and transform your
            career.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary-900/20"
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
                  <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                    {product.category}
                  </Badge>
                </div>

                <Link href={`/my-vault/product/${product.id}`} className="block">
                  <h3 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-primary-400">
                    {product.title}
                  </h3>
                </Link>

                <p className="mb-4 text-sm text-slate-300 line-clamp-2">{product.description}</p>

                <div className="mb-4">
                  {/* Dual currency display */}
                  {product.salePrice ? (
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-white">${product.salePrice}</span>
                        <span className="ml-2 text-sm text-slate-400 line-through">${product.price}</span>
                      </div>
                      <div className="text-sm text-slate-300">
                        {formatNairaPrice(product.salePrice)}{" "}
                        <span className="text-xs text-slate-400 line-through">{formatNairaPrice(product.price)}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-white">${product.price}</div>
                      <div className="text-sm text-slate-300">{formatNairaPrice(product.price)}</div>
                    </div>
                  )}
                </div>

                <div className="flex space-x-3">
                  <Button
                    asChild
                    className="flex-1 bg-gradient-to-r from-secondary-600 to-primary-600 text-white hover:from-secondary-700 hover:to-primary-700"
                  >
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
            size="lg"
            className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white hover:from-secondary-700 hover:to-primary-700"
          >
            <Link href="/my-vault" className="inline-flex items-center">
              <span>Explore All Products</span>
              <ExternalLink className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
