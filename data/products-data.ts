export interface Product {
  id: string
  title: string
  description: string
  image: string
  price: number
  category: string
  features: string[]
  specifications: Record<string, string>
  gallery?: string[]
  link?: string
}

export const products: Product[] = [
  {
    id: "product-1",
    title: "Product 1",
    description: "Description of product 1",
    image: "/placeholder.svg",
    price: 99.99,
    category: "Category 1",
    features: ["Feature 1", "Feature 2", "Feature 3"],
    specifications: {
      "Spec 1": "Value 1",
      "Spec 2": "Value 2",
    },
    gallery: ["/placeholder.svg", "/placeholder.svg"],
    link: "https://example.com/product-1",
  },
  // Add more products as needed
] 