import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SignedChange v2 — Currently Working On | Nchung Gabriel",
  description:
    "Documentation for SignedChange v2: turn verbal agreement changes into signed, written PDF records both sides can open. Screenshots, how it works, features, pricing, and trust model.",
};

const PREVIEW = "https://signedchange-v2-preview.signedchange.workers.dev";

const steps = [
  { n: "1", title: "Write", text: "Describe the change, the people, and any money or date that moved — in a guided five-step flow." },
  { n: "2", title: "Review", text: "Read the whole change before anyone signs. The other person does not need an account." },
  { n: "3", title: "Sign", text: "Sign on this device, or send a one-time link. They can also decline and send a reason." },
  { n: "4", title: "Download", text: "Both sides download the same PDF. A public page shows status and fingerprints — not the private text of the deal." },
];

const features = [
  "Five-step form for exactly the fields the server accepts",
  "Sign on one device, or send a one-time link — decline with a reason",
  "Optional photos (up to three) attached to the document",
  "PDF download for the owner and for the signer who keeps their view link",
  "Public verification of status and fingerprints",
  "Cancel a pending link, or delete a document you own",
  "Sign in with email + password, or keep using the private key stored in your browser",
];

const trust = [
  "The signing link is the other person's access. It expires, and the owner can cancel it.",
  "The owner can delete a document. A deleted document is not shown as valid.",
  "If the service cannot confirm the record, verification says it is unavailable instead of showing an old status.",
  "If the copy does not match the stored record, verification rejects it.",
];

const templates = [
  { title: "Contractors", text: "A change order for extra work on a job." },
  { title: "Freelancers", text: "A scope change before the extra work starts." },
  { title: "Employers", text: "A written change to hours, duties, or pay." },
  { title: "Agencies", text: "A retainer change both sides can open later." },
];

export default function SignedChangeV2Page() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/#projects" className="text-sm font-medium text-muted-foreground transition hover:text-primary">
          ← Back to projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">Web Development</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Currently working on — v2 preview
          </span>
        </div>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          SignedChange v2 — <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">When agreements change, make it official.</span>
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
          SignedChange turns a change to an agreement into a record both people can sign and open later.
          Put the change in writing. Get both sides to sign. Keep a record you can both open.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`${PREVIEW}/`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
            Open the v2 preview
          </a>
          <a href="https://signedchange.com/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/70 px-6 py-3 text-sm font-semibold transition hover:border-primary/40">
            Production site (v1)
          </a>
          <a href="https://github.com/Gabii2178/SignedChange" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/70 px-6 py-3 text-sm font-semibold transition hover:border-primary/40">
            GitHub repository
          </a>
          <a href={`${PREVIEW}/sample-signed-change.pdf`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-primary/25 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary/20">
            Download sample signed PDF
          </a>
        </div>

        <figure className="mt-10 overflow-hidden rounded-[1.8rem] border border-border/70 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
          <Image src="/images/projects/signedchange-v2-home.jpg" alt="SignedChange v2 preview homepage — when agreements change, make it official" width={1200} height={800} priority className="h-auto w-full object-cover object-top" />
          <figcaption className="border-t border-border/60 bg-card/70 px-5 py-3 text-sm text-muted-foreground">
            SignedChange v2 preview homepage — sample layout shown is not a customer record.
          </figcaption>
        </figure>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold">The problem</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              "Extra work gets agreed on site and never written down. At payment time, the other person does not remember the same conversation.",
              "A price changes in a message thread. Later, neither side can point to the number they both accepted.",
              "A date moves. The job still has the old deadline on the original paper, and the argument starts there.",
            ].map((t) => (
              <div key={t.slice(0, 24)} className="rounded-[1.4rem] border border-border/70 bg-card/70 p-6 text-sm leading-7 text-muted-foreground shadow-sm">{t}</div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold">How it works</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-[1.4rem] border border-border/70 bg-card/70 p-6 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">{s.n}</div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Features</h2>
            <ul className="mt-5 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              SignedChange does not add parties beyond the two on the document, and it does not send the signing email for you.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">What you keep</h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
              <p><b className="text-foreground">Names</b> — both parties, with optional company and role.</p>
              <p><b className="text-foreground">The change</b> — the description you wrote, stored with the document.</p>
              <p><b className="text-foreground">Amount</b> — direction, tax, and an optional new total. The server recomputes the figures.</p>
              <p><b className="text-foreground">Signatures</b> — a drawn or typed signature image from each person who signs.</p>
              <p><b className="text-foreground">A verify page</b> — status, names, dates, and fingerprints. No email, amount, or signature image.</p>
              <p className="text-xs">SignedChange v2 is a signed record. It is not a qualified electronic signature and it is not legal advice.</p>
            </div>
          </div>
        </section>

        <figure className="mt-12 overflow-hidden rounded-[1.8rem] border border-border/70 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
          <Image src="/images/projects/signedchange-v2-app.jpg" alt="SignedChange v2 app — documents dashboard" width={1200} height={800} className="h-auto w-full object-cover object-top" />
          <figcaption className="border-t border-border/60 bg-card/70 px-5 py-3 text-sm text-muted-foreground">
            The v2 app workspace: documents list with status filters (Draft, Waiting for signature, Signed, Declined, Cancelled). Your first 3 documents are free.
          </figcaption>
        </figure>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold">Built for how people actually work</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {templates.map((t) => (
              <div key={t.title} className="rounded-[1.4rem] border border-border/70 bg-card/70 p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Pricing</h2>
            <div className="mt-5 space-y-4">
              {[
                { name: "Free", price: "$0", points: ["3 signed change records per account", "PDF download", "No account needed for the other party"] },
                { name: "Pro Monthly", price: "$9 / month", points: ["Unlimited documents while active", "Cancel via PayPal"] },
                { name: "Pro Lifetime", price: "$49 once", points: ["Unlimited documents for this account while the service runs", "Pay once"] },
              ].map((tier) => (
                <div key={tier.name} className="rounded-[1.4rem] border border-border/70 bg-card/70 p-6 shadow-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold">{tier.name}</h3>
                    <span className="text-xl font-bold text-primary">{tier.price}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm leading-7 text-muted-foreground">
                    {tier.points.map((pt) => <li key={pt}>• {pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              These are the prices checkout charges today. Free includes 3 documents per account; deleting a document does not give the slot back.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Trust</h2>
            <ul className="mt-5 space-y-3">
              {trust.map((t) => (
                <li key={t.slice(0, 28)} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`${PREVIEW}/privacy.html`} target="_blank" rel="noreferrer" className="rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition hover:border-primary/40">Privacy policy</a>
              <a href={`${PREVIEW}/terms.html`} target="_blank" rel="noreferrer" className="rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition hover:border-primary/40">Terms &amp; Conditions</a>
              <a href={`${PREVIEW}/how.html`} target="_blank" rel="noreferrer" className="rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition hover:border-primary/40">How it works</a>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-[1.8rem] border border-primary/25 bg-gradient-to-br from-primary/10 via-card/80 to-accent/10 p-8 text-center md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">Try the v2 preview</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
            Create a change record in minutes — your first 3 documents are free, and the other party needs no account to review and sign.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`${PREVIEW}/app.html`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
              Create a change record
            </a>
            <Link href="/#projects" className="inline-flex items-center justify-center rounded-full border border-border/70 bg-background/70 px-6 py-3 text-sm font-semibold transition hover:border-primary/40">
              Back to all projects
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-border/60 pt-8 text-center text-sm text-muted-foreground">
          <div className="font-semibold text-foreground">SignedChange v2 — built by Nchung Gabriel</div>
          <p className="mt-1 text-xs">Preview documentation. Production: signedchange.com · Questions: termschange@gmail.com</p>
        </footer>
      </div>
    </main>
  );
}
