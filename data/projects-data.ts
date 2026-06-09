// Project Types
export type ProjectStatus = "Completed" | "Ongoing" | "Upcoming" | "Prototype";

export type ProjectType =
  | "Technical"
  | "Leadership"
  | "Innovation"
  | "Global Impact"
  | "Client"
  | "Personal"
  | "Internal"
  | "Open Source";

export type ProjectCategory =
  | "Digital Transformation"
  | "Youth Empowerment"
  | "Renewable Energy"
  | "Global Leadership"
  | "Global Impact"
  | "E-Commerce"
  | "Healthcare"
  | "Cultural Platform"
  | "Personal Branding"
  | "Corporate Website";

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  image: string;
  gallery?: string[];
  tags: string[];
  link?: string;
  externalLink?: string;
  githubLink?: string;
  codeLink?: string;
  category: ProjectCategory;
  type: ProjectType;
  status: ProjectStatus;
  client?: string;
  duration?: string;
  year?: string;
  team?: string[];
  featured: boolean;
  showcaseFeatured?: boolean;
  relatedProjects?: string[];
}

export interface ProjectStat {
  label: string;
  value: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  count: number;
}

export interface CollaborationOpportunity {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
}

// Project data
export const projects: Project[] = [
  {
    id: "acefoods-global",
    title: "Acefoods Global – E-Commerce Website",
    description:
      "A UK-based online store for Afrigold Palm Oil, tailored for cross-border commerce and operational excellence.",
    fullDescription: `# Acefoods Global – E-Commerce Website
  
  **Acefoods Global** is a UK-based food brand specializing in the importation, branding, and retail distribution of **Afrigold Palm Oil**—a premium-grade Nigerian palm oil product. In a competitive food import market, the company needed a **full-scale digital storefront** that would handle complex logistics, scale across currencies, and uphold its premium identity.
  
  I led the **entire technical architecture, development, and deployment** of the platform from the ground up, engineering a solution that merged modern design, airtight infrastructure, and seamless financial operations.
  
  ---
  
  ## 🔧 Core Features
  
  - **Product Variants & Quantity Logic:** Afrigold is sold in both bottles and boxes. I implemented dynamic pricing logic to calculate bulk rates, pallet combinations, and box-level discounts automatically.
  - **Multi-Currency Payment System:** Integrated both **Stripe** and **Flutterwave**, enabling checkout in GBP, USD, NGN, and more, with support for Apple Pay, cards, and bank transfers.
  - **Custom Admin Dashboard:** Built a full backend dashboard for managing product listings, order fulfillment, shipping updates, coupon rules, and customer messaging.
  - **Secure Checkout with Address Verification:** Validated UK postal codes, integrated shipping logic, and included fallback validation for international orders.
  - **SEO-First Architecture:** From semantic HTML to open graph tags, the entire frontend was optimized for organic reach, local discoverability, and Google Shopping integration.
  - **Integrated CMS for Product Education:** Embedded a blog system and educational content for customers to understand palm oil sourcing, usage, and benefits.
  
  ---
  
  ## ⚙️ Technical Stack
  
  - **Frontend:** Built using **Next.js + TypeScript**, designed with **Tailwind CSS** and **Shadcn UI** for modern, scalable interfaces.
  - **Backend & DB:** Used **Supabase** for backend logic and **MongoDB** for product/order/customer data.
  - **Media Handling:** All product images, variants, and banners are optimized via **Cloudinary** with responsive formats and compression.
  - **Hosting & Performance:** Deployed globally on **Vercel**, with **Cloudflare** CDN + SSL + security headers.
  
  ---
  
  ## 🤝 Collaboration & Strategy
  
  I worked closely with **The Media Guy & Co Ltd**, who led the **branding, packaging, and social media strategy** for the Afrigold product line. My technical execution aligned closely with the brand's marketing schedule, enabling a synchronized go-live and campaign rollout.
  
  ---
  
  ## 📈 Business Impact
  
  - Facilitated a smooth transition from offline trade to digital commerce
  - Enabled **bulk international orders** with automatic VAT and shipping calculations
  - Improved customer engagement through **real-time analytics and behavior tracking**
  - Scaled marketing campaigns across the UK and Nigeria simultaneously
  
  ---
  
  This project showcases my ability to translate **complex business goals into powerful technical realities**, using a full-stack development strategy that **delivers results, not just features**.`,

    image: "/placeholder-image.png",
    gallery: [
      "/placeholder-gallery-1.png",
      "/placeholder-gallery-2.png",
      "/placeholder-gallery-3.png",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Supabase",
      "Stripe",
      "Flutterwave",
      "Tailwind CSS",
      "Shadcn UI",
      "Cloudinary",
      "Cloudflare",
      "Vercel",
    ],
    link: "/projects/acefoods-global",
    externalLink: "https://example.com",
    githubLink: undefined,
    codeLink: undefined,
    category: "E-Commerce",
    type: "Client",
    status: "Completed",
    client: "Acefoods Global UK",
    duration: "5 months",
    year: "2024",
    team: [
      "Rejoice Chidera (Lead Developer)",
      "The Media Guy & Co Ltd (Brand Strategy)",
    ],
    featured: true,
    showcaseFeatured: true,
    relatedProjects: [],
  },

  {
    id: "refuge-hospital",
    title: "Refuge Hospital – Medical Operations Platform",
    description:
      "A digital transformation of a Nigerian hospital's operational and patient management system.",
    fullDescription: `# Refuge Hospital – Medical Operations Platform
  
  Refuge Hospital, a growing private medical facility in Nigeria, needed a comprehensive system to digitize and manage both internal operations and patient-facing services.
  
  This project transformed their analog workflow into a secure, scalable, and user-friendly digital platform that supports both medical staff and patients.
  
  ## Key Features
  
  - **Dual access interface** for staff/admin and public patients
  - **Appointment booking** with schedule coordination
  - **Patient record management** (medical history, prescriptions, diagnostics)
  - **Departmental operations module** with staff logins and permissions
  - **Content management system** for publishing health tips and news
  - **Mobile-friendly interface** for rural and urban users alike
  - **Integrated analytics** to track patient flow and internal usage
  
  ## Technical Implementation
  
  Built using **Next.js** and **React**, this platform leverages **role-based access control** for staff authentication, with strict data privacy standards aligned with HIPAA principles. Admins can manage patient queues, staff rosters, and updates in real-time.
  
  Security protocols were a key focus, including HTTPS encryption, user session handling, and fine-grained role management.
  
  ## Impact
  
  This system drastically improved internal coordination and public accessibility for the hospital, reducing paper trails and long queues while improving service quality.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/v1717793132/mediamodifier_image_2_o5vmt7.png",
    gallery: [
      "/gallery/refuge-hospital-1.png",
      "/gallery/refuge-hospital-2.png",
      "/gallery/refuge-hospital-3.png",
    ], // Placeholder
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "RBAC",
      "CMS",
      "Healthcare",
      "Security",
    ],
    link: "/projects/refuge-hospital",
    externalLink: "https://refuge-hospital.example.com", // Placeholder
    category: "Healthcare",
    type: "Client",
    status: "Completed",
    client: "Refuge Hospital Nigeria",
    duration: "3 months",
    year: "2023",
    team: ["My Tech Team"],
    featured: true,
    showcaseFeatured: false,
    relatedProjects: ["acefoods-global", "african-festival-nide"],
  },

  {
    id: "african-festival-nidefest",
    title: "African Festival Website – NIDEFEST",
    description:
      "Official platform for the Niger Delta Festival of Arts & Culture covering 9 Nigerian states.",
    fullDescription: `# Niger Delta Festival – Cultural Website
  
  NIDEFEST is a major regional festival celebrating the art, music, and cultural heritage of the Niger Delta across nine states in Nigeria.
  
  The organizers needed a modern digital presence to power **registration**, **ticketing**, **content publishing**, and **event management**.
  
  ## Key Features
  
  - **Cultural group registration and verification**
  - **Digital ticketing system** for multiple tiers of attendees
  - **Admin dashboard** for event staff to manage submissions and sales
  - **Dynamic showcase of cultural events**, videos, and sponsors
  - **Mobile-first design** optimized for users across varying device access levels
  - **CMS** for festival updates, schedules, and announcements
  
  ## Technical Implementation
  
  The system was built using **Next.js**, **Supabase**, and **Shadcn UI**, deployed on **Vercel** for instant scalability and performance.
  
  Images and assets were optimized via **Cloudinary**, and **Cloudflare** was used for edge security and content caching.
  
  ## Impact
  
  The platform enhanced regional participation, allowing thousands of attendees and cultural groups to register and connect from across the Niger Delta. It served as a flagship tech upgrade for the region's cultural identity.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/w_800,f_auto,q_auto,dpr_auto/mediamodifier_image_7_fa4jxo.png",
    gallery: [
      "/gallery/nide-home.png",
      "/gallery/nide-dashboard.png",
      "/gallery/nide-ticketing.png",
    ], // Placeholder
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Supabase",
      "Shadcn UI",
      "CMS",
      "Cultural",
      "Vercel",
    ],
    link: "/projects/african-festival-nide",
    externalLink: "https://nidefestivalsite.vercel.app",
    category: "Cultural Platform",
    type: "Client",
    status: "Completed",
    client: "PJ Chills and Crew",
    duration: "2.5 months",
    year: "2024",
    team: ["My Tech Team"],
    featured: true,
    showcaseFeatured: false,
    relatedProjects: ["refuge-hospital", "chalonic-global"],
  },
  {
    id: "rejdbank-crypto",
    title: "REJDBank – Decentralized Crypto Banking Platform",
    description:
      "A fully decentralized Web3 banking solution built on the Internet Computer Protocol (ICP).",
    fullDescription: `# REJDBank – Decentralized Crypto Banking Platform
  
  REJDBank was a visionary project exploring the intersection of finance and decentralization. Built from scratch using the **Internet Computer Protocol (ICP)** and **Motoko**, it enabled users to create wallets, manage digital assets, and conduct peer-to-peer transactions—all without centralized intermediaries.
  
  This platform was designed for users globally who believe in the ethos of decentralization and financial autonomy.
  
  ## Key Features
  
  - **Non-custodial crypto wallets**
  - **Token transfer & balance tracking**
  - **On-chain user identity via canisters**
  - **Real-time transaction validation**
  - **Smart contract-based core banking logic**
  - **Decentralized file storage for account metadata**
  - **Mobile-friendly frontend UI for seamless interactions**
  
  ## Technical Implementation
  
  Built entirely in **Motoko** (ICP's native language), the platform leverages canisters for wallet storage, smart contract execution, and user interactions. The frontend, built in **Vanilla JS** and later ported to **Next.js**, connects securely to the backend via ICP's HTTP/gateway interface.
  
  All wallet data was securely encrypted and decentralized — no cloud or third-party server dependencies.
  
  ## Impact
  
  Though still experimental, REJDBank demonstrates the feasibility of decentralized consumer banking. It served as a proof-of-concept for future DeFi systems that prioritize transparency, autonomy, and censorship resistance.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/w_800,f_auto,q_auto,dpr_auto/rejd_bank_ui_mockup.png", // Placeholder
    gallery: [
      "/gallery/rejdbank-wallet.png",
      "/gallery/rejdbank-dashboard.png",
      "/gallery/rejdbank-transaction.png",
    ],
    tags: [
      "Motoko",
      "ICP",
      "Web3",
      "Smart Contracts",
      "Crypto",
      "DeFi",
      "Blockchain",
      "Next.js",
    ],
    link: "/projects/rejdbank-crypto",
    externalLink: "https://rejdbank.example.com", // Placeholder
    githubLink: "https://github.com/rejoicechidera/rejdbank", // Placeholder
    category: "Digital Transformation",
    type: "Innovation",
    status: "Prototype",
    year: "2023",
    team: ["Rejoice Chidera"],
    featured: true,
    showcaseFeatured: false,
    relatedProjects: ["mtt-financier"],
  },

  {
    id: "just-report",
    title: "Just Report – Anonymous Crime Reporting Platform",
    description:
      "A platform that empowers citizens to anonymously report crimes and threats in their local communities.",
    fullDescription: `# Just Report – Anonymous Crime Reporting Platform
  
  *Just Report* is a civic tech project developed to empower everyday people to contribute to community safety without fear of retaliation.
  
  With rising cases of underreported crime, particularly in Nigeria, I created a secure, anonymous platform where individuals could report incidents and view crime patterns across neighborhoods.
  
  ## Key Features
  
  - **Anonymous crime reporting** with zero identity trace
  - **Geo-location-based mapping** of reported threats
  - **Category-based filtering** (e.g., theft, violence, corruption)
  - **Mobile-first design** for rural accessibility
  - **Dashboard for law enforcement** (future implementation)
  
  ## Technical Implementation
  
  The platform was built using **Next.js** with Firebase for authentication-less reporting and real-time updates.
  
  Reports were stored securely with encrypted IP abstraction to ensure no identity links. The map visualization was powered by **Leaflet.js** and **OpenStreetMap APIs**.
  
  Data visualizations help users and officials see patterns and take preventive action.
  
  ## Impact
  
  Used by students and residents in Southeast Nigeria, the platform helped spotlight high-risk zones and encouraged civic vigilance. It laid the groundwork for more secure, participatory governance tech solutions.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/w_800,f_auto,q_auto,dpr_auto/just_report_mockup.png", // Placeholder
    gallery: [
      "/gallery/just-report-map.png",
      "/gallery/just-report-form.png",
      "/gallery/just-report-dashboard.png",
    ],
    tags: [
      "Next.js",
      "Firebase",
      "Leaflet",
      "OpenStreetMap",
      "CivicTech",
      "Security",
    ],
    link: "/projects/just-report",
    externalLink: "https://justreport.vercel.app", // Placeholder
    category: "Digital Transformation",
    type: "Innovation",
    status: "Completed",
    year: "2022",
    team: ["Rejoice Chidera"],
    featured: false,
    showcaseFeatured: false,
    relatedProjects: ["refuge-hospital", "research-academia"],
  },
  {
    id: "aben-enugu",
    title: "ABEN Enugu – Digital Journal Hub",
    description:
      "An institutional-grade website for hosting academic publications for business educators in Nigeria.",
    fullDescription: `# ABEN Enugu – Digital Journal Hub

This platform was developed for the **Association of Business Educators of Nigeria (Enugu State Chapter)** to digitize their academic journals, publications, and community presence.

ABEN Enugu now serves as a digital anchor for academic professionals, offering structured research access, article submission workflows, and a space to celebrate leadership and contributions in the business education sector.

## Key Features

- **Academic journal listing & digital archive system**  
- **Role-based admin interface** for uploading, reviewing, and publishing  
- **Author and editorial submission portal**  
- **Leadership board display & member gallery**  
- **Institutional branding and responsive interface**  
- **PDF download support and article indexing**

## Technical Implementation

Built with **Next.js**, **Supabase**, and **Tailwind CSS**, the platform is modular, with a scalable journal schema for easy replication across other educational bodies. Content is optimized for both mobile and desktop use, and search functionality enables visitors to find journals by title, author, or category.

## Impact

The site modernized how business educators in Enugu present their academic output. It's being used for institutional evaluation and supports national and regional visibility for ABEN's work.

`,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/w_800,f_auto,q_auto,dpr_auto/aben-journal-cover.png", // Placeholder
    gallery: [
      "/gallery/aben-homepage.png",
      "/gallery/aben-journal-listing.png",
      "/gallery/aben-leadership.png",
    ],
    tags: [
      "Next.js",
      "Supabase",
      "Academic",
      "Content Management",
      "PDF Support",
    ],
    link: "/projects/aben-enugu",
    externalLink: "https://abenenugu.vercel.app", // Placeholder
    category: "Digital Transformation",
    type: "Client",
    status: "Completed",
    client: "ABEN Enugu Chapter",
    year: "2023",
    team: ["Rejoice Chidera"],
    featured: true,
    relatedProjects: ["research-academia"],
  },
  {
    id: "ceo-blueprint",
    title: "The CEO Blueprint – Global Mentorship for Founders",
    description:
      "A high-impact mentorship ecosystem equipping emerging founders with the mindset, clarity, and execution tools for leadership.",
    fullDescription: `# The CEO Blueprint

**The CEO Blueprint** is a curated mentorship program designed to prepare young founders and emerging leaders for the realities of entrepreneurship and decision-making.

This initiative blends leadership development, practical strategy sessions, and character growth. It's delivered through sessions, recordings, and resources with reach across Nigeria and globally.

## Core Values

- **Clarity over confusion** – Helping founders define their path  
- **Depth over hype** – Equipping with rooted business & leadership wisdom  
- **Kingdom values + global excellence** – A unique, balanced model  

## Impact Highlights

- Delivered to over **250+ founders and creatives** in Nigeria and diaspora  
- Includes high-conversion digital assets, leadership tools, and mindset coaching  
- Integrated into school clubs, university fellowships, and private sessions  
- Supports young CEOs in sectors including tech, media, construction, and commerce  

## Digital Assets

- Live masterclasses, replays, and toolkit bundles  
- Access controlled via digital links and scheduling platforms  
- Strong synergy with **My Tech Team's digital products**  

## Category

This project falls under **Global Impact**, and its essence lies in raising leaders that are both deeply rooted and globally relevant.

`,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/w_800,f_auto,q_auto,dpr_auto/ceo-blueprint-cover.png", // Placeholder
    gallery: [
      "/gallery/ceo-blueprint-masterclass.png",
      "/gallery/ceo-blueprint-workbook.png",
      "/gallery/ceo-blueprint-session.png",
    ],
    tags: [
      "Leadership",
      "Mentorship",
      "Digital Coaching",
      "Youth Development",
      "Execution",
    ],
    link: "/projects/ceo-blueprint",
    category: "Global Impact",
    type: "Leadership",
    status: "Ongoing",
    year: "2023",
    team: ["Rejoice Chidera"],
    featured: true,
  },
  {
    id: "research-academia",
    title: "Research Academia – Academic Journal & Publishing Platform",
    description:
      "An institutional publishing platform built for ESUT's Technical and Vocational Education Department.",
    fullDescription: `# Research Academia – Academic Publishing Platform

Built for the Department of Technical and Vocational Education at ESUT, this platform simplifies academic journal publishing and scholarly archiving within a secure, role-based system.

It empowers lecturers, researchers, and editors to publish research materials while maintaining academic rigor and digital accessibility.

## Platform Highlights

- **Custom Submission Workflow** – Researchers submit manuscripts for editorial review
- **Role-Based System** – Admin, Reviewer, Author roles with granular permissions
- **Institutional Branding** – Tailored to ESUT's department requirements
- **Advanced Search & Filtering** – Enables users to locate publications by topic, author, or year
- **Archiving System** – Versioned documents and publication timelines
- **Secure Access Control** – Sessions, permissions, and content moderation

## Technical Notes

Built using **React**, **Next.js**, and **Supabase** for backend and authentication, the system prioritizes simplicity and security. It includes Google Drive integration for document backups and versioning, with a clean academic frontend theme.

This platform now serves as a digital hub for publishing academic content, encouraging transparency and increased visibility for ESUT's scholars.`,
    image: "/images/projects/research-academia-cover.png",
    gallery: [
      "/images/projects/research-academia-home.png",
      "/images/projects/research-academia-journals.png",
      "/images/projects/research-academia-submission.png",
    ],
    tags: [
      "React",
      "Next.js",
      "Supabase",
      "Academic Publishing",
      "RBAC",
      "Google Drive Integration",
    ],
    link: "/projects/research-academia",
    category: "Digital Transformation",
    type: "Client",
    status: "Completed",
    client: "ESUT - Dept. of Technical & Vocational Education",
    duration: "2 months",
    year: "2022",
    team: ["Rejoice Chidera"],
    featured: true,
    showcaseFeatured: true,
    relatedProjects: ["aben-enugu"],
  },
  {
    id: "mtt-financier",
    title: "MTT Financier – Business Finance Management SaaS",
    description:
      "A powerful SaaS platform for real-time business income, expense, and cashflow tracking.",
    fullDescription: `# MTT Financier – Business Finance Management SaaS

MTT Financier is a robust multi-tenant platform built to help businesses monitor their financial health, track income/expenses, and generate intelligent reports—all in real time.

It's designed for small-to-medium enterprises seeking a unified dashboard for financial transparency and operational clarity.

## Key Features

- **Real-Time Sales and Expense Logging** – Simplifies daily entry across categories
- **Insightful Dashboards** – Graphs and reports for cash flow, profit margin, and business health
- **Multi-Tenant Support** – Businesses can register and operate under isolated accounts
- **Role-Based Access** – Staff can be assigned different roles and permissions
- **Historical Data Analysis** – Track financial growth over time
- **Responsive Design** – Works seamlessly on desktop and mobile devices

## Tech Stack & Implementation

Built with **Next.js**, **React**, **Supabase**, and **PostgreSQL**, the backend supports multi-tenant architecture with scoped database access and secure session management. Cloud deployment ensures high availability, while modern UI principles guide the dashboard and reporting layout.

MTT Financier proves how technical excellence can simplify complex business processes with elegance and speed.`,
    image: "/images/projects/mtt-financier-cover.png",
    gallery: [
      "/images/projects/mtt-financier-dashboard.png",
      "/images/projects/mtt-financier-reports.png",
      "/images/projects/mtt-financier-settings.png",
    ],
    tags: [
      "Next.js",
      "React",
      "SaaS",
      "Multi-Tenant",
      "PostgreSQL",
      "Supabase",
      "Charts.js",
      "Role-Based Access",
    ],
    link: "/projects/mtt-financier",
    category: "Digital Transformation",
    type: "Internal",
    status: "Completed",
    client: "My Tech Team",
    duration: "2 months",
    year: "2023",
    team: ["Rejoice Chidera"],
    featured: true,
    showcaseFeatured: true,
  },
  {
    id: "neco-website-rebuild",
    title: "NECO – National Evangelical Christian Outreach Website",
    description:
      "A complete rebuild of NECO's digital platform for outreach, scheduling, and content delivery.",
    fullDescription: `# NECO Website Rebuild – Digital Transformation for Evangelical Outreach

This project involves a full redesign and rebuild of the official website for **NECO (National Evangelical Christian Outreach)**—a spiritual organization with a global reach.

The platform will serve as NECO's central online presence, allowing for easier access to event schedules, devotionals, media content, contact portals, Kings Fellowship activities, and campus chapters across Nigeria and beyond.

## Planned Features

- **Event Calendar & Schedules** – Upper Room Experience, Faith Extra, and Blood Services
- **Campus Fellowship Portals** – Segmented listings and dynamic search
- **Media Library** – Videos, sermons, pictures from programs
- **Contact and Registration Forms** – WhatsApp integration and admin routing
- **CMS for NECO Team** – Easy updates to services, fellowships, and teachings
- **SEO + Analytics** – Maximize visibility and engagement

## Technical Direction

The platform will be built with **Next.js**, **Supabase**, **Tailwind CSS**, and a secure admin backend. It will focus on accessibility, SEO, speed, and spiritual relevance, reflecting NECO's growing digital vision.

This project is a major step in advancing faith and digital integration for global spiritual impact.`,
    image: "/images/projects/neco-site-placeholder.png",
    gallery: [
      "/images/projects/neco-schedule.png",
      "/images/projects/neco-media-library.png",
      "/images/projects/neco-campuses.png",
    ],
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Supabase",
      "SEO",
      "CMS",
      "Spiritual Web Design",
    ],
    link: "/projects/neco-website-rebuild",
    category: "Youth Empowerment",
    type: "Client",
    status: "Upcoming",
    client: "National Evangelical Christian Outreach (NECO)",
    duration: "Planned Q3–Q4 2025",
    year: "2025",
    team: ["My Tech Team"],
    featured: true,
    showcaseFeatured: false,
  },
  {
    id: "dark-web-series",
    title: "Dark Web Series – YouTube Investigation",
    description:
      "An upcoming video content series exploring untold facts about the dark web.",
    fullDescription: `# Dark Web Series – YouTube Investigation
  
  This is an ongoing production for a thought-provoking YouTube series exploring the dangerous and fascinating corners of the dark web. The series is designed to be educational and gripping, breaking down complex cybercrime topics into simple terms while still revealing deeply technical insights.
  
  ## Objectives
  
  - **Awareness**: Expose viewers to real stories, tools, and networks lurking on the dark web.
  - **Education**: Translate cybersecurity threats into understandable terms for everyday users.
  - **Engagement**: Use compelling storytelling and visual design to hold attention and inspire curiosity.
  
  ## Sample Episode Themes
  
  - What You Don't Know About the Dark Web
  - Illegal Marketplaces & Data Breaches
  - Crypto & Anonymity Tools
  - The Hidden Internet Explained Visually
  
  ## Status
  
  This is an upcoming series. Scripting, visual research, and production direction are already in progress.
  
  ## Strategic Impact
  
  The goal is to reach a broad digital audience while asserting cybersecurity and tech education authority on YouTube — combining creative direction with real-world technical know-how.`,
    image: "/images/projects/darkweb-series-thumbnail.png",
    gallery: [
      "/images/projects/darkweb-gallery-1.png",
      "/images/projects/darkweb-gallery-2.png",
    ],
    tags: [
      "Cybersecurity",
      "YouTube Content",
      "Dark Web",
      "Open Source Intelligence",
      "Educational Media",
    ],
    category: "Digital Transformation",
    type: "Global Impact",
    status: "Upcoming",
    year: "2025",
    team: ["Rejoice Chidera"],
    featured: false,
    showcaseFeatured: false,
  },
  {
    id: "elite-vault",
    title: "The Elite Vault",
    description:
      "A secure and curated resource vault offering lifetime access to tools, templates, and trainings for rising leaders and digital creators.",
    fullDescription: `# The Elite Vault
  
  The Elite Vault is a curated digital ecosystem created for rising leaders, visionaries, and impact-driven digital creators. It functions as a lifetime-access content bank that houses premium resources including tools, templates, training videos, and high-impact guides — all tailored to fuel excellence and transformation.
  
  ## Core Purpose
  
  To provide ready-made tools for those walking the path of influence, entrepreneurship, and kingdom-driven innovation — without needing to figure everything out from scratch.
  
  ## What's Inside?
  
  - **Business Templates**: Pitch decks, brand kits, business model canvases.
  - **Ministry & Event Resources**: Sermon outlines, media packs, service structure guides.
  - **Leadership Tools**: Personal growth planners, habit tracking systems, strategic decision frameworks.
  - **Courses & Trainings**: Exclusive recordings from webinars, mentorship sessions, and legacy teachings.
  - **Vault-Only Bonuses**: Resources not publicly available elsewhere, including swipe files, strategy docs, and frameworks.
  
  ## Tech Infrastructure
  
  - Built as a membership-protected platform hosted under My Tech Team's infrastructure.
  - Content is regularly updated via a CMS system.
  - Payment and access are managed using a secure portal (Paystack/Flutterwave).
  - Designed for scalability, automation, and long-term use.
  
  ## Strategic Impact
  
  The Vault empowers users to move faster, think clearer, and deliver excellence — with hundreds of downloads and impact stories from across Nigeria and beyond.`,
    image: "/images/projects/elite-vault-cover.png",
    gallery: [
      "/images/projects/elite-vault-inside.png",
      "/images/projects/elite-vault-mobile.png",
    ],
    tags: [
      "Leadership",
      "Digital Empowerment",
      "E-Learning",
      "Content Strategy",
      "Resource Bank",
    ],
    category: "Youth Empowerment",
    type: "Innovation",
    status: "Ongoing",
    year: "2024",
    team: ["Rejoice Chidera"],
    featured: true,
    showcaseFeatured: true,
  },
  {
    id: "nysc-digital-training",
    title: "Digital Marketing Training for NYSC Corpers",
    description:
      "A practical digital marketing program designed to equip Nigerian youth corps members with real-world tech skills.",
    fullDescription: `# Digital Marketing Training for NYSC Corpers
  
  This flagship training program is a digital empowerment project built to bridge the skill gap among Nigerian youth corps members. The 8-week program covers core areas in digital marketing, empowering corpers with both foundational and advanced marketing strategies, tools, and execution frameworks.
  
  ## Vision
  
  To raise globally competitive digital professionals from the NYSC scheme, equipping them to thrive in freelancing, entrepreneurship, and the modern workplace.
  
  ## Curriculum Outline
  
  - **Week 1**: Introduction to Digital Marketing
  - **Week 2**: Social Media Marketing
  - **Week 3**: Meta Ads (Facebook & Instagram)
  - **Week 4**: Google Ads & YouTube
  - **Week 5**: Search Engine Optimization (SEO)
  - **Week 6**: Email Marketing
  - **Week 7**: Content Creation & Branding
  - **Week 8**: Freelancing & Career Growth
  
  ## Features
  
  - Delivered through both live physical classes and virtual sessions
  - Includes practical projects, guided assignments, and final certifications
  - Alumni access to private mentorship community and resource downloads
  
  ## Impact
  
  - Delivered in multiple batches across various NYSC camps and zones
  - Testimonies of corps members launching digital careers, businesses, and side incomes
  - Recognition by NYSC stakeholders and digital leaders
  
  ## Platform & Tools
  
  - Zoom & Google Meet for online sessions
  - Google Workspace (Docs, Slides, Forms) for collaboration
  - Canva, ChatGPT, Meta Ads Manager, YouTube Studio, MailerLite, etc.
  
  This program is part of a larger vision to position young Nigerians as global tech professionals — starting from their service year.`,
    image: "/images/projects/nysc-digital-training-cover.png",
    gallery: [
      "/images/projects/nysc-digital-training-session1.png",
      "/images/projects/nysc-digital-training-slide.png",
    ],
    tags: [
      "Digital Marketing",
      "Youth Empowerment",
      "Training",
      "Curriculum Development",
      "Career Launch",
    ],
    category: "Youth Empowerment",
    type: "Global Impact",
    status: "Ongoing",
    year: "2025",
    team: ["Rejoice Chidera"],
    featured: true,
    showcaseFeatured: true,
  },
  {
    id: "my-tech-tap",
    title: "My Tech Tap – NFC Identity & Smart Portfolio System",
    description:
      "A cutting-edge NFC-powered solution linking physical identity to digital portfolios.",
    fullDescription: `# My Tech Tap – NFC Identity & Smart Portfolio System
  
  My Tech Tap is an innovative product line under *My Tech Team Ltd*, designed to bridge the gap between physical and digital identity using NFC technology.
  
  This flagship solution empowers users—professionals, creatives, entrepreneurs, and students—to carry their entire digital portfolio in a tap-enabled format. From business cards to smart bracelets and tags, My Tech Tap offers users a seamless way to share their profile, links, and brand without traditional friction.
  
  ## Key Features
  
  - **NFC-Enabled Products**: Tap cards, wristbands, tags — all customizable
  - **Smart Digital Portfolios**: Public profile pages with bio, links, contact forms, media, and documents
  - **Admin Dashboard**: Portfolio analytics, link tracking, QR generators, and update control
  - **Subscription-Based SaaS**: Monthly plans tied to advanced portfolio features
  - **Mobile-First Design**: Optimized for use on mobile browsers and quick tap experiences
  - **Security Layers**: Portfolio privacy settings, verification, and expiry controls
  
  ## Technical Implementation
  
  The platform backend is built with **Next.js** and **TypeScript**, using **MongoDB** and **Supabase** for data management. It integrates **Cloudinary** for optimized media storage and **Cloudflare** for CDN performance.
  
  **Stripe** and **Flutterwave** power the hybrid subscription + product payments system. The NFC encoding infrastructure is managed manually and semi-automated via a dedicated NFC programming utility.
  
  ## Future Outlook
  
  This project is actively being scaled and will soon launch a creator community and affiliate program for smart identity distribution in Africa and globally.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/v1717793333/mediamodifier_image_10_opvvtm.png",
    gallery: [
      "/images/my-tech-tap-card.png",
      "/images/my-tech-tap-dashboard.png",
      "/images/my-tech-tap-nfc-tag.png",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "NFC",
      "Tailwind CSS",
      "Cloudinary",
      "Stripe",
      "Flutterwave",
      "SaaS",
    ],
    link: "/projects/my-tech-tap",
    externalLink: "https://mytechtap.mytechteammail.workers.dev",
    category: "Digital Transformation",
    type: "Innovation",
    status: "Ongoing",
    client: "My Tech Team Ltd",
    duration: "Ongoing",
    year: "2025",
    team: ["Rejoice Chidera", "My Tech Team NFC Unit"],
    featured: true,
    showcaseFeatured: true,
  },

  {
    id: "local-buy-online",
    title: "Local Buy Online – E-Commerce Marketplace for Local Vendors",
    description:
      "An inclusive e-commerce platform onboarding small local businesses into the digital economy.",
    fullDescription: `# Local Buy Online – E-Commerce Marketplace
  
  **Local Buy Online** is a powerful initiative to bring local vendors—especially in Nigeria—into the digital commerce space by providing them with an easy-to-use, scalable marketplace.
  
  Built to remove barriers for vendors with limited technical experience, the platform empowers users to list products, receive payments, track orders, and grow online.
  
  ## Key Features
  
  - **Multi-Vendor Marketplace**: Every seller has a custom store with storefront customization
  - **Flexible Pricing Logic**: Discounts based on volume, product categories, and seasonal pricing
  - **Order Management**: Real-time order tracking and vendor-side dashboards
  - **Payment Gateways**: Supports Flutterwave with plans for Paystack and Monnify integration
  - **Delivery Fee Calculator**: Dynamic delivery pricing based on weight and distance
  - **Responsive UI**: Mobile-first interface tailored for low-bandwidth environments
  
  ## Technical Implementation
  
  Built using **Next.js**, **TypeScript**, and **Tailwind CSS**, the platform is integrated with **MongoDB**, **Cloudinary**, and **Flutterwave** for secure payments.
  
  The MVP phase utilizes a modular approach that enables rapid onboarding of new sellers while supporting multilingual UI in the future.
  
  The admin backend handles vendor approvals, product listing moderation, logistics, and performance tracking.
  
  ## Strategic Goals
  
  This project is a key component of regional digital transformation, supporting grassroots entrepreneurship and economic mobility.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/v1717793246/mediamodifier_image_9_kj4l4e.png",
    gallery: [
      "/images/local-buy-onboarding.png",
      "/images/local-buy-seller-dashboard.png",
      "/images/local-buy-catalog.png",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Flutterwave",
      "Marketplace",
      "MongoDB",
      "Tailwind CSS",
    ],
    link: "/projects/local-buy-online",
    category: "E-Commerce",
    type: "Innovation",
    status: "Ongoing",
    client: "My Tech Team Ltd",
    duration: "Ongoing",
    year: "2025",
    team: ["Rejoice Chidera", "My Tech Team"],
    featured: true,
    showcaseFeatured: true,
  },
  {
    id: "owohrj-site",
    title: "OwohRejoice.com – Personal Website & Digital Flagship",
    description:
      "The digital headquarters of my work, journey, and global impact.",
    fullDescription: `# OwohRejoice.com – Personal Website
  
  **OwohRejoice.com** is more than just a portfolio—it's a personal movement. This project represents the most intentional expression of my brand as a technologist, thought leader, and digital builder. Every section is designed to tell my story, showcase my projects, and guide visitors into my philosophy, work, and values.
  
  ## Key Features
  
  - **Project Showcase**: Dynamic display of over 20 real-world projects and platforms I've built or led
  - **Global Impact Sections**: Structured narratives around leadership, innovation, youth empowerment, and technical depth
  - **Blog & Reflections**: Thought leadership space for articles, guides, and tech/dev content
  - **Custom Markdown CMS**: Allows content to be updated from markdown files and dynamic imports
  - **Personalized UI**: Color palette and layout reflect my identity: bold, purposeful, and clean
  - **SEO & Analytics**: Search-optimized metadata and full visitor insights with event tracking
  
  ## Technical Implementation
  
  The platform is fully built with **Next.js** and **TypeScript**, powered by **Tailwind CSS** and **Cloudflare CDN**. Images are delivered via **Cloudinary** and hosted on **Vercel** for blazing-fast performance.
  
  This is also the first place where the "Markdown-Driven Projects Engine" was implemented — making it modular and easy to expand as more work evolves.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/v1717792556/mediamodifier_image_3_g2yxue.png",
    gallery: [
      "/images/owohrj-homepage.png",
      "/images/owohrj-projects-section.png",
      "/images/owohrj-blog-articles.png",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
      "Cloudinary",
      "Markdown",
      "SEO",
    ],
    link: "/projects/owohrj-site",
    externalLink: "https://www.owohrj.com",
    category: "Personal Branding",
    type: "Personal",
    status: "Ongoing",
    client: "Self",
    duration: "Ongoing",
    year: "2024",
    team: ["Rejoice Chidera"],
    featured: true,
    showcaseFeatured: true,
  },
  {
    id: "chalonic-global",
    title: "Chalonic Global Ventures – Corporate Website",
    description:
      "Official website for Nigeria's largest wrought iron and structural steel wholesaler.",
    fullDescription: `# Chalonic Global Ventures – Corporate Website
  
  Chalonic Global Ventures Ltd is Nigeria's largest distributor of wrought iron and heavy structural steel, working with top global construction brands. I was responsible for building their corporate website—an authoritative and industry-specific digital presence to reflect their vast capabilities and customer base.
  
  ## Key Features
  
  - **Product Showcase**: High-resolution gallery and descriptions of product categories including beams, rods, Z-purlins, channels, and more
  - **Brand Credibility Sections**: Projects executed in Nigeria (bridges, filling stations, stadiums)
  - **Quote Request System**: Structured contact form for clients to initiate large-order purchases
  - **Multi-channel Contact Options**: Direct WhatsApp integration and email funnels
  - **SEO-Optimized Metadata**: For industrial search queries and procurement keywords
  - **Corporate Socials Integration**: Connected to their Instagram, Facebook, TikTok, and YouTube
  
  ## Technical Implementation
  
  The site is built on **Next.js**, styled with **Tailwind CSS**, and hosted via **Vercel**. Cloudflare handles domain security and CDN acceleration, while **Cloudinary** manages all image assets and optimization.
  
  The entire project was done in collaboration with Chalonic's executive team to ensure brand alignment, product clarity, and customer conversion efficiency.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/w_800,f_auto,q_auto,dpr_auto/mediamodifier_image_6_x7owld.png",
    gallery: [
      "/images/chalonic-homepage.png",
      "/images/chalonic-products.png",
      "/images/chalonic-contact.png",
    ],
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Cloudinary",
      "Corporate",
      "B2B",
      "Contact Forms",
    ],
    link: "/projects/chalonic-global",
    externalLink: "https://www.chalonicglobal.com",
    category: "Corporate Website",
    type: "Client",
    status: "Completed",
    client: "Chalonic Global Ventures Ltd",
    duration: "2 months",
    year: "2024",
    team: ["Rejoice Chidera", "My Tech Team"],
    featured: true,
    showcaseFeatured: true,
  },
  {
    id: "my-tech-team-website",
    title: "My Tech Team Website – Reimagined Company Platform",
    description:
      "A full-scale redesign of our official company website to reflect our evolution as a global tech powerhouse.",
    fullDescription: `# My Tech Team Website – Reimagined Company Platform
  
  This project marked a pivotal transformation for **My Tech Team Ltd**. The company had grown beyond a local service agency into a full-scale global tech and media company. The website had to catch up.
  
  I led the full design and development of a new digital home that captured our offerings, experience, and brand identity in a way that would appeal to international clients, enterprise leads, and startup founders alike.
  
  ## Key Features
  
  - **Service Pages**: Clearly structured sections for SaaS development, media production, mobile apps, branding, and more
  - **Project & Case Study Engine**: Modular cards with filters by category, technology, and project type
  - **Team & Storytelling Sections**: Human-first brand storytelling that shows our values, journey, and leadership
  - **Recruitment Portal**: Application funnel for interns, partners, and collaborators
  - **SEO-Optimized Framework**: Global keywords, schema markup, and page speed optimization
  - **Analytics Integration**: Real-time tracking via Vercel and Plausible
  
  ## Technical Implementation
  
  The platform was built with **Next.js 14 App Router**, styled using **Tailwind CSS**, and optimized with **Cloudflare CDN**. I implemented a scalable content model with **Markdown CMS** for blog content and case studies.
  
  Hosting is handled via **Vercel** with staging previews for all content updates. The performance, architecture, and polish of this site make it a central part of our client acquisition and talent recruitment.
  
  `,
    image:
      "https://res.cloudinary.com/dhslctsgi/image/upload/v1717792415/mediamodifier_image_1_i8vlz1.png",
    gallery: [
      "/images/mytechteam-home.png",
      "/images/mytechteam-services.png",
      "/images/mytechteam-projects.png",
    ],
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Markdown",
      "Cloudflare",
      "SEO",
      "Analytics",
      "Corporate",
    ],
    link: "/projects/my-tech-team-website",
    externalLink: "https://mytechteam.org",
    category: "Corporate Website",
    type: "Internal",
    status: "Completed",
    client: "My Tech Team Ltd",
    duration: "6 weeks",
    year: "2024",
    team: ["Rejoice Chidera", "My Tech Team"],
    featured: true,
    showcaseFeatured: true,
  },
];

// Helper function to get project by ID
export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

// Helper function to get featured projects
export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

// Helper function to get showcase featured projects (for projects showcase)
export function getShowcaseFeaturedProjects(): Project[] {
  return projects.filter((project) => project.showcaseFeatured);
}

// Helper function to get projects by category
export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") {
    return projects;
  }

  if (category === "upcoming") {
    return projects.filter((project) => project.status === "Upcoming");
  }

  return projects.filter((project) => project.type === category);
}

// Filter options - now dynamic
export const filterOptions = {
  categories: getDynamicIndustryCategories(),
  types: ["All Types", ...Array.from(new Set(projects.map(p => p.type))).sort()],
  statuses: ["All Statuses", ...Array.from(new Set(projects.map(p => p.status))).sort()],
};

// Collaboration opportunities
export const collaborationOpportunities: CollaborationOpportunity[] = [
  {
    id: "technical",
    title: "Technical Collaboration",
    description:
      "Join forces on technical projects including web development, cloud solutions, and networking.",
    icon: "Code",
    benefits: [
      "Access to cutting-edge technology stacks",
      "Mentorship and knowledge sharing",
      "Portfolio enhancement opportunities",
      "Networking with industry professionals",
    ],
  },
  {
    id: "leadership",
    title: "Leadership Initiatives",
    description:
      "Collaborate on leadership programs and initiatives that empower communities and organizations.",
    icon: "Users",
    benefits: [
      "Develop leadership and management skills",
      "Create meaningful social impact",
      "Build a global network of leaders",
      "Access to leadership resources and training",
    ],
  },
  {
    id: "innovation",
    title: "Innovation Projects",
    description:
      "Partner on innovative solutions that address complex challenges across various domains.",
    icon: "Lightbulb",
    benefits: [
      "Work on cutting-edge innovations",
      "Access to design thinking methodologies",
      "Opportunities to pitch to investors",
      "Intellectual property development",
    ],
  },
  {
    id: "global",
    title: "Global Impact",
    description:
      "Join international initiatives aimed at creating sustainable solutions for global challenges.",
    icon: "Globe",
    benefits: [
      "Contribute to global sustainable development",
      "Cross-cultural collaboration experience",
      "International networking opportunities",
      "Exposure to diverse perspectives and approaches",
    ],
  },
];

// Helper function to filter projects
export function filterProjects(
  searchQuery = "",
  category = "All Categories",
  type = "All Types",
  status = "All Statuses"
): Project[] {
  return projects.filter((project) => {
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCategory =
      category === "All Categories" || project.category === category;
    const matchesType = type === "All Types" || project.type === type;
    const matchesStatus =
      status === "All Statuses" || project.status === status;

    return matchesSearch && matchesCategory && matchesType && matchesStatus;
  });
}

// Helper function to get dynamically related projects
export function getRelatedProjects(
  projectId: string,
  limit: number = 3
): Project[] {
  const currentProject = projects.find((p) => p.id === projectId);
  if (!currentProject) return [];

  // Score projects based on similarity
  const scoredProjects = projects
    .filter((p) => p.id !== projectId) // Exclude current project
    .map((project) => {
      let score = 0;

      // Category match (highest weight)
      if (project.category === currentProject.category) score += 10;

      // Type match
      if (project.type === currentProject.type) score += 8;

      // Status match
      if (project.status === currentProject.status) score += 5;

      // Tag overlap
      const commonTags = project.tags.filter((tag) =>
        currentProject.tags.includes(tag)
      );
      score += commonTags.length * 3;

      // Same year
      if (project.year === currentProject.year) score += 2;

      // Featured projects get bonus
      if (project.featured) score += 1;

      return { project, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.project);

  return scoredProjects;
}

// Helper function to get dynamically generated project categories
export function getDynamicProjectCategories(): CategoryItem[] {
  // Count projects by type
  const typeCounts = projects.reduce((acc, project) => {
    acc[project.type] = (acc[project.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Count upcoming projects
  const upcomingCount = projects.filter(project => project.status === "Upcoming").length

  // Count all projects
  const totalCount = projects.length

  return [
    {
      id: "all",
      name: "All Projects",
      description: "View all projects across categories",
      icon: "LayoutGrid",
      count: totalCount,
    },
    {
      id: "technical",
      name: "Technical",
      description: "Enterprise-grade platforms enabling businesses to digitize operations",
      icon: "Code",
      count: typeCounts["Technical"] || 0,
    },
    {
      id: "leadership",
      name: "Leadership",
      description: "Educational platforms connecting young leaders with resources",
      icon: "Users",
      count: typeCounts["Leadership"] || 0,
    },
    {
      id: "innovation",
      name: "Innovation",
      description: "IoT-powered dashboards for monitoring solar energy installations",
      icon: "Lightbulb",
      count: typeCounts["Innovation"] || 0,
    },
    {
      id: "global-impact",
      name: "Global Impact",
      description: "Community platforms connecting leaders across continents",
      icon: "Globe",
      count: typeCounts["Global Impact"] || 0,
    },
    {
      id: "upcoming",
      name: "Upcoming Projects",
      description: "Projects currently in development",
      icon: "Clock",
      count: upcomingCount,
    },
  ]
}

// Helper function to get dynamically generated industry categories
export function getDynamicIndustryCategories(): string[] {
  const categories = projects.reduce((acc, project) => {
    if (!acc.includes(project.category)) {
      acc.push(project.category)
    }
    return acc
  }, [] as string[])

  return ["All Industries", ...categories.sort()]
}

// Helper function to get dynamically generated project stats
export function getDynamicProjectStats(): ProjectStat[] {
  const totalProjects = projects.length
  const uniqueCategories = new Set(projects.map(p => p.category)).size
  const completedProjects = projects.filter(p => p.status === "Completed").length
  const featuredProjects = projects.filter(p => p.featured).length

  return [
    { label: "Completed Projects", value: `${completedProjects}+` },
    { label: "Industries Served", value: `${uniqueCategories}` },
    { label: "Featured Projects", value: `${featuredProjects}` },
    { label: "Total Portfolio", value: `${totalProjects}+` },
  ]
}

// Dynamic exports - these must come after the projects array and helper functions
export const projectStats: ProjectStat[] = getDynamicProjectStats()
export const industryCategories: string[] = getDynamicIndustryCategories()
export const projectCategories: CategoryItem[] = getDynamicProjectCategories()
