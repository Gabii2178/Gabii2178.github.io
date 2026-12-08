import pathlib
import requests

dest = pathlib.Path(__file__).resolve().parent.parent / "public" / "icons" / "tech" / "cloudflare.svg"
urls = [
    "https://cdn.simpleicons.org/cloudflare",
    "https://cdn.jsdelivr.net/npm/simple-icons/icons/cloudflare.svg",
    "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/cloudflare.svg",
]
for url in urls:
    try:
        r = requests.get(url, timeout=30)
        if r.status_code == 200 and "<svg" in r.text[:500].lower():
            dest.write_text(r.text, encoding="utf-8")
            print("OK", url, dest.stat().st_size, "bytes")
            break
        print("bad", r.status_code, url)
    except Exception as e:
        print("err", type(e).__name__, url)
else:
    print("FAILED all sources")
