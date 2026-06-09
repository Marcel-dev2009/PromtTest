"use client"

import { motion } from "framer-motion"
import { Mail, Phone, Calendar, MapPin, MessageSquare, Video, Users, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const contactOptions = [
  {
    icon: <Mail className="h-6 w-6" />,
    title: "Email",
    description: "For general inquiries and information",
    action: "contact@owohrejoice.com",
    link: "mailto:contact@owohrejoice.com",
    color: "from-blue-500/20 to-blue-600/20",
    textColor: "text-blue-400",
  },
  {
    icon: <Phone className="h-6 w-6" />,
    title: "Phone",
    description: "For urgent matters and direct communication",
    action: "Schedule a Call",
    link: "#contact-form",
    color: "from-green-500/20 to-green-600/20",
    textColor: "text-green-400",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Schedule",
    description: "Book a meeting or consultation",
    action: "Check Availability",
    link: "#availability",
    color: "from-purple-500/20 to-purple-600/20",
    textColor: "text-purple-400",
  },
  {
    icon: <MessageSquare className="h-6 w-6" />,
    title: "Chat",
    description: "Quick questions and immediate responses",
    action: "Start a Conversation",
    link: "#contact-form",
    color: "from-amber-500/20 to-amber-600/20",
    textColor: "text-amber-400",
  },
  {
    icon: <Video className="h-6 w-6" />,
    title: "Virtual Meeting",
    description: "Face-to-face discussions and presentations",
    action: "Request a Meeting",
    link: "#contact-form",
    color: "from-red-500/20 to-red-600/20",
    textColor: "text-red-400",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Speaking Request",
    description: "Invite me to speak at your event",
    action: "Submit Request",
    link: "#contact-form",
    color: "from-cyan-500/20 to-cyan-600/20",
    textColor: "text-cyan-400",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Collaboration",
    description: "Partner on projects and initiatives",
    action: "Propose Collaboration",
    link: "#contact-form",
    color: "from-pink-500/20 to-pink-600/20",
    textColor: "text-pink-400",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Location",
    description: "For in-person meetings and events",
    action: "View on Map",
    link: "#map",
    color: "from-orange-500/20 to-orange-600/20",
    textColor: "text-orange-400",
  },
]

export default function ContactOptions() {
  return (
    <section id="contact-options" className="relative overflow-hidden bg-white py-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-white" />
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-[0.03]" />
        <div className="absolute left-0 top-16 h-px w-full bg-gradient-to-r from-transparent via-primary-700/15 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-playfair text-3xl font-bold text-slate-900 md:text-4xl">Multiple Ways to Connect</h2>
          <p className="mt-4 text-lg text-slate-600">
            Choose the communication channel that works best for you. I&apos;m accessible through various platforms to ensure
            seamless connection.
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-secondary-500 to-primary-500" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactOptions.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={option.link}>
                <Card className="group h-full border-slate-200/80 bg-white text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/10">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div
                      className={`mb-4 rounded-full bg-gradient-to-r p-3 ${option.color} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <div className={option.textColor}>{option.icon}</div>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-slate-900">{option.title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-slate-600">{option.description}</p>
                    <span className="mt-auto text-sm font-semibold text-primary-700 transition-colors group-hover:text-primary-800 group-hover:underline">
                      {option.action}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
