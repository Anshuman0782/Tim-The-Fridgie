"""
Tim The Fridgie — page builder.

Every page shares one icon sprite, header and footer. Instead of copying them
into ten files by hand, each page keeps only its own <main> content in
src/pages/<name>.html, with a small settings block at the top:

    <!--
    title: Page title
    description: Meta description
    nav: about                      (which menu item is highlighted)
    css: pages/about, components/x  (extra stylesheets, from assets/css/)
    js: header, words, reveal, ...  (modules, from assets/js/modules/)
    -->

Run from the project folder:   python tools/build.py
It writes the finished, plain HTML pages (index.html, about-us.html, ...) to
the project root. Edit the files in src/, never the generated pages.

Inside a page, {{include:service-aside}} pastes src/partials/service-aside.html
(links carrying the page's data-nav key are marked as the current page).
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

SHARED_CSS = [
    "base/variables", "base/reset", "base/typography",
    "components/buttons", "components/reveal", "components/marquee",
    "layout/header", "layout/footer",
]
LAST_CSS = ["components/thermo"]
DEFAULT_JS = ["header", "words", "reveal", "snow", "parallax", "tilt", "magnetic",
              "totop", "thermo", "frost-trail", "smooth-scroll"]

# which header items light up for each page key
SERVICE_KEYS = {"ac", "microwave", "coldrooms", "sameday"}

HEAD = """<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{description}">
  <meta name="theme-color" content="#1e3fd8">
  <link rel="icon" href="assets/images/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="assets/images/favicon.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:ital,wght@0,500..900;1,600..800&family=Albert+Sans:wght@400;500;600;700&family=Caveat:wght@600;700&display=swap">

{css}
  <script>document.documentElement.classList.add("js");</script>
</head>
<body>
"""


def parse(page: Path):
    text = page.read_text(encoding="utf-8")
    m = re.match(r"<!--\n(.*?)\n-->\n", text, re.S)
    if not m:
        raise SystemExit(f"{page.name}: missing settings block")
    meta = {}
    for line in m.group(1).splitlines():
        key, _, value = line.partition(":")
        meta[key.strip()] = value.strip()
    return meta, text[m.end():]


def split_list(value):
    return [v.strip() for v in value.split(",") if v.strip()] if value else []


def mark_nav(header: str, key: str) -> str:
    def current(match):
        tag = match.group(0)
        if match.group(1) not in (key, "services" if key in SERVICE_KEYS else None):
            return tag
        if "nav__link" in tag:
            tag = tag.replace('class="nav__link', 'class="nav__link is-current', 1)
        if tag.startswith("<a"):
            tag = tag.replace(f' data-nav="{match.group(1)}"', f' data-nav="{match.group(1)}" aria-current="page"')
        return tag
    return re.sub(r'<(?:a|button)[^>]*data-nav="([a-z]+)"[^>]*>', current, header)


def build():
    sprite = (SRC / "partials/sprite.html").read_text(encoding="utf-8")
    header = (SRC / "partials/header.html").read_text(encoding="utf-8")
    footer = (SRC / "partials/footer.html").read_text(encoding="utf-8")

    for page in sorted((SRC / "pages").glob("*.html")):
        meta, main = parse(page)
        main = re.sub(r"\{\{include:([a-z-]+)\}\}", lambda m: (SRC / f"partials/{m.group(1)}.html").read_text(encoding="utf-8").rstrip(), main)
        main = mark_nav(main, meta.get("nav", ""))
        css_files = SHARED_CSS + split_list(meta.get("css")) + LAST_CSS
        css = "\n".join(f'  <link rel="stylesheet" href="assets/css/{c}.css">' for c in css_files)
        js_files = ["core/utils"] + [f"modules/{j}" for j in (split_list(meta.get("js")) or DEFAULT_JS)] + ["main"]
        js = "\n".join(f'  <script src="assets/js/{j}.js" defer></script>' for j in js_files)

        html = (
            HEAD.format(title=meta["title"], description=meta["description"], css=css)
            + sprite + "\n"
            + mark_nav(header, meta.get("nav", "")) + "\n"
            + '  <main id="main">\n\n' + main.rstrip() + "\n  </main>\n\n"
            + footer + "\n"
            + "  <!-- Scripts: independent modules on one namespace, booted by main.js -->\n"
            + js + "\n</body>\n</html>\n"
        )
        (ROOT / page.name).write_text(html, encoding="utf-8")
        print(f"built {page.name}")


if __name__ == "__main__":
    build()
