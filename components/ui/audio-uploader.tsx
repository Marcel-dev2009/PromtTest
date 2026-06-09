"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export interface UploadedAudio {
  url: string
  public_id: string
  duration?: number
  format?: string
}

interface Props {
  value: UploadedAudio | null
  onChange: (audio: UploadedAudio | null) => void
  folder?: string
  overwritePublicId?: string | null
  overwrite?: boolean
}

export function AudioUploader({ value, onChange, folder = "audio", overwritePublicId = null, overwrite = false }: Props) {
  const [uploading, setUploading] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      // Request signature
      const sigRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          folder,
          public_id: overwrite && overwritePublicId ? overwritePublicId : undefined,
          overwrite: overwrite && !!overwritePublicId,
          invalidate: overwrite && !!overwritePublicId,
        }),
      })
      if (!sigRes.ok) throw new Error('Signature request failed')
      const sigJson = await sigRes.json()
      const { signature, timestamp, apiKey, cloudName } = sigJson

      const form = new FormData()
      form.append("file", file)
      form.append("api_key", apiKey)
      form.append("timestamp", timestamp.toString())
      form.append("signature", signature)
      form.append("folder", folder)
      form.append("resource_type", "auto")
      if (overwrite && overwritePublicId) {
        form.append("public_id", overwritePublicId)
        form.append("overwrite", "1")
        form.append("invalidate", "1")
      }

      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
        method: "POST",
        body: form,
      })
      const uploadJson = await uploadRes.json()
      if (uploadJson.error) throw new Error(uploadJson.error.message)

      onChange({
        url: uploadJson.secure_url,
        public_id: uploadJson.public_id,
        duration: uploadJson.duration,
        format: uploadJson.format,
      })
    } catch (err) {
      console.error(err)
      alert("Audio upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-4">
        <input
          type="file"
          accept="audio/*"
          onChange={handleFile}
          disabled={uploading}
          className="text-sm"
        />
        {value && (
          <audio controls src={value.url} className="h-10" />
        )}
      </div>
      {uploading && <div className="text-xs text-gray-500">Uploading...</div>}
      {value && (
        <div className="text-xs text-gray-600">Public ID: {value.public_id} {value.duration ? `· ${value.duration}s` : ""}</div>
      )}
      {value && (
        <Button type="button" variant="outline" size="sm" onClick={() => onChange(null)}>Remove</Button>
      )}
    </div>
  )
}
