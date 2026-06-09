"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, Video, Users, Globe } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

// Availability data
const availabilityData = [
  {
    day: "Monday",
    slots: [
      { time: "2:00 PM - 4:00 PM", type: "Mentorship Sessions", icon: <Users className="h-4 w-4" /> },
    ],
  },
  {
    day: "Tuesday",
    slots: [
      { time: "9:00 AM - 11:00 AM", type: "Virtual Meetings", icon: <Video className="h-4 w-4" /> },
      {
        time: "1:00 PM - 3:00 PM",
        type: "In-Person Meetings",
        icon: <MapPin className="h-4 w-4" />,
        ctaLabel: "Book via form",
        ctaLink: "#contact-form",
      },
    ],
  },
  {
    day: "Wednesday",
    slots: [
      { time: "11:00 AM - 1:00 PM", type: "Virtual Meetings", icon: <Video className="h-4 w-4" /> }
    ],
  },
  {
    day: "Friday",
    slots: [
      {
        time: "10:00 PM - 12:00 PM",
        type: "In-Person Meetings",
        icon: <MapPin className="h-4 w-4" />,
        ctaLabel: "Book via form",
        ctaLink: "#contact-form",
      },
      { time: "8:30 PM - 10:00 PM", type: "Virtual Meetings", icon: <Video className="h-4 w-4" /> },
    ],
  },
  {
    day: "Saturday",
    slots: [
      { time: "6:00 PM - 8:00 PM", type: "Virtual Meetings", icon: <Video className="h-4 w-4" /> }
    ],
  },
]

// Time zone data
const timeZones = [
  { code: "WAT", name: "West Africa Time (Lagos)", offset: "+01:00" },
  { code: "GMT", name: "Greenwich Mean Time (London)", offset: "+00:00" },
  { code: "EST", name: "Eastern Standard Time (New York)", offset: "-05:00" },
  { code: "PST", name: "Pacific Standard Time (Los Angeles)", offset: "-08:00" },
]

export default function ContactAvailability() {
  return (
    <section id="availability" className="py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge className="mb-4 inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-100 to-primary-100 px-3 py-1.5 text-sm font-medium text-primary-700">
            <Calendar className="h-3.5 w-3.5 text-primary-600" />
            <span>Availability</span>
          </Badge>

          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl font-playfair">When Can We Connect?</h2>

          <p className="mt-4 text-lg text-slate-600">
            I&apos;ve set aside dedicated time slots for meetings, consultations, and collaborations. Check my availability
            below and choose a time that works for you.
          </p>

          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Availability Calendar */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-secondary-50 to-primary-50 p-4 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">Weekly Availability</h3>
                  <Badge variant="outline" className="bg-white text-slate-700 border-slate-300 font-medium">
                    <Clock className="mr-1 h-3 w-3" /> Regular Hours
                  </Badge>
                </div>
              </div>

              <div className="divide-y divide-slate-200">
                {availabilityData.map((day, index) => (
                  <motion.div
                    key={day.day}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="p-4 hover:bg-slate-50"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <h4 className="font-medium text-slate-900 mb-2 sm:mb-0">{day.day}</h4>
                      <div className="space-y-2 sm:space-y-0 sm:flex sm:gap-4">
                        {day.slots.map((slot, slotIndex) => (
                          <div
                            key={slotIndex}
                            className="flex items-center rounded-full bg-white px-3 py-1 text-sm border border-slate-200 shadow-sm"
                          >
                            <span className="mr-1.5 text-primary-600">{slot.icon}</span>
                            <span className="font-medium text-slate-700">{slot.time}</span>
                            <span className="mx-1.5 text-slate-400">•</span>
                            <span className="text-slate-600">{slot.type}</span>
                            {slot.ctaLink && slot.ctaLabel ? (
                              <>
                                <span className="mx-1.5 text-slate-400">•</span>
                                <Link
                                  href={slot.ctaLink}
                                  className="font-semibold text-primary-700 underline-offset-2 hover:text-primary-800 hover:underline"
                                >
                                  {slot.ctaLabel}
                                </Link>
                              </>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Time Zone Information */}
          <div>
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm h-full">
              <div className="bg-gradient-to-r from-secondary-50 to-primary-50 p-4 border-b border-slate-200">
                <div className="flex items-center">
                  <Globe className="mr-2 h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-semibold text-slate-900">Time Zones</h3>
                </div>
              </div>

              <div className="p-4 space-y-6">
                <p className="text-slate-600 text-sm">
                  All times are listed in West Africa Time (WAT). Below are conversions to common time zones:
                </p>

                <div className="space-y-3">
                  {timeZones.map((zone, index) => (
                    <motion.div
                      key={zone.code}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50"
                    >
                      <div>
                        <span className="font-medium text-slate-900">{zone.code}</span>
                        <p className="text-sm text-slate-600">{zone.name}</p>
                      </div>
                      <Badge
                        variant={zone.code === "WAT" ? "default" : "outline"}
                        className={zone.code === "WAT" ? "bg-primary-100 text-primary-800 hover:bg-primary-200" : "bg-white text-slate-700 border-slate-300 font-medium"}
                      >
                        {zone.offset}
                      </Badge>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <h4 className="font-medium text-slate-900 mb-2">Need a Different Time?</h4>
                  <p className="text-sm text-slate-600 mb-4">
                    If none of these times work for you, please mention your preferred time in your message, and I&apos;ll do
                    my best to accommodate.
                  </p>
                  <Badge className="bg-gradient-to-r from-secondary-100 to-primary-100 text-primary-800 border-0">
                    Flexible Scheduling Available
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
