"use client"

import { useState, useRef } from "react"

export interface DraggableImageItem {
  public_id: string
  url: string
}

interface DraggableGalleryProps {
  images: DraggableImageItem[]
  onChange: (imgs: DraggableImageItem[]) => void
}

export function DraggableGallery({ images, onChange }: DraggableGalleryProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const overIndexRef = useRef<number | null>(null)

  const reorder = (from: number, to: number) => {
    if (from === to) return
    const next = [...images]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    onChange(next)
  }

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>, idx: number) => {
    if (e.metaKey || e.ctrlKey) return
    if (e.key === "ArrowUp" && idx > 0) {
      e.preventDefault(); reorder(idx, idx - 1)
      ;(e.currentTarget.parentElement?.children[idx - 1] as HTMLElement | undefined)?.focus()
    }
    if (e.key === "ArrowDown" && idx < images.length - 1) {
      e.preventDefault(); reorder(idx, idx + 1)
      ;(e.currentTarget.parentElement?.children[idx + 1] as HTMLElement | undefined)?.focus()
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault(); onChange(images.filter((_, i) => i !== idx))
    }
  }

  return (
    <div className="space-y-2">
      <div className="text-xs text-gray-600 dark:text-gray-400">Drag items to reorder. Arrow Up/Down or Delete work when focused.</div>
      <div className="flex flex-col gap-2">
        {images.map((img, idx) => (
          <div
            key={img.public_id + idx}
            className="group flex items-center gap-3 rounded border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 p-2"
            draggable
            onDragStart={() => { setDragIndex(idx) }}
            onDragOver={(e) => { e.preventDefault(); overIndexRef.current = idx }}
            onDrop={() => { if (dragIndex !== null && overIndexRef.current !== null) { reorder(dragIndex, overIndexRef.current) } setDragIndex(null); overIndexRef.current = null }}
            onDragEnd={() => { setDragIndex(null); overIndexRef.current = null }}
            tabIndex={0}
            onKeyDown={(e) => onKey(e, idx)}
          >
            <img src={img.url} alt="gallery" className="h-16 w-16 rounded object-cover border" />
            <span className="text-xs text-gray-600 dark:text-gray-400 select-none">#{idx + 1}</span>
            <button
              type="button"
              onClick={() => onChange(images.filter((_, i) => i !== idx))}
              className="ml-auto rounded px-2 py-1 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >Remove</button>
            <span className="cursor-move select-none text-xs text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300">⇅</span>
          </div>
        ))}
        {images.length === 0 && (
          <div className="rounded border border-dashed border-gray-300 dark:border-slate-600 p-4 text-center text-xs text-gray-500 dark:text-gray-400">No images yet. Upload below.</div>
        )}
      </div>
    </div>
  )
}
