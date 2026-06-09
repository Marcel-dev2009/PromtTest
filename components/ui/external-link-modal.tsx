"use client"

import React, { useState, useEffect, useRef } from "react"
import { Dialog, DialogPortal, DialogOverlay, DialogContent as BaseDialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ExternalLink, X, Loader2 } from "lucide-react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cn } from "@/lib/utils"

interface ExternalLinkModalProps {
  isOpen: boolean
  onClose: () => void
  url: string
  title: string
}

// Custom DialogContent without built-in close button
const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Content
    ref={ref}
    className={cn(
      "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
      className
    )}
    {...props}
  >
    {children}
  </DialogPrimitive.Content>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

export function ExternalLinkModal({ isOpen, onClose, url, title }: ExternalLinkModalProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // Check if URL is from a domain that typically blocks iframe embedding
  const isKnownBlockedDomain = (url: string) => {
    const blockedDomains = [
      'medium.com',
      'substack.com',
      'linkedin.com',
      'facebook.com',
      'twitter.com',
      'x.com'
    ]
    return blockedDomains.some(domain => url.includes(domain))
  }

  useEffect(() => {
    if (isOpen) {
      // If it's a known blocked domain, show error immediately
      if (isKnownBlockedDomain(url)) {
        setIsLoading(false)
        setHasError(true)
        return
      }

      setIsLoading(true)
      setHasError(false)
      
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      // Set a timeout to detect if iframe fails to load
      timeoutRef.current = setTimeout(() => {
        setIsLoading(false)
        setHasError(true)
      }, 2000) // 2 second timeout for faster detection

      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
      }
    }
  }, [isOpen, url])

  // Listen for CSP violations
  useEffect(() => {
    const handleCSPViolation = (event: SecurityPolicyViolationEvent) => {
      if (event.violatedDirective === 'frame-ancestors') {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
        setIsLoading(false)
        setHasError(true)
      }
    }

    document.addEventListener('securitypolicyviolation', handleCSPViolation)
    
    return () => {
      document.removeEventListener('securitypolicyviolation', handleCSPViolation)
    }
  }, [])

  const handleIframeLoad = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsLoading(false)
  }

  const handleIframeError = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsLoading(false)
    setHasError(true)
  }

  const handleOpenInNewTab = () => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent className="max-w-6xl w-[95vw] h-[95vh] p-0">
          <DialogHeader className="p-4 pb-2 border-b bg-background/95 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-lg font-semibold flex items-center gap-2">
                <ExternalLink className="h-5 w-5" />
                {title}
              </DialogTitle>
              <DialogDescription className="sr-only">
                External article from Medium
              </DialogDescription>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleOpenInNewTab}
                  className="text-xs"
                >
                  Open in New Tab
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>
          
          <div className="relative flex-1 min-h-0 h-[calc(95vh-80px)]">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Loading content...</p>
                </div>
              </div>
            )}
            
            {hasError ? (
              <div className="absolute inset-0 flex items-center justify-center bg-background">
                <div className="text-center max-w-md mx-auto p-6">
                  <div className="mb-6">
                    <ExternalLink className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Cannot Load Content</h3>
                    <p className="text-muted-foreground mb-4">
                      Medium and many other websites block embedding in iframes for security reasons. 
                      You can still read the article by opening it in a new tab.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button onClick={handleOpenInNewTab} className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Open in New Tab
                    </Button>
                    <Button variant="outline" onClick={onClose}>
                      Close Modal
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <iframe
                src={url}
                className="w-full h-full border-0"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                title={title}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
} 