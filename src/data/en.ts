/**
 * 英語版（/en/）の要約。日本語版の全訳ではなく、海外の方に伝えたい内容だけを載せる。
 * 募集状況、技術スタック、連絡先のURL、計測IDは日本語版と共通なので、ここでは変えない。
 * 日本語版にない経歴や実績を足さない。英語での対応範囲は本人に確認した内容（読み書き中心）だけを書く。
 */
import { availability } from "./availability.ts";
import type { SiteContent } from "./index.ts";
import { profile } from "./profile.ts";
import { site } from "./site.ts";
import { skills } from "./skills.ts";
import { contact } from "./socials.ts";

const statusText: Record<typeof availability.status, { label: string; lead: string }> = {
  open: { label: "Open to new projects", lead: "I am currently taking on new freelance projects." },
  limited: { label: "Limited availability", lead: "My capacity is limited, but I can take on some projects depending on scope and timing." },
  closed: { label: "Not taking new projects", lead: "I am not taking on new projects at the moment." },
};

export const en: SiteContent = {
  site: {
    ...site,
    lang: "en",
    ogLocale: "en_US",
    ogImage: "og-en.png",
    title: "Hisashi Kato | Freelance Software Engineer & Technical Product Manager",
    description:
      "Hisashi Kato is a freelance software engineer and technical product manager in Tokyo, working on new products, legacy modernization, and practical use of AI.",
    ogImageAlt: "Hisashi Kato: Bridging business and technology to move products forward.",
    analyticsNotice: {
      text: "This site uses Google Analytics to understand how it is used. Google Analytics collects data using cookies.",
      linkLabel: "How Google uses this data",
      url: "https://policies.google.com/technologies/partner-sites?hl=en",
    },
    skipLink: "Skip to content",
    menuLabel: "Menu",
    navLabel: "Main navigation",
    backToTop: "Back to top",
    contactCta: "Contact",
    heroCta: "Discuss a project",
    heroSubCta: "See selected work",
    sections: {
      about: { title: "About", inNav: true },
      services: { title: "Services", inNav: true },
      achievements: { title: "Selected Achievements", navTitle: "Achievements", inNav: true },
      stack: { title: "Tech Stack", inNav: false },
      availability: { title: "Availability", inNav: true },
      contact: { title: "Contact", inNav: false },
    },
  },

  profile: {
    ...profile,
    name: "Hisashi Kato",
    /** PdM は海外では通じにくいので略さない */
    jobTitleEn: "Freelance Software Engineer / Technical Product Manager",
    alternateNames: ["加藤 恒", ...profile.alternateNames],
    location: "Tokyo, Japan",
    headline: ["Bridging business and technology to move products forward."],
    lead: "I work as both a software engineer and a technical product manager, from framing the business problem through requirements, design, and implementation.",
    domains: [
      { name: "Business", text: "Understanding the problem" },
      { name: "Product", text: "Planning and requirements" },
      { name: "Engineering", text: "Architecture and development" },
      { name: "AI", text: "Applying AI to work and development" },
    ],
    about: {
      photoAlt: "Hisashi Kato smiling in a navy jacket",
      statement: "I have worked on both the engineering and product sides of software.",
      paragraphs: [
        "I started my career in 2016 as a systems engineer at an IT company in a major Japanese electronics group. I then joined a medical device manufacturer, where I worked on electronic medical records and other healthcare systems, launched new products, and modernized existing ones.",
        "I went freelance in 2023. Since then I have joined product teams in generative AI, education, B2B SaaS, automotive, restaurant services, and healthcare as a lead frontend engineer, software engineer, and technical product manager.",
      ],
      principlesTitle: "How I work",
      principles: [
        { title: "Start with the problem", text: "I look at the business need first, including whether anything has to be built at all." },
        { title: "Explain technology plainly", text: "I describe constraints and options in terms of what they mean for the business." },
        { title: "Leave work others can pick up", text: "I document specifications and design decisions so the team can build on them." },
      ],
      hobbies: "Outside work, I enjoy reading, jogging, and table tennis.",
    },
  },

  services: {
    lead: "You can bring me in for product planning, development, or both.",
    items: [
      {
        nameEn: "Product Development",
        name: "Product Development",
        text: "I can join before the requirements are settled and turn business needs into priorities and specifications a team can build from.",
        menu: ["New product development", "Technical product management", "Requirements and specifications", "MVP development"],
      },
      {
        nameEn: "Engineering & Modernization",
        name: "Engineering & Modernization",
        text: "I design and build software with a focus on the frontend, working across the backend and cloud. For long-running systems, I plan and carry out migration in stages.",
        menu: ["Frontend and backend development", "Architecture and tech lead roles", "Legacy modernization", "Performance improvement"],
      },
      {
        nameEn: "AI & Development Enablement",
        name: "AI & Development Enablement",
        text: "I help teams make AI tools part of everyday work by improving the specifications, knowledge, and development process around them.",
        menu: ["Business applications using generative AI", "Adoption of AI coding tools", "Development process improvement", "Extracting specifications from existing systems"],
      },
    ],
  },

  achievements: {
    lead: "Four examples of my work. Client and product names are withheld for confidentiality.",
    items: [
      {
        category: "New product",
        title: "Annual division MVP (most valuable player) award for a new online booking system for medical institutions",
        text: "I joined at the planning stage and worked on requirements, technology selection, design, and implementation. I received the award in 2021 while employed at a medical device manufacturer.",
      },
      {
        category: "Technical product management",
        title: "Technical product manager for a reservation management product at a major restaurant information service",
        text: "I untangled complex reservation workflows and handled requirements, specifications, development direction, and coordination with external vendors.",
      },
      {
        category: "Generative AI",
        title: "Launched the web version of an enterprise generative AI product and led the frontend team",
        text: "For an enterprise chat and internal search product, I designed and built features while setting technical direction and mentoring team members.",
      },
      {
        category: "Modernization",
        title: "Staged migration of a legacy frontend and a better development environment",
        text: "I significantly shortened build times and established implementation guidelines and a test environment. I also led the development team on a UI renewal of a business system for pharmacies.",
      },
    ],
  },

  skills: { ...skills, lead: "Technologies I have used in professional projects." },

  availability: {
    ...availability,
    ...statusText[availability.status],
    text: "I am also interested in roles that combine product and engineering, such as product planning, requirements, and technical strategy.",
    interests: [],
    termsTitle: "Working terms",
    terms: [
      { label: "Contract", value: "Freelance (direct contracts welcome)" },
      { label: "Location", value: "Mainly remote, based in Tokyo (JST, UTC+9)" },
      { label: "Languages", value: "Japanese (native), English (reading and writing; written communication preferred)" },
      { label: "Workload", value: "Flexible" },
      { label: "Start date", value: "To be discussed" },
      { label: "Rate", value: "Depends on the scope of work" },
    ],
  },

  contact: {
    ...contact,
    links: contact.links.map((link) => (link.cta ? { ...link, cta: `Contact me on ${link.label}` } : link)),
    lead: "Early-stage ideas are welcome.",
    text: "It helps if you can include the following, as far as you know:",
    topics: ["An overview of your business or product", "The problem you want to solve", "Your timeline and how you would like to work together"],
    emailLabel: "Email me",
    emailSubject: "Project inquiry",
    formLabel: "Use the contact form",
    pending: "Contact details are coming soon.",
  },
};
