/**
 * Official brand/technology logos downloaded locally into public/icons/
 * (see tools/download_icons.py — Simple Icons CDN source).
 * Rendered as plain <img> so static export needs no SVG optimizer config.
 */
export function BrandIcon({
  src,
  className = "h-4 w-4",
}: {
  src: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" aria-hidden="true" className={className} loading="lazy" />
  );
}

/** Display name → logo file slug in public/icons/tech/<slug>.svg */
export const TECH_ICON_SLUGS: Record<string, string> = {
  PHP: "php",
  JavaScript: "javascript",
  TypeScript: "typescript",
  Python: "python",
  React: "react",
  "Next.js": "nextdotjs",
  HTML: "html5",
  CSS: "css",
  "Tailwind CSS": "tailwindcss",
  "Node.js": "nodedotjs",
  Express: "express",
  "Express.js": "express",
  Flask: "flask",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  SQLite: "sqlite",
  n8n: "n8n",
  Git: "git",
  GitHub: "github",
  Docker: "docker",
  Linux: "linux",
  Solana: "solana",
  Rust: "rust",
  Supabase: "supabase",
  "Stripe-ready": "stripe",
  Stripe: "stripe",
  Vercel: "vercel",
  Ollama: "ollama",
  Prisma: "prisma",
  PayPal: "paypal",
  "Cloudflare Workers": "cloudflare",
  Playwright: "playwright",
};
