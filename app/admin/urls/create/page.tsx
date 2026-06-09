"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function CreateUrlPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    slug: "",
    destination_url: "",
    title: "",
    description: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [slugError, setSlugError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    // Validate slug format
    if (name === "slug") {
      const slugRegex = /^[a-z0-9-]+$/
      if (value && !slugRegex.test(value)) {
        setSlugError("Slug can only contain lowercase letters, numbers, and hyphens")
      } else {
        setSlugError("")
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (slugError) {
      return
    }

    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("/api/urls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create URL")
      }

      // Redirect to URL management page
      router.push("/admin/urls")
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Create New URL</h1>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
                Slug <span className="text-red-500">*</span>
              </label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                  owohrejoice.com/
                </span>
                <input
                  type="text"
                  id="slug"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  required
                  className="focus:ring-primary-500 focus:border-primary-500 flex-1 block w-full rounded-none rounded-r-md sm:text-sm border-gray-300"
                  placeholder="branding"
                />
              </div>
              {slugError && <p className="mt-1 text-sm text-red-600">{slugError}</p>}
              <p className="mt-1 text-sm text-gray-500">
                The short URL path (e.g., "branding" for owohrejoice.com/branding)
              </p>
            </div>

            <div>
              <label htmlFor="destination_url" className="block text-sm font-medium text-gray-700">
                Destination URL <span className="text-red-500">*</span>
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  id="destination_url"
                  name="destination_url"
                  value={formData.destination_url}
                  onChange={handleChange}
                  required
                  className="focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="/mastering-the-art-of-digital-branding"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Where users will be redirected to (can be a relative or absolute URL)
              </p>
            </div>

            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Title (Optional)
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="Digital Branding Guide"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">A descriptive title for your reference</p>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description (Optional)
              </label>
              <div className="mt-1">
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className="focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="Redirect to the digital branding masterclass page"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">Additional notes about this URL</p>
            </div>

            <div className="flex justify-end space-x-3">
              <Link
                href="/admin/urls"
                className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600 px-4 py-2 rounded-md border"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting || !!slugError}
                className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none px-4 py-2 rounded-md disabled:opacity-50"
              >
                {isSubmitting ? "Creating..." : "Create URL"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
