import type React from "react"
import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

type ExternalLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
  showIcon?: boolean
  download?: boolean | string
}

export function ExternalLink({ href, children, className = "", showIcon = true, download }: ExternalLinkProps) {
  // Determine if this is an external link
  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")

  if (!isExternal) {
    return (
      <Link href={href} className={className} download={download}>
        {children}
      </Link>
    )
  }

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1 ${className}`}
      download={download}
    >
      {children}
      {showIcon && (
        <ExternalLinkIcon className="h-3.5 w-3.5 flex-shrink-0 text-current opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </Link>
  )
}
