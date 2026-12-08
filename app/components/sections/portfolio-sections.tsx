"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    Award,
    BookOpen,
    BrainCircuit,
    BriefcaseBusiness,
    Camera,
    CheckCircle2,
    Code2,
    Cpu,
    Database,
    Globe,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
    Play,
    Rocket,
    Send,
    Sparkles,
    TrendingUp,
    Users,
    X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import { SectionShell } from "@/app/components/shared/section-shell";
import {
    CATEGORIES,
    DEFAULT_PROJECTS,
    DEFAULT_SETTINGS,
    DEFAULT_SKILLS,
    FULL_NAME,
    fetchPortfolioData,
    type Project,
    type SiteSettings,
    type SkillGroup,
} from "@/lib/portfolio-data";
import { supabase } from "@/lib/supabase";
import { BrandIcon, TECH_ICON_SLUGS } from "@/app/components/shared/brand-icon";

const services = [
    { title: "Backend Development", description: "My core specialty: reliable APIs, services, and database systems crafted for speed, security, and scale.", icon: Database },
    { title: "Full Stack Development", description: "Premium web products built from idea to launch with maintainable architecture and elegant UX.", icon: Code2 },
    { title: "Frontend Development", description: "Thoughtful interfaces with strong visual systems, polished interactions, and conversion focus.", icon: Sparkles },
    { title: "API Development", description: "Integrations and platform APIs that connect product experiences to real business processes.", icon: Cpu },
    { title: "Automation Engineering", description: "Complex workflows, CRM flows, and AI-enabled automations that remove friction from day-to-day execution.", icon: BrainCircuit },
    { title: "Business Strategy", description: "Product positioning, business planning, and startup consulting rooted in clarity and execution.", icon: TrendingUp },
];

const timeline = [
    { title: "Started Programming", period: "2023", description: "Began with HTML, CSS, and PHP basics. Built my first small projects — todo list apps and mini websites — learning by doing and studying along the way." },
    { title: "Backend & Full-Stack Foundations", period: "2024", description: "Software Development Intern at EschoSys Academy. JavaScript/TypeScript, Node.js, databases, and REST APIs — moved from static pages to real applications with data, authentication, and business logic." },
    { title: "Full-Stack Products & Automation", period: "2025", description: "Software Development Intern at T-Tech Academy. React/Next.js frontends, n8n workflows, webhooks, and AI integrations — turning ideas into complete, usable products." },
    { title: "Products in Production", period: "2026", description: "SignedChange live for contractors, freelancers, and employers; North Loop Coffee ordering system; Qwen Studio AI dashboard on Kaggle GPUs; Bayangi AI language platform in progress — while deepening Solana/Rust skills." },
    { title: "Goals: Entrepreneurship × Crypto & Finance", period: "2027 →", description: "Move toward entrepreneurship: sell digital products online, develop a focused project in crypto, finance, or trading, and collaborate with specialists in each niche." },
];

const stats = [
    { value: 30, suffix: "+", label: "Projects" },
    { value: 10, suffix: "+", label: "Business Ideas" },
    { value: 15, suffix: "+", label: "Automations" },
    { value: 18, suffix: "+", label: "Technologies" },
    { value: 100, suffix: "%", label: "Passion" },
];

const reasons = [
    "Software Engineering",
    "Business Strategy",
    "Automation",
    "Problem Solving",
    "Startup Thinking",
    "Scalable Architecture",
];

const learning = [
    { title: "Solana", description: "Building blockchain-native thinking around wallets, tokens, and decentralized experiences." },
    { title: "Rust", description: "Developing a deeper understanding of performant systems and secure application design." },
    { title: "Anchor", description: "Learning structured on-chain programs with strong developer workflow and testing discipline." },
];

const testimonials = [
    { quote: "Gabriel has an exceptional ability to turn abstract ideas into products that feel polished, fast, and commercially smart.", name: "Startup Founder", role: "Client" },
    { quote: "He bridges engineering and business in a way that feels rare. Every solution he delivered was both practical and ambitious.", name: "Product Lead", role: "Client" },
    { quote: "From backend systems to automation flows, he brings clarity and confidence to the entire product process.", name: "Startup Advisor", role: "Advisor" },
];

const articles = [
    { title: "Building reliable backend systems for startups", category: "Backend Development", summary: "Auth, databases, and API design patterns I use to keep small-team backends fast, secure, and easy to extend." },
    { title: "Designing AI-powered workflows that actually scale", category: "Automation", summary: "How I combine n8n, webhooks, and AI agents into workflows teams can trust in production — not just demos." },
    { title: "From idea to MVP: how product strategy shapes engineering", category: "Business", summary: "Validation, positioning, and scope decisions that decide whether an MVP becomes a product or a side project." },
    { title: "Why Solana matters for the next generation of products", category: "Solana", summary: "Notes from my Rust/Anchor learning journey: wallets, SPL tokens, and what Web3 onboarding still needs to fix." },
];

function TypingHeadline() {
    const [currentWord, setCurrentWord] = useState(0);
    const [displayed, setDisplayed] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const words = ["Backend Specialist & Full Stack Engineer", "Automation Engineer", "Business Strategist", "Future Solana Developer"];
        const timeout = window.setTimeout(() => {
            const word = words[currentWord];
            if (!deleting) {
                const next = word.slice(0, displayed.length + 1);
                setDisplayed(next);
                if (next === word) {
                    window.setTimeout(() => setDeleting(true), 1200);
                }
            } else {
                const next = word.slice(0, displayed.length - 1);
                setDisplayed(next);
                if (!next) {
                    setDeleting(false);
                    setCurrentWord((prev) => (prev + 1) % words.length);
                }
            }
        }, deleting ? 60 : 100);

        return () => window.clearTimeout(timeout);
    }, [currentWord, deleting, displayed]);

    return <span className="text-gradient-animated block">{displayed}|</span>;
}

function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let frame = 0;
        const duration = 1000;
        const start = performance.now();
        const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.round(progress * value));
            if (progress < 1) {
                frame = window.requestAnimationFrame(animate);
            }
        };

        frame = window.requestAnimationFrame(animate);
        return () => window.cancelAnimationFrame(frame);
    }, [value]);

    return (
        <div className="rounded-3xl border border-border/70 bg-card/70 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <div className="text-4xl font-semibold text-foreground">{count}{suffix}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.24em] text-muted-foreground">{label}</div>
        </div>
    );
}

function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const scrollTop = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = height > 0 ? scrollTop / height : 0;
            setProgress(ratio * 100);
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"><div className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-200" style={{ width: `${progress}%` }} /></div>;
}

function CursorGlow() {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const onMove = (event: MouseEvent) => {
            setPosition({ x: event.clientX, y: event.clientY });
        };

        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
    }, []);

    return <div className="pointer-events-none fixed inset-0 z-0 hidden lg:block" aria-hidden="true"><div className="absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" style={{ left: position.x, top: position.y }} /></div>;
}

export function PortfolioSections() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [formBusy, setFormBusy] = useState(false);
    const [formSent, setFormSent] = useState(false);
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
    const [skillGroups, setSkillGroups] = useState<SkillGroup[]>(DEFAULT_SKILLS);
    const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    useEffect(() => {
        let live = true;
        fetchPortfolioData().then((d) => {
            if (!live) return;
            setProjects(d.projects);
            setSkillGroups(d.skills);
            setSettings(d.settings);
        });
        return () => {
            live = false;
        };
    }, []);

    useEffect(() => {
        if (!selectedProject) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedProject(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [selectedProject]);

    const socialLinks = useMemo(() => {
        const s = settings.socials;
        // slug = official logo file in public/icons/social/<slug>.svg ("" => use Mail icon)
        const list: { label: string; href: string; slug: string }[] = [];
        if (s.github) list.push({ label: "GitHub", href: s.github, slug: "social/github" });
        if (s.x) list.push({ label: "X", href: s.x, slug: "social/x" });
        if (s.linkedin) list.push({ label: "LinkedIn", href: s.linkedin, slug: "social/linkedin" });
        if (s.facebook) list.push({ label: "Facebook", href: s.facebook, slug: "social/facebook" });
        if (s.instagram) list.push({ label: "Instagram", href: s.instagram, slug: "social/instagram" });
        if (s.tiktok) list.push({ label: "TikTok", href: s.tiktok, slug: "social/tiktok" });
        if (s.youtube) list.push({ label: "YouTube", href: s.youtube, slug: "social/youtube" });
        list.push({ label: "Email", href: `mailto:${settings.email}`, slug: "" });
        return list;
    }, [settings]);

    const allTechs = useMemo(() => skillGroups.flatMap((g) => g.items), [skillGroups]);
    const featuredProject = projects.find((p) => p.featured) ?? projects[0];
    const visibleProjects = useMemo(
        () =>
            projects.filter(
                (p) =>
                    p.id !== featuredProject?.id &&
                    (activeCategory === "All" || p.category === activeCategory),
            ),
        [projects, activeCategory, featuredProject],
    );

    useEffect(() => {
        const interval = window.setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => window.clearInterval(interval);
    }, []);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFormBusy(true);
        const { error } = await supabase.from("portfolio_inquiries").insert({
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
        });
        setFormBusy(false);
        if (!error) {
            setFormSent(true);
            setFormData({ name: "", email: "", message: "" });
            return;
        }
        // Fallback: open the visitor's mail app addressed to the owner.
        const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name || "a new contact"}`);
        const body = encodeURIComponent(`Hi Gabriel,\n\n${formData.message}\n\nReply to: ${formData.email}`);
        window.location.href = `mailto:${settings.email}?subject=${subject}&body=${body}`;
    };

    return (
        <div className="relative overflow-hidden">
            <ScrollProgress />
            <CursorGlow />

            <section id="home" className="relative scroll-mt-24 px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-16">
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute left-0 top-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
                    <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
                    <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />
                </div>

                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
                        <div className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-primary">
                            Backend Specialist · Automation Engineer
                        </div>
                        <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                            Hello, I&rsquo;m <span className="text-gradient-animated">Nchung Gabriel</span>
                        </h1>
                        <div className="mt-4 text-2xl font-medium text-muted-foreground sm:text-3xl">
                            <TypingHeadline />
                        </div>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                            Building ideas into reality. I build backend systems, APIs, and automations that transform ideas into practical, intelligent products — combining software engineering with business strategy to solve real-world problems and create measurable value.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary via-secondary to-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(37,99,235,0.25)] transition hover:scale-[1.01]">
                                View My Work <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/70 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-muted">
                                Contact Me
                            </a>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            {socialLinks.slice(0, 6).map((item) => (
                                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} className="rounded-full border border-border/70 bg-background/70 p-3 text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary">
                                    {item.slug ? <BrandIcon src={`/icons/${item.slug}.svg`} className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
                        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/15 via-accent/10 to-secondary/15 blur-3xl" />
                        <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} style={{ rotate: -1.2 }} className="relative">
                            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-gradient-to-b from-card via-card to-background shadow-[0_40px_120px_rgba(15,23,42,0.20)]">
                                <Image src="/images/hero-gabriel.jpg" alt="Portrait of Nchung Gabriel" width={800} height={1063} priority className="hero-fade-mask h-[560px] w-full object-cover object-[50%_12%]" />
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-6 pb-6">
                                    <div>
                                        <div className="text-sm font-semibold tracking-wide text-foreground">{FULL_NAME}</div>
                                        <div className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-muted-foreground">Yaoundé, Cameroon · Building globally</div>
                                    </div>
                                    <div className="hidden shrink-0 rounded-full border border-border/70 bg-background/80 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur sm:block">
                                        2027 → Entrepreneurship
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div animate={{ y: [0, -8, 0], rotate: [0, -2, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-4 top-8 rounded-2xl border border-border/70 bg-background/90 p-4 shadow-xl backdrop-blur">
                            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Focus</div>
                            <div className="mt-2 text-sm font-semibold text-foreground">Scalable Systems</div>
                        </motion.div>
                        <motion.div animate={{ y: [0, 10, 0], rotate: [0, 2, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-4 right-4 rounded-2xl border border-border/70 bg-background/90 p-4 shadow-xl backdrop-blur">
                            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Next frontier</div>
                            <div className="mt-2 text-sm font-semibold text-foreground">Solana + AI</div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <SectionShell id="about" tint="blue" eyebrow="About" title="A builder who unites engineering, strategy, and product intuition." description="I design systems that are both technically strong and commercially meaningful, helping ideas become dependable digital products.">
                <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-primary/10 via-background/80 to-accent/10 p-8 shadow-[0_20px_60px_rgba(37,99,235,0.08)]">
                        <p className="text-base leading-7 text-muted-foreground">
                            I am a Computer Engineering graduate specializing in Software Engineering, with a strong passion for technology, innovation, and problem-solving. My journey in technology is driven by curiosity and the desire to understand how things work, how systems are designed, and how technology can be used to solve real-world challenges.
                        </p>
                        <p className="mt-4 text-base leading-7 text-muted-foreground">
                            My technical interests span software development, backend engineering, database management, web technologies, artificial intelligence, and workflow automation. I enjoy working across different areas of technology, connecting systems through APIs, considering practical architectures, and exploring new approaches to building efficient digital solutions.
                        </p>
                        <p className="mt-4 text-base leading-7 text-muted-foreground">
                            Beyond technical development, I have an entrepreneurial mindset. I believe technology should go beyond functionality: it should create value, improve processes, and address meaningful problems. Through personal projects and practical learning experiences, I continue to strengthen my engineering skills, explore emerging technologies, and turn ideas into working products.
                        </p>
                        <p className="mt-4 text-base leading-7 text-muted-foreground">
                            My long-term ambition is to grow into a highly skilled software engineer and technology entrepreneur, contributing to impactful projects and developing solutions that make a difference. I believe innovation begins with curiosity, grows through learning, and becomes reality through execution.
                        </p>
                        <p className="mt-4 text-sm text-muted-foreground">
                            📍 Based in <span className="font-medium text-foreground">Yaoundé, Cameroon</span> — remote-first, working with clients worldwide.
                        </p>
                        <p className="mt-5 border-t border-border/60 pt-4 text-sm italic leading-6 text-muted-foreground">&ldquo;Building ideas into reality through technology, creativity, and continuous innovation.&rdquo;</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: 0.08 }} className="grid gap-4 sm:grid-cols-2">
                        {[
                            { label: "Backend Engineering", icon: Database },
                            { label: "Full Stack Development", icon: Code2 },
                            { label: "Frontend Development", icon: Sparkles },
                            { label: "Automation", icon: BrainCircuit },
                            { label: "Business Strategy", icon: BriefcaseBusiness },
                            { label: "Future Web3 Development", icon: Rocket },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.label} className="rounded-[1.6rem] border border-border/70 bg-card/70 p-6 shadow-sm">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                                    <div className="mt-4 text-base font-semibold text-foreground">{item.label}</div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </SectionShell>

            <SectionShell id="skills" tint="cyan" eyebrow="Skills" title="A multidisciplinary toolkit built for modern products." description="I blend architecture, product thinking, and execution to create solutions that feel premium and perform exceptionally well.">
                <div className="grid gap-6 lg:grid-cols-3">
                    {skillGroups.map((group, index) => (
                        <motion.div key={group.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.05 }} className="rounded-[1.8rem] border border-border/70 bg-card/70 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                            <h3 className="text-xl font-semibold text-foreground">{group.title}</h3>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                    <span key={skill} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-sm text-muted-foreground">
                                        {TECH_ICON_SLUGS[skill] && <BrandIcon src={`/icons/tech/${TECH_ICON_SLUGS[skill]}.svg`} className="h-4 w-4" />}
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </SectionShell>

            <SectionShell id="services" tint="violet" eyebrow="Services" title="Services designed for founders, teams, and ambitious brands." description="Whether you need a scaled platform, a polished marketing website, or intelligent automation, I build with strategy in mind.">
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.article key={service.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.04 }} className="rounded-[1.8rem] border border-border/70 bg-gradient-to-br from-background/80 to-card/70 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(37,99,235,0.12)]">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                                <h3 className="mt-5 text-xl font-semibold text-foreground">{service.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.description}</p>
                            </motion.article>
                        );
                    })}
                </div>
            </SectionShell>

            <SectionShell id="projects" tint="blue" eyebrow="Featured Projects" title="A portfolio shaped by product thinking, craftsmanship, and modern execution." description="Work organized by what it is: web development, automation, business strategy, and blockchain. Click any project to read more.">
                {featuredProject && (
                    <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="group mb-10 overflow-hidden rounded-[2rem] border border-primary/25 bg-gradient-to-br from-primary/10 via-card/80 to-accent/10 shadow-[0_24px_80px_rgba(37,99,235,0.12)]">
                        <div className="grid md:grid-cols-2">
                            <button type="button" onClick={() => setSelectedProject(featuredProject)} className="relative block text-left" aria-label={`Read about ${featuredProject.title}`}>
                                {featuredProject.image ? (
                                    <Image src={featuredProject.image} alt={featuredProject.title} width={1000} height={760} priority className="h-64 w-full object-cover object-top transition duration-500 group-hover:scale-[1.02] md:h-full" />
                                ) : (
                                    <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent px-6 text-center md:h-full">
                                        <span className="text-3xl font-bold text-white">{featuredProject.title}</span>
                                    </div>
                                )}
                                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                    </span>
                                    Currently working on
                                </span>
                            </button>
                            <div className="flex flex-col p-7 md:p-9">
                                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{featuredProject.category}</div>
                                <button type="button" onClick={() => setSelectedProject(featuredProject)} className="mt-3 text-left text-3xl font-semibold text-foreground transition hover:text-primary">
                                    {featuredProject.title}
                                </button>
                                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{featuredProject.description}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {featuredProject.stack.map((item) => (
                                        <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-2.5 py-1 text-xs font-medium text-muted-foreground">{TECH_ICON_SLUGS[item] && <BrandIcon src={`/icons/tech/${TECH_ICON_SLUGS[item]}.svg`} className="h-3.5 w-3.5" />}{item}</span>
                                    ))}
                                </div>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    {featuredProject.demo && (
                                        <a href={featuredProject.demo} {...(featuredProject.demo.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
                                            {featuredProject.demoLabel || "Live Demo"}
                                        </a>
                                    )}
                                    {featuredProject.id === "signedchange-v2" && (
                                        <a href="/projects/signedchange-v2" className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/20">
                                            Read about the project
                                        </a>
                                    )}
                                    {featuredProject.github && (
                                        <a href={featuredProject.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary">
                                            GitHub
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.article>
                )}

                <div className="mb-8 flex flex-wrap gap-2">
                    {["All", ...CATEGORIES].map((cat) => {
                        const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
                        const isActive = activeCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-gradient-to-r from-primary to-accent text-white shadow-[0_8px_24px_rgba(37,99,235,0.25)]" : "border border-border/70 bg-background/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
                            >
                                {cat} <span className="opacity-70">({count})</span>
                            </button>
                        );
                    })}
                </div>

                {visibleProjects.length === 0 ? (
                    <p className="rounded-[1.6rem] border border-border/70 bg-card/70 p-8 text-center text-muted-foreground">
                        No projects in this category yet — new work is on the way. <a href="#contact" className="font-medium text-primary hover:underline">Start a conversation</a>
                    </p>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-2">
                        {visibleProjects.map((project, index) => (
                            <motion.article key={project.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.05 }} className="group overflow-hidden rounded-[1.8rem] border border-border/70 bg-card/70 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                                <button type="button" onClick={() => setSelectedProject(project)} className="block w-full text-left" aria-label={`Read about ${project.title}`}>
                                    {project.image ? (
                                        <Image src={project.image} alt={project.title} width={900} height={600} loading="lazy" className="h-56 w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
                                    ) : (
                                        <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent px-6 text-center">
                                            <span className="text-2xl font-bold text-white">{project.title}</span>
                                        </div>
                                    )}
                                </button>
                                <div className="p-7">
                                    <div className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{project.category}</div>
                                    <button type="button" onClick={() => setSelectedProject(project)} className="mt-3 text-left text-2xl font-semibold text-foreground transition hover:text-primary">
                                        {project.title}
                                    </button>
                                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {project.stack.map((item) => (
                                            <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-2.5 py-1 text-xs font-medium text-muted-foreground">{TECH_ICON_SLUGS[item] && <BrandIcon src={`/icons/tech/${TECH_ICON_SLUGS[item]}.svg`} className="h-3.5 w-3.5" />}{item}</span>
                                        ))}
                                    </div>
                                    <div className="mt-6 flex flex-wrap gap-3">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary">GitHub</a>
                                        )}
                                        {project.demo && (
                                            <a href={project.demo} {...(project.demo.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">{project.demoLabel}</a>
                                        )}
                                        <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:text-primary">
                                            Read more
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}
            </SectionShell>

            <SectionShell id="technologies" tint="cyan" eyebrow="Technologies" title="A stack that supports fast iteration and long-term growth." description="I work across modern product infrastructure, from frontend systems to automation layers and emerging blockchain tooling.">
                <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-card/70 py-5 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                    <div className="marquee flex w-max gap-3 whitespace-nowrap">
                        {[...allTechs, ...allTechs].map((item, index) => (
                            <span key={`${item}-${index}`} className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-4 py-2 text-sm font-medium text-foreground">
                                {TECH_ICON_SLUGS[item] && <BrandIcon src={`/icons/tech/${TECH_ICON_SLUGS[item]}.svg`} className="h-4 w-4" />}
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </SectionShell>

            <SectionShell id="experience" tint="violet" eyebrow="Experience Timeline" title="A path shaped by curiosity, craft, and strategic execution." description="Every phase of my growth has strengthened how I build products and solve problems.">
                <div className="relative mt-8 space-y-6 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-primary before:via-secondary before:to-accent sm:before:left-1/2">
                    {timeline.map((item, index) => (
                        <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.35, delay: index * 0.04 }} className={`relative rounded-[1.6rem] border border-border/70 bg-card/70 p-6 shadow-sm sm:w-[calc(50%-1.5rem)] ${index % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"}`}>
                            <div className="absolute left-[-0.9rem] top-7 h-4 w-4 rounded-full border-4 border-background bg-primary sm:left-auto sm:right-[-0.9rem]" />
                            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{item.period}</div>
                            <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
                            <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
                <div className="mt-14">
                    <h3 className="text-2xl font-semibold text-foreground">Professional Experience</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Internships and independent product work behind the timeline — in chronological order.</p>
                    <div className="mt-6 grid gap-6 md:grid-cols-3">
                        {[
                            { icon: BriefcaseBusiness, role: "Software Development Intern", org: "EschoSys Academy", period: "2024", text: "Participated in a practical technology learning environment, gaining exposure to software development concepts and strengthening my understanding of programming and technical problem-solving." },
                            { icon: BriefcaseBusiness, role: "Software Development Intern", org: "T-Tech Academy", period: "2025", text: "Further developed my technical knowledge through practical learning and exposure to software engineering concepts, programming technologies, and the development process." },
                            { icon: Rocket, role: "Independent Software Development & Technology Projects", org: "Personal projects", period: "Ongoing", text: "Independently research, design, and develop software solutions across web development, artificial intelligence, database systems, and workflow automation. Work includes evaluating technical approaches, exploring tools and architectures, integrating APIs, and turning ideas into functional prototypes and digital products." },
                        ].map((exp, index) => (
                            <motion.div key={exp.role + exp.org} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.06 }} className="rounded-[1.6rem] border border-border/70 bg-card/70 p-6 shadow-sm">
                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white"><exp.icon className="h-5 w-5" /></div>
                                <h4 className="mt-4 text-lg font-semibold text-foreground">{exp.role}</h4>
                                <p className="mt-1 text-sm font-medium text-primary">{exp.org} · {exp.period}</p>
                                <p className="mt-3 text-sm leading-7 text-muted-foreground">{exp.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </SectionShell>

            <SectionShell id="education" tint="cyan" eyebrow="Education" title="Trained in Computer Engineering, specialized in Software Engineering." description="Academic foundation behind the building — programming, software development, databases, and practical approaches to designing reliable digital solutions.">
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4 }} className="rounded-[1.8rem] border border-border/70 bg-card/70 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white"><GraduationCap className="h-5 w-5" /></div>
                        <h3 className="mt-5 text-xl font-semibold text-foreground">Higher National Diploma (HND)</h3>
                        <p className="mt-1 text-sm font-medium text-primary">Computer Engineering · Software Engineering</p>
                        <p className="mt-1 text-sm text-muted-foreground">Kelden University Institute · 2025–2026 · Cameroon</p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">Academic training in computer engineering and software engineering — programming, software development, databases, and practical approaches to designing and developing software solutions.</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: 0.08 }} className="rounded-[1.8rem] border border-border/70 bg-card/70 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-accent text-white"><BookOpen className="h-5 w-5" /></div>
                        <h3 className="mt-5 text-xl font-semibold text-foreground">General Certificate of Education (GCE)</h3>
                        <p className="mt-1 text-sm font-medium text-primary">Advanced Level &amp; Ordinary Level</p>
                        <p className="mt-1 text-sm text-muted-foreground">Cameroon</p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">Completed secondary education, building the academic foundation for further studies in computer engineering and software development.</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: 0.16 }} className="rounded-[1.8rem] border border-dashed border-primary/30 bg-primary/5 p-7 shadow-sm">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-secondary text-white"><Award className="h-5 w-5" /></div>
                        <h3 className="mt-5 text-xl font-semibold text-foreground">Certifications — In Progress</h3>
                        <p className="mt-1 text-sm font-medium text-primary">Added only after completion &amp; verification</p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">No certification is currently claimed. Planned learning: software engineering &amp; architecture, backend and full-stack development, AI and machine learning, database management, API development, and workflow automation.</p>
                    </motion.div>
                </div>
            </SectionShell>

            <SectionShell id="why-work-with-me" tint="blue" eyebrow="Why Work With Me" title="Because I bring more than implementation — I bring strategy, clarity, and momentum." description="I build products the way ambitious founders want them built: thoughtful, scalable, and ready for growth.">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {reasons.map((reason) => (
                        <div key={reason} className="rounded-[1.6rem] border border-border/70 bg-background/70 p-6 shadow-sm">
                            <div className="flex items-center gap-3 text-foreground">
                                <CheckCircle2 className="h-5 w-5 text-primary" />
                                <span className="font-semibold">{reason}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 rounded-[1.6rem] border border-border/70 bg-card/70 p-6 shadow-sm sm:p-8">
                    <div className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Additional Information</div>
                    <div className="mt-5 grid gap-6 lg:grid-cols-2">
                        <div>
                            <div className="text-sm font-semibold text-foreground">Languages</div>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">English – Fluent • French – Fluent</p>
                            <div className="mt-5 text-sm font-semibold text-foreground">Career Interests</div>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">Backend software engineering • Full-stack development • AI and automation engineering • Software architecture • Technology entrepreneurship</p>
                        </div>
                        <div>
                            <div className="text-sm font-semibold text-foreground">Areas of Interest</div>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {["Software Engineering & System Architecture", "Artificial Intelligence & Machine Learning", "FinTech", "Blockchain & Emerging Technologies", "Workflow Automation", "Entrepreneurship & Technology Innovation", "Digital Product Development"].map((interest) => (
                                    <span key={interest} className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground">{interest}</span>
                                ))}
                            </div>
                            <div className="mt-5 text-sm font-semibold text-foreground">Professional Availability</div>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">Open to internship opportunities, entry-level positions, collaborative projects, and opportunities to contribute to innovative technology solutions.</p>
                        </div>
                    </div>
                </div>
            </SectionShell>

            <SectionShell id="stats" tint="cyan" eyebrow="Statistics" title="The combination of craft, depth, and ambition is reflected in the work." description="I’m driven by building meaningful products and solving problems that matter.">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                    {stats.map((stat) => (
                        <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
                    ))}
                </div>
            </SectionShell>

            <SectionShell id="learning" tint="violet" eyebrow="Learning Journey" title="Continuously expanding into the next frontier of software and product innovation." description="My current learning focus is building more software products as I gain more experience across different projects and dive deeper fluently in Solana, Rust, and modern Web3 development.">
                <div className="grid gap-6 md:grid-cols-3">
                    {learning.map((item) => (
                        <div key={item.title} className="rounded-[1.8rem] border border-border/70 bg-gradient-to-br from-background/80 to-primary/5 p-7 shadow-sm">
                            <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </SectionShell>

            <SectionShell id="goals" tint="cyan" eyebrow="2027 Vision" title="Next chapter: entrepreneurship, online sales, and a crypto/finance product." description="Where I'm heading in 2027 — building products to sell online, developing in crypto, finance, or trading, and collaborating with specialists in each niche.">
                <div className="grid gap-6 md:grid-cols-3">
                    {[
                        { icon: Rocket, title: "Build & sell online", text: "Move into entrepreneurship: launch digital products and services that sell online — starting from proven builds like SignedChange — and turn engineering into income.", tag: "Entrepreneurship" },
                        { icon: TrendingUp, title: "Crypto, finance & trading project", text: "Develop a focused project in crypto, finance, or trading — researched and validated first, then built properly with strong backend systems behind it.", tag: "Crypto · Finance · Trading" },
                        { icon: Users, title: "Build with specialists", text: "Partner with experts in each niche — finance, trading, and business — bringing engineering and automation strength to products we design and ship together.", tag: "Collaboration" },
                    ].map((goal, index) => (
                        <motion.div key={goal.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.06 }} className="rounded-[1.8rem] border border-border/70 bg-gradient-to-br from-background/80 to-card/70 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(37,99,235,0.12)]">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white"><goal.icon className="h-5 w-5" /></div>
                            <h3 className="mt-5 text-xl font-semibold text-foreground">{goal.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-muted-foreground">{goal.text}</p>
                            <span className="mt-5 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{goal.tag}</span>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-6 text-center text-sm text-muted-foreground">
                    Have a niche, a product idea, or a project that fits? <a href="#contact" className="font-medium text-primary hover:underline">Let&rsquo;s talk about building it together →</a>
                </p>
            </SectionShell>

            <SectionShell id="testimonials" tint="blue" eyebrow="Testimonials" title="A reputation built on trust, quality, and thoughtful execution." description="The work speaks through the kind of relationships it creates.">
                <div className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-primary/10 via-background/70 to-accent/10 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                    <AnimatePresence mode="wait">
                        <motion.blockquote key={testimonials[activeTestimonial].name} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }} className="max-w-3xl">
                            <p className="text-2xl leading-10 text-foreground">“{testimonials[activeTestimonial].quote}”</p>
                            <footer className="mt-6">
                                <div className="font-semibold text-foreground">{testimonials[activeTestimonial].name}</div>
                                <div className="text-sm text-muted-foreground">{testimonials[activeTestimonial].role}</div>
                            </footer>
                        </motion.blockquote>
                    </AnimatePresence>
                    <div className="mt-8 flex gap-2">
                        {testimonials.map((item, index) => (
                            <button key={item.name} type="button" onClick={() => setActiveTestimonial(index)} className={`h-2.5 rounded-full transition ${activeTestimonial === index ? "w-8 bg-primary" : "w-2.5 bg-border"}`} aria-label={`Show testimonial ${index + 1}`} />
                        ))}
                    </div>
                </div>
            </SectionShell>

            <SectionShell id="blog" tint="violet" eyebrow="Blog / Articles" title="Ideas, notes, and perspectives I’m sharing as I continue to grow." description="A space for deeper thinking on backend systems, automation, AI, business, and future product directions.">
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {articles.map((article) => (
                        <div key={article.title} className="rounded-[1.6rem] border border-border/70 bg-card/70 p-6 shadow-sm">
                            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{article.category}</div>
                            <h3 className="mt-3 text-lg font-semibold text-foreground">{article.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-muted-foreground">{article.summary}</p>
                        </div>
                    ))}
                </div>
            </SectionShell>

            <SectionShell id="contact" tint="cyan" eyebrow="Contact" title="Let’s build something valuable and lasting together." description="I am always interested in connecting with people who share a passion for technology, innovation, and problem-solving — whether it's a software opportunity, an interesting project, a technical collaboration, or an innovative idea worth exploring. Have an idea? Let's bring it to life.">
                <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35 }} className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-background/90 to-primary/5 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                        <h3 className="text-2xl font-semibold text-foreground">Reach out</h3>
                        <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                            <a href={`mailto:${settings.email}`} className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-3 transition hover:border-primary/40 hover:text-primary">
                                <Mail className="h-4 w-4" /> {settings.email}
                            </a>
                            {settings.phoneDisplay && (
                                <a href={`tel:${settings.phoneTel}`} className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-3 transition hover:border-primary/40 hover:text-primary">
                                    <Phone className="h-4 w-4" /> {settings.phoneDisplay}
                                </a>
                            )}
                            <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-3">
                                <MapPin className="h-4 w-4" /> Yaoundé, Cameroon — building globally (remote-first)
                            </div>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            {socialLinks.map((item) => (
                                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="rounded-full border border-border/70 bg-background/80 px-3 py-2 text-sm text-muted-foreground transition hover:border-primary/40 hover:text-primary">
                                    <span className="inline-flex items-center gap-2">
                                        {item.slug ? <BrandIcon src={`/icons/${item.slug}.svg`} className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                                        {item.label}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.form initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35 }} onSubmit={handleSubmit} className="rounded-[2rem] border border-border/70 bg-card/70 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="text-sm font-medium text-foreground">
                                <span className="mb-2 block">Name</span>
                                <input required value={formData.name} onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))} className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm outline-none" placeholder="Your name" />
                            </label>
                            <label className="text-sm font-medium text-foreground">
                                <span className="mb-2 block">Email</span>
                                <input required type="email" value={formData.email} onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))} className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm outline-none" placeholder="you@example.com" />
                            </label>
                        </div>
                        <label className="mt-4 block text-sm font-medium text-foreground">
                            <span className="mb-2 block">Project details</span>
                            <textarea required rows={6} value={formData.message} onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))} className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm outline-none" placeholder="Tell me about your idea, timeline, or challenge." />
                        </label>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <button type="submit" disabled={formBusy} className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary via-secondary to-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(37,99,235,0.25)] transition hover:opacity-90 disabled:opacity-60">{formBusy ? "Sending…" : "Send Inquiry"}</button>
                        </div>
                        {formSent && (
                            <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400">
                                ✓ Message sent — thank you! I usually reply within 1–2 business days. Prefer email? {settings.email}
                            </p>
                        )}
                    </motion.form>
                </div>
            </SectionShell>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 16, scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[1.8rem] border border-border/70 bg-card shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/90 text-foreground shadow">
                                <X className="h-5 w-5" />
                            </button>
                            {selectedProject.image ? (
                                <Image src={selectedProject.image} alt={selectedProject.title} width={1100} height={700} className="h-72 w-full object-cover object-top" />
                            ) : (
                                <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent px-6 text-center">
                                    <span className="text-3xl font-bold text-white">{selectedProject.title}</span>
                                </div>
                            )}
                            <div className="p-7 md:p-9">
                                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{selectedProject.category}</div>
                                <h3 className="mt-3 text-3xl font-semibold text-foreground">{selectedProject.title}</h3>
                                <p className="mt-4 text-base leading-8 text-muted-foreground">{selectedProject.description}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {selectedProject.stack.map((item) => (
                                        <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground">{TECH_ICON_SLUGS[item] && <BrandIcon src={`/icons/tech/${TECH_ICON_SLUGS[item]}.svg`} className="h-4 w-4" />}{item}</span>
                                    ))}
                                </div>
                                <div className="mt-8 flex flex-wrap gap-3">
                                    {selectedProject.demo && (
                                        <a href={selectedProject.demo} {...(selectedProject.demo.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90">
                                            {selectedProject.demoLabel || "Live Demo"}
                                        </a>
                                    )}
                                    {selectedProject.id === "signedchange-v2" && (
                                        <a href="/projects/signedchange-v2" className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/20">
                                            Read full documentation
                                        </a>
                                    )}
                                    {selectedProject.github && (
                                        <a href={selectedProject.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border/70 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary">
                                            GitHub
                                        </a>
                                    )}
                                </div>
                                {selectedProject.id === "signedchange-v2" && (
                                    <p className="mt-6 text-sm leading-7 text-muted-foreground">
                                        Includes screenshots, the five-step flow, pricing, trust model, and links to the live preview, production site, sample PDF, privacy and terms.
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="border-t border-border/60 px-4 py-10 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="text-lg font-semibold text-foreground">Nchung Gabriel</div>
                        <p className="mt-2 text-sm text-muted-foreground">Full Stack Software Engineer • Automation Engineer • Business Strategist • Future Solana Developer</p>
                        <p className="mt-1 text-xs text-muted-foreground/80">{FULL_NAME}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground/80">Yaoundé, Cameroon</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <a href="#home" className="transition hover:text-foreground">Home</a>
                        <a href="#projects" className="transition hover:text-foreground">Projects</a>
                        <a href="#contact" className="transition hover:text-foreground">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

