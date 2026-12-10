"""Rebuild sitemap.xml from the page folders.

Run from the repo root after adding or updating pages:  python build-sitemap.py

Every tracked <folder>/index.html becomes https://thedevedit.com/<folder>/,
except preview and sample folders (EXCLUDE). <lastmod> is the file's last
commit date. Pages still marked noindex are listed too; while they stay
noindex, Search Console will report them as "Submitted URL marked noindex".
That is expected until noindex is lifted.
"""
import subprocess
from xml.sax.saxutils import escape

SITE = "https://thedevedit.com"
EXCLUDE = (
    "hub-preview/",
    "tools-preview/",
    "future-home-2041/",
    "tech-listicle-team/",
    "automation-testing-tools/",  # old Listicle.dc.html sample
)


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True, check=True).stdout


files = [f for f in git("ls-files", "index.html", "*/index.html").splitlines()
         if not f.startswith(EXCLUDE)]

urls = []
for f in files:
    path = "/" if f == "index.html" else "/" + f[: -len("index.html")]
    date = git("log", "-1", "--format=%cs", "--", f).strip()
    urls.append((path, date))

# Homepage first, then alphabetical
urls.sort(key=lambda u: (u[0] != "/", u[0]))

lines = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for path, date in urls:
    lines.append(f"  <url><loc>{escape(SITE + path)}</loc>"
                 + (f"<lastmod>{date}</lastmod>" if date else "") + "</url>")
lines.append("</urlset>")

with open("sitemap.xml", "w", encoding="utf-8", newline="\n") as fh:
    fh.write("\n".join(lines) + "\n")
print(f"sitemap.xml: {len(urls)} URLs")
