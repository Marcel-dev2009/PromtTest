export type ProductType = "course" | "ebook" | "template" | "physical" | "membership" | "webinar"

export interface Product {
  id: string
  title: string
  description: string
  type: ProductType
  image: string
  price: number
  salePrice: number | null
  category: string
  featured: boolean
  squadcoLink: string
  details?: {
    duration?: string
    pages?: number
    format?: string[]
    level?: string
    includes?: string[]
    shipping?: string
  }
}

export const products: Product[] = [
  {
    id: "web-dev-masterclass",
    title: "Web Development Masterclass",
    description:
      "A comprehensive course covering modern web development techniques from fundamentals to advanced concepts.",
    type: "course",
    image: "/web-development-masterclass.png",
    price: 199.99,
    salePrice: 149.99,
    category: "Courses",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/web-development-masterclass",
    details: {
      duration: "40 hours",
      level: "All Levels",
      includes: ["Lifetime access", "Certificate", "Projects", "Community access"],
    },
  },
  {
    id: "digital-transformation-guide",
    title: "Digital Transformation Guide",
    description: "A comprehensive guide to implementing digital transformation in your organization.",
    type: "ebook",
    image: "/digital-transformation-ebook.png",
    price: 39.99,
    salePrice: 29.99,
    category: "E-Books",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/digital-transformation-guide",
    details: {
      pages: 220,
      format: ["PDF", "EPUB", "MOBI"],
      level: "Advanced",
    },
  },
  {
    id: "content-creation-templates",
    title: "Content Creation Templates Bundle",
    description: "Premium templates for social media, blogs, and video scripts to streamline your content creation.",
    type: "template",
    image: "/content-creation-masterclass.png",
    price: 49.99,
    salePrice: null,
    category: "Templates",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/content-templates",
    details: {
      format: ["Canva", "Photoshop", "Word"],
      includes: ["50+ templates", "Monthly updates", "Usage guide"],
    },
  },
  {
    id: "leadership-journal",
    title: "Leadership Reflection Journal",
    description: "A beautifully designed physical journal with prompts and exercises for leadership development.",
    type: "physical",
    image: "/leadership-digital-age.png",
    price: 29.99,
    salePrice: null,
    category: "Physical Products",
    featured: false,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/leadership-journal",
    details: {
      pages: 180,
      shipping: "Worldwide shipping available",
      includes: ["Premium hardcover", "Bookmark ribbon", "Pen holder"],
    },
  },
  {
    id: "tech-innovation-webinar",
    title: "Tech Innovation Webinar Series",
    description: "Live webinar series exploring the latest technology innovations and their business applications.",
    type: "webinar",
    image: "/tech-innovation-guide.png",
    price: 79.99,
    salePrice: 59.99,
    category: "Webinars",
    featured: false,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/tech-webinar",
    details: {
      duration: "4 sessions, 90 minutes each",
      includes: ["Live Q&A", "Recordings", "Resource materials"],
    },
  },
  {
    id: "mentorship-program",
    title: "Digital Leadership Mentorship",
    description: "One-on-one mentorship program for aspiring digital leaders and entrepreneurs.",
    type: "membership",
    image: "/career-mentorship-program.png",
    price: 299.99,
    salePrice: null,
    category: "Memberships",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/mentorship",
    details: {
      duration: "3 months",
      includes: ["Weekly 1:1 calls", "Personalized roadmap", "Priority support"],
    },
  },
]

export const categories = [
  { id: "courses", name: "Courses", count: 3, icon: "Graduation" },
  { id: "ebooks", name: "E-Books", count: 2, icon: "BookOpen" },
  { id: "templates", name: "Templates", count: 4, icon: "FileTemplate" },
  { id: "physical", name: "Physical Products", count: 2, icon: "Package" },
  { id: "webinars", name: "Webinars", count: 3, icon: "Video" },
  { id: "memberships", name: "Memberships", count: 1, icon: "Users" },
]
