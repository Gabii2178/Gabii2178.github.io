import type { Metadata } from "next";
import Link from "next/link";
import AdminPanel from "./AdminPanel";

export const metadata: Metadata = {
  title: "Admin — Nchung Gabriel Portfolio",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Portfolio owner</div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">Admin</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Manage projects (by category), skills, and contact/social details.
              Changes appear on the homepage immediately after saving — no redeploy needed.
            </p>
          </div>
          <Link href="/" className="rounded-full border border-border/70 bg-background/70 px-5 py-2.5 text-sm font-medium transition hover:border-primary/40">
            ← Back to site
          </Link>
        </div>
        <AdminPanel />
      </div>
    </main>
  );
}
