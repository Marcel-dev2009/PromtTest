// Add routes here that should show the "Coming Soon" page
export const comingSoonRoutes = [
  '/my-vault',
  '/my-vault/store',
  '/projects',
  '/recognitions',
  '/speaking',
  // Add more routes as needed, e.g.:
  // '/blog',
  // '/services',
]

// Optional: Configure custom messages for specific routes
export const comingSoonConfig: Record<string, {
  title?: string
  description?: string
  estimatedDate?: string
  showNotifyMe?: boolean
}> = {
  '/my-vault': {
    title: 'My Vault',
    description: 'Your personal resource hub is coming soon. Store, organize, and access your exclusive content all in one place.',
    estimatedDate: 'Q1 2026',
    showNotifyMe: true,
  },
  '/my-vault/store': {
    title: 'Vault Store',
    description: 'Discover premium resources and exclusive content. Our store is being stocked with amazing products just for you.',
    estimatedDate: 'Q1 2026',
    showNotifyMe: true,
  },
  '/projects': {
    title: 'Projects Showcase',
    description: 'Explore my portfolio of innovative projects and digital solutions. Exciting work coming soon to inspire and inform.',
    estimatedDate: 'Q1 2026',
    showNotifyMe: true,
  },
  '/recognitions': {
    title: 'Awards & Recognitions',
    description: 'Discover my achievements, certifications, and professional recognitions. This showcase is being refined for you.',
    estimatedDate: 'Q1 2026',
    showNotifyMe: true,
  },
  '/speaking': {
    title: 'Speaking Engagements',
    description: 'View my talks, workshops, and presentations on technology and leadership. My speaking archive is coming soon.',
    estimatedDate: 'Q1 2026',
    showNotifyMe: true,
  },
}
