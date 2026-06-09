"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export type UploadedImage = {
  url: string
  public_id: string
}

export function ImageUploader({
  value,
  onChange,
  folder = "site/uploads",
  label = "Upload Image",
}: {
  value?: UploadedImage | null
  onChange: (img: UploadedImage | null) => void
  folder?: string
  label?: string
}) {
  const [loading, setLoading] = useState(false)

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setLoading(true)
      const res = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      })
      const { signature, timestamp, apiKey, cloudName } = await res.json()

      const formData = new FormData()
      formData.append("file", file)
      formData.append("api_key", apiKey)
      formData.append("timestamp", String(timestamp))
      formData.append("signature", signature)
      formData.append("folder", folder)

      const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`
      const up = await fetch(uploadUrl, { method: "POST", body: formData })
      const data = await up.json()

      onChange({ url: data.secure_url, public_id: data.public_id })
    } catch (err) {
      console.error("Upload failed", err)
      onChange(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <input type="file" accept="image/*" onChange={onFileChange} disabled={loading} />
        <Button type="button" variant="outline" disabled>
          {loading ? "Uploading..." : label}
        </Button>
      </div>
      {value?.url && (
        <div className="text-sm text-gray-600 truncate">{value.url}</div>
      )}
    </div>
  )
}
