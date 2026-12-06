"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import {
  CATEGORIES,
  DEFAULT_SETTINGS,
  fetchPortfolioData,
  type Project,
  type SiteSettings,
  type SkillGroup,
} from "@/lib/portfolio-data";

const inputCls =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary";
const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground";
const btnCls =
  "inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50";
const ghostCls =
  "inline-flex items-center justify-center rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/50 disabled:opacity-50";

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || `project-${Date.now()}`;
}

export default function AdminPanel() {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [tab, setTab] = useState<"projects" | "skills" | "settings" | "inquiries">("projects");
  const [inquiries, setInquiries] = useState<{ id: string; name: string; email: string; message: string; created_at: string }[]>([]);

  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<SkillGroup[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  const [projForm, setProjForm] = useState<Project>({
    id: "", title: "", category: "Web Development", description: "", stack: [],
    image: null, github: "", demo: "", demoLabel: "", featured: false, sortOrder: 0,
  });
  const [stackText, setStackText] = useState("");
  const [skillForm, setSkillForm] = useState({ id: "", title: "", itemsText: "" });
  const [newPassword, setNewPassword] = useState("");

  async function loadAll() {
    const d = await fetchPortfolioData();
    setProjects(d.projects);
    setSkills(d.skills);
    setSettings(d.settings);
    const { data } = await supabase.from("portfolio_inquiries").select("*").order("created_at", { ascending: false });
    if (data) setInquiries(data);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email ?? null);
      setChecking(false);
      if (data.session) void loadAll();
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user?.email ?? null);
      if (session) void loadAll();
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email: loginEmail.trim(), password: loginPassword });
    setBusy(false);
    if (error) setLoginError(error.message);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSessionEmail(null);
  }

  function flash(text: string) {
    setMsg(text);
    window.setTimeout(() => setMsg(""), 3500);
  }

  function editProject(p: Project) {
    setProjForm({ ...p });
    setStackText(p.stack.join(", "));
    setTab("projects");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveProject(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const id = projForm.id.trim() || slugify(projForm.title);
    const row = {
      id,
      title: projForm.title.trim(),
      category: projForm.category.trim() || "Web Development",
      description: projForm.description.trim(),
      stack: stackText.split(",").map((s) => s.trim()).filter(Boolean),
      image: projForm.image?.trim() ? projForm.image.trim() : null,
      github: projForm.github.trim(),
      demo: projForm.demo.trim(),
      demo_label: projForm.demoLabel.trim(),
      featured: projForm.featured,
      sort_order: projForm.sortOrder || 0,
    };
    const { error } = await supabase.from("portfolio_projects").upsert(row);
    setBusy(false);
    if (error) { flash("Error: " + error.message); return; }
    flash("Project saved ✓ Refresh the homepage to see it live.");
    setProjForm({ id: "", title: "", category: "Web Development", description: "", stack: [], image: null, github: "", demo: "", demoLabel: "", featured: false, sortOrder: 0 });
    setStackText("");
    await loadAll();
  }

  async function deleteProject(id: string) {
    if (!window.confirm(`Delete project "${id}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("portfolio_projects").delete().eq("id", id);
    if (error) { flash("Error: " + error.message); return; }
    flash("Project deleted ✓");
    await loadAll();
  }

  async function saveSkill(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const id = skillForm.id.trim() || slugify(skillForm.title);
    const items = skillForm.itemsText.split("\n").map((s) => s.trim()).filter(Boolean);
    const { error } = await supabase.from("portfolio_skills").upsert({
      id, group_title: skillForm.title.trim(), items, sort_order: skills.length,
    });
    setBusy(false);
    if (error) { flash("Error: " + error.message); return; }
    flash("Skill group saved ✓");
    setSkillForm({ id: "", title: "", itemsText: "" });
    await loadAll();
  }

  async function deleteSkill(id: string) {
    if (!window.confirm(`Delete skill group "${id}"?`)) return;
    const { error } = await supabase.from("portfolio_skills").delete().eq("id", id);
    if (error) { flash("Error: " + error.message); return; }
    flash("Skill group deleted ✓");
    await loadAll();
  }

  async function saveSettings(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from("portfolio_settings").upsert({
      id: 1,
      email: settings.email.trim(),
      phone_display: settings.phoneDisplay.trim(),
      phone_tel: settings.phoneTel.trim(),
      socials: settings.socials,
      updated_at: new Date().toISOString(),
    });
    setBusy(false);
    if (error) { flash("Error: " + error.message); return; }
    flash("Settings saved ✓ Refresh the homepage to see them live.");
  }

  async function changePassword(e: FormEvent) {
    e.preventDefault();
    if (newPassword.length < 6) { flash("Password must be at least 6 characters."); return; }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) { flash("Error: " + error.message); return; }
    flash("Password changed ✓");
    setNewPassword("");
  }

  if (checking) {
    return <p className="text-muted-foreground">Checking session…</p>;
  }

  if (!sessionEmail) {
    return (
      <div className="mx-auto max-w-md rounded-[1.8rem] border border-border/70 bg-card/80 p-8 shadow-sm">
        <h2 className="text-2xl font-semibold text-foreground">Owner sign in</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Sign in with the Supabase Auth user you created for this portfolio
          (Authentication → Users → Add user, email + password, Auto Confirm).
        </p>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className={labelCls} htmlFor="admin-email">Email</label>
            <input id="admin-email" type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className={inputCls} placeholder="nchunggabriel@gmail.com" />
          </div>
          <div>
            <label className={labelCls} htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className={inputCls} placeholder="Your password" />
          </div>
          {loginError && <p className="text-sm text-red-500">{loginError}</p>}
          <button type="submit" disabled={busy} className={`${btnCls} w-full`}>{busy ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">
          No account yet? Supabase dashboard → Authentication → Users → <b>Add user</b> →
          enter your email + a password → tick <b>Auto Confirm User</b> → Create.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.4rem] border border-border/70 bg-card/80 p-4">
        <div className="text-sm text-muted-foreground">
          Signed in as <span className="font-semibold text-foreground">{sessionEmail}</span>
        </div>
        <div className="flex gap-2">
          {(["projects", "skills", "settings", "inquiries"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={tab === t ? btnCls : ghostCls}>
              {t === "projects" ? "Projects" : t === "skills" ? "Skills" : t === "settings" ? "Settings" : `Inquiries (${inquiries.length})`}
            </button>
          ))}
          <button type="button" onClick={handleLogout} className={ghostCls}>Sign out</button>
        </div>
      </div>

      {msg && <p className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400">{msg}</p>}

      {tab === "projects" && (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <form onSubmit={saveProject} className="space-y-4 rounded-[1.6rem] border border-border/70 bg-card/80 p-6">
            <h3 className="text-lg font-semibold text-foreground">{projForm.id ? `Editing: ${projForm.title || projForm.id}` : "Add a new project"}</h3>
            <div><label className={labelCls}>Title *</label><input required value={projForm.title} onChange={(e) => setProjForm({ ...projForm, title: e.target.value })} className={inputCls} placeholder="My awesome project" /></div>
            <div>
              <label className={labelCls}>Category</label>
              <input value={projForm.category} onChange={(e) => setProjForm({ ...projForm, category: e.target.value })} className={inputCls} list="cat-list" />
              <datalist id="cat-list">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
              <p className="mt-1 text-xs text-muted-foreground">Pick Web Development, Automation, Business Strategies &amp; Plans, Blockchain &amp; Trading — or type your own.</p>
            </div>
            <div><label className={labelCls}>Description</label><textarea rows={4} value={projForm.description} onChange={(e) => setProjForm({ ...projForm, description: e.target.value })} className={inputCls} placeholder="What it does, why it matters…" /></div>
            <div><label className={labelCls}>Stack (comma separated)</label><input value={stackText} onChange={(e) => setStackText(e.target.value)} className={inputCls} placeholder="Next.js, TypeScript, Supabase" /></div>
            <div><label className={labelCls}>Image URL or path</label><input value={projForm.image ?? ""} onChange={(e) => setProjForm({ ...projForm, image: e.target.value })} className={inputCls} placeholder="/images/projects/my-project.jpg or https://…" /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className={labelCls}>GitHub URL</label><input value={projForm.github} onChange={(e) => setProjForm({ ...projForm, github: e.target.value })} className={inputCls} placeholder="https://github.com/…" /></div>
              <div><label className={labelCls}>Demo / Live URL</label><input value={projForm.demo} onChange={(e) => setProjForm({ ...projForm, demo: e.target.value })} className={inputCls} placeholder="https://… or #contact" /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className={labelCls}>Demo button label</label><input value={projForm.demoLabel} onChange={(e) => setProjForm({ ...projForm, demoLabel: e.target.value })} className={inputCls} placeholder="Visit live site" /></div>
              <div><label className={labelCls}>Sort order</label><input type="number" value={projForm.sortOrder} onChange={(e) => setProjForm({ ...projForm, sortOrder: Number(e.target.value) })} className={inputCls} /></div>
            </div>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input type="checkbox" checked={projForm.featured} onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })} className="h-4 w-4" />
              Featured — show in “Currently working on”
            </label>
            <div className="flex gap-2">
              <button type="submit" disabled={busy} className={btnCls}>{busy ? "Saving…" : "Save project"}</button>
              <button type="button" className={ghostCls} onClick={() => { setProjForm({ id: "", title: "", category: "Web Development", description: "", stack: [], image: null, github: "", demo: "", demoLabel: "", featured: false, sortOrder: 0 }); setStackText(""); }}>New</button>
            </div>
          </form>

          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-[1.2rem] border border-border/70 bg-card/80 p-4">
                <div>
                  <div className="font-semibold text-foreground">{p.title} {p.featured && <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">Featured</span>}</div>
                  <div className="text-sm text-muted-foreground">{p.id} · {p.category}</div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => editProject(p)} className={ghostCls}>Edit</button>
                  <button type="button" onClick={() => void deleteProject(p.id)} className={`${ghostCls} hover:border-red-400 hover:text-red-500`}>Delete</button>
                </div>
              </div>
            ))}
            {projects.length === 0 && <p className="text-sm text-muted-foreground">No projects yet.</p>}
          </div>
        </div>
      )}

      {tab === "skills" && (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <form onSubmit={saveSkill} className="space-y-4 self-start rounded-[1.6rem] border border-border/70 bg-card/80 p-6">
            <h3 className="text-lg font-semibold text-foreground">{skillForm.id ? `Editing group: ${skillForm.title || skillForm.id}` : "Add skill group"}</h3>
            <div><label className={labelCls}>Group title *</label><input required value={skillForm.title} onChange={(e) => setSkillForm({ ...skillForm, title: e.target.value })} className={inputCls} placeholder="e.g. DevOps" /></div>
            <div><label className={labelCls}>Skills (one per line)</label><textarea rows={7} value={skillForm.itemsText} onChange={(e) => setSkillForm({ ...skillForm, itemsText: e.target.value })} className={inputCls} placeholder={"Docker\nKubernetes\nCI/CD"} /></div>
            <div className="flex gap-2">
              <button type="submit" disabled={busy} className={btnCls}>{busy ? "Saving…" : "Save group"}</button>
              <button type="button" className={ghostCls} onClick={() => setSkillForm({ id: "", title: "", itemsText: "" })}>New</button>
            </div>
          </form>
          <div className="space-y-3">
            {skills.map((g) => (
              <div key={g.id} className="rounded-[1.2rem] border border-border/70 bg-card/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="font-semibold text-foreground">{g.title}</div>
                  <div className="flex gap-2">
                    <button type="button" className={ghostCls} onClick={() => { setSkillForm({ id: g.id, title: g.title, itemsText: g.items.join("\n") }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                    <button type="button" className={`${ghostCls} hover:border-red-400 hover:text-red-500`} onClick={() => void deleteSkill(g.id)}>Delete</button>
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{g.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "inquiries" && (
        <div className="space-y-3">
          {inquiries.length === 0 && (
            <p className="rounded-[1.2rem] border border-border/70 bg-card/80 p-6 text-sm text-muted-foreground">
              No inquiries yet. New contact-form submissions from the homepage will appear here.
            </p>
          )}
          {inquiries.map((inq) => (
            <div key={inq.id} className="rounded-[1.2rem] border border-border/70 bg-card/80 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-semibold text-foreground">{inq.name}</span>
                  <span className="ml-2 text-sm text-muted-foreground">{inq.email}</span>
                </div>
                <span className="text-xs text-muted-foreground">{new Date(inq.created_at).toLocaleString()}</span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{inq.message}</p>
              <div className="mt-4 flex gap-2">
                <a href={`mailto:${inq.email}?subject=${encodeURIComponent("Re: your portfolio inquiry")}`} className={ghostCls}>Reply by email</a>
                <button
                  type="button"
                  className={`${ghostCls} hover:border-red-400 hover:text-red-500`}
                  onClick={async () => {
                    if (!window.confirm("Delete this inquiry?")) return;
                    await supabase.from("portfolio_inquiries").delete().eq("id", inq.id);
                    await loadAll();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "settings" && (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={saveSettings} className="space-y-4 rounded-[1.6rem] border border-border/70 bg-card/80 p-6">
            <h3 className="text-lg font-semibold text-foreground">Contact &amp; social links</h3>
            <div><label className={labelCls}>Email</label><input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className={inputCls} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className={labelCls}>Phone (display)</label><input value={settings.phoneDisplay} onChange={(e) => setSettings({ ...settings, phoneDisplay: e.target.value })} className={inputCls} placeholder="+237 683 897 572" /></div>
              <div><label className={labelCls}>Phone (tel link)</label><input value={settings.phoneTel} onChange={(e) => setSettings({ ...settings, phoneTel: e.target.value })} className={inputCls} placeholder="+237683897572" /></div>
            </div>
            {(["github", "x", "linkedin", "facebook", "instagram", "tiktok", "youtube"] as const).map((key) => (
              <div key={key}>
                <label className={labelCls}>{key === "x" ? "X (Twitter)" : key[0].toUpperCase() + key.slice(1)} URL</label>
                <input value={settings.socials[key] ?? ""} onChange={(e) => setSettings({ ...settings, socials: { ...settings.socials, [key]: e.target.value } })} className={inputCls} placeholder={`https://… (leave empty to hide)`} />
              </div>
            ))}
            <button type="submit" disabled={busy} className={btnCls}>{busy ? "Saving…" : "Save settings"}</button>
          </form>
          <form onSubmit={changePassword} className="space-y-4 self-start rounded-[1.6rem] border border-border/70 bg-card/80 p-6">
            <h3 className="text-lg font-semibold text-foreground">Change your password</h3>
            <div><label className={labelCls}>New password</label><input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputCls} placeholder="At least 6 characters" /></div>
            <button type="submit" className={btnCls}>Update password</button>
            <p className="text-xs leading-5 text-muted-foreground">Tip: after your first login, change the password you created in the Supabase dashboard to one only you know.</p>
          </form>
        </div>
      )}
    </div>
  );
}
