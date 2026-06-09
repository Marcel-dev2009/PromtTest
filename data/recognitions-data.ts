export type RecognitionType = "award" | "certification" | "press"

export interface Recognition {
  id: string
  type: RecognitionType
  title: string
  category: string
  year?: string
  date?: string
  publication?: string
  image: string
  description: string
  longDescription?: string[]
  link?: string
  blogPost?: string
  verificationLink?: string
  expiryDate?: string
  gallery?: string[]
  excerpt?: string[]
}

export const recognitions: Recognition[] = [
  // Awards
  {
    id: "forbes-under-30",
    type: "award",
    title: "Forbes Under 30",
    category: "Technology & Innovation",
    year: "2022",
    image: "/forbes-under-30-trophy.png",
    description:
      "Recognized in the prestigious Forbes Under 30 list for contributions to technology and social impact. This recognition highlights individuals who are changing the course of business and making significant impacts in their industries.",
    longDescription: [
      "Being named to the Forbes Under 30 list was a significant milestone in my career. The recognition came after years of dedicated work in technology innovation and social impact projects across multiple continents.",
      "The selection process involved a rigorous evaluation of my contributions to digital transformation initiatives, particularly in underserved communities. The judges were impressed by the scalable solutions I developed that addressed real-world challenges while maintaining commercial viability.",
      "This recognition has opened doors to new partnerships, speaking engagements, and opportunities to mentor the next generation of technology innovators.",
    ],
    link: "https://example.com/forbes-under-30",
    blogPost: "https://medium.com/@owohrejoice/my-journey-to-forbes-under-30",
    gallery: ["/forbes-under-30-ceremony.png", "/forbes-under-30-feature.png"],
  },
  {
    id: "global-changemaker",
    type: "award",
    title: "Global Changemaker Award",
    category: "Youth Leadership",
    year: "2021",
    image: "/placeholder.svg?key=ibb3i",
    description: "Honored for exceptional leadership in driving technological solutions for global challenges.",
    longDescription: [
      "The Global Changemaker Award recognizes individuals who have demonstrated exceptional leadership in addressing global challenges through innovative approaches. I was honored to receive this award for my work in leveraging technology to create sustainable solutions for communities facing significant obstacles.",
      "The award specifically highlighted my projects that combined digital literacy training with practical technology implementations that empowered local communities to solve their own challenges.",
    ],
    link: "https://example.com/global-changemaker",
    gallery: ["/global-changemaker-award.png"],
  },
  {
    id: "tech-innovation",
    type: "award",
    title: "Solar Innovation Prize",
    category: "Digital Transformation",
    year: "2020",
    image: "/placeholder.svg?key=wr7fu",
    description: "Awarded for pioneering digital transformation initiatives with measurable social impact.",
    longDescription: [
      "The Tech Innovation Prize is awarded to individuals and organizations that have demonstrated exceptional creativity and impact in using technology to transform traditional processes and systems.",
      "My award was based on a digital transformation project that helped small businesses in rural areas establish online presences during the pandemic, resulting in a 300% increase in their customer reach and significant revenue growth despite challenging economic conditions.",
    ],
    link: "https://example.com/tech-innovation",
  },

  // Certifications
  {
    id: "aws-solutions-architect",
    type: "certification",
    title: "AWS Certified Solutions Architect",
    category: "Cloud Computing",
    year: "2023",
    image: "/aws-professional-badge.png",
    description: "Professional-level certification validating expertise in designing distributed systems on AWS.",
    longDescription: [
      "The AWS Certified Solutions Architect - Professional certification is designed for individuals with extensive AWS experience. This certification validates advanced technical skills and experience in designing distributed applications and systems on the AWS platform.",
      "To earn this certification, I demonstrated:",
      "• The ability to design and deploy dynamically scalable, highly available, fault-tolerant, and reliable applications on AWS",
      "• The ability to select appropriate AWS services for designing and deploying an application based on given requirements",
      "• Migration of complex, multi-tier applications to AWS",
      "• Design and deployment of enterprise-wide scalable operations on AWS",
      "• Implementation of cost-control strategies",
      "This certification represents hundreds of hours of hands-on experience with AWS services and a deep understanding of cloud architecture principles.",
    ],
    link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/",
    verificationLink: "https://www.credly.com/badges/example",
    expiryDate: "2026-04-15",
  },
  {
    id: "google-cloud-professional",
    type: "certification",
    title: "Google Cloud Professional Architect",
    category: "Cloud Computing",
    year: "2022",
    image: "/google-cloud-professional-badge.png",
    description: "Advanced certification for designing, developing, and managing robust Google Cloud solutions.",
    longDescription: [
      "The Google Cloud Professional Cloud Architect certification enables me to design, develop, and manage robust, secure, scalable, highly available, and dynamic solutions to drive business objectives.",
      "The certification required me to demonstrate:",
      "• Designing and planning a cloud solution architecture",
      "• Managing and provisioning the cloud solution infrastructure",
      "• Designing for security and compliance",
      "• Analyzing and optimizing technical and business processes",
      "• Managing implementations of cloud architecture",
      "• Ensuring solution and operations reliability",
    ],
    link: "https://cloud.google.com/certification/cloud-architect",
    verificationLink: "https://www.credential.net/example",
    expiryDate: "2025-07-22",
  },

  // Press coverage
  {
    id: "tech-innovator-feature",
    type: "press",
    title: "Tech Innovator Changing the Digital Landscape",
    publication: "Tech Today Magazine",
    category: "Feature Article",
    date: "2023-05-15",
    image: "/tech-magazine-cover.png",
    description:
      "An in-depth feature on Owoh Rejoice's contributions to digital transformation and technology innovation.",
    link: "https://example.com/tech-today/tech-innovator",
    excerpt: [
      '"Owoh Rejoice represents a new generation of technology leaders who understand that innovation must serve a greater purpose," writes Tech Today\'s editor-in-chief. "Her approach combines technical excellence with a deep commitment to solving real-world problems."',
    ],
  },
]