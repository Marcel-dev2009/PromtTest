"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Mail,
  MapPin,
  Facebook,
  Linkedin,
  Github,
  Instagram,
  Youtube,
  Send,
  Globe,
  Code,
  Users,
  Lightbulb,
  ChevronRight,
  Shield,
  Lock,
  FileText,
  Scale,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import LegalDialog from "@/components/legal-dialog"
import BrandLogo from "@/components/ui/brand-logo"

// Quick links for the footer
const quickLinks = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Recognitions", href: "/recognitions" },
  { name: "Speaking", href: "/speaking" },
  { name: "Blog", href: "https://medium.com/@owohrejoice" },
  { name: "Contact", href: "/contact" },
]

// Focus areas with icons
const focusAreas = [
  { name: "Technology", href: "/focus/technology", icon: <Code className="h-4 w-4" /> },
  { name: "Leadership", href: "/focus/leadership", icon: <Users className="h-4 w-4" /> },
  { name: "Innovation", href: "/focus/innovation", icon: <Lightbulb className="h-4 w-4" /> },
  { name: "Global Impact", href: "/focus/global-impact", icon: <Globe className="h-4 w-4" /> },
]

// Social media links
const socialLinks = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/thepriestofsalem1",
    icon: <Facebook className="h-5 w-5" />,
    color: "hover:text-blue-500",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rejoiceowoh/",
    icon: <Linkedin className="h-5 w-5" />,
    color: "hover:text-blue-600",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/priestofsalem/",
    icon: <Instagram className="h-5 w-5" />,
    color: "hover:text-pink-500",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@thepriestofsalem",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.35V2h-3.2v13.15a2.89 2.89 0 1 1-2.89-2.89c.23 0 .45.03.66.08V9.08a6.12 6.12 0 1 0 6.43 6.11V8.52a8.05 8.05 0 0 0 4.69 1.5V6.84c-.68 0-1.32-.05-1.83-.15Z" />
      </svg>
    ),
    color: "hover:text-slate-200",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@RejoiceOwoh",
    icon: <Youtube className="h-5 w-5" />,
    color: "hover:text-red-500",
  },
  {
    name: "GitHub",
    href: "https://github.com/RejoiceOwoh",
    icon: <Github className="h-5 w-5" />,
    color: "hover:text-gray-400",
  },
  {
    name: "My Tech Tap",
    href: "https://mytechtap.com/rejoiceowoh",
    icon: (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white p-0.5">
        <Image src="/mytechtap.png" alt="My Tech Tap" width={16} height={16} className="h-4 w-4 object-contain" />
      </span>
    ),
    color: "hover:opacity-90",
  },
]

// Legal pages content - Updated with more comprehensive and legally sound content
const legalPages = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "How we collect, use, and protect your information",
    lastUpdated: "May 1, 2025",
    effectiveDate: "May 15, 2025",
    version: "2.1",
    complianceBadges: [
      { name: "GDPR Compliant", icon: <Shield className="h-3 w-3" /> },
      { name: "CCPA Compliant", icon: <Lock className="h-3 w-3" /> },
      { name: "ISO 27001", icon: <FileText className="h-3 w-3" /> },
    ],
    relatedDocuments: [
      { title: "Terms of Service", href: "#terms" },
      { title: "Cookie Policy", href: "#cookies" },
      { title: "Data Processing Agreement", href: "#dpa" },
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        content: "Welcome to Owoh Rejoice's Privacy Policy. This policy has been developed in accordance with the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and other applicable global privacy laws.\n\nI respect your privacy and am committed to protecting your personal data. This Privacy Policy explains how I collect, use, disclose, and safeguard your information when you visit my website (owohrejoice.com), use my services, or engage with my content across various platforms.\n\nAs a global leader and technology expert operating across multiple jurisdictions, I adhere to the highest standards of data protection and privacy. This policy is designed to provide you with clear information about your rights and my obligations to you.",
      },
      {
        id: "information-collected",
        title: "Information I Collect",
        content: "I collect several types of information for various purposes to provide and improve my services to you:\n\nPersonal Identification Information: This may include your name, email address, phone number, postal address, and professional details when you contact me, subscribe to my newsletter, register for events, or engage my services.\n\nTechnical Data: When you visit my website, I automatically collect certain information about your device, including your IP address, browser type, time zone, and operating system. This helps me optimize your experience and ensure the security of my services.\n\nUsage Data: I collect information about how you interact with my website, including pages visited, time spent on pages, and actions taken. This helps me understand what content is most valuable to my audience.\n\nCommunication Data: When you communicate with me via email, contact forms, or social media, I retain those communications to help resolve issues and improve my services.\n\nMarketing and Communications Data: With your consent, I collect preferences regarding receiving marketing communications and notifications about events, publications, and services.",
      },
      {
        id: "legal-basis",
        title: "Legal Basis for Processing",
        content: "I process your personal data on the following legal grounds:\n\nConsent: Where you have explicitly agreed to the processing of your personal data for specific purposes, such as receiving my newsletter or marketing communications.\n\nContractual Necessity: When processing is necessary for the performance of a contract with you or to take steps at your request before entering into a contract.\n\nLegitimate Interests: Where processing is necessary for my legitimate interests, such as improving my services, preventing fraud, or ensuring network security, provided these interests are not overridden by your rights and freedoms.\n\nLegal Obligation: When I need to process your data to comply with a legal obligation, such as maintaining business records for tax purposes or responding to valid legal requests from public authorities.\n\nI will always be transparent about which legal basis applies to each processing activity.",
      },
      {
        id: "use-of-information",
        title: "How I Use Your Information",
        content: "I use the information I collect for various purposes, including:\n\nProviding and maintaining my services, including monitoring the usage of my website and detecting, preventing, and addressing technical issues.\n\nManaging your account and providing you with customer support.\n\nFulfilling obligations arising from any contracts entered into between you and me.\n\nSending you service-related notices and updates.\n\nWith your consent, sending you marketing and promotional communications about events, publications, and services that may be of interest to you.\n\nImproving my website, services, marketing, and user experience.\n\nProtecting my rights, property, or safety, and that of my users or the public.\n\nComplying with legal obligations, including responding to lawful requests from public authorities.\n\nI will never sell your personal data to third parties or use it for purposes other than those specified without your consent.",
      },
      {
        id: "data-sharing",
        title: "Sharing Your Information",
        content: "I may share your information with the following categories of recipients:\n\nService Providers: Third-party vendors and service providers who perform services on my behalf, such as web hosting, data analysis, payment processing, and customer service. These providers have access to your personal data only to perform these tasks on my behalf and are contractually obligated to protect your data.\n\nBusiness Partners: With your consent, I may share your information with business partners with whom I collaborate on projects, events, or services.\n\nLegal Requirements: When required by law, regulation, or legal process, I may disclose your information to government authorities, law enforcement, or other third parties.\n\nBusiness Transfers: In connection with any merger, acquisition, or sale of assets, your information may be transferred as a business asset. I will notify you before your personal data is transferred and becomes subject to a different privacy policy.\n\nWith Your Consent: I may share your information with third parties when you have consented to such sharing.\n\nAll third parties with whom I share your data are required to respect the security of your personal data and to treat it in accordance with applicable laws.",
      },
      {
        id: "international-transfers",
        title: "International Data Transfers",
        content: "As a global leader operating across multiple jurisdictions, I may transfer your personal data to countries outside your country of residence. When I do so, I ensure appropriate safeguards are in place to protect your data and comply with applicable data protection laws.\n\nFor transfers to countries without an adequate level of data protection as determined by the European Commission or other regulatory authorities, I implement measures such as:\n\nStandard Contractual Clauses (SCCs) approved by the European Commission.\n\nBinding Corporate Rules for transfers within my corporate group.\n\nConsent: In certain circumstances, I may transfer your data with your explicit consent.\n\nNecessity: When the transfer is necessary for the performance of a contract between you and me, or for pre-contractual measures taken at your request.\n\nYou have the right to request information about these safeguards by contacting me using the details provided at the end of this policy.",
      },
      {
        id: "data-security",
        title: "Data Security",
        content: "I have implemented appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These measures include:\n\nEncryption of sensitive data both in transit and at rest.\n\nRegular security assessments and vulnerability testing of my systems and processes.\n\nStrict access controls and authentication procedures for staff and service providers.\n\nRegular backups to prevent data loss.\n\nStaff training on data protection and security best practices.\n\nIncident response procedures to address any potential data breaches promptly.\n\nWhile I take all reasonable steps to protect your personal data, no method of transmission over the Internet or electronic storage is 100% secure. Therefore, I cannot guarantee absolute security of your data.",
      },
      {
        id: "data-retention",
        title: "Data Retention",
        content: "I retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements.\n\nTo determine the appropriate retention period for personal data, I consider:\n\nThe amount, nature, and sensitivity of the personal data.\n\nThe potential risk of harm from unauthorized use or disclosure of your personal data.\n\nThe purposes for which I process your personal data and whether I can achieve those purposes through other means.\n\nApplicable legal requirements.\n\nIn some circumstances, I may anonymize your personal data (so that it can no longer be associated with you) for research or statistical purposes, in which case I may use this information indefinitely without further notice to you.",
      },
      {
        id: "your-rights",
        title: "Your Rights",
        content: "Depending on your location, you may have various rights regarding your personal data. These may include:\n\nRight to Access: You can request copies of your personal data that I hold.\n\nRight to Rectification: You can ask me to correct any inaccurate or incomplete personal data.\n\nRight to Erasure (Right to be Forgotten): You can ask me to delete your personal data in certain circumstances.\n\nRight to Restrict Processing: You can ask me to limit the processing of your personal data in certain circumstances.\n\nRight to Data Portability: You can request the transfer of your personal data to you or to a third party in a structured, commonly used, machine-readable format.\n\nRight to Object: You can object to my processing of your personal data in certain circumstances, particularly for direct marketing purposes.\n\nRight to Withdraw Consent: Where I rely on your consent to process your personal data, you have the right to withdraw that consent at any time.\n\nRights Related to Automated Decision Making: You have the right not to be subject to a decision based solely on automated processing that produces legal effects concerning you or significantly affects you.\n\nTo exercise any of these rights, please contact me using the details provided at the end of this policy. I will respond to your request within the timeframe required by applicable law (typically 30 days for GDPR requests).",
      },
      {
        id: "cookies",
        title: "Cookies and Tracking Technologies",
        content: "My website uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and personalize content. For detailed information about the types of cookies I use, their purposes, and how you can control them, please refer to my Cookie Policy.\n\nYou can set your browser to refuse all or some browser cookies or to alert you when websites set or access cookies. However, if you disable or refuse cookies, please note that some parts of my website may become inaccessible or not function properly.",
      },
      {
        id: "children-privacy",
        title: "Children's Privacy",
        content: "My services are not directed to individuals under the age of 16, and I do not knowingly collect personal data from children. If I become aware that I have collected personal data from a child without verification of parental consent, I will take steps to remove that information from my servers.\n\nIf you are a parent or guardian and believe that your child has provided me with personal information, please contact me so that I can take appropriate action.",
      },
      {
        id: "third-party-links",
        title: "Third-Party Links",
        content: "My website and communications may contain links to third-party websites, plugins, and applications. Clicking on those links or enabling those connections may allow third parties to collect or share data about you. I do not control these third-party websites and am not responsible for their privacy statements. When you leave my website, I encourage you to read the privacy policy of every website you visit.",
      },
      {
        id: "changes",
        title: "Changes to This Privacy Policy",
        content: "I may update this Privacy Policy from time to time to reflect changes in legal requirements, my practices, or services. I will notify you of any material changes by posting the new Privacy Policy on this page and updating the 'Last Updated' date.\n\nI encourage you to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.",
      },
      {
        id: "contact",
        title: "Contact Information",
        content: "If you have any questions about this Privacy Policy, or if you would like to exercise any of your rights regarding your personal data, please contact me at:\n\nEmail: privacy@owohrejoice.com\nPostal Address: [Your Business Address]\n\nFor individuals in the European Union, please note that I have appointed a data protection representative who can be contacted at eu-representative@owohrejoice.com.\n\nYou have the right to make a complaint at any time to your local data protection authority. However, I would appreciate the chance to address your concerns before you approach the authority, so please contact me in the first instance.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "Rules and guidelines for using our services",
    lastUpdated: "May 1, 2025",
    effectiveDate: "May 15, 2025",
    version: "2.0",
    complianceBadges: [
      { name: "Legal Review", icon: <Scale className="h-3 w-3" /> },
      { name: "ISO Compliant", icon: <Shield className="h-3 w-3" /> },
    ],
    relatedDocuments: [
      { title: "Privacy Policy", href: "#privacy" },
      { title: "Acceptable Use Policy", href: "#acceptable-use" },
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        content: "Welcome to Owoh Rejoice's website and services. These Terms of Service (\"Terms\") govern your access to and use of owohrejoice.com and all related services, content, and functionality (collectively, the \"Services\").\n\nBy accessing or using the Services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you must not access or use the Services.\n\nThese Terms constitute a legally binding agreement between you and Owoh Rejoice (\"I,\" \"me,\" or \"my\"). Please read them carefully before using the Services.",
      },
      {
        id: "eligibility",
        title: "Eligibility",
        content: "You must be at least 16 years old to use the Services. By using the Services, you represent and warrant that you meet this requirement and that you have the legal capacity to enter into these Terms.\n\nIf you are using the Services on behalf of a company, organization, or other entity, you represent and warrant that you have the authority to bind that entity to these Terms, in which case \"you\" will refer to that entity.",
      },
      {
        id: "account-responsibilities",
        title: "Account Responsibilities",
        content: "If you create an account on the Services, you are responsible for maintaining the security of your account and for all activities that occur under your account. You agree to:\n\nProvide accurate, current, and complete information during the registration process and keep your account information updated.\n\nMaintain the confidentiality of your password and restrict access to your account.\n\nNotify me immediately of any unauthorized access to or use of your account.\n\nI reserve the right to disable any user account at any time if, in my reasonable opinion, you have failed to comply with these Terms or if I suspect unauthorized or fraudulent use of your account.",
      },
      {
        id: "intellectual-property",
        title: "Intellectual Property Rights",
        content: "The Services and all content, features, and functionality thereof (including but not limited to text, graphics, logos, images, audio, video, and software) are owned by me or my licensors and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.\n\nThese Terms do not grant you any right, title, or interest in the Services or my content. You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, transmit, or otherwise exploit any content on the Services except as expressly permitted in these Terms or with my prior written consent.\n\nYou retain ownership of any content you submit, post, or display on or through the Services. By submitting, posting, or displaying content on or through the Services, you grant me a worldwide, non-exclusive, royalty-free license to use, reproduce, adapt, publish, translate, and distribute such content in connection with providing and promoting the Services.",
      },
      {
        id: "prohibited-uses",
        title: "Prohibited Uses",
        content: "You agree not to use the Services:\n\nIn any way that violates any applicable federal, state, local, or international law or regulation.\n\nTo transmit, or procure the sending of, any advertising or promotional material without my prior written consent, including any \"junk mail,\" \"chain letter,\" \"spam,\" or any other similar solicitation.\n\nTo impersonate or attempt to impersonate me, my employees, another user, or any other person or entity.\n\nTo engage in any conduct that restricts or inhibits anyone's use or enjoyment of the Services, or which may harm me or other users of the Services.\n\nTo use the Services in any manner that could disable, overburden, damage, or impair the Services or interfere with any other party's use of the Services.\n\nTo use any robot, spider, or other automatic device, process, or means to access the Services for any purpose, including monitoring or copying any of the material on the Services.\n\nTo introduce any viruses, Trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful.",
      },
      {
        id: "termination",
        title: "Termination",
        content: "I may terminate or suspend your access to all or part of the Services, with or without notice, for any conduct that I, in my sole discretion, believe violates these Terms or is harmful to other users of the Services, me, or third parties, or for any other reason.\n\nUpon termination, your right to use the Services will immediately cease, and you must cease all use of the Services and delete any content or materials you have obtained from the Services. All provisions of these Terms that by their nature should survive termination shall survive, including without limitation ownership provisions, warranty disclaimers, indemnity, and limitations of liability.",
      },
      {
        id: "disclaimers",
        title: "Disclaimers",
        content: "THE SERVICES ARE PROVIDED ON AN \"AS IS\" AND \"AS AVAILABLE\" BASIS, WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. I DISCLAIM ALL WARRANTIES, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.\n\nI do not warrant that the Services will be uninterrupted, timely, secure, or error-free, that defects will be corrected, or that the Services or the server that makes them available are free of viruses or other harmful components.\n\nI make no warranties or representations about the accuracy or completeness of the content on the Services or the content of any websites linked to the Services. I assume no liability or responsibility for any errors, mistakes, or inaccuracies of content, any personal injury or property damage resulting from your access to and use of the Services, any unauthorized access to or use of my secure servers and/or any personal information stored therein, any interruption or cessation of transmission to or from the Services, or any bugs, viruses, Trojan horses, or the like that may be transmitted to or through the Services by any third party.",
      },
      {
        id: "limitation-of-liability",
        title: "Limitation of Liability",
        content: "TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT WILL I OR MY AFFILIATES, SERVICE PROVIDERS, EMPLOYEES, AGENTS, OFFICERS, OR DIRECTORS BE LIABLE FOR DAMAGES OF ANY KIND, UNDER ANY LEGAL THEORY, ARISING OUT OF OR IN CONNECTION WITH YOUR USE, OR INABILITY TO USE, THE SERVICES, INCLUDING ANY DIRECT, INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO, PERSONAL INJURY, PAIN AND SUFFERING, EMOTIONAL DISTRESS, LOSS OF REVENUE, LOSS OF PROFITS, LOSS OF BUSINESS OR ANTICIPATED SAVINGS, LOSS OF USE, LOSS OF GOODWILL, LOSS OF DATA, AND WHETHER CAUSED BY TORT (INCLUDING NEGLIGENCE), BREACH OF CONTRACT, OR OTHERWISE, EVEN IF FORESEEABLE.\n\nTHE FOREGOING DOES NOT AFFECT ANY LIABILITY THAT CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.",
      },
      {
        id: "indemnification",
        title: "Indemnification",
        content: "You agree to defend, indemnify, and hold harmless me and my affiliates, service providers, employees, agents, officers, and directors from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms or your use of the Services, including, but not limited to, your user content, any use of the Services' content, services, and products other than as expressly authorized in these Terms, or your use of any information obtained from the Services.",
      },
      {
        id: "governing-law",
        title: "Governing Law and Jurisdiction",
        content: "These Terms and any dispute or claim arising out of or in connection with them or their subject matter or formation (including non-contractual disputes or claims) shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without giving effect to any choice or conflict of law provision or rule.\n\nAny legal suit, action, or proceeding arising out of, or related to, these Terms or the Services shall be instituted exclusively in the courts of [Your Jurisdiction], although I retain the right to bring any suit, action, or proceeding against you for breach of these Terms in your country of residence or any other relevant country.",
      },
      {
        id: "changes-to-terms",
        title: "Changes to Terms",
        content: "I may revise these Terms at any time by updating this page. By continuing to access or use the Services after those revisions become effective, you agree to be bound by the revised Terms. I encourage you to review the Terms whenever you access the Services to stay informed about my legal terms and conditions.",
      },
      {
        id: "entire-agreement",
        title: "Entire Agreement",
        content: "These Terms, together with the Privacy Policy and any other legal notices published by me on the Services, constitute the entire agreement between you and me concerning the Services.\n\nIf any provision of these Terms is deemed invalid by a court of competent jurisdiction, the invalidity of such provision shall not affect the validity of the remaining provisions of these Terms, which shall remain in full force and effect.\n\nNo waiver of any term of these Terms shall be deemed a further or continuing waiver of such term or any other term, and my failure to assert any right or provision under these Terms shall not constitute a waiver of such right or provision.",
      },
      {
        id: "contact-us",
        title: "Contact Us",
        content: "If you have any questions about these Terms, please contact me at legal@owohrejoice.com.",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    subtitle: "How we use cookies and similar technologies",
    lastUpdated: "May 1, 2025",
    effectiveDate: "May 15, 2025",
    version: "1.5",
    complianceBadges: [
      { name: "GDPR Compliant", icon: <Shield className="h-3 w-3" /> },
      { name: "ePrivacy", icon: <Lock className="h-3 w-3" /> },
    ],
    relatedDocuments: [
      { title: "Privacy Policy", href: "#privacy" },
      { title: "Terms of Service", href: "#terms" },
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        content: "This Cookie Policy explains how Owoh Rejoice (\"I,\" \"me,\" or \"my\") uses cookies and similar technologies to recognize you when you visit my website at owohrejoice.com (\"Website\"). It explains what these technologies are and why I use them, as well as your rights to control my use of them.\n\nThis Cookie Policy should be read together with my Privacy Policy and Terms of Service.",
      },
      {
        id: "what-are-cookies",
        title: "What Are Cookies",
        content: "Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners to make their websites work, or to work more efficiently, as well as to provide reporting information.\n\nCookies set by the website owner (in this case, Owoh Rejoice) are called \"first-party cookies.\" Cookies set by parties other than the website owner are called \"third-party cookies.\" Third-party cookies enable third-party features or functionality to be provided on or through the website (e.g., advertising, interactive content, and analytics). The parties that set these third-party cookies can recognize your computer both when it visits the website in question and also when it visits certain other websites.",
      },
      {
        id: "types-of-cookies",
        title: "Types of Cookies I Use",
        content: "I use the following types of cookies:\n\nEssential Cookies: These cookies are strictly necessary to provide you with services available through my Website and to use some of its features, such as access to secure areas. Because these cookies are strictly necessary to deliver the Website, you cannot refuse them without impacting how my Website functions.\n\nPerformance and Functionality Cookies: These cookies are used to enhance the performance and functionality of my Website but are non-essential to its use. However, without these cookies, certain functionality may become unavailable.\n\nAnalytics and Customization Cookies: These cookies collect information that is used either in aggregate form to help me understand how my Website is being used or how effective my marketing campaigns are, or to help me to customize my Website for you. I use analytics cookies provided by Google Analytics to help me understand how visitors engage with my Website.\n\nAdvertising Cookies: These cookies are used to make advertising messages more relevant to you. They perform functions like preventing the same ad from continuously reappearing, ensuring that ads are properly displayed, and in some cases selecting advertisements that are based on your interests.\n\nSocial Media Cookies: These cookies are used to enable you to share pages and content that you find interesting on my Website through third-party social networking and other websites. These cookies may also be used for advertising purposes.",
      },
      {
        id: "specific-cookies",
        title: "Specific Cookies Used",
        content: "Below is a detailed list of the cookies I use on my Website:\n\n[Cookie Name]: [Purpose] - [Expiry] - [Type]\n_ga: Used by Google Analytics to distinguish users - 2 years - Analytics\n_gid: Used by Google Analytics to distinguish users - 24 hours - Analytics\n_gat: Used by Google Analytics to throttle request rate - 1 minute - Analytics\nconsent-cookie: Stores your cookie consent preferences - 1 year - Essential\nsession: Maintains your session state - Session - Essential\n\nPlease note that this list may not be exhaustive, and I may update it as my Website evolves.",
      },
      {
        id: "control-cookies",
        title: "How to Control Cookies",
        content: "You can control and manage cookies in various ways. Please keep in mind that removing or blocking cookies can negatively impact your user experience and parts of my Website may no longer be fully accessible.\n\nBrowser Controls: Most browsers allow you to control cookies through their settings preferences. For more information about how to manage cookies through your browser, please visit your browser's help function or documentation.\n\nCookie Consent Tool: When you first visit my Website, you will be presented with a cookie banner that allows you to accept or decline non-essential cookies.\n\nDo Not Track: Some browsers have a \"Do Not Track\" feature that signals to websites that you visit that you do not want to have your online activity tracked. These features are not yet uniform, so I do not currently respond to such signals.\n\nOpt-Out of Specific Cookies: For cookies that are used for advertising and analytics purposes, you can opt-out through the following mechanisms:\n\nGoogle Analytics: You can opt-out of Google Analytics by downloading and installing the Google Analytics Opt-out Browser Add-on.\n\nAdvertising Networks: Many advertising networks offer you a way to opt out of targeted advertising. You can visit www.aboutads.info/choices or www.youronlinechoices.com to find out more information.",
      },
      {
        id: "other-tracking",
        title: "Other Tracking Technologies",
        content: "Cookies are not the only way to recognize or track visitors to a website. I may use other, similar technologies from time to time, like web beacons (sometimes called \"tracking pixels\" or \"clear gifs\"). These are tiny graphics files that contain a unique identifier that enables me to recognize when someone has visited my Website or opened an email that I have sent them. This allows me, for example, to monitor the traffic patterns of users from one page within my Website to another, to deliver or communicate with cookies, to understand whether you have come to my Website from an online advertisement displayed on a third-party website, to improve site performance, and to measure the success of email marketing campaigns. In many instances, these technologies are reliant on cookies to function properly, and so declining cookies will impair their functioning.",
      },
      {
        id: "targeted-advertising",
        title: "Targeted Online Advertising",
        content: "Third parties may serve cookies on your computer or mobile device to serve advertising through my Website. These companies may use information about your visits to this and other websites in order to provide relevant advertisements about goods and services that you may be interested in. They may also employ technology that is used to measure the effectiveness of advertisements. This can be accomplished by them using cookies or web beacons to collect information about your visits to this and other sites in order to provide relevant advertisements about goods and services of potential interest to you. The information collected through this process does not enable me or them to identify your name, contact details, or other personally identifying details unless you choose to provide these.",
      },
      {
        id: "updates",
        title: "Updates to This Cookie Policy",
        content: "I may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies I use or for other operational, legal, or regulatory reasons. Please therefore revisit this Cookie Policy regularly to stay informed about my use of cookies and related technologies.\n\nThe date at the top of this Cookie Policy indicates when it was last updated.",
      },
      {
        id: "contact",
        title: "Contact Us",
        content: "If you have any questions about my use of cookies or other technologies, please contact me at:\n\nEmail: privacy@owohrejoice.com\nPostal Address: [Your Business Address]",
      },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    subtitle: "Our commitment to digital accessibility",
    lastUpdated: "May 1, 2025",
    effectiveDate: "May 15, 2025",
    version: "1.2",
    complianceBadges: [
      { name: "WCAG 2.1 AA", icon: <Shield className="h-3 w-3" /> },
      { name: "ADA Compliant", icon: <AlertCircle className="h-3 w-3" /> },
    ],
    relatedDocuments: [
      { title: "Privacy Policy", href: "#privacy" },
      { title: "Terms of Service", href: "#terms" },
    ],
    sections: [
      {
        id: "commitment",
        title: "Commitment to Accessibility",
        content: "I, Owoh Rejoice, am committed to ensuring digital accessibility for people with disabilities. I am continually improving the user experience for everyone and applying the relevant accessibility standards to ensure that my website and digital services are accessible to all users, regardless of ability or technology.\n\nAs a global leader and advocate for inclusive technology, I believe that digital accessibility is not just a legal requirement but a fundamental aspect of creating technology that truly serves everyone.",
      },
      {
        id: "standards",
        title: "Accessibility Standards",
        content: "My website aims to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible for people with disabilities and more user-friendly for everyone.\n\nThe guidelines have three levels of accessibility (A, AA, and AAA). I have chosen Level AA as my target because it addresses the most significant barriers for users with disabilities while maintaining a balance with aesthetic design and functionality considerations.",
      },
      {
        id: "measures",
        title: "Measures Taken",
        content: "I have taken the following measures to ensure accessibility:\n\nSemantic HTML: I use appropriate HTML elements to ensure content structure is conveyed to all users, including those using assistive technologies.\n\nKeyboard Navigation: All functionality is operable through a keyboard interface without requiring specific timings for individual keystrokes.\n\nColor Contrast: Text and interactive elements have sufficient color contrast to ensure they are readable by people with low vision or color blindness.\n\nText Alternatives: I provide text alternatives for non-text content, including images, videos, and interactive elements.\n\nResponsive Design: My website is designed to work across a wide range of devices, screen sizes, and orientations.\n\nClear Navigation: I provide multiple ways to navigate my website, including a site map, search functionality, and consistent navigation menus.\n\nAccessible Forms: All form fields are properly labeled and include error identification and suggestions.\n\nFocus Indicators: Visual indicators are provided for keyboard focus to help users understand where they are on the page.\n\nReadable Content: I strive to make content readable and understandable, using clear language and avoiding jargon where possible.",
      },
      {
        id: "testing",
        title: "Accessibility Testing",
        content: "My website undergoes regular accessibility testing, including:\n\nAutomated Testing: Using tools like Axe, WAVE, and Lighthouse to identify potential accessibility issues.\n\nManual Testing: Conducting keyboard navigation testing, screen reader testing, and other manual checks to ensure a good user experience for people with disabilities.\n\nUser Testing: Gathering feedback from users with disabilities to identify areas for improvement.\n\nThird-Party Audits: Periodically engaging accessibility experts to conduct comprehensive audits of my website.",
      },
      {
        id: "known-issues",
        title: "Known Issues",
        content: "While I strive for perfect accessibility, there may be some areas of my website that are not fully accessible. I am actively working to address these issues and improve the overall accessibility of my website.\n\nSome known issues include:\n\nThird-Party Content: Some embedded third-party content may not be fully accessible. I am working with these providers to improve accessibility.\n\nLegacy Content: Older content may not meet current accessibility standards. I am in the process of updating this content.\n\nComplex Visualizations: Some data visualizations may be difficult to make fully accessible while maintaining their informational value. In these cases, I provide alternative formats or descriptions.",
      },
      {
        id: "feedback",
        title: "Feedback and Contact Information",
        content: "I welcome your feedback on the accessibility of my website. If you encounter any accessibility barriers or have suggestions for improvement, please contact me at:\n\nEmail: accessibility@owohrejoice.com\nPhone: [Your Phone Number]\n\nI am committed to addressing accessibility issues promptly and will provide alternative formats or assistance for people with disabilities upon request.",
      },
      {
        id: "formal-complaints",
        title: "Formal Complaints",
        content: "While I hope to address any accessibility concerns directly, I recognize your right to file a formal complaint. If you are unable to access content on my website, you may file a complaint with:\n\n[Relevant Regulatory Body or Organization]\n[Contact Information]\n\nPlease include the following information in your complaint:\n\nYour name and contact information\nThe specific page or content you were trying to access\nThe barrier or issue you encountered\nAny assistive technology you were using",
      },
      {
        id: "continuous-improvement",
        title: "Continuous Improvement",
        content: "Accessibility is an ongoing process, and I am committed to continually improving the accessibility of my website. This includes:\n\nRegular accessibility audits and testing\nStaff training on digital accessibility\nIncorporating accessibility into my development and content creation processes\nStaying informed about new accessibility technologies and best practices\n\nThis Accessibility Statement will be reviewed and updated regularly to reflect my ongoing commitment to digital accessibility.",
      },
    ],
  },
}

export default function SiteFooter() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [50, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])

  // State for legal dialogs
  const [openDialog, setOpenDialog] = useState<boolean>(false)
  const [activeLegalPage, setActiveLegalPage] = useState<keyof typeof legalPages>("privacy")

  // Get current year for copyright
  const currentYear = new Date().getFullYear()

  const handleOpenLegalDialog = (page: keyof typeof legalPages) => {
    setActiveLegalPage(page)
    setOpenDialog(true)
  }

  return (
    <footer ref={containerRef} className="relative overflow-hidden bg-slate-950">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/10 to-slate-950" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />

        {/* Animated orbs */}
        <motion.div
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute -bottom-20 right-20 h-60 w-60 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          className="absolute -left-20 top-20 h-60 w-60 rounded-full bg-secondary-700/10 blur-[100px]"
        />
      </div>

      {/* Footer Content */}
      <div className="relative z-10">
        {/* Footer Top - Newsletter & Quick Links */}
        <div className="border-b border-white/10">
          <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
              {/* Brand & Newsletter */}
              <motion.div style={{ y, opacity }} className="lg:col-span-5">
                <Link href="/" className="inline-flex items-center" aria-label="Go to homepage">
                  <BrandLogo variant="white" width={2967} height={704} className="h-9 w-auto md:h-10" />
                </Link>
                <p className="mt-4 text-slate-300">
                  Tech Expert, Youth Leader & Global Changemaker driving digital transformation and empowering the next
                  generation of innovators.
                </p>

                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Join My Newsletter
                  </h4>
                  <form className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="Your email"
                      className="border-white/10 bg-white/5 text-white"
                      required
                    />
                    <Button type="submit" className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white">
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                  <p className="mt-2 text-xs text-slate-400">Get insights on technology, leadership, and innovation.</p>
                </div>

                {/* Social Links */}
                <div className="mt-8">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">Follow Me</h4>
                  <div className="flex space-x-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:border-white/20 hover:bg-white/10 ${social.color}`}
                        aria-label={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                style={{ y, opacity }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 gap-8 md:gap-4 lg:col-span-3"
              >
                <div>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">Quick Links</h4>
                  <ul className="space-y-2">
                    {quickLinks.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="group flex items-center text-slate-300 transition-colors hover:text-white"
                        >
                          <ChevronRight className="mr-1 h-3 w-3 text-secondary-400 transition-transform group-hover:translate-x-1" />
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">Focus Areas</h4>
                  <ul className="space-y-2">
                    {focusAreas.map((area) => (
                      <li key={area.name}>
                        <Link
                          href={area.href}
                          className="group flex items-center text-slate-300 transition-colors hover:text-white"
                        >
                          <span className="mr-2 text-secondary-400">{area.icon}</span>
                          {area.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Contact Information */}
              <motion.div style={{ y, opacity }} transition={{ delay: 0.2 }} className="lg:col-span-4">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">Get In Touch</h4>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="mailto:contact@owohrejoice.com"
                      className="flex items-center text-slate-300 transition-colors hover:text-white"
                    >
                      <Mail className="mr-3 h-5 w-5 text-secondary-400" />
                      <span>contact@owohrejoice.com</span>
                    </a>
                  </li>
                  <li className="flex items-center text-slate-300">
                    <MapPin className="mr-3 h-5 w-5 text-secondary-400" />
                    <span>Global / Remote</span>
                  </li>
                </ul>

                {/* World Map Graphic */}
                <div className="mt-6 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-2">
                  <div className="relative h-32 w-full">
                    <Image
                      src="/world-map-outline.png"
                      alt="Global Presence"
                      fill
                      className="object-contain opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="h-2 w-2 rounded-full bg-secondary-400"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.7, 1, 0.7],
                        }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Footer Bottom - Copyright & Credits */}
        <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center text-sm text-slate-400 md:text-left">
              &copy; {currentYear} Owoh Rejoice. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <button onClick={() => handleOpenLegalDialog("privacy")} className="hover:text-white">
                Privacy Policy
              </button>
              <button onClick={() => handleOpenLegalDialog("terms")} className="hover:text-white">
                Terms of Service
              </button>
              <button onClick={() => handleOpenLegalDialog("cookies")} className="hover:text-white">
                Cookie Policy
              </button>
              <button onClick={() => handleOpenLegalDialog("accessibility")} className="hover:text-white">
                Accessibility
              </button>
            </div>

            <div className="flex items-center text-sm text-slate-400">
              <span>I Breathe Solutions</span>
              <div className="ml-2 h-1.5 w-1.5 rounded-full bg-secondary-400"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary-700 via-primary-700 to-secondary-700 opacity-80" />

      {/* Legal Dialog */}
      <LegalDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        activePage={activeLegalPage}
        legalPages={legalPages}
        setActivePage={(page) => setActiveLegalPage(page as "cookies" | "privacy" | "terms" | "accessibility")}
      />
    </footer>
  )
}
