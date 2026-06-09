import Image from "next/image"
import { cn } from "@/lib/utils"

type BrandLogoVariant = "white" | "black" | "gradient"

const LOGO_SRC_BY_VARIANT: Record<BrandLogoVariant, string> = {
  white: "/brand/logo-white.png",
  black: "/brand/logo-black.png",
  gradient: "/brand/logo-gradient.png",
}

interface BrandLogoProps {
  variant?: BrandLogoVariant
  className?: string
  width?: number
  height?: number
  priority?: boolean
  alt?: string
}

export default function BrandLogo({
  variant = "white",
  className,
  width = 2967,
  height = 704,
  priority = false,
  alt = "Owoh Rejoice",
}: BrandLogoProps) {
  return (
    <Image
      src={LOGO_SRC_BY_VARIANT[variant]}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={cn("h-auto w-auto object-contain", className)}
    />
  )
}