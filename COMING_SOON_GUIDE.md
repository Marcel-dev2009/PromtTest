# Coming Soon Component Usage Guide

## Quick Setup

The Coming Soon component is already set up and ready to use! Here's how to add it to any route:

### Step 1: Add the route to the config

Edit `lib/coming-soon-routes.ts`:

```typescript
export const comingSoonRoutes = [
  '/my-vault',
  '/my-vault/store',
  '/your-new-route',  // Add your route here
]
```

### Step 2: (Optional) Customize the message

Add custom configuration in the same file:

```typescript
export const comingSoonConfig = {
  '/your-new-route': {
    title: 'Amazing Feature',
    description: 'Something incredible is on its way!',
    estimatedDate: 'Coming Q2 2026',
    showNotifyMe: true,  // Enable email notification signup
  },
}
```

### Step 3: Update the page component

Replace the page content:

```typescript
import ComingSoon from "@/components/coming-soon"
import { comingSoonConfig } from "@/lib/coming-soon-routes"

export default function YourPage() {
  const config = comingSoonConfig['/your-new-route'] || {}
  
  return <ComingSoon {...config} />
}
```

## Component Features

✨ **Animated gradient background** with floating particles
🎨 **Customizable title and description**
📅 **Optional estimated date display**
📧 **Email notification signup form** (optional)
🚀 **Smooth animations and transitions**
⬅️ **Back to home button**
📱 **Fully responsive design**

## Default Configuration

If you don't provide custom config, it uses:
- Title: "Coming Soon"
- Description: "We're working hard to bring you something amazing. Stay tuned!"
- No estimated date
- No notify me form

## Examples Already Configured

- `/my-vault` - Main vault page
- `/my-vault/store` - Store page

Both are configured with custom messages and notify me forms enabled!
