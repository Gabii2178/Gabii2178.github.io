"""Download official brand/tech logos (Simple Icons CDN) into public/icons/.

Run: python tools/download_icons.py
Icons are saved locally so the static site never depends on a CDN at runtime.
"""
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
SOCIAL = ["github", "x", "linkedin", "facebook", "instagram", "tiktok", "youtube"]
TECH = [
    "php", "javascript", "typescript", "python", "react", "nextdotjs",
    "nodedotjs", "express", "flask", "mysql", "postgresql", "sqlite",
    "tailwindcss", "git", "docker", "linux", "solana", "rust", "html5",
    "css", "n8n", "supabase", "stripe", "vercel", "ollama", "prisma",
    "paypal", "cloudflare", "playwright",
]

session = requests.Session()
session.headers.update({"User-Agent": "Mozilla/5.0 portfolio-icon-fetcher"})


URLS = [
    "https://cdn.simpleicons.org/{slug}",
    "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/{slug}.svg",
    "https://cdn.jsdelivr.net/npm/simple-icons/icons/{slug}.svg",
]


def fetch(slug: str, dest: Path) -> bool:
    for template in URLS:
        url = template.format(slug=slug)
        for attempt in range(2):
            try:
                r = session.get(url, timeout=30)
                if r.status_code == 200 and "<svg" in r.text[:500].lower():
                    dest.write_text(r.text, encoding="utf-8")
                    return True
                print(f"  ! {slug}: HTTP {r.status_code} via {template.split('/')[2]} (attempt {attempt+1})")
            except Exception as e:
                print(f"  ! {slug}: {type(e).__name__} (attempt {attempt+1})")
    return False


for group, slugs in [("social", SOCIAL), ("tech", TECH)]:
    out = ROOT / "public" / "icons" / group
    out.mkdir(parents=True, exist_ok=True)
    ok, failed = [], []
    for slug in slugs:
        dest = out / f"{slug}.svg"
        if dest.exists() and dest.stat().st_size > 100:
            ok.append(slug)
            continue
        (ok if fetch(slug, dest) else failed).append(slug)
    print(f"{group}: OK={ok}")
    if failed:
        print(f"{group}: FAILED={failed}")
