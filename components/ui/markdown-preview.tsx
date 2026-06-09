"use client"

import { useRef, useEffect, useCallback, useState } from 'react'
import {
  Bold, Italic, Heading2, Heading3,
  List, ListOrdered, Quote, Link2, Eraser,
} from 'lucide-react'

export interface MarkdownEditorProps {
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
  placeholder?: string
}

// Convert legacy markdown strings to HTML so old DB content displays correctly.
function legacyToHtml(text: string): string {
  if (!text) return ''
  if (text.trimStart().startsWith('<')) return text
  let html = text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
  const blocks = html.split(/\n{2,}/)
  return blocks
    .map((block) => {
      const b = block.trim()
      if (!b) return ''
      if (/^<(h[1-6]|blockquote|li|ul|ol)/.test(b)) return b
      return `<p>${b.replace(/\n/g, '<br>')}</p>`
    })
    .filter(Boolean)
    .join('\n')
}

const TOOLBAR: { title: string; icon: React.ReactNode; action: string; value?: string }[][] = [
  [
    { title: 'Bold (Ctrl+B)', icon: <Bold size={13} />, action: 'bold' },
    { title: 'Italic (Ctrl+I)', icon: <Italic size={13} />, action: 'italic' },
  ],
  [
    { title: 'Heading 2', icon: <Heading2 size={13} />, action: 'formatBlock', value: 'h2' },
    { title: 'Heading 3', icon: <Heading3 size={13} />, action: 'formatBlock', value: 'h3' },
  ],
  [
    { title: 'Blockquote', icon: <Quote size={13} />, action: 'formatBlock', value: 'blockquote' },
    { title: 'Bullet List', icon: <List size={13} />, action: 'insertUnorderedList' },
    { title: 'Numbered List', icon: <ListOrdered size={13} />, action: 'insertOrderedList' },
  ],
  [
    { title: 'Insert Link (Ctrl+K)', icon: <Link2 size={13} />, action: 'createLink' },
    { title: 'Clear Formatting', icon: <Eraser size={13} />, action: 'removeFormat' },
  ],
]

export function MarkdownEditor({
  label,
  value,
  onChange,
  rows = 6,
  placeholder,
}: MarkdownEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const lastHtml = useRef('')
  const isProgrammaticUpdate = useRef(false)
  const [isEmpty, setIsEmpty] = useState(true)

  // Mount: load initial content (converts legacy markdown → HTML)
  useEffect(() => {
    if (!editorRef.current) return
    const html = legacyToHtml(value || '')
    editorRef.current.innerHTML = html
    lastHtml.current = html
    setIsEmpty(!editorRef.current.textContent?.trim())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // External value changes (e.g. switching tabs reloads different field)
  useEffect(() => {
    if (isProgrammaticUpdate.current || !editorRef.current) return
    const html = legacyToHtml(value || '')
    if (html !== lastHtml.current) {
      editorRef.current.innerHTML = html
      lastHtml.current = html
      setIsEmpty(!editorRef.current.textContent?.trim())
    }
  }, [value])

  const emit = useCallback(() => {
    if (!editorRef.current) return
    const html = editorRef.current.innerHTML
    const text = editorRef.current.textContent ?? ''
    setIsEmpty(!text.trim())
    lastHtml.current = html
    isProgrammaticUpdate.current = true
    onChange(html)
    isProgrammaticUpdate.current = false
  }, [onChange])

  const exec = useCallback(
    (cmd: string, val?: string) => {
      if (!editorRef.current) return
      editorRef.current.focus()
      if (cmd === 'createLink') {
        const url = window.prompt('Enter URL:')
        if (!url) return
        document.execCommand('createLink', false, url)
      } else {
        document.execCommand(cmd, false, val)
      }
      emit()
    },
    [emit],
  )

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey) {
      switch (e.key.toLowerCase()) {
        case 'b': e.preventDefault(); exec('bold'); break
        case 'i': e.preventDefault(); exec('italic'); break
        case 'k': e.preventDefault(); exec('createLink'); break
      }
    }
  }

  const minHeight = `${rows * 1.7}rem`

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">{label}</label>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow focus-within:border-primary-300 focus-within:shadow-md focus-within:shadow-primary-100/50">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-100 bg-gradient-to-r from-slate-50/80 to-white px-2.5 py-1.5">
          {TOOLBAR.map((group, gi) => (
            <div key={gi} className="flex items-center gap-0.5">
              {gi > 0 && <span className="mx-1.5 h-4 w-px shrink-0 bg-slate-200" />}
              {group.map(({ title, icon, action, value: val }) => (
                <button
                  key={title}
                  type="button"
                  title={title}
                  aria-label={title}
                  // onMouseDown prevents blur before execCommand fires
                  onMouseDown={(e) => { e.preventDefault(); exec(action, val) }}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-all hover:bg-primary-50 hover:text-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                >
                  {icon}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Editable area */}
        <div className="relative">
          {isEmpty && (
            <p className="pointer-events-none absolute left-4 top-3.5 select-none text-sm text-slate-400">
              {placeholder ?? 'Click to start editing — select text then use the toolbar to format…'}
            </p>
          )}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={emit}
            onKeyDown={onKeyDown}
            className="w-full px-4 py-3.5 text-sm text-slate-800 outline-none
              [&_h2]:mb-2 [&_h2]:mt-3 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-900
              [&_h3]:mb-1.5 [&_h3]:mt-2.5 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-slate-800
              [&_strong]:font-semibold [&_strong]:text-slate-900
              [&_em]:italic [&_em]:text-slate-700
              [&_p]:mb-2 [&_p]:leading-relaxed
              [&_ul]:mb-2 [&_ul]:list-disc [&_ul]:pl-5
              [&_ol]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5
              [&_li]:mb-0.5 [&_li]:leading-relaxed
              [&_blockquote]:my-2 [&_blockquote]:border-l-2 [&_blockquote]:border-primary-400 [&_blockquote]:bg-primary-50/40 [&_blockquote]:pl-3 [&_blockquote]:py-1 [&_blockquote]:italic [&_blockquote]:text-slate-600
              [&_a]:text-primary-600 [&_a]:underline [&_a]:underline-offset-2"
            style={{ minHeight }}
          />
        </div>
      </div>

      <p className="text-[11px] text-slate-400">
        Rich text editor · Select text → toolbar to format · Ctrl+B Bold · Ctrl+I Italic · Ctrl+K Link
      </p>
    </div>
  )
}
