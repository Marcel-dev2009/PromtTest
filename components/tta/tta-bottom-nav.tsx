"use client"

import { ChevronUp, FileText, Handshake, Library, Newspaper } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TTABottomNavProps {
  onStoryPage: () => void
  onArchive: () => void
  onCourses: () => void
  onPortal: () => void
  onPartner: () => void
}

export default function TTABottomNav({ onStoryPage, onArchive, onCourses, onPortal, onPartner }: TTABottomNavProps) {
  return (
    <div className="fixed bottom-3 left-0 right-0 z-40 px-3 pb-[max(env(safe-area-inset-bottom),0px)]">
      <div className="mx-auto max-w-4xl rounded-2xl border border-purple-500/40 bg-purple-950/90 p-2 shadow-2xl backdrop-blur-lg">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          <Button
            type="button"
            onClick={onStoryPage}
            variant="outline"
            className="h-11 border-purple-500/50 bg-transparent text-purple-100 hover:bg-purple-500/20"
          >
            <FileText className="mr-2 h-4 w-4" />
            Story
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-11 border-purple-500/50 bg-transparent text-purple-100 hover:bg-purple-500/20"
              >
                <Newspaper className="mr-2 h-4 w-4" />
                Explore
                <ChevronUp className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="top"
              align="center"
              className="w-60 border-purple-500/40 bg-slate-900/95 text-slate-100 backdrop-blur"
            >
              <DropdownMenuLabel className="text-purple-200">TTA Quick Navigation</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-purple-500/30" />
              <DropdownMenuItem onSelect={onStoryPage} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Story Page
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={onArchive} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Archive Hub
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => window.open("/tta/project-story/blog", "_self")} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Blog Posts
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => window.open("/tta/project-story/media", "_self")} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Media Coverage
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => window.open("/tta/project-story/gallery-social", "_self")} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Gallery / Social
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-purple-500/30" />
              <DropdownMenuItem onSelect={onCourses} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Courses
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={onPortal} className="cursor-pointer focus:bg-purple-500/20 focus:text-white">
                Registration Portal
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            type="button"
            onClick={onCourses}
            variant="outline"
            className="h-11 border-purple-500/50 bg-transparent text-purple-100 hover:bg-purple-500/20"
          >
            <Library className="mr-2 h-4 w-4" />
            Courses
          </Button>
          <Button
            type="button"
            onClick={onPartner}
            className="h-11 bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600"
          >
            <Handshake className="mr-2 h-4 w-4" />
            Partner
          </Button>
        </div>
      </div>
    </div>
  )
}
