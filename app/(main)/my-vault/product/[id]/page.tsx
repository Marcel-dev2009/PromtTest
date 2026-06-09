import { products } from "@/components/data/vault-data"
import ProductDetail from "@/components/vault/product-detail"
import { notFound } from "next/navigation"

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = products.find((p: { id: string }) => p.id === id)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}
