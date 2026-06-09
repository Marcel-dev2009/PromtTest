"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Calendar, ChevronDown, ChevronUp, ExternalLink, FileCheck, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// Certifications data
const certifications = [
  {
    id: "aws-solutions-architect",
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
  {
    id: "microsoft-azure-expert",
    title: "Microsoft Azure Expert",
    category: "Cloud Computing",
    year: "2021",
    image: "/placeholder.svg?key=ilpxq",
    description: "Expert-level certification demonstrating advanced skills in Azure cloud services and architecture.",
    longDescription: [
      "The Microsoft Certified: Azure Solutions Architect Expert certification validates my expertise in designing and implementing solutions that run on Microsoft Azure, including aspects of compute, network, storage, and security.",
      "This certification demonstrates my ability to:",
      "• Design and implement infrastructure solutions",
      "• Design and implement networking solutions",
      "• Design and implement security solutions",
      "• Design and implement solutions for apps",
      "• Design and implement solutions for data platforms",
    ],
    link: "https://learn.microsoft.com/en-us/certifications/azure-solutions-architect/",
    verificationLink: "https://learn.microsoft.com/en-us/users/example/credentials",
    expiryDate: "2024-11-30",
  },
  {
    id: "certified-scrum-master",
    title: "Certified Scrum Master",
    category: "Project Management",
    year: "2022",
    image: "/placeholder.svg?key=qj9u1",
    description: "Professional certification in Scrum methodologies and Agile project management.",
    longDescription: [
      "As a Certified ScrumMaster® (CSM®), I have been trained to help project teams use Scrum effectively, increasing the likelihood of successfully delivering products and services to customers.",
      "This certification validates my understanding of:",
      "• Scrum values, practices, and applications",
      "• The Scrum Master role and responsibilities",
      "• How to facilitate Scrum events and foster team collaboration",
      "• How to help the Product Owner maintain the product backlog",
      "• Techniques for resolving conflicts and removing impediments",
    ],
    link: "https://www.scrumalliance.org/certifications/practitioners/certified-scrummaster-csm",
    verificationLink: "https://certification.scrumalliance.org/accounts/example",
    expiryDate: "2024-05-18",
  },
  {
    id: "certified-ethical-hacker",
    title: "Certified Ethical Hacker",
    category: "Cybersecurity",
    year: "2020",
    image: "/placeholder.svg?key=ohn9x",
    description: "Advanced certification in network security, ethical hacking, and countermeasures.",
    longDescription: [
      "The Certified Ethical Hacker (CEH) certification demonstrates my understanding of how to look for weaknesses and vulnerabilities in target systems using the same knowledge and tools as a malicious hacker, but in a lawful and legitimate manner.",
      "This certification covers:",
      "• Footprinting and reconnaissance techniques",
      "• Scanning networks and enumeration",
      "• System hacking and malware threats",
      "• Sniffing, social engineering, and denial-of-service",
      "• Session hijacking and web server hacking",
      "• Web application vulnerabilities and SQL injection",
      "• Wireless network and mobile platform hacking",
      "• Cloud computing and IoT security",
      "• Cryptography and security best practices",
    ],
    link: "https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/",
    verificationLink: "https://aspen.eccouncil.org/VerifyBadge?example",
    expiryDate: "2023-12-31",
  },
]

// Categories for filtering
const categories = [...new Set(certifications.map((cert) => cert.category))]

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [expandedCert, setExpandedCert] = useState<string | null>(null)

  // Filter certifications based on search term and category
  const filteredCertifications = certifications.filter((cert) => {
    const matchesSearch =
      cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.year.includes(searchTerm)

    const matchesCategory = selectedCategory ? cert.category === selectedCategory : true

    return matchesSearch && matchesCategory
  })

  // Determine which certifications to display based on showAll state
  const displayedCertifications = showAll ? filteredCertifications : filteredCertifications.slice(0, 3)

  // Toggle expanded certification
  const toggleExpandCert = (id: string) => {
    if (expandedCert === id) {
      setExpandedCert(null)
    } else {
      setExpandedCert(id)
    }
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 -left-20 h-[400px] w-[400px] rounded-full bg-primary-800/20 blur-[100px]"
          animate={{
            x: [0, 40, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 -right-20 h-[400px] w-[400px] rounded-full bg-secondary-700/20 blur-[100px]"
          animate={{
            x: [0, -40, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="relative inline-block">
              <span className="relative z-10">Professional Certifications</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Industry-recognized credentials validating expertise and knowledge
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              placeholder="Search certifications..."
              className="border-slate-700 bg-slate-800 pl-10 text-white placeholder:text-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedCategory === null ? "default" : "outline"}
              className={`cursor-pointer ${selectedCategory === null
                  ? "bg-primary-500 hover:bg-primary-600 text-white"
                  : "text-slate-300 hover:bg-slate-700 border-slate-600"
                }`}
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Badge>
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`cursor-pointer ${selectedCategory === category
                    ? "bg-primary-500 hover:bg-primary-600 text-white"
                    : "text-slate-300 hover:bg-slate-700 border-slate-600"
                  }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedCertifications.length > 0 ? (
            displayedCertifications.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                {/* Certification Badge */}
                <div className="relative aspect-square overflow-hidden bg-slate-900">
                  <Image src={cert.image || "/placeholder.svg"} alt={cert.title} fill className="object-contain p-6" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-transparent py-6" />
                </div>

                {/* Certification Details */}
                <div className="p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <FileCheck className="h-5 w-5 text-primary-400" />
                    <span className="text-sm font-medium text-primary-400">{cert.category}</span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-white">{cert.title}</h3>

                  <div className="mb-4 flex items-center gap-2 text-sm text-slate-400">
                    <Calendar className="h-4 w-4" />
                    <span>{cert.year}</span>
                    {cert.expiryDate && (
                      <span className="rounded-full bg-slate-700 px-2 py-0.5 text-xs">
                        Valid until{" "}
                        {new Date(cert.expiryDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                      </span>
                    )}
                  </div>

                  {expandedCert === cert.id ? (
                    <div className="mb-4">
                      <div className="prose prose-invert prose-slate max-w-none text-slate-200">
                        {cert.longDescription
                          ? cert.longDescription.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
                          : cert.description}
                      </div>
                    </div>
                  ) : (
                    <p className="mb-4 text-slate-300">{cert.description}</p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleExpandCert(cert.id)}
                      className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
                    >
                      {expandedCert === cert.id ? (
                        <>
                          Show Less <ChevronUp className="ml-1 h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Show More <ChevronDown className="ml-1 h-4 w-4" />
                        </>
                      )}
                    </Button>

                    {cert.link && (
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="text-primary-400 hover:bg-primary-900/50 hover:text-primary-300"
                      >
                        <Link href={cert.link}>
                          Official Page <ExternalLink className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    )}

                    {cert.verificationLink && (
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="text-secondary-400 hover:bg-secondary-900/50 hover:text-secondary-300"
                      >
                        <Link href={cert.verificationLink}>
                          Verify <ExternalLink className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-500 to-primary-500 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <FileCheck className="mx-auto h-12 w-12 text-slate-600" />
              <h3 className="mt-4 text-lg font-medium text-white">No certifications found</h3>
              <p className="mt-2 text-slate-400">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Show More/Less Button */}
        {filteredCertifications.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 text-center"
          >
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
              className="border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white hover:border-slate-500"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  Show More <ChevronDown className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
