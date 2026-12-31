"""Build a single self-contained HTML preview from the Next.js static export.

Used only for the claude.ai preview link (which cannot load external files).
The real site is the Next.js build in out/, deployed to Vercel.

Usage: python3 scripts/build_single_file.py   (after `npm run build`)
Output: preview/index.html
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
html = (OUT / "index.html").read_text()

DROP_SUBSETS = ("cyrillic", "greek", "vietnamese")


def inline_css(match: re.Match) -> str:
    css = (OUT / match.group(1).lstrip("/")).read_text()
    # Drop @font-face blocks for scripts the site never uses
    css = re.sub(
        r"@font-face\{[^}]*\}",
        lambda m: "" if any(s in m.group(0) for s in DROP_SUBSETS) else m.group(0),
        css,
    )
    # Inline the remaining font files as data URIs; drop legacy woff fallbacks
    css = re.sub(r",url\([^)]*\.woff\) format\(\"woff\"\)", "", css)

    def to_data_uri(m: re.Match) -> str:
        data = base64.b64encode((OUT / m.group(1).lstrip("/")).read_bytes()).decode()
        return f"url(data:font/woff2;base64,{data})"

    css = re.sub(r"url\((/_next/static/media/[^)]+\.woff2)\)", to_data_uri, css)
    return f"<style>{css}</style>"


html = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*/>', inline_css, html)
html = re.sub(r"<link rel=\"(preload|icon)\"[^>]*/>", "", html)
html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
# The preview host cannot serve a PDF, so résumé links are removed there
html = re.sub(r'<a[^>]*href="/Ziyang_Zhang_Resume\.pdf"[^>]*>.*?</a>', "", html, flags=re.S)
html = html.replace('class="js"', "")
# Inline images from public/ (the preview host can't serve separate files)
html = re.sub(
    r'src="/([\w.-]+\.(?:jpg|png))"',
    lambda m: 'src="data:image/%s;base64,%s"' % (
        "jpeg" if m.group(1).endswith("jpg") else "png",
        base64.b64encode((OUT / m.group(1)).read_bytes()).decode(),
    ),
    html,
)

# The claude.ai viewer runs the page in a sandboxed frame: new-tab links are
# blocked and in-page anchors don't scroll. Open external links normally and
# scroll to sections with a tiny script.
html = html.replace(' target="_blank"', "")
NAV_JS = (
    "<script>{document.addEventListener('click',function(e){"
    "var a=e.target.closest('a[href^=\"#\"]');if(!a)return;"
    "var id=a.getAttribute('href').slice(1);var el=id?document.getElementById(id):null;"
    "if(!el)return;e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});"
    "});}</script>"
)
html = html.replace("</body>", NAV_JS + "</body>")

dest = ROOT / "preview"
dest.mkdir(exist_ok=True)
(dest / "index.html").write_text(html)
print(f"preview/index.html: {len(html) / 1024:.0f} KB")
