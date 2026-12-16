"""Rebuild the article sections of llms.txt from the page folders.

Run from the repo root after publishing pages:  python build-llms.py

The intro, "Categories" and "About the site" sections are kept as written.
Tools lists, Reviews, Comparisons and Alternatives are rebuilt from every
published article folder: an existing line for a URL is kept unchanged, a new
page gets "- [<title>](<url>): <meta description>". Uses the same EXCLUDE list
as build-sitemap.py.
"""
import html
import re
import subprocess


SITE = "https://thedevedit.com"
EXCLUDE = (
    "hub-preview/", "tools-preview/", "future-home-2041/",
    "tech-listicle-team/", "automation-testing-tools/",
)
# Folders that are not articles (hubs, type indexes, info and author pages)
NOT_ARTICLES = {
    "ai", "dev-tools", "testing", "devops", "data", "security", "it-management",
    "productivity", "tools", "reviews", "compare", "alternatives", "about",
    "how-we-test", "editorial-policy", "authors", "contact", "advertise",
    "privacy-policy", "cookie-policy", "terms-and-conditions", "accessibility",
    "submit-a-tool", "write-for-us",
}
SECTIONS = ["Tools lists", "Reviews", "Comparisons", "Alternatives"]


def section_for(slug):
    if slug.endswith("-review"):
        return "Reviews"
    if "-vs-" in slug:
        return "Comparisons"
    if slug.endswith("-alternatives"):
        return "Alternatives"
    return "Tools lists"


def meta(text, pattern):
    m = re.search(pattern, text)
    return html.unescape(m.group(1)).strip() if m else ""


with open("llms.txt", encoding="utf-8") as fh:
    old = fh.read()

existing = {}
for line in old.splitlines():
    m = re.match(r"- \[[^\]]*\]\((https://thedevedit\.com/[^)]*)\)", line)
    if m:
        existing[m.group(1)] = line

files = subprocess.run(["git", "ls-files", "*/index.html"], capture_output=True,
                       text=True, check=True).stdout.splitlines()
entries = {s: [] for s in SECTIONS}
for f in files:
    if f.startswith(EXCLUDE) or f.count("/") != 1:
        continue
    slug = f.split("/")[0]
    if slug in NOT_ARTICLES:
        continue
    url = f"{SITE}/{slug}/"
    line = existing.get(url)
    if not line:
        with open(f, encoding="utf-8") as fh:
            page = fh.read()
        title = re.sub(r"\s*\|\s*TheDevEdit\s*$", "", meta(page, r"<title>([^<]*)</title>"))
        desc = meta(page, r'<meta name="description" content="([^"]*)"')
        line = f"- [{title}]({url})" + (f": {desc}" if desc else "")
    label = re.match(r"- \[([^\]]*)\]", line).group(1).lower()
    entries[section_for(slug)].append((label, line))

# Split the old file into sections, replace the article ones
parts = re.split(r"(?m)^## ", old)
out = [parts[0].rstrip() + "\n"]
for part in parts[1:]:
    name = part.split("\n", 1)[0].strip()
    if name in SECTIONS:
        continue
    if name == "About the site":
        for s in SECTIONS:
            out.append(f"## {s}\n\n" + "\n".join(l for _, l in sorted(entries[s])) + "\n")
    out.append("## " + part.rstrip() + "\n")

with open("llms.txt", "w", encoding="utf-8", newline="\n") as fh:
    fh.write("\n".join(out))
print({s: len(v) for s, v in entries.items()})
