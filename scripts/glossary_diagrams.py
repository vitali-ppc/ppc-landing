#!/usr/bin/env python3
"""Diagrams for glossary terms -> public/glossary/img/<slug>.png (1280 px wide, 2x).

Numbers must match the example text in src/lib/glossary-terms/<slug>.ts.
Canvas is 640 wide with large type, so it stays readable on a 375 px phone.
Run: python3 scripts/glossary_diagrams.py [slug ...]   (needs Google Chrome)
"""
import html, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "glossary", "img")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
C = {  # fill, stroke, title, subtitle
    "on": ("#ECF5F6", "#0A8294", "#075E6A", "#075E6A"),
    "off": ("#F8FAFC", "#CBD5E1", "#1e293b", "#475569"),
    "bad": ("#FEF2F2", "#DC2626", "#991B1B", "#991B1B"),
    "full": ("#075E6A", "#075E6A", "#FFFFFF", "#FFFFFF"),
}


def text(x, y, s, size=22, color="#475569", bold=False, anchor="middle"):
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" text-anchor="{anchor}" '
            f'dominant-baseline="central" font-weight="{700 if bold else 400}">{html.escape(s)}</text>')


def box(x, y, w, h, title, sub="", k="off", size=25):
    f, st, a, b = C[k]
    o = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{f}" stroke="{st}" stroke-width="2"/>'
    cy = y + h / 2
    if sub:
        return o + text(x + w / 2, cy - 15, title, size, a, True) + text(x + w / 2, cy + 17, sub, 21, b)
    return o + text(x + w / 2, cy, title, size, a, True)


def arrow(x1, y1, x2, y2):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#64748b" stroke-width="3" marker-end="url(#a)"/>'


def head(s, y=34):
    return text(20, y, s, 27, "#1e293b", True, "start")


def note(s, y):
    return text(20, y, s, 20, "#475569", False, "start")


D = {}
D["shopping-ads"] = (500, head("Two campaigns, one chair: who bids?")
    + box(170, 70, 300, 60, "Shopper searches", k="off")
    + arrow(240, 134, 175, 172) + arrow(400, 134, 465, 172)
    + box(20, 180, 290, 130, "", k="on") + text(165, 210, "Summer sale", 25, "#075E6A", True)
    + text(165, 245, "High priority", 22, "#075E6A") + text(165, 278, "bid $0.60", 22, "#075E6A")
    + box(330, 180, 290, 130, "", k="off") + text(475, 210, "All furniture", 25, "#1e293b", True)
    + text(475, 245, "Low priority", 22) + text(475, 278, "bid $1.10", 22)
    + arrow(165, 314, 165, 342) + arrow(475, 314, 475, 342)
    + box(20, 350, 290, 80, "Bids first", "while budget lasts", "full")
    + box(330, 350, 290, 80, "Waits", "bids when it runs out", "off")
    + note("Priority beats the higher bid.", 466))
steps = [("Ad click", "someone clicks your ad", "off"), ("example.com/?gclid=123xyz", "Google Ads adds the ID", "on"),
         ("Quote form", "saves the ID with the lead", "off"), ("Signed contract", "two weeks later, offline", "off"),
         ("Google Ads", "ID sent back: keyword gets credit", "full")]
D["gclid"] = (596, head("How a GCLID links a click to a sale")
    + "".join(box(90, 66 + i * 108, 460, 76, a, b, k) + (arrow(320, 146 + i * 108, 320, 166 + i * 108) if i < 4 else "")
              for i, (a, b, k) in enumerate(steps)))
cols = [150, 312, 474]
D["attribution-modeling"] = (410, head("One $600 sale, three ad clicks")
    + "".join(box(x, 66, 146, 84, a, b, "off", 24) for x, a, b in zip(cols, ["Click 1", "Click 2", "Click 3"], ["generic", "with \"oak\"", "brand ad"]))
    + text(20, 203, "Last click", 23, "#1e293b", True, "start")
    + "".join(box(x, 172, 146, 62, v, k=k) for x, v, k in zip(cols, ["$0", "$0", "$600"], ["off", "off", "full"]))
    + text(20, 270, "Data-", 23, "#1e293b", True, "start") + text(20, 298, "driven", 23, "#1e293b", True, "start")
    + "".join(box(x, 253, 146, 62, v, k="on") for x, v in zip(cols, ["$240", "$210", "$150"]))
    + note("The total is always $600. Only the split changes.", 356))
D["conversion-tracking"] = (430, head("One ad click, five actions, 3 conversions")
    + text(105, 82, "What happened", 21) + text(320, 82, "Count setting", 21) + text(535, 82, "Reported", 21)
    + box(20, 106, 170, 84, "2 orders") + arrow(196, 148, 226, 148) + box(235, 106, 170, 84, "Every", "all count")
    + arrow(411, 148, 441, 148) + box(450, 106, 170, 84, "2", k="on", size=34)
    + box(20, 210, 170, 84, "3 forms") + arrow(196, 252, 226, 252) + box(235, 210, 170, 84, "One", "one per click")
    + arrow(411, 252, 441, 252) + box(450, 210, 170, 84, "1", k="on", size=34)
    + text(430, 350, "Google Ads shows", 24, "#1e293b", True, "end") + box(450, 314, 170, 72, "3", k="full", size=36))
D["demand-gen"] = (330, head("Recommended daily budget = target CPA x 10")
    + '<rect x="20" y="104" width="600" height="58" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>'
    + text(600, 133, "Purchase: $20 x 10 = $200", 24, "#991B1B", True, "end")
    + '<rect x="20" y="190" width="120" height="58" rx="8" fill="#075E6A"/>'
    + text(190, 219, "Add to cart: $4 x 10 = $40", 24, "#075E6A", True, "start")
    + '<line x1="170" y1="92" x2="170" y2="262" stroke="#1e293b" stroke-width="3" stroke-dasharray="8 6"/>'
    + text(170, 76, "Store can spend $50 a day", 22, "#1e293b", True, "start")
    + note("Only add to cart fits this budget.", 296))
rows = [("Leads of similar value", "Target CPA"), ("Orders of very different size", "Target ROAS"),
        ("More visits to the site", "Maximize clicks"), ("Visibility in search", "Target impr. share")]
D["bid-strategy"] = (456, head("Which goal needs which bid strategy?")
    + text(175, 82, "Your goal", 21) + text(495, 82, "Bid strategy", 21)
    + "".join(box(20, 104 + i * 84, 320, 66, a, size=21) + arrow(345, 137 + i * 84, 365, 137 + i * 84)
              + box(375, 104 + i * 84, 245, 66, b, k="on", size=23) for i, (a, b) in enumerate(rows)))
fun = [("1,000 clicks", 600, "off", ""), ("80 add to cart", 480, "off", "15% of them buy"),
       ("40 start checkout", 380, "on", "30% of them buy"), ("12 purchases", 290, "full", "")]
D["micro-conversions"] = (520, head("Micro steps on the way to a sale")
    + "".join(box(320 - w / 2, 66 + i * 104, w, 78, a, s, k) + (arrow(320, 147 + i * 104, 320, 162 + i * 104) if i < 3 else "")
              for i, (a, w, k, s) in enumerate(fun))
    + note("The closer to the sale, the better the signal.", 490))
qs = [("Expected CTR", ("Average", "off"), ("Average", "off")), ("Ad relevance", ("Below average", "bad"), ("Above average", "on")), ("Landing page", ("Above average", "on"), ("Below average", "bad"))]
D["quality-score"] = (522, head("Same score, different work")
    + box(190, 66, 210, 100, "Leather boots", "score 4 of 10", "off", 24) + box(410, 66, 210, 100, "Trail shoes", "score 4 of 10", "off", 24)
    + "".join(text(20, 224 + i * 78, n, 22, "#1e293b", True, "start") + "".join(
        box(x, 190 + i * 78, 210, 64, v[0], k=v[1], size=23)
        for x, v in ((190, a), (410, b))) for i, (n, a, b) in enumerate(qs))
    + text(20, 464, "Fix", 24, "#1e293b", True, "start") + box(190, 430, 210, 68, "The ad", k="full") + box(410, 430, 210, 68, "The page", k="full"))


def render(slug):
    h, body = D[slug]
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="{h}" viewBox="0 0 640 {h}" font-family="Helvetica Neue, Arial, sans-serif">'
           '<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#64748b"/></marker></defs>'
           f'<rect width="640" height="{h}" fill="#fff"/>{body}</svg>')
    with tempfile.TemporaryDirectory() as t:
        page = os.path.join(t, "p.html")
        open(page, "w").write(f'<meta charset="utf-8"><style>body{{margin:0}}svg{{display:block}}</style>{svg}')
        out = os.path.join(OUT, slug + ".png")
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={t}/u", "--force-device-scale-factor=2",
                        f"--window-size=640,{h}", f"--screenshot={out}", "file://" + page], capture_output=True, timeout=50)
        return slug, h, os.path.getsize(out) // 1024


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(4) as ex:
        for r in ex.map(render, sys.argv[1:] or list(D)):
            print("%s 640x%d %d KB" % r)
