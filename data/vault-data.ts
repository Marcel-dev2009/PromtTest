export type ProductType = "course" | "ebook" | "template" | "physical" | "membership" | "webinar"

export interface BlogSection {
  heading: string
  body: string
}

export interface Product {
  id: string
  title: string
  description: string
  type: ProductType
  image: string
  price: number
  salePrice: number | null
  category: string
  featured: boolean
  squadcoLink: string
  details?: {
    duration?: string
    pages?: number
    format?: string[]
    level?: string
    includes?: string[]
    shipping?: string
  }
  blogContent?: {
    tagline: string
    intro: string
    sections: BlogSection[]
    whoIsThisFor: string
    callToAction: string
  }
}

export const products: Product[] = [
  {
    id: "web-dev-masterclass",
    title: "Web Development Masterclass",
    description:
      "A comprehensive course covering modern web development techniques from fundamentals to advanced concepts.",
    type: "course",
    image: "/web-development-masterclass.png",
    price: 199.99,
    salePrice: 149.99,
    category: "Courses",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/web-development-masterclass",
    details: {
      duration: "40 hours",
      level: "All Levels",
      includes: ["Lifetime access", "Certificate", "Projects", "Community access"],
    },
    blogContent: {
      tagline: "From zero to full-stack — your complete web development journey starts here.",
      intro:
        "The Web Development Masterclass is not just another online course. It is a structured, project-driven journey designed to transform absolute beginners into confident, job-ready full-stack developers — and to sharpen the skills of developers who already have some experience under their belt.",
      sections: [
        {
          heading: "What makes this course different?",
          body: "Most web development courses either go too shallow or overwhelm you with theory. This masterclass strikes the perfect balance: every concept is immediately applied in a real project. By the time you finish, you will have built five complete, deployable web applications that you can show to employers or clients.",
        },
        {
          heading: "What you will build",
          body: "You will create a personal portfolio site, a full-stack e-commerce platform, a real-time chat application, a content management system, and a data dashboard — each one reinforcing different layers of the stack. HTML, CSS, JavaScript, React, Node.js, databases, authentication, and deployment are all covered in depth.",
        },
        {
          heading: "The curriculum breakdown",
          body: "The 40 hours of content is structured into four progressive modules: Foundations (HTML/CSS/JS), Frontend Mastery (React, state management, API integration), Backend Engineering (Node.js, Express, PostgreSQL), and Full-Stack Integration & Deployment. Each module ends with a capstone project reviewed by the instructor.",
        },
        {
          heading: "Community and support",
          body: "Learning alone is hard. That is why this course includes access to an exclusive student community where you can ask questions, share progress, get code reviews, and network with other developers. Owoh Rejoice personally answers questions in the community thread every week.",
        },
      ],
      whoIsThisFor:
        "This course is designed for anyone who wants to break into tech as a web developer, students who want to supplement their degree with practical skills, entrepreneurs who want to build their own digital products, and working developers looking to expand their full-stack capabilities.",
      callToAction:
        "Enrol today and get lifetime access — including all future updates. The tech industry is moving fast. Start building now.",
    },
  },
  {
    id: "digital-transformation-guide",
    title: "Digital Transformation Guide",
    description: "A comprehensive guide to implementing digital transformation in your organization.",
    type: "ebook",
    image: "/digital-transformation-ebook.png",
    price: 39.99,
    salePrice: 29.99,
    category: "E-Books",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/digital-transformation-guide",
    details: {
      pages: 220,
      format: ["PDF", "EPUB", "MOBI"],
      level: "Advanced",
    },
    blogContent: {
      tagline: "The executive roadmap for organisations ready to lead in the digital age.",
      intro:
        "Digital transformation is no longer optional — it is the difference between organisations that thrive and those that fade into irrelevance. This 220-page guide is the clearest, most actionable resource available for leaders who want to navigate that shift intelligently and sustainably.",
      sections: [
        {
          heading: "Why most digital transformation initiatives fail",
          body: "Research consistently shows that over 70% of digital transformation projects fail to achieve their goals. The reasons are rarely technical. They are cultural, strategic, and structural. This guide opens by dissecting the most common failure patterns and giving you a diagnostic framework to identify which risks your organisation currently faces.",
        },
        {
          heading: "A framework built for African and emerging-market organisations",
          body: "While many transformation guides are written with Fortune 500 companies in mind, this one was written for organisations operating in dynamic, resource-constrained, and rapidly growing markets. The frameworks inside are designed to work with limited infrastructure, distributed teams, and varying levels of digital literacy among staff.",
        },
        {
          heading: "From strategy to execution",
          body: "The guide walks you through four phases: Assessment (where you are today), Vision (where you need to go), Roadmap (how to get there), and Governance (how to sustain and measure progress). Each phase includes worksheets, checklists, and real case studies from African organisations that have made the journey successfully.",
        },
        {
          heading: "Technology choices without the jargon",
          body: "Chapter 8 breaks down the technology landscape — cloud, AI, automation, data platforms — in plain language. You will learn how to evaluate vendors, avoid lock-in, and build a technology stack that scales without breaking your budget.",
        },
      ],
      whoIsThisFor:
        "This guide is for C-suite executives, department heads, strategy consultants, and government officials who are responsible for driving or evaluating digital initiatives. It is also valuable for MBA students and researchers studying organisational change in the digital era.",
      callToAction:
        "Download in PDF, EPUB, or MOBI format. Read it on any device. Apply the frameworks starting today.",
    },
  },
  {
    id: "content-creation-templates",
    title: "Content Creation Templates Bundle",
    description: "Premium templates for social media, blogs, and video scripts to streamline your content creation.",
    type: "template",
    image: "/content-creation-masterclass.png",
    price: 49.99,
    salePrice: null,
    category: "Templates",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/content-templates",
    details: {
      format: ["Canva", "Photoshop", "Word"],
      includes: ["50+ templates", "Monthly updates", "Usage guide"],
    },
    blogContent: {
      tagline: "Stop starting from scratch. Publish more content, faster, with zero design headaches.",
      intro:
        "Content is how you build an audience, establish authority, and grow a business in 2025. But creating high-quality content consistently is exhausting — especially when you also have to make it look good. This 50+ template bundle gives you the visual and structural foundation so you can focus entirely on what you actually want to say.",
      sections: [
        {
          heading: "What is inside the bundle",
          body: "You get 50+ professionally designed templates across three categories: Social Media (Instagram, Twitter/X, LinkedIn, Facebook — posts, stories, carousels, and covers), Blog (featured images, pull-quote graphics, infographics, and embedded CTA banners), and Video (YouTube thumbnails, intro slides, lower-thirds, and script outlines in Word/Google Docs format).",
        },
        {
          heading: "Designed for personal brands and small teams",
          body: "Every template follows a cohesive visual language that can be customised to your brand colours and fonts in minutes. The Canva versions are especially beginner-friendly — no design experience required. The Photoshop versions give advanced users full control over every layer.",
        },
        {
          heading: "Monthly updates included",
          body: "Content trends shift quickly. When you purchase this bundle, you get access to monthly template drops that reflect the latest platform sizes, trending formats, and new content types. Your purchase is a living resource, not a one-time download.",
        },
        {
          heading: "Usage guide included",
          body: "A 30-page usage guide walks you through how to adapt each template efficiently, how to build a content calendar using the templates, and how to maintain visual consistency across platforms — one of the most overlooked aspects of building a recognisable personal brand.",
        },
      ],
      whoIsThisFor:
        "This bundle is for content creators, coaches, consultants, small business owners, and social media managers who want to post consistently and professionally without spending hours on design every week.",
      callToAction:
        "Get instant access to 50+ templates in Canva, Photoshop, and Word — plus monthly updates and the full usage guide.",
    },
  },
  {
    id: "leadership-journal",
    title: "Leadership Reflection Journal",
    description: "A beautifully designed physical journal with prompts and exercises for leadership development.",
    type: "physical",
    image: "/leadership-digital-age.png",
    price: 29.99,
    salePrice: null,
    category: "Physical Products",
    featured: false,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/leadership-journal",
    details: {
      pages: 180,
      shipping: "Worldwide shipping available",
      includes: ["Premium hardcover", "Bookmark ribbon", "Pen holder"],
    },
    blogContent: {
      tagline: "The space where great leaders meet themselves on the page.",
      intro:
        "Leadership is not just about what you do — it is about who you are becoming. The Leadership Reflection Journal is a beautifully crafted 180-page hardcover designed to help you develop the inner clarity, self-awareness, and strategic thinking that separate good leaders from great ones.",
      sections: [
        {
          heading: "Why journaling is a leadership practice",
          body: "Some of the most effective leaders in history — from Marcus Aurelius to Oprah Winfrey — have kept journals. Not as a diary of events, but as a disciplined thinking tool. The act of writing forces you to slow down, articulate your thoughts clearly, and confront the assumptions and blind spots you would otherwise carry unchecked into your decisions.",
        },
        {
          heading: "What makes this journal different",
          body: "This is not a blank notebook. Each spread contains carefully researched prompts built around six leadership pillars: Vision, Communication, Resilience, Empathy, Decision-Making, and Legacy. There are weekly reflection pages, monthly review sections, and quarterly 360-degree self-assessments. The structure does the thinking so you can focus on the insights.",
        },
        {
          heading: "The physical experience",
          body: "The journal is printed on premium cream-coloured paper that is fountain-pen friendly and resists bleed-through. The hardcover binding lies flat when open. It comes with a braided bookmark ribbon and an elastic pen holder strap. It is the kind of object that you want to keep on your desk and actually use every day.",
        },
        {
          heading: "Shipping details",
          body: "The Leadership Reflection Journal ships worldwide. Orders are processed within 2 business days. Standard international shipping takes 7–14 business days depending on your location. Express options are available at checkout.",
        },
      ],
      whoIsThisFor:
        "This journal is for current and aspiring leaders, managers, entrepreneurs, and anyone who takes their personal development seriously. It makes an excellent gift for promotions, graduations, and mentorship milestones.",
      callToAction:
        "Order your copy today. Worldwide shipping available. Give yourself — or someone you believe in — the gift of intentional leadership.",
    },
  },
  {
    id: "tech-innovation-webinar",
    title: "Tech Innovation Webinar Series",
    description: "Live webinar series exploring the latest technology innovations and their business applications.",
    type: "webinar",
    image: "/tech-innovation-guide.png",
    price: 79.99,
    salePrice: 59.99,
    category: "Webinars",
    featured: false,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/tech-webinar",
    details: {
      duration: "4 sessions, 90 minutes each",
      includes: ["Live Q&A", "Recordings", "Resource materials"],
    },
    blogContent: {
      tagline: "Understand the technologies reshaping industries — and get ahead of the curve.",
      intro:
        "The Tech Innovation Webinar Series is four live 90-minute sessions that break down the most consequential technology trends of the moment and translate them into actionable business insight. No jargon. No hype. Just clear analysis from someone who has built, launched, and scaled technology solutions across multiple industries.",
      sections: [
        {
          heading: "Session 1 — Artificial Intelligence in Business",
          body: "We go beyond the ChatGPT surface level. This session examines how AI is being embedded into business operations, from customer service and marketing to supply chain and financial analysis. You will leave knowing which AI applications are ready to deploy today and which are still maturing.",
        },
        {
          heading: "Session 2 — The Future of Payments and Fintech",
          body: "Digital payments, embedded finance, and the rise of African fintech are transforming how money moves. This session covers the business opportunities created by this shift, the regulatory landscape to watch, and how to position your organisation to benefit — whether you are a fintech startup or a traditional enterprise.",
        },
        {
          heading: "Session 3 — Web3, Blockchain, and Practical Applications",
          body: "Cutting through the speculation, this session focuses only on the blockchain use cases that are demonstrating real commercial traction today — supply chain traceability, digital identity, cross-border payments, and asset tokenisation. You will come away with a clear-eyed view of what is real and what is still a whitepaper.",
        },
        {
          heading: "Session 4 — Building and Scaling Digital Products",
          body: "The final session is the most practical. Drawing on Owoh Rejoice's direct experience building and scaling digital platforms, this session covers product strategy, team structure, technology selection, and the go-to-market decisions that determine whether a digital product succeeds or stalls.",
        },
      ],
      whoIsThisFor:
        "This webinar series is for entrepreneurs, executives, product managers, investors, and policy makers who need to understand technology trends at a strategic — not just technical — level. Prior technical knowledge is not required.",
      callToAction:
        "Enrol now and get lifetime access to all four session recordings, the live Q&A archive, and all resource materials shared during the sessions.",
    },
  },
  {
    id: "mentorship-program",
    title: "Digital Leadership Mentorship",
    description: "One-on-one mentorship program for aspiring digital leaders and entrepreneurs.",
    type: "membership",
    image: "/career-mentorship-program.png",
    price: 299.99,
    salePrice: null,
    category: "Memberships",
    featured: true,
    squadcoLink: "https://pay.squadco.com/ZCYEVSHX/mentorship",
    details: {
      duration: "3 months",
      includes: ["Weekly 1:1 calls", "Personalized roadmap", "Priority support"],
    },
    blogContent: {
      tagline: "Three months of direct access to shape your path as a digital leader.",
      intro:
        "The Digital Leadership Mentorship is a 3-month intensive one-on-one programme with Owoh Rejoice — designer, developer, speaker, and digital strategist with over a decade of experience building and scaling technology solutions across Africa and globally. This is not a group course. It is a personalised relationship built around your specific goals, challenges, and aspirations.",
      sections: [
        {
          heading: "How the programme works",
          body: "The programme begins with a 90-minute onboarding call where Owoh maps your current situation, your medium and long-term goals, and the specific obstacles in your way. From this, a personalised roadmap is built for your three months — a bespoke curriculum that draws from all of Owoh's expertise and adapts to your progress each week.",
        },
        {
          heading: "Weekly 1:1 sessions",
          body: "Every week you have a 60-minute video call with Owoh to review progress, work through challenges, and plan the week ahead. Between sessions, you have async access via a private messaging channel for questions, feedback on work, and accountability check-ins. Nothing falls through the cracks.",
        },
        {
          heading: "What previous mentees have built",
          body: "In three months, mentees have launched their first tech product, landed their first major consulting client, transitioned from employee to founder, gained speaking engagements at industry events, and closed partnerships with organisations they previously could not access. The programme is results-oriented, not just educational.",
        },
        {
          heading: "Application and selection",
          body: "This programme is limited to a small cohort to ensure quality. After purchase, you will complete a brief intake form so Owoh can confirm the fit and schedule your onboarding call within 5 business days. If for any reason Owoh determines the programme is not the right fit, a full refund will be issued.",
        },
      ],
      whoIsThisFor:
        "This mentorship is for ambitious individuals at a pivotal moment — launching a startup, pivoting careers into tech, scaling an existing business with digital tools, or developing the leadership skills to move into senior roles in the digital economy. You must be coachable, action-oriented, and ready to do the work.",
      callToAction:
        "Only a limited number of mentorship spots are available per quarter. Secure your place today and begin the application process.",
    },
  },
]

export const categories = [
  { id: "courses", name: "Courses", count: 3, icon: "Graduation" },
  { id: "ebooks", name: "E-Books", count: 2, icon: "BookOpen" },
  { id: "templates", name: "Templates", count: 4, icon: "FileTemplate" },
  { id: "physical", name: "Physical Products", count: 2, icon: "Package" },
  { id: "webinars", name: "Webinars", count: 3, icon: "Video" },
  { id: "memberships", name: "Memberships", count: 1, icon: "Users" },
]

export function getDownloadFormats(product: Product): string[] {
  if (product.details?.format && product.details.format.length > 0) {
    return product.details.format
  }
  switch (product.type) {
    case "ebook":      return ["PDF", "EPUB", "MOBI"]
    case "course":     return ["Online Access", "PDF Notes"]
    case "template":   return ["Canva", "PDF", "Word"]
    case "webinar":    return ["Online Access", "Video Recording", "PDF Notes"]
    case "membership": return ["Online Access"]
    case "physical":   return ["Order Online"]
    default:           return ["PDF"]
  }
}
