"""Generate public/resume/gabriel-resume.pdf using only the Python stdlib.

Run: python tools/make_resume.py
(No third-party packages required - writes a minimal valid PDF directly.)
"""
import textwrap
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "resume" / "gabriel-resume.pdf"
OUT.parent.mkdir(parents=True, exist_ok=True)

PAGE_W, PAGE_H = 612, 792  # US Letter, points
MARGIN = 52
WIDTH = PAGE_W - 2 * MARGIN  # 508pt usable

# (text, font, size, gap_before)
LINES = [
    ("ENOW OBI NCHUNG EGBE GABRIEL", "B", 21, 0),
    ("Public name: Nchung Gabriel | Full Stack Software Engineer | Automation Engineer | Business Strategist", "R", 11, 2),
    ("nchunggabriel@gmail.com | +237 683 897 572 | github.com/Gabii2178 | x.com/gabii2178", "R", 9.5, 2),
    ("Based in Africa, building globally (remote-first)", "R", 9.5, 8),
    ("SUMMARY", "B", 12, 10),
    ("Full Stack Software Engineer building scalable applications, intelligent automations, and business solutions. I combine software engineering with business strategy to help startups and organizations turn ideas into dependable digital products - from backend systems and APIs to polished frontends and AI-enabled workflows.", "R", 10, 4),
    ("CORE SKILLS", "B", 12, 10),
    ("Languages: PHP, JavaScript, TypeScript, Python, SQL, Rust (learning)", "R", 10, 3),
    ("Frontend: React, Next.js, HTML, CSS, Tailwind CSS", "R", 10, 3),
    ("Backend & Data: Node.js, Express, Flask, REST APIs, Authentication, Database Design (MySQL, PostgreSQL, SQLite)", "R", 10, 3),
    ("Automation & AI: n8n, AI Agents, Webhooks, CRM Automation, Workflow Automation", "R", 10, 3),
    ("Business: Business Plans, Pitch Decks, Startup Consulting, Business Models, Market Research, MVP Planning", "R", 10, 3),
    ("Tooling: Git, GitHub, Docker, Linux", "R", 10, 3),
    ("SELECTED PROJECTS", "B", 12, 10),
    ("SignedChange - signed change agreements (live: signedchange.com; v2 preview online)", "B", 10.5, 6),
    ("Turns verbal deal changes into signed PDF agreements for employees, contractors, freelancers, and service businesses. V2 adds a five-step flow, one-time signing links, templates, and PayPal pricing.", "R", 10, 3),
    ("North Loop Coffee - complete coffee-shop ordering system (north-loop-coffee.vercel.app)", "B", 10.5, 6),
    ("Next.js + TypeScript + Supabase storefront with menu, cart, pickup checkout, order tracking, and admin dashboard. Stripe-ready.", "R", 10, 3),
    ("Qwen Studio - private AI chat dashboard on Kaggle", "B", 10.5, 6),
    ("ChatGPT-style notebook UI running Qwen3.8 27B locally on 2x T4 GPUs via Ollama, with memory, thinking mode, photo uploads, and automated self-test. (github.com/Gabii2178)", "R", 10, 3),
    ("Bayangi AI - Kenyang language learning platform", "B", 10.5, 6),
    ("Next.js 16 + Prisma platform for learning the Kenyang language and preserving Bayangi heritage: structured stages, pronunciation practice, progress tracking, community reviews, JWT auth, admin dashboard.", "R", 10, 3),
    ("WatchDog Dashboard", "B", 10.5, 6),
    ("Monitoring dashboard frontend (TypeScript) paired with the WatchDog backend project.", "R", 10, 3),
    ("EXPERIENCE", "B", 12, 10),
    ("2018 - Started programming; early web products, systems thinking, product design.", "R", 10, 3),
    ("2019-2021 - Frontend development: polished interfaces and modern web products.", "R", 10, 3),
    ("2021-2023 - Backend engineering: scalable APIs, databases, server-side architecture.", "R", 10, 3),
    ("2023-2024 - Full-stack development: end-to-end products (engineering + UX + business value).", "R", 10, 3),
    ("2024-Present - Automation engineering: n8n / AI workflows and operational systems for startup teams.", "R", 10, 3),
    ("CURRENTLY LEARNING", "B", 12, 10),
    ("Solana ecosystem - Rust, Anchor, SPL tokens, wallet integration, smart contracts.", "R", 10, 3),
]


def esc(text: str) -> str:
    return (text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
            .replace("\u2014", "-").replace("\u2013", "-").replace("\u00b7", "-")
            .replace("\u2019", "'").replace("\u201c", '"').replace("\u201d", '"'))


def wrap(text: str, font_size: float) -> list:
    # Helvetica avg char width ~0.50 * font_size for regular, ~0.53 for bold-ish safety
    chars = max(40, int(WIDTH / (font_size * 0.50)))
    return textwrap.wrap(text, width=chars) or [text]


def build_pdf() -> bytes:
    # Paginate wrapped lines (never silently drop content).
    pages: list[list[str]] = []
    current: list[str] = []
    y = PAGE_H - 58
    for text, font, size, gap in LINES:
        y -= gap
        fname = "F2" if font == "B" else "F1"
        leading = size * 1.45
        for line in wrap(text, size):
            if y < 58:
                pages.append(current)
                current = []
                y = PAGE_H - 58
            current.append(f"BT /{fname} {size:g} Tf 1 0 0 1 {MARGIN} {y:.0f} Tm ({esc(line)}) Tj ET")
            y -= leading
    if current:
        pages.append(current)
    if not pages:
        pages = [[]]

    # Object layout: 1 catalog, 2 pages, then per page (page, content), then fonts, then info.
    font1_no = 3 + 2 * len(pages)
    font2_no = font1_no + 1
    kids = " ".join(f"{3 + 2 * i} 0 R" for i in range(len(pages)))
    objects = []
    objects.append(b"<< /Type /Catalog /Pages 2 0 R >>")
    objects.append(f"<< /Type /Pages /Kids [{kids}] /Count {len(pages)} >>".encode())
    for i, parts in enumerate(pages):
        stream = "\n".join(parts).encode("latin-1", "replace")
        page_no = 3 + 2 * i
        content_no = page_no + 1
        objects.append(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
            f"/Contents {content_no} 0 R /Resources << /Font << /F1 {font1_no} 0 R /F2 {font2_no} 0 R >> >> >>".encode()
        )
        objects.append(b"<< /Length " + str(len(stream)).encode() + b" >>\nstream\n" + stream + b"\nendstream")
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
    info = (b"<< /Title (Enow Obi Nchung Egbe Gabriel - Resume) /Author (Enow Obi Nchung Egbe Gabriel) "
            b"/Creator (portfolio/tools/make_resume.py) >>")

    out = bytearray(b"%PDF-1.4\n")
    offsets = []
    for i, body in enumerate(objects, start=1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n".encode() + body + b"\nendobj\n"
    info_offset = len(out)
    out += f"{len(objects) + 1} 0 obj\n".encode() + info + b"\nendobj\n"
    xref_start = len(out)
    n = len(objects) + 2
    out += f"xref\n0 {n}\n".encode()
    out += b"0000000000 65535 f \n"
    for off in offsets:
        out += f"{off:010d} 00000 n \n".encode()
    out += f"{info_offset:010d} 00000 n \n".encode()
    out += (f"trailer\n<< /Size {n} /Root 1 0 R /Info {len(objects) + 1} 0 R >>\n"
            f"startxref\n{xref_start}\n%%EOF\n").encode()
    return bytes(out)


pdf = build_pdf()
OUT.write_bytes(pdf)
print(f"wrote {OUT} ({len(pdf)} bytes)")
