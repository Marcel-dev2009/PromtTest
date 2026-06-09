"use client"

import { motion } from "framer-motion"
import { Star, Award, Users } from "lucide-react"
import Image from "next/image"

export default function InstructorSection() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="relative h-80 w-80 overflow-hidden rounded-full border-8 border-white shadow-xl sm:h-96 sm:w-96">
              <Image src="/owoh-rejoice-portrait.png" alt="Owoh Rejoice" fill className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">About Owoh Rejoice</h2>

            <h3 className="mb-2 text-xl font-bold text-slate-900">Digital Transformation Expert & Creator</h3>
            <p className="mb-4 text-slate-600">Helping individuals and organizations thrive in the digital age</p>

            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="ml-1 text-slate-700">4.9 Average Rating</span>
              </div>
              <div className="flex items-center">
                <Award className="h-5 w-5 text-slate-700" />
                <span className="ml-1 text-slate-700">15+ Products</span>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 text-slate-700" />
                <span className="ml-1 text-slate-700">10,000+ Customers</span>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <p>
                Owoh Rejoice is a renowned digital transformation expert with over a decade of experience in the tech
                industry. She specializes in helping individuals and organizations navigate the complexities of the
                digital landscape through education, products, and strategic guidance.
              </p>

              <p>
                With a background in software development, project management, and business strategy, Rejoice brings a
                holistic approach to her work. Her products are known for their practical, real-world applications and
                clear, concise solutions to complex challenges.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
