import { supabase } from "@/lib/supabase";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  image: string | null;
  github: string;
  demo: string;
  demoLabel: string;
  featured: boolean;
  sortOrder: number;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
  sortOrder: number;
};

export type SiteSettings = {
  email: string;
  phoneDisplay: string;
  phoneTel: string;
  socials: Record<string, string>;
};

export const CATEGORIES = [
  "Web Development",
  "Automation",
  "Business Strategies & Plans",
  "Blockchain & Trading",
] as const;

export const FULL_NAME = "Enow Obi Nchung Egbe Gabriel";
export const PUBLIC_NAME = "Nchung Gabriel";

export const DEFAULT_SETTINGS: SiteSettings = {
  email: "nchunggabriel@gmail.com",
  phoneDisplay: "+237 683 897 572",
  phoneTel: "+237683897572",
  socials: {
    github: "https://github.com/Gabii2178",
    x: "https://x.com/gabrielnch47727",
    linkedin: "https://www.linkedin.com/in/enow-obi-nchung-egbe-gabriel-08819a335",
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
  },
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "signedchange-v2",
    title: "SignedChange v2 (Preview)",
    category: "Web Development",
    description:
      "Next version of SignedChange — turn verbal agreement changes into signed, written records. Five-step creation flow, one-time signing links (sign or decline with a reason), optional photos, PDF download for both sides, and public verification by status + fingerprint. Templates for contractors, freelancers, employers, and agencies.",
    stack: ["Web App", "E-signatures", "PDF Generation", "PayPal", "Cloudflare Workers"],
    image: "/images/projects/signedchange-v2-home.jpg",
    github: "https://github.com/Gabii2178/SignedChange",
    demo: "https://signedchange-v2-preview.signedchange.workers.dev/",
    demoLabel: "View v2 preview",
    featured: true,
    sortOrder: 0,
  },
  {
    id: "signedchange",
    title: "SignedChange",
    category: "Web Development",
    description:
      "Turns verbal deal changes — extra work, new hours, a new price — into signed PDF agreements on the spot, for employees, contractors, freelancers, and service businesses.",
    stack: ["Web App", "E-signatures", "PDF Generation", "Cloudflare Workers"],
    image: "/images/projects/signedchange.jpg",
    github: "https://github.com/Gabii2178/SignedChange",
    demo: "https://signedchange.com/",
    demoLabel: "Visit live site",
    featured: false,
    sortOrder: 1,
  },
  {
    id: "north-loop-coffee",
    title: "North Loop Coffee — Ordering System",
    category: "Web Development",
    description:
      "A complete coffee-shop system: animated storefront, menu with filters and search, cart, pickup checkout with tax totals, order tracking, and a hidden admin dashboard — powered by Next.js, Supabase, and Stripe-ready payments.",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe-ready", "Vercel"],
    image: "/images/projects/north-loop-coffee.jpg",
    github: "https://github.com/Gabii2178/north-loop-coffee",
    demo: "https://north-loop-coffee.vercel.app/",
    demoLabel: "Visit live site",
    featured: false,
    sortOrder: 2,
  },
  {
    id: "bayangi-ai",
    title: "Bayangi AI — Kenyang Language Learning",
    category: "Web Development",
    description:
      "A platform for learning the Kenyang language and preserving Bayangi cultural heritage: structured learning stages, word/symbol exploration, pronunciation practice, progress tracking, cultural knowledge, community reviews, JWT auth, and an admin dashboard.",
    stack: ["Next.js 16", "React", "Prisma", "SQLite", "JWT", "OpenAI API"],
    image: "/images/projects/bayangi-ai.svg",
    github: "",
    demo: "#contact",
    demoLabel: "Available on request",
    featured: false,
    sortOrder: 3,
  },
  {
    id: "qwen-studio",
    title: "Qwen Studio — Private AI Chat Dashboard",
    category: "Automation",
    description:
      "A ChatGPT-style dashboard built in a Kaggle notebook, running Qwen3.8 27B locally on 2x T4 GPUs via Ollama — conversation memory, thinking mode, photo uploads, website generation, and an automated self-test.",
    stack: ["Python", "Ollama", "Qwen3.8 27B", "Kaggle GPUs"],
    image: "/images/projects/qwen-studio.jpg",
    github: "https://www.kaggle.com/code/nchunggabriel/qwen-studio-2xt4-v5",
    demo: "https://www.kaggle.com/code/nchunggabriel/qwen-studio-2xt4-v5",
    demoLabel: "Notebook on Kaggle",
    featured: false,
    sortOrder: 4,
  },
  {
    id: "watchdog-dashboard",
    title: "WatchDog Dashboard",
    category: "Web Development",
    description:
      "A web monitoring project designed to automate website monitoring and collect evidence of changes or issues — exploring browser automation, scheduled tasks, monitoring systems, and backend processing.",
    stack: ["React", "Node.js", "Express.js", "Playwright", "SQLite"],
    image: "/images/projects/watchdog-dashboard.jpg",
    github: "https://github.com/Gabii2178/watchdog-dashboard",
    demo: "https://github.com/Gabii2178/watchdog-dashboard",
    demoLabel: "View repository",
    featured: false,
    sortOrder: 5,
  },
  {
    id: "business-strategy",
    title: "Business Strategy, Plans & MVP Consulting",
    category: "Business Strategies & Plans",
    description:
      "Business plans, pitch decks, startup consulting, business models, market research, product validation, and MVP planning — strategy work that turns engineering capability into fundable, focused products. From 2027: hands-on entrepreneurship, building products to sell online and collaborating with niche specialists.",
    stack: ["Business Plans", "Pitch Decks", "MVP Planning", "Market Research"],
    image: null,
    github: "",
    demo: "#contact",
    demoLabel: "Discuss your idea",
    featured: false,
    sortOrder: 6,
  },
  {
    id: "solana-journey",
    title: "Solana Developer Journey",
    category: "Blockchain & Trading",
    description:
      "Currently learning the Solana ecosystem — Rust, Anchor, SPL tokens, wallet integration, and smart contracts. In 2027 I'm developing a focused crypto/finance/trading project and looking to collaborate with specialists in the space.",
    stack: ["Solana", "Rust", "Anchor", "SPL Tokens", "Wallet Integration"],
    image: null,
    github: "",
    demo: "#learning",
    demoLabel: "See learning journey",
    featured: false,
    sortOrder: 7,
  },
  {
    id: "e-commerce-web-app",
    title: "E-commerce Web Application",
    category: "Web Development",
    description:
      "A web development project exploring online commerce functionality, database management, and interactive web applications — built with PHP, MySQL, JavaScript, HTML, and CSS.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    image: null,
    github: "",
    demo: "#contact",
    demoLabel: "Available on request",
    featured: false,
    sortOrder: 8,
  },
  {
    id: "pinterest-automation",
    title: "Pinterest Automation",
    category: "Automation",
    description:
      "An automation project exploring how repetitive Pinterest-related activities can be streamlined through automated workflows and integrations — process optimization, API integration, and workflow automation with Python and n8n.",
    stack: ["Python", "APIs", "n8n", "Workflow Automation"],
    image: null,
    github: "",
    demo: "#contact",
    demoLabel: "Available on request",
    featured: false,
    sortOrder: 9,
  },
];

export const DEFAULT_SKILLS: SkillGroup[] = [
  { id: "backend", title: "Backend & Data", items: ["PHP", "Node.js", "Express", "Flask", "REST APIs", "Authentication", "Database Design", "Playwright", "Cloudflare Workers", "API Testing"], sortOrder: -1 },
  { id: "lang", title: "Programming Languages", items: ["PHP", "JavaScript", "TypeScript", "Python", "SQL"], sortOrder: 0 },
  { id: "frontend", title: "Frontend", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"], sortOrder: 1 },
  { id: "automation", title: "Automation", items: ["n8n", "AI Agents", "API Integration", "Webhooks", "CRM Automation", "Workflow Automation", "Browser Automation", "Process Optimization"], sortOrder: 3 },
  { id: "business", title: "Business", items: ["Business Plans", "Pitch Decks", "Startup Consulting", "Business Models", "Market Research", "Product Validation", "MVP Planning"], sortOrder: 4 },
  { id: "blockchain", title: "Blockchain (Currently Learning)", items: ["Solana", "Rust", "Anchor", "SPL Tokens", "Wallet Integration", "Smart Contracts"], sortOrder: 5 },
];

type RowProject = {
  id: string; title: string; category: string; description: string;
  stack: string[] | null; image: string | null; github: string | null;
  demo: string | null; demo_label: string | null; featured: boolean; sort_order: number;
};
type RowSkill = { id: string; group_title: string; items: string[] | null; sort_order: number };
type RowSettings = { email: string | null; phone_display: string | null; phone_tel: string | null; socials: Record<string, string> | null };

export async function fetchPortfolioData(): Promise<{
  projects: Project[];
  skills: SkillGroup[];
  settings: SiteSettings;
}> {
  try {
    const [pRes, sRes, setRes] = await Promise.all([
      supabase.from("portfolio_projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("portfolio_skills").select("*").order("sort_order", { ascending: true }),
      supabase.from("portfolio_settings").select("*").eq("id", 1).maybeSingle(),
    ]);

    const projects: Project[] =
      pRes.data && pRes.data.length > 0
        ? (pRes.data as RowProject[]).map((r) => ({
            id: r.id, title: r.title, category: r.category, description: r.description,
            stack: r.stack ?? [], image: r.image, github: r.github ?? "",
            demo: r.demo ?? "", demoLabel: r.demo_label ?? "Live Demo",
            featured: r.featured, sortOrder: r.sort_order,
          }))
        : DEFAULT_PROJECTS;

    const skills: SkillGroup[] =
      sRes.data && sRes.data.length > 0
        ? (sRes.data as RowSkill[]).map((r) => ({
            id: r.id, title: r.group_title, items: r.items ?? [], sortOrder: r.sort_order,
          }))
        : DEFAULT_SKILLS;

    const settings: SiteSettings = setRes.data
      ? {
          email: (setRes.data as RowSettings).email || DEFAULT_SETTINGS.email,
          phoneDisplay: (setRes.data as RowSettings).phone_display || DEFAULT_SETTINGS.phoneDisplay,
          phoneTel: (setRes.data as RowSettings).phone_tel || DEFAULT_SETTINGS.phoneTel,
          socials: { ...DEFAULT_SETTINGS.socials, ...((setRes.data as RowSettings).socials ?? {}) },
        }
      : DEFAULT_SETTINGS;

    return { projects, skills, settings };
  } catch {
    return { projects: DEFAULT_PROJECTS, skills: DEFAULT_SKILLS, settings: DEFAULT_SETTINGS };
  }
}
