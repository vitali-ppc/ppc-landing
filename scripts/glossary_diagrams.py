#!/usr/bin/env python3
"""Diagrams for glossary terms -> public/glossary/img/<slug>.png (1280 px wide, 2x).

Numbers must match the example text in src/lib/glossary-terms/<slug>.ts.
Canvas is 640 wide with large type, so it stays readable on a 375 px phone.
Share pictures (Open Graph, 1200 x 630) go to public/glossary/og/ from the SHARE list.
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

D["roas"] = (430, head("ROAS 400%: good or bad? Ask the margin")
    + box(20, 66, 180, 84, "$4,000", "sales value") + text(222, 108, "/", 34, "#1e293b", True)
    + box(244, 66, 180, 84, "$1,000", "ad cost") + text(442, 108, "=", 30, "#1e293b", True)
    + box(460, 66, 160, 84, "400%", "ROAS 4.00", "on") + arrow(320, 158, 320, 192)
    + text(320, 218, "The store keeps 25% of every sale", 23, "#1e293b", True)
    + box(20, 246, 180, 84, "$1,000", "gross profit") + text(222, 288, "-", 34, "#1e293b", True)
    + box(244, 246, 180, 84, "$1,000", "ad cost") + text(442, 288, "=", 30, "#1e293b", True)
    + box(460, 246, 160, 84, "$0", "break-even", "full")
    + note("Break-even ROAS = 1 / margin. Here 1 / 0.25 = 4.", 380))
D["target-roas"] = (424, head("Today's ROAS is 400%. What if you change it?")
    + text(95, 82, "Target", 21) + text(410, 82, "What bidding does", 21)
    + "".join(box(20, 106 + i * 88, 150, 72, a, k=k) + arrow(175, 142 + i * 88, 200, 142 + i * 88)
              + box(210, 106 + i * 88, 410, 72, b, c, k, 23)
              for i, (a, b, c, k) in enumerate([("300%", "Enters more auctions", "likely more sales, lower return", "off"),
                  ("400%", "Keeps today's level", "$4 back for every $1", "full"),
                  ("600%", "Skips more auctions", "may spend less and sell less", "off")]))
    + note("The target is an average, not a floor for each click.", 392))
D["target-cpa"] = (450, head("Budget-limited campaign: target vs real CPA")
    + box(130, 66, 380, 80, "Real CPA is $50", "$2,000 / 40 conversions")
    + arrow(230, 150, 170, 188) + arrow(410, 150, 470, 188)
    + box(20, 196, 290, 72, "Target $60") + box(330, 196, 290, 72, "Target $50", k="on")
    + arrow(165, 272, 165, 298) + arrow(475, 272, 475, 298)
    + box(20, 306, 290, 80, "Can drift to $60", "$10 more per conversion", "bad") + box(330, 306, 290, 80, "Stays near $50", "target = real CPA", "full")
    + note("Google's behavior since August 17, 2026.", 418))
sb = [("1. You set the goal", "conversions or value, with or without a target", "off"), ("2. Someone searches", "device, place, time, query, audience list", "off"),
      ("3. Google sets a bid", "a new one for every auction", "on"), ("4. Sale or no sale", "the result teaches the next bid", "full")]
D["smart-bidding"] = (500, head("Smart Bidding: one bid per auction")
    + "".join(box(20, 66 + i * 104, 500, 78, a, b, k) + (arrow(270, 147 + i * 104, 270, 163 + i * 104) if i < 3 else "") for i, (a, b, k) in enumerate(sb))
    + '<path d="M524 417 H580 V209 H532" fill="none" stroke="#64748b" stroke-width="3" marker-end="url(#a)"/>')
pm = [("Headlines", "5", "11", 0), ("Long headlines", "1", "2", 0), ("Descriptions", "2", "4", 0), ("Horizontal images", "1", "4", 0), ("Square images", "4", "4", 1)]
D["performance-max"] = (470, head("Asset group: allowed to run, but not full")
    + text(300, 82, "Has", 21) + text(420, 82, "Google advises", 21) + text(560, 82, "Missing", 21)
    + "".join(text(20, 133 + i * 66, n, 22, "#1e293b", True, "start") + box(250, 106 + i * 66, 100, 54, a) + box(370, 106 + i * 66, 100, 54, b)
              + (box(510, 106 + i * 66, 100, 54, "0", k="on") if ok else box(510, 106 + i * 66, 100, 54, str(int(b) - int(a)), k="bad")) for i, (n, a, b, ok) in enumerate(pm)))
am = [("Manual CPC", "blocks new queries", "Maximize", "conversions"), ("Final URL expansion", "ignores pinned headline", "Turn it off", "the pin holds"),
      ("12 banned words", "must never appear", "Term exclusions", "12 of 25 slots used")]
D["ai-max"] = (410, head("Three things to fix before AI Max")
    + text(165, 82, "In the account", 21) + text(480, 82, "Fix", 21)
    + "".join(box(20, 106 + i * 94, 290, 78, a, b, "bad" if i < 2 else "off", 23) + arrow(316, 145 + i * 94, 340, 145 + i * 94)
              + (box(350, 106, 270, 78, "Maximize conversions", k="on", size=22) if i == 0 else box(350, 106 + i * 94, 270, 78, c, d, "on", 23)) for i, (a, b, c, d) in enumerate(am)))
D["ai-brief"] = (400, head("When does a saved AI Brief start to work?")
    + "".join(box(20, 66 + i * 104, 210, 78, a, b, "off", 24) + arrow(236, 105 + i * 104, 262, 105 + i * 104) + box(272, 66 + i * 104, 348, 78, c, d, k, 23)
              for i, (a, b, c, d, k) in enumerate([("Mon 9:00", "0 hours", "You save the brief", "old rules still work", "off"),
                  ("Mon 13:00", "up to 4 hours", "New ad copy rules", "messaging guidelines apply", "on"),
                  ("Wed 9:00", "up to 48 hours", "New search matching", "now check search terms", "full")])))
mc = [("400 x 400", "too small", "Warning now", "disapproved after Jan 31, 2027", "bad"), ("3000 x 3000", "9 megapixels", "Passes", "both limits are fine", "on"), ("9000 x 8000", "72 megapixels", "Too large", "limit is 64 megapixels", "bad")]
D["merchant-center"] = (440, head("Will this product photo pass?")
    + text(125, 82, "Image, pixels", 21) + text(440, 82, "Merchant Center", 21)
    + "".join(box(20, 106 + i * 94, 210, 78, a, b, "off", 24) + arrow(236, 145 + i * 94, 252, 145 + i * 94) + box(260, 106 + i * 94, 360, 78, c, d, k, 24) for i, (a, b, c, d, k) in enumerate(mc))
    + note("New minimum: 500 x 500 pixels.", 412))
D["ga4"] = (400, head("Same month, two different numbers")
    + box(100, 66, 440, 84, "520 form submissions", "in 400 sessions, some sent twice")
    + arrow(230, 154, 170, 192) + arrow(410, 154, 470, 192)
    + box(20, 200, 290, 72, "Once per event") + box(330, 200, 290, 72, "Once per session")
    + arrow(165, 276, 165, 302) + arrow(475, 276, 475, 302)
    + box(20, 310, 290, 66, "520 key events", k="full") + box(330, 310, 290, 66, "400 key events", k="on"))


def bar(y, w, label, k):
    f, st, a, _ = C[k]
    return f'<rect x="20" y="{y}" width="{w}" height="56" rx="8" fill="{f}" stroke="{st}" stroke-width="2"/>' + text(36, y + 28, label, 23, a, True, "start")


D["google-ads-api"] = (350, head("Explorer access: 2,880 operations a day")
    + text(20, 88, "40 clients", 23, "#1e293b", True, "start") + bar(108, 300, "2,120: fits", "full")
    + text(20, 198, "80 clients", 23, "#1e293b", True, "start") + bar(218, 600, "4,240: over the limit", "bad")
    + '<line x1="427" y1="96" x2="427" y2="286" stroke="#1e293b" stroke-width="3" stroke-dasharray="8 6"/>'
    + text(427, 80, "limit 2,880", 22, "#1e293b", True) + note("Above the limit, calls fail. Basic access allows 15,000.", 318))


# slug: (question = H1 of the page, `share` line of the term)
D["responsive-search-ads"] = (470, head("One pin: 32,760 versions become 2,184")
    + box(20, 66, 280, 84, "15 headlines", "30 characters each") + box(340, 66, 280, 84, "4 descriptions", "90 characters each")
    + arrow(160, 154, 260, 190) + arrow(480, 154, 380, 190)
    + box(130, 198, 380, 84, "Google picks the mix", "3 headlines + 2 descriptions", "on")
    + arrow(260, 286, 160, 320) + arrow(380, 286, 480, 320)
    + box(20, 328, 280, 84, "32,760", "versions, no pins", "full") + box(340, 328, 280, 84, "2,184", "with 1 headline pinned", "bad")
    + note("Pin only what must always be visible.", 446))
neg = [("leather boots", "Ad shows", "on"), ("boot repair near me", "Blocked", "bad"), ("fix my boots", "Ad shows: synonym", "off")]
D["negative-keywords"] = (450, head("What does the negative \"repair\" stop?")
    + box(170, 66, 300, 66, "Negative: repair", k="full")
    + "".join(box(20, 160 + i * 84, 290, 68, a, size=23) + arrow(316, 194 + i * 84, 348, 194 + i * 84) + box(356, 160 + i * 84, 264, 68, b, k=k, size=23)
              for i, (a, b, k) in enumerate(neg))
    + note("Add \"fix\" too: synonyms are not covered.", 426))
D["auction-insights"] = (470, head("1,000 auctions: you against one rival")
    + box(20, 66, 280, 84, "You show: 400", "impression share 40%", "on") + box(340, 66, 280, 84, "You do not: 600", "budget or Ad Rank", "off")
    + arrow(120, 154, 120, 190) + arrow(220, 154, 460, 190)
    + box(20, 198, 280, 84, "Rival there: 240", "overlap rate 60%") + box(340, 198, 280, 84, "You alone: 160", "you win", "on")
    + arrow(100, 286, 100, 322) + arrow(230, 286, 440, 322)
    + box(20, 330, 280, 84, "Rival higher: 120", "position above 50%", "bad") + box(340, 330, 280, 84, "You higher: 120", "you win", "on")
    + note("Outranking share = (160 + 120) / 1,000 = 28%.", 446))
D["customer-match"] = (460, head("From your buyer list to Google Ads")
    + box(120, 66, 400, 78, "5,000 buyers", "emails, phones, addresses") + arrow(320, 148, 320, 172)
    + box(120, 180, 400, 78, "2,250 found", "match rate 45%", "on")
    + arrow(200, 262, 115, 298) + arrow(320, 262, 320, 298) + arrow(440, 262, 525, 298)
    + box(20, 306, 190, 84, "Exclude", "any account", "full") + box(225, 306, 190, 84, "Observe", "any account", "full") + box(430, 306, 190, 84, "Target", "$50,000 spent")
    + note("Any account = clean policy and payment history.", 430))
D["bid-adjustments"] = (470, head("Multiply, do not add")
    + "".join(box(x, 66, 128, 84, a, b, k) + (text(x + 142, 108, "x", 26, "#1e293b", True) if i < 3 else "")
              for i, (x, a, b, k) in enumerate([(20, "$2.00", "your bid", "on"), (177, "0.7", "phone -30%", "off"), (334, "1.2", "city +20%", "off"), (492, "1.25", "Sat. +25%", "off")]))
    + arrow(320, 158, 320, 196) + box(170, 204, 300, 84, "$2.10", "bid in this auction", "full")
    + box(20, 324, 290, 84, "Manual CPC", "uses all of them", "on") + box(330, 324, 290, 84, "Smart Bidding", "only -100% for a device", "bad")
    + note("Target CPA: a device change moves the target.", 442))
D["mer"] = (470, head("Two platforms claim more than you sold")
    + box(20, 66, 290, 84, "Google: $36,000", "ROAS 4.5") + box(330, 66, 290, 84, "Meta: $30,000", "ROAS 6")
    + arrow(165, 154, 260, 186) + arrow(475, 154, 380, 186)
    + box(120, 194, 400, 78, "Claimed: $66,000", "some orders counted twice", "bad")
    + text(320, 306, "What the shop really sold", 23, "#1e293b", True)
    + box(20, 332, 180, 84, "$60,000", "all sales") + text(222, 374, "/", 34, "#1e293b", True)
    + box(244, 332, 180, 84, "$15,000", "all marketing") + text(442, 374, "=", 30, "#1e293b", True)
    + box(460, 332, 160, 84, "4", "MER", "full")
    + note("$15,000 = Google $8,000, Meta $5,000, agency $2,000.", 446))
D["frequency-capping"] = (450, head("Same 120,000 impressions, two results")
    + box(20, 66, 290, 60, "No cap", k="off") + box(330, 66, 290, 60, "Cap: 4 a month", k="on")
    + arrow(165, 130, 165, 156) + arrow(475, 130, 475, 156)
    + box(20, 164, 290, 92, "10,000 people", "reached", "off") + box(330, 164, 290, 92, "30,000 people", "needed for the budget", "on")
    + arrow(165, 260, 165, 286) + arrow(475, 260, 475, 286)
    + box(20, 294, 290, 92, "12 times each", "on average", "bad") + box(330, 294, 290, 92, "4 times each", "at most", "full")
    + note("Small audience + strict cap = budget not spent.", 422))
D["supplemental-feed"] = (470, head("Small sheet, matched by product ID")
    + box(20, 66, 290, 84, "Primary feed", "500 products") + box(330, 66, 290, 84, "Supplemental feed", "120 rows: id + label", "on")
    + arrow(165, 154, 260, 190) + arrow(475, 154, 380, 190)
    + box(150, 198, 340, 78, "Same product ID?", "feed label and language too")
    + arrow(250, 280, 165, 318) + arrow(390, 280, 475, 318)
    + box(20, 326, 290, 84, "Yes: 114 rows", "label \"high_margin\" added", "full") + box(330, 326, 290, 84, "No: 6 rows", "ignored without a warning", "bad")
    + note("Always count how many rows really worked.", 444))
D["listing-group"] = (470, head("500 products: which ones may show?")
    + box(170, 66, 300, 66, "Custom label 0", k="full") + arrow(250, 136, 165, 168) + arrow(390, 136, 475, 168)
    + box(20, 176, 290, 84, "best: 60", "asset group A", "on") + box(330, 176, 290, 84, "regular: 340", "asset group B", "on")
    + box(20, 300, 290, 84, "clearance: 80", "excluded on purpose") + box(330, 300, 290, 84, "no label: 20", "new items, forgotten", "bad")
    + note("400 products show. Fix: let group B include", 418) + note("everything except best and clearance.", 444))
D["dynamic-search-ads"] = (470, head("Same 3 orders, one rule about pages")
    + box(120, 66, 400, 78, "90 clicks = $45", "ads without keywords") + arrow(250, 148, 165, 184) + arrow(390, 148, 475, 184)
    + box(20, 192, 290, 84, "60 on products", "$30, 3 orders of $40", "on") + box(330, 192, 290, 84, "30 on blog, jobs", "$15, no orders", "bad")
    + box(20, 320, 290, 84, "ROAS 2.67", "$120 / $45, all pages") + arrow(314, 362, 328, 362) + box(336, 320, 284, 84, "ROAS 4", "$120 / $30, products only", "full")
    + note("From February 2027 Google moves DSA to AI Max.", 440))
D["break-even-roas"] = (470, head("What is left from a $100 order?")
    + "".join(box(x, 66, 141, 84, a, b) for x, a, b in [(20, "$45", "goods"), (173, "$8", "shipping"), (326, "$4", "packaging"), (479, "$3", "payment")])
    + arrow(320, 156, 320, 188) + box(120, 196, 400, 78, "You keep $40", "margin 40%", "on") + arrow(320, 278, 320, 310)
    + box(120, 318, 400, 84, "Break-even ROAS 2.5", "$100 / $40", "full")
    + note("Count only the goods and you get 1.82: a loss.", 440))
D["value-based-bidding"] = (470, head("Same $1,000, two ways to bid")
    + box(20, 66, 290, 60, "For conversions") + box(330, 66, 290, 60, "For value", k="on")
    + arrow(165, 130, 165, 156) + arrow(475, 130, 475, 156)
    + box(20, 164, 290, 92, "50 orders", "45 cases + 5 phones") + box(330, 164, 290, 92, "30 orders", "20 cases + 10 phones", "on")
    + arrow(165, 260, 165, 286) + arrow(475, 260, 475, 286)
    + box(20, 294, 290, 92, "$2,900", "ROAS 2.9") + box(330, 294, 290, 92, "$4,400", "ROAS 4.4", "full")
    + note("A case costs $20, a phone $400.", 422) + note("Fewer orders, more money.", 448))
D["enhanced-conversions"] = (470, head("100 orders came from ads. Who sees them?")
    + box(120, 66, 400, 78, "100 real orders", "in your shop") + arrow(220, 148, 115, 184) + arrow(320, 148, 320, 184) + arrow(420, 148, 525, 184)
    + box(20, 192, 190, 92, "82", "normal tag", "on") + box(225, 192, 190, 92, "+11", "hashed email", "on") + box(430, 192, 190, 92, "7", "not matched", "bad")
    + arrow(115, 288, 200, 320) + arrow(320, 288, 320, 320)
    + box(120, 328, 400, 84, "Google Ads shows 93", "before: 82", "full")
    + note("Better counting, not more sales.", 444))
D["impression-share"] = (450, head("1,000 times your ad could have shown")
    + box(20, 66, 240, 92, "400 shown", "40%", "full") + box(260, 66, 150, 92, "250", "25%", "off") + box(410, 66, 210, 92, "350", "35%", "bad")
    + arrow(140, 162, 140, 204) + arrow(335, 162, 335, 204) + arrow(515, 162, 515, 204)
    + box(20, 212, 200, 92, "Your share", "impression share", "on") + box(235, 212, 185, 92, "Budget", "money ran out") + box(435, 212, 185, 92, "Ad Rank", "bid or quality", "bad")
    + arrow(327, 308, 327, 334) + arrow(527, 308, 527, 334)
    + box(235, 342, 185, 60, "More budget", k="off", size=23) + box(435, 342, 185, 60, "Better ad", k="off", size=23)
    + note("More budget will not bring back the 350.", 428))
D["search-terms-report"] = (470, head("Where did the $500 go?")
    + "".join(box(20, 66 + i * 88, 330, 74, a, b, k) + arrow(356, 103 + i * 88, 388, 103 + i * 88) + box(396, 66 + i * 88, 224, 74, c, k=k)
              for i, (a, b, c, k) in enumerate([("$260", "searches with orders", "Keep, add", "on"), ("$110", "shoe repair, horse shoes", "Block", "bad"),
                                                ("$50", "one or two clicks", "Wait", "off"), ("$80", "not in the report", "You cannot see", "off")]))
    + note("$110 is 22% of the spend, stopped by a few negatives.", 440))
two = lambda y, h, a, b: box(20, y, 290, h, *a) + box(330, y, 290, h, *b)
down = lambda y, y2: arrow(165, y, 165, y2) + arrow(475, y, 475, y2)
D["cost-per-click"] = (470, head("Is $1.50 per click too much?")
    + box(120, 66, 400, 78, "$300 for 200 clicks", "CPC $1.50") + arrow(320, 148, 320, 178)
    + box(120, 186, 400, 78, "4 orders", "2% of the clicks") + arrow(240, 268, 165, 304) + arrow(400, 268, 475, 304)
    + two(312, 88, ("$75", "ads for one order", "bad", 30), ("$40", "you keep per order", "on", 30))
    + note("This shop can pay at most $0.80 per click.", 440))
D["click-through-rate"] = (470, head("5,000 views each: which ad is better?")
    + two(66, 78, ("Made in Italy", "ad A", "on"), ("From $9", "ad B", "off")) + down(148, 172)
    + two(180, 84, ("CTR 4%", "200 clicks, $200", "off"), ("CTR 8%", "400 clicks, $400", "on")) + down(268, 292)
    + two(300, 92, ("$20 per order", "10 orders", "full"), ("$50 per order", "8 orders", "bad"))
    + note("Twice the clicks, fewer orders.", 436))
D["conversion-rate"] = (470, head("30 orders from 1,000 clicks")
    + box(120, 66, 400, 84, "3%", "the average", "off", 32) + arrow(240, 154, 165, 190) + arrow(400, 154, 475, 190)
    + two(198, 84, ("Computer", "400 clicks", "off"), ("Phone", "600 clicks", "off")) + down(286, 310)
    + two(318, 88, ("5%", "20 orders", "full", 32), ("1.7%", "10 orders", "bad", 32))
    + note("Repair the phone checkout first.", 442))
D["landing-page"] = (470, head("Same ad, same $500, two pages")
    + two(66, 78, ("Home page", "find it yourself", "off"), ("Flannel shirts", "exactly the search", "on")) + down(148, 172)
    + two(180, 84, ("5 orders", "1% of 500 clicks", "off"), ("15 orders", "3% of 500 clicks", "on")) + down(268, 292)
    + two(300, 92, ("$100", "per order", "bad", 30), ("$33", "per order", "full", 30))
    + note("Only the final URL changed.", 436))
D["custom-labels"] = (470, head("ROAS 4.5 for all. Who earns the money?")
    + box(120, 66, 400, 78, "$1,000 ads, $4,500 sales", "no labels: all looks fine") + arrow(240, 148, 165, 184) + arrow(400, 148, 475, 184)
    + two(192, 84, ("High margin 50%", "$500 ads, ROAS 5", "on"), ("Low margin 15%", "$500 ads, ROAS 4", "off")) + down(280, 304)
    + two(312, 88, ("+$750", "after ads", "full", 32), ("-$200", "after ads", "bad", 32))
    + note("The label shows what the average hides.", 440))
D["poas"] = (470, head("$1,000 of ads each: who wins?")
    + two(66, 78, ("Phones", "ROAS 5, margin 20%", "off"), ("Phone cases", "ROAS 4, margin 50%", "off")) + down(148, 172)
    + two(180, 84, ("POAS 1", "$1,000 profit", "bad"), ("POAS 2", "$2,000 profit", "on")) + down(268, 292)
    + two(300, 92, ("$0", "left after ads", "bad", 32), ("$1,000", "left after ads", "full", 32))
    + note("The higher ROAS earns nothing.", 436))
D["contribution-margin"] = (470, head("What does an $80 order leave?")
    + "".join(box(x, 66, 141, 84, a, b) for x, a, b in [(20, "$32", "goods"), (173, "$7", "shipping"), (326, "$2", "packaging"), (479, "$3", "payment")])
    + arrow(320, 156, 320, 188) + box(120, 196, 400, 84, "$36 stays", "contribution margin 45%", "full") + arrow(320, 284, 320, 310)
    + two(318, 84, ("-$20", "ads for this order", "off"), ("$16", "for rent and profit", "on"))
    + note("More than $36 of ads per order is a loss.", 440))
D["customer-lifetime-value"] = (470, head("A new customer costs $50. Too much?")
    + two(66, 78, ("First order", "you keep $24", "off"), ("All 6 orders", "you keep $144", "on")) + down(148, 172)
    + two(180, 78, ("- $50 ads", "", "off"), ("- $50 ads", "", "off")) + down(262, 286)
    + two(294, 98, ("-$26", "today", "bad", 32), ("+$94", "after 2 years", "full", 32))
    + note("True only if people really come back.", 436))
D["incrementality"] = (470, head("Which orders did the ads cause?")
    + two(66, 84, ("150 orders", "10,000 people, with ads", "on"), ("120 orders", "10,000 people, no ads", "off"))
    + arrow(240, 154, 290, 186) + arrow(400, 154, 350, 186)
    + box(120, 194, 400, 84, "30 extra orders", "150 - 120", "full") + arrow(320, 282, 320, 308)
    + two(316, 84, ("$50", "per extra order", "bad", 30), ("$15", "what the report says", "off", 30))
    + note("120 people would have bought anyway.", 440))
D["merchant-center-diagnostics"] = (470, head("Two problems. Which one first?")
    + two(66, 84, ("60 products", "no GTIN: a warning", "off"), ("5 products", "wrong price: off", "bad")) + down(154, 178)
    + two(186, 84, ("90 clicks", "last month", "off"), ("700 clicks", "last month", "bad")) + down(274, 298)
    + two(306, 88, ("Next week", "they still show", "off"), ("Today", "70% of all clicks", "full"))
    + note("Count lost clicks, not products.", 436))
D["conversion-value"] = (470, head("Same 3 orders, $100 of ads")
    + box(120, 66, 400, 78, "$40 + $120 + $240", "three real orders") + arrow(240, 148, 165, 184) + arrow(400, 148, 475, 184)
    + two(192, 84, ("Static $50 each", "records $150", "off"), ("Real totals", "records $400", "on")) + down(280, 304)
    + two(312, 88, ("ROAS 150%", "report is wrong", "bad", 30), ("ROAS 400%", "true", "full", 30))
    + note("Bidding cannot see the big order.", 440))
D["local-ads"] = (470, head("LSA moves to Google Ads: the budget")
    + box(120, 66, 400, 78, "$350 a week", "old Local Services Ads budget") + arrow(320, 148, 320, 180)
    + box(120, 188, 400, 78, "$50 a day", "$350 / 7") + arrow(320, 270, 320, 302)
    + two(310, 88, ("$1,520", "monthly maximum", "full", 30), ("40 leads", "at $38 per lead", "on", 30))
    + note("Daily budget x 30.4 = monthly maximum.", 436))
D["key-events"] = (470, head("50 orders, 3,450 key events")
    + "".join(box(x, 66, 192, 84, a, b) for x, a, b in [(20, "50", "purchase"), (224, "400", "add_to_cart"), (428, "3,000", "view_item")])
    + arrow(320, 156, 320, 188) + box(120, 196, 400, 84, "3,450 key events", "69 x the orders", "bad") + arrow(320, 284, 320, 310)
    + two(318, 84, ("purchase", "Google Ads conversion", "full"), ("the rest", "key events only", "off"))
    + note("Bid only on the real action.", 440))
D["viewability"] = (470, head("10,000 impressions: how many viewable?")
    + box(120, 66, 400, 70, "10,000 impressions") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 80, ("8,000", "measurable", "on"), ("2,000", "not measurable", "off")) + arrow(165, 268, 165, 296)
    + box(20, 304, 290, 80, "5,600", "viewable", "full")
    + box(330, 304, 290, 80, "Rate 70%", "5,600 / 8,000", "on")
    + note("Distribution: 5,600 / 10,000 = 56%. Not the rate.", 430))
D["contextual-targeting"] = (470, head("Add a topic to narrow it down?")
    + two(66, 84, ("Keyword", "running shoes: 40,000 pages", "off"), ("+ Topic", "Fitness: 900,000 pages", "off"))
    + arrow(240, 154, 290, 186) + arrow(400, 154, 350, 186)
    + box(120, 194, 400, 84, "Up to 940,000 pages", "keyword OR topic", "bad") + arrow(320, 282, 320, 308)
    + two(316, 84, ("More than 20x", "wider, not narrower", "bad"), ("Fix", "separate ad groups", "full"))
    + note("Content types add up. Exclusions cut.", 440))
D["brand-exclusions"] = (470, head("Performance Max: ROAS 800%. Really?")
    + box(120, 66, 400, 78, "$1,000 cost, $8,000 value", "ROAS 800%") + arrow(240, 148, 165, 184) + arrow(400, 148, 475, 184)
    + two(192, 84, ("Brand searches", "$200 for $5,000", "off"), ("Everything else", "$800 for $3,000", "on")) + down(280, 304)
    + two(312, 88, ("Brand campaign", "takes these", "off"), ("ROAS 375%", "what PMax adds", "full", 30))
    + note("Exclude your brand to see the real number.", 440))
D["learning-phase"] = (470, head("Conversion cycle 5 days: when to judge?")
    + box(20, 66, 600, 64, "Day 0: you change the goal", k="off") + arrow(320, 134, 320, 160)
    + two(168, 84, ("Day 7", "Learning label gone", "on"), ("Day 10", "settled: 2 cycles", "on")) + down(256, 282)
    + box(20, 290, 600, 88, "Judge days 11 to 24", "2 weeks, longer than 2 cycles", "full")
    + note("The label goes before the results settle.", 420))
D["bid-landscape"] = (470, head("Raise the bid from $1.00 to $1.50?")
    + two(66, 84, ("Bid $1.00", "10 conv., $150", "off"), ("Bid $1.50", "12 conv., $270", "off")) + down(154, 178)
    + two(186, 84, ("$15", "per conversion", "on"), ("$22.50", "per conversion", "on")) + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 88, "+2 conv. for +$120", "$60 each extra conversion", "bad")
    + note("The average hides the price of the extra.", 440))
D["new-customer-acquisition"] = (470, head("Same $80 order, two buyers")
    + two(66, 84, ("Returning", "worth $80", "off"), ("New", "$80 + $40 extra", "on")) + down(154, 178)
    + two(186, 84, ("$80 value", "", "off"), ("$120 value", "", "on")) + down(274, 298)
    + two(306, 88, ("Up to $20", "at ROAS 400%", "off", 30), ("Up to $30", "at ROAS 400%", "full", 30))
    + note("Reports include the extra $40 as value.", 436))
D["bumper-ads"] = (470, head("$4,000 of bumper ads at $8 CPM")
    + box(120, 66, 400, 78, "$4,000 / $8 x 1,000", "target CPM") + arrow(320, 148, 320, 180)
    + box(120, 188, 400, 78, "500,000 impressions", "6 seconds each, no skip", "on") + arrow(320, 270, 320, 302)
    + two(310, 88, ("200,000", "people at 2.5 views", "full", 30), ("2 cents", "per person", "on", 30))
    + note("Bumpers buy reach, not clicks.", 436))
D["view-through-conversions"] = (470, head("Display campaign, $600: which number?")
    + two(66, 84, ("4 click conversions", "$150 each", "off"), ("20 view-through", "saw, did not click", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "24 conversions = $25 each", "if you count all of them", "bad") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 88, "Real cost: between $25 and $150", "a test with and without ads tells", "full")
    + note("View-through conversions are a hint, not proof.", 440))
D["text-ad"] = (470, head("Old text ad vs responsive search ad")
    + two(66, 84, ("Expanded text ad", "3 x 30 + 2 x 90", "off"), ("Responsive search ad", "15 x 30 + 4 x 90", "on")) + down(154, 178)
    + two(186, 84, ("270 characters", "one fixed ad", "off"), ("810 characters", "Google combines", "on")) + down(274, 298)
    + two(306, 88, ("No new ones", "since June 2022", "bad", 30), ("Every line", "must stand alone", "full", 30))
    + note("Today's text ad is a responsive search ad.", 436))
D["ad-rank"] = (470, head("Seven ads, one search (Google's example)")
    + box(20, 66, 600, 70, "Ad Rank: 80, 50, 30, 10, -10, -30, -35") + arrow(110, 140, 110, 172) + arrow(320, 140, 320, 172) + arrow(530, 140, 530, 172)
    + box(20, 180, 190, 96, "80, 50", "over 40: top", "full") + box(225, 180, 190, 96, "30, 10", "over 0: below", "on") + box(430, 180, 190, 96, "-10 to -35", "do not show", "bad")
    + arrow(320, 280, 320, 306) + box(120, 314, 400, 80, "4 of 7 show, 2 on top", "thresholds decide who shows")
    + note("Ad Rank is recalculated for every search.", 436))
D["ad-auction"] = (470, head("What does the top ad pay?")
    + box(20, 66, 600, 70, "Ad Rank: 80, 50, 30, 10, 5") + arrow(165, 140, 165, 172) + arrow(475, 140, 475, 172)
    + two(180, 84, ("Top: 80 and 50", "clear 40", "on"), ("Below: 30 and 10", "clear 8", "on")) + down(268, 292)
    + two(300, 92, ("80 pays", "just enough to beat 50", "full", 28), ("5 shows nowhere", "pays nothing", "off", 28))
    + note("You pay to beat the ad below, not your full bid.", 440))
D["search-themes"] = (470, head("Exact keyword vs search theme")
    + two(66, 84, ("Search campaign", "[trail running shoes]", "off"), ("Performance Max", "theme: trail running shoes", "off")) + down(154, 178)
    + two(186, 84, ("trail running shoes", "exact search", "on"), ("Similar search", "best shoes for trail running", "on")) + down(274, 298)
    + two(306, 88, ("Search wins", "exact match first", "full", 30), ("Either can win", "like phrase or broad", "on", 30))
    + note("Search themes add reach, they do not fence it.", 436))
D["ad-formats"] = (470, head("Two goals, four ad formats")
    + two(66, 78, ("Goal: sales", "people searching", "off"), ("Goal: awareness", "people who do not know you", "off")) + down(148, 172)
    + "".join(box(x, 180, 135, 96, a, b, "on") for x, a, b in [(20, "Search", "text ads"), (175, "Shopping", "product ads"), (330, "Video", "video ads"), (485, "Display", "image ads")])
    + arrow(320, 280, 320, 306) + box(120, 314, 400, 80, "Campaign type", "decides the format", "full")
    + note("Pick the goal first, the format follows.", 436))
D["creative-fatigue"] = (470, head("Refresh 10 assets without a restart")
    + box(120, 66, 400, 70, "10 assets, 2 are tired", k="bad") + arrow(320, 140, 320, 168)
    + box(120, 176, 400, 76, "Week 1: add 2 new", "12 assets", "on") + arrow(320, 256, 320, 284)
    + two(292, 92, ("Week 3: remove 2", "after 14 days", "on", 28), ("20% changed", "8 best kept running", "full", 28))
    + note("Add first, wait, then remove.", 436))
D["server-side-tagging"] = (470, head("One purchase, four vendors")
    + two(66, 84, ("Client-side", "browser sends 4", "off"), ("Server-side", "browser sends 1", "on")) + down(154, 178)
    + two(186, 84, ("4 requests", "from the shopper's browser", "bad"), ("Your server", "checks, cleans, sends 4", "on")) + down(274, 298)
    + two(306, 88, ("No control", "data goes straight out", "off", 28), ("Full control", "before data leaves", "full", 28))
    + note("Your server sits between the browser and vendors.", 436))
D["first-party-data"] = (470, head("One CRM connection, two uses")
    + box(120, 66, 400, 78, "CRM: 12,000 customers", "your own data, with consent") + arrow(320, 148, 320, 176)
    + box(120, 184, 400, 76, "Data Manager", "connect once", "on") + arrow(240, 264, 165, 296) + arrow(400, 264, 475, 296)
    + two(304, 88, ("Customer Match", "reach or exclude", "full", 28), ("Offline sales", "conversions after calls", "full", 28))
    + note("Collect, connect, use.", 436))
D["enhanced-cpc"] = (470, head("A $1.00 bid before and after March 2025")
    + box(120, 66, 400, 70, "Max CPC $1.00") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 84, ("ECPC (before)", "$1.30 likely / $0.70 weak", "off"), ("Now (Manual CPC)", "$1.00 for every click", "bad")) + down(272, 296)
    + box(120, 304, 400, 88, "Move to Smart Bidding", "Target CPA or Target ROAS", "full")
    + note("ECPC is gone from Search and Display.", 436))
D["asset-group"] = (470, head("One campaign, three website sections")
    + box(120, 66, 400, 70, "Performance Max campaign") + arrow(165, 140, 95, 172) + arrow(320, 140, 320, 172) + arrow(475, 140, 545, 172)
    + box(20, 180, 190, 96, "Running", "own assets", "on") + box(225, 180, 190, 96, "Hiking", "own assets", "on") + box(430, 180, 190, 96, "Kids", "own assets", "on")
    + arrow(320, 280, 320, 306) + box(120, 314, 400, 80, "15 headlines, 20 images, 5 videos", "per asset group", "full")
    + note("One theme per asset group.", 436))
D["active-view"] = (470, head("2,000 impressions, three buckets")
    + box(120, 66, 400, 70, "2,000 impressions") + arrow(165, 140, 95, 172) + arrow(320, 140, 320, 172) + arrow(475, 140, 545, 172)
    + box(20, 180, 190, 96, "1,200", "viewable", "on") + box(225, 180, 190, 96, "500", "non-viewable", "bad") + box(430, 180, 190, 96, "300", "non-measurable", "off")
    + arrow(320, 280, 320, 306) + box(120, 314, 400, 80, "1,200 / 1,700 = 70.6%", "viewable rate", "full")
    + note("Non-measurable is unknown, not unseen.", 436))
D["maximize-conversions"] = (470, head("$100 daily budget, before and after")
    + two(66, 84, ("Manual CPC", "spent $60", "off"), ("Maximize conversions", "spends toward $100", "on")) + down(154, 178)
    + two(186, 84, ("3 conversions", "$20 each", "off"), ("4 conversions", "$25 each", "on")) + down(274, 298)
    + box(120, 306, 400, 88, "More conversions, each dearer", "watch both numbers", "full")
    + note("It tries to spend the whole budget.", 436))
D["demographic-targeting"] = (470, head("Fitness studio for women")
    + two(66, 84, ("Exclude Unknown", "keep Female only", "bad"), ("Exclude Male", "keep Female + Unknown", "on")) + down(154, 178)
    + two(186, 84, ("Small audience", "many women lost", "bad"), ("Wider audience", "unidentified women stay", "on")) + down(274, 298)
    + box(120, 306, 400, 88, "Keep Unknown switched on", "Google selects it by default", "full")
    + note("Exclude the wrong group, keep the rest.", 436))
D["cookieless-tracking"] = (470, head("Consent rate 50% (Google's example)")
    + box(120, 66, 400, 70, "Half of visitors refuse cookies") + arrow(320, 140, 320, 168)
    + box(120, 176, 400, 76, "Conversions drop 12 of 62 = 19%", "not 50%: consenting users buy more", "bad") + arrow(320, 256, 320, 284)
    + box(120, 292, 400, 92, "Modeling: +18% conversion rate", "links ads to real conversions", "full")
    + note("Modeling estimates the link, not the sale.", 436))
D["ad-strength"] = (470, head("Keyword: trail running shoes")
    + two(66, 84, ("Before: Poor", "6 headlines, no keyword", "bad"), ("After: Excellent", "keyword in a headline", "on")) + down(154, 178)
    + two(186, 84, ("2 sitelinks", "too few", "bad"), ("15 + 4 assets", "and 6 sitelinks", "on")) + down(274, 298)
    + box(120, 306, 400, 88, "Feedback, not a ranking factor", "not in Ad Rank or Quality Score", "full")
    + note("Judge the ad by conversions, not the rating.", 436))
D["trueview-ads"] = (470, head("45-second ad, 10,000 impressions")
    + box(120, 66, 400, 70, "10,000 impressions") + arrow(165, 140, 95, 172) + arrow(320, 140, 320, 172) + arrow(475, 140, 545, 172)
    + box(20, 180, 190, 96, "7,000", "skip before 30 s", "off") + box(225, 180, 190, 96, "2,600", "watch 30 s", "on") + box(430, 180, 190, 96, "400", "click", "on")
    + arrow(320, 280, 320, 306) + box(120, 314, 400, 80, "3,000 views x $0.05 = $150", "you pay for views only", "full")
    + note("A skip before 30 seconds costs nothing.", 436))
D["target-impression-share"] = (470, head("Target: 65% on absolute top (Google)")
    + box(120, 66, 400, 70, "1,000 eligible searches") + arrow(320, 140, 320, 168)
    + box(120, 176, 400, 76, "Goal: about 650 first places", "Google sets CPC bids", "on") + arrow(240, 256, 165, 288) + arrow(400, 256, 475, 288)
    + two(296, 92, ("Max CPC fair", "goal reachable", "full", 28), ("Max CPC too low", "goal missed", "bad", 28))
    + note("It buys a place on the page, not a sale.", 436))
D["shared-budgets"] = (470, head("$100 a day, two campaigns (Google)")
    + box(120, 66, 400, 70, "Shared budget: $100") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 84, ("Campaign A", "spends only $40", "off"), ("Campaign B", "limited by budget", "bad")) + down(272, 296)
    + box(120, 304, 400, 88, "Leftover $10 moves to B", "total stays $100", "full")
    + note("One wallet for campaigns with one goal.", 436))
D["in-market-audiences"] = (470, head("Search campaign, segment on observation")
    + box(120, 66, 400, 70, "In-market: Running shoes") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 84, ("In the segment", "6% convert", "on"), ("Everyone else", "3% convert", "off")) + down(272, 296)
    + box(120, 304, 400, 88, "2x better: bid more or split it", "after 4 weeks of data", "full")
    + note("Observe first, then target.", 436))
D["conversion-window"] = (470, head("Click on March 1 (Google's example)")
    + box(120, 66, 400, 70, "March 1: window 30 days") + arrow(320, 140, 320, 168)
    + box(120, 176, 400, 76, "March 7: set to 10 days", "counts until March 10", "on") + arrow(320, 256, 320, 284)
    + two(292, 92, ("March 13 sale", "not counted back", "bad", 28), ("March 16: 20 days", "new sales to March 20", "full", 28))
    + note("A change never rewrites the past.", 436))
D["conversion-lift"] = (470, head("Lift study (Google's example)")
    + two(66, 84, ("Treatment", "sees ads: $20,000", "on"), ("Control", "no ads: $10,000", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Incremental revenue $10,000", "the difference", "on") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 88, "$10,000 / $5,000 spend = 200%", "incremental ROAS", "full")
    + note("With ads minus without ads.", 440))
D["consent-mode"] = (470, head("Visitor says no to cookies")
    + two(66, 84, ("Basic mode", "tags wait for choice", "off"), ("Advanced mode", "tags load at once", "on")) + down(154, 178)
    + two(186, 84, ("Nothing sent", "not even the refusal", "bad"), ("Cookieless pings", "no identifiers", "on")) + down(274, 298)
    + two(306, 88, ("General model", "for all advertisers", "off", 28), ("Your own model", "advertiser-specific", "full", 28))
    + note("Consent mode carries the choice, it is not a banner.", 436))
D["companion-banner"] = (470, head("Desktop YouTube watch page")
    + box(20, 66, 400, 230, "Video ad", "skippable, non-skippable, bumper", "off") + box(440, 66, 180, 80, "Banner", "300 x 60", "on")
    + arrow(530, 150, 530, 300) + box(440, 304, 180, 90, "Click = view", "to your site", "full")
    + box(20, 314, 400, 80, "Desktop only", "not mobile or TV", "bad")
    + note("Auto-build it from your channel banner.", 436))
D["audience-expansion"] = (470, head("Running shoe launch (Google's example)")
    + box(120, 66, 400, 70, "Custom + in-market segment") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 84, ("Audience expansion", "adds similar segments", "on"), ("Optimized targeting", "finds likely buyers", "on")) + down(272, 296)
    + two(304, 88, ("trainers sale", "Sporting Goods", "full", 26), ("Brand searchers", "from conversion data", "full", 26))
    + note("Expansion for reach, optimized for conversions.", 436))
D["affinity-audiences"] = (470, head("A new running watch")
    + two(66, 84, ("Affinity", "running enthusiasts", "on"), ("In-market", "shopping for watches", "on")) + down(154, 178)
    + two(186, 84, ("Love running", "not shopping now", "off"), ("Buying soon", "runners or not", "off")) + down(274, 298)
    + two(306, 88, ("Awareness", "build the brand", "full", 30), ("Demand", "catch the sale", "full", 30))
    + note("Who people are vs what they buy now.", 436))
D["ad-assets"] = (470, head("One Search ad, more to click")
    + box(120, 66, 400, 70, "Headlines + descriptions") + arrow(165, 140, 95, 172) + arrow(320, 140, 320, 172) + arrow(475, 140, 545, 172)
    + box(20, 180, 190, 96, "4 sitelinks", "Sale, Returns", "on") + box(225, 180, 190, 96, "3 images", "product photos", "on") + box(430, 180, 190, 96, "Callouts", "Free delivery", "on")
    + arrow(320, 280, 320, 306) + box(120, 314, 400, 80, "Free to add, clicks charged", "formerly extensions", "full")
    + note("Add 4 or more asset types.", 436))
D["smart-bidding-exploration"] = (470, head("Target ROAS 200% (Google's example)")
    + box(120, 66, 400, 70, "Tolerance 10%") + arrow(320, 140, 320, 168)
    + box(120, 176, 400, 76, "Effective target 180%", "room to bid higher", "on") + arrow(240, 256, 165, 288) + arrow(400, 256, 475, 288)
    + two(296, 92, ("New searches", "selective bids", "full", 28), ("Judge in 6+ weeks", "traffic diversity", "full", 28))
    + note("A little less ROAS for new kinds of searches.", 436))
D["modeled-conversions"] = (470, head("One browser hides the path (Google)")
    + two(66, 84, ("Browsers A and B", "click to sale visible", "on"), ("Browser C", "path hidden", "bad")) + down(154, 178)
    + box(120, 186, 400, 84, "Learn how A, B and C differ", "conversion rates by browser", "on") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 88, "Estimate C's conversions", "in the Conversions column", "full")
    + note("The link is estimated, the sale is real.", 440))
D["macro-conversions"] = (470, head("Online shop, one month")
    + box(120, 66, 400, 70, "Purchases 40: primary", k="full") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 84, ("Add-to-cart 600", "secondary", "off"), ("Sign-ups 300", "secondary", "off")) + down(272, 296)
    + box(120, 304, 400, 88, "All primary = 940 conversions", "bidding chases sign-ups", "bad")
    + note("Bid on the money action.", 436))
D["location-targeting"] = (470, head("Hotel in Spain (Google's example)")
    + two(66, 84, ("Target Spain only", "where the hotel is", "off"), ("Target England", "where guests live", "on")) + down(154, 178)
    + two(186, 84, ("Misses travellers", "planning from home", "bad"), ("English ads", "for English speakers", "on")) + down(274, 298)
    + box(120, 306, 400, 88, "Target customers, not office", "radius at least 1 km", "full")
    + note("Presence or Interest: Search best practice.", 436))
D["incremental-roas"] = (470, head("Lift study (Google's example)")
    + two(66, 84, ("With ads", "revenue $20,000", "on"), ("Without ads", "revenue $10,000", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Incremental revenue $10,000", "spend $5,000", "on") + arrow(240, 274, 165, 302) + arrow(400, 274, 475, 302)
    + two(310, 88, ("iROAS 200%", "$10,000 / $5,000", "full", 28), ("ROAS 400%", "if all $20,000 credited", "bad", 28))
    + note("Only the revenue the ads caused.", 440))
D["ad-customizers"] = (470, head("One ad template (Google's example)")
    + box(120, 66, 400, 70, "{Model} Stand Mixer, {Price}") + arrow(320, 140, 320, 168)
    + box(120, 176, 400, 76, "Search: prowhip 300", "keyword value wins", "on") + arrow(320, 256, 320, 284)
    + box(120, 292, 400, 100, "ProWhip 300 Stand Mixer", "5 quart tilt-head, $199", "full")
    + note("Order: keyword, ad group, campaign, account.", 436))
D["non-skippable-ads"] = (470, head("Non-skippable formats (Google)")
    + box(20, 66, 190, 110, "Bumper", "up to 6 sec", "on") + box(225, 66, 190, 110, "Standard", "7 to 15 sec", "on") + box(430, 66, 190, 110, "TV ad", "16 to 30 sec", "on")
    + arrow(115, 180, 250, 226) + arrow(320, 180, 320, 226) + arrow(525, 180, 390, 226)
    + box(120, 234, 400, 76, "No skip button", "full message", "off") + arrow(320, 314, 320, 336)
    + box(120, 344, 400, 66, "Pay per impression (Target CPM)", k="full")
    + note("Short spots, brand first.", 446))
D["budget-pacing"] = (470, head("$10 average daily budget (Google)")
    + two(66, 84, ("Quiet day", "spends less", "off"), ("Busy day", "up to $20 (2x)", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Spend moves between days", "more on busier days", "on") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 88, "Month: never over $304", "$10 x 30.4", "full")
    + note("Plan from the monthly amount.", 440))
D["assisted-conversions"] = (470, head("Path to a sale (Google's example)")
    + box(20, 66, 135, 90, "YouTube", "assist", "on") + box(170, 66, 135, 90, "Search", "assist", "off") + box(320, 66, 135, 90, "YouTube", "assist", "on") + box(470, 66, 150, 90, "YouTube", "last click", "full")
    + arrow(155, 111, 170, 111) + arrow(305, 111, 320, 111) + arrow(455, 111, 470, 111) + arrow(320, 160, 320, 196)
    + box(120, 204, 400, 84, "YouTube: 2 assists + 1 last click", "in the Assisted conversions report", "on") + arrow(320, 292, 320, 318)
    + box(120, 326, 400, 76, "Last click alone hides 2 touches", k="bad")
    + note("Credit the pass, not only the goal.", 440))
D["unique-reach"] = (470, head("7 days of a campaign (Google)")
    + two(66, 84, ("Impressions", "1,000 shown", "off"), ("Unique users", "200 people", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "1,000 / 200 = 5", "average frequency", "full") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 88, "Ranges up to 92 days", "not Search, Shopping, PMax", "off")
    + note("People, not impressions.", 440))
D["skippable-in-stream-ads"] = (470, head("45-second ad on CPV (made-up)")
    + box(20, 66, 190, 100, "Skip at 6 sec", "free", "off") + box(225, 66, 190, 100, "Watch 32 sec", "paid view", "on") + box(430, 66, 190, 100, "Click at 10 sec", "paid view", "on")
    + arrow(320, 170, 320, 206) + box(120, 214, 400, 80, "You pay for 2 views", "30 sec, full ad or click", "full")
    + arrow(320, 298, 320, 322) + box(120, 330, 400, 76, "Skip button after 5 seconds", k="bad")
    + note("Hook and brand in 5 seconds.", 446))
D["offline-conversion-imports"] = (470, head("B2B lead (made-up dates)")
    + box(120, 66, 400, 70, "March 1: click, GCLID saved") + arrow(240, 140, 165, 176) + arrow(400, 140, 475, 176)
    + two(184, 84, ("March 10", "qualified lead", "on"), ("May 20", "closed deal", "on")) + down(272, 296)
    + box(120, 304, 400, 88, "Both within 90 days: upload", "via Data Manager", "full")
    + note("Upload at least daily.", 436))
D["custom-segments"] = (470, head("Running shoe brand (Google's example)")
    + box(20, 66, 190, 96, "Keywords", "5K runs", "on") + box(225, 66, 190, 96, "URLs", "training sites", "on") + box(430, 66, 190, 96, "Apps", "Google Fit", "on")
    + arrow(115, 166, 250, 206) + arrow(320, 166, 320, 206) + arrow(525, 166, 390, 206)
    + box(120, 214, 400, 80, "Avid Marathon Runners", "your own segment", "full") + arrow(320, 298, 320, 322)
    + box(120, 330, 400, 76, "Instead of Sports Fans", "too broad", "off")
    + note("URLs describe people, not placements.", 446))
D["top-of-page-rate"] = (470, head("100 impressions (Google's example)")
    + two(66, 84, ("20 above organic", "any top position", "on"), ("10 as first ad", "very first position", "on")) + down(154, 178)
    + two(186, 84, ("Top rate 20%", "Impr. (Top) %", "full"), ("Abs. top rate 10%", "Impr. (Abs. Top) %", "full")) + down(274, 298)
    + box(120, 306, 400, 84, "Do not bid to the rate", "bid on top impression share", "bad")
    + note("Rates show where ads appeared.", 440))
D["audience-signals"] = (470, head("Performance Max with signals")
    + two(66, 84, ("Your data", "customer list", "on"), ("Custom segment", "real searches", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Google AI starts here", "learns faster", "full") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "Also reaches likely buyers", "outside the signals", "on")
    + note("A signal is a hint, not a fence.", 440))
D["ad-relevance"] = (470, head("Ring shop (Google's example)")
    + box(120, 66, 400, 84, "One mixed ad group", "engagement rings + wedding bands", "bad") + down(154, 178)
    + two(186, 84, ("Engagement rings", "own ad group", "on"), ("Wedding bands", "own ad group", "on")) + down(274, 298)
    + box(120, 306, 400, 84, "Each ad matches its searches", "better ad relevance", "full")
    + note("One theme per ad group.", 440))
D["video-action-campaigns"] = (470, head("Video action campaigns (Google)")
    + two(66, 84, ("April 2025", "no new VAC", "off"), ("July 2025", "auto upgrades start", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "April 2026", "final campaigns upgraded", "on") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "Now: Demand Gen", "YouTube, Discover, Gmail, Display", "full")
    + note("Build conversion video in Demand Gen.", 440))
D["search-partners"] = (470, head("Search campaign, partners on")
    + two(66, 84, ("Google Search", "Google's own sites", "on"), ("Search partners", "other sites, YouTube", "on")) + down(154, 178)
    + two(186, 84, ("In impression share", "Google Search only", "off"), ("Partner sites", "not named", "bad")) + down(274, 298)
    + box(120, 306, 400, 84, "Judge by network segment", "cost per conversion", "full")
    + note("On by default in Search campaigns.", 440))
D["portfolio-bid-strategy"] = (470, head("One portfolio (made-up numbers)")
    + box(20, 66, 190, 96, "Campaign A", "8 conversions", "on") + box(225, 66, 190, 96, "Campaign B", "8 conversions", "on") + box(430, 66, 190, 96, "Campaign C", "8 conversions", "on")
    + arrow(115, 166, 250, 206) + arrow(320, 166, 320, 206) + arrow(525, 166, 390, 206)
    + box(120, 214, 400, 80, "One Target CPA goal", "24 conversions of data", "full") + arrow(320, 298, 320, 322)
    + box(120, 330, 400, 76, "Not for Performance Max", k="bad")
    + note("Type cannot change after creation.", 446))
D["feed-rules"] = (470, head("Merchant Center attribute rules")
    + box(120, 66, 400, 84, "Primary data source", "shop feed as it is", "off") + arrow(320, 154, 320, 182)
    + box(120, 190, 400, 84, "Rules run in order", "Set to, Extract, Find & Replace", "on") + arrow(320, 278, 320, 306)
    + box(120, 314, 400, 84, "Clean product data", "meets Google spec", "full")
    + note("Draft, test, apply, reprocess.", 440))
D["conversion-value-rules"] = (470, head("Leads business (Google's example)")
    + two(66, 84, ("Every lead", "$5", "off"), ("California lead", "worth $10", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Rule: California x 2", "Multiply, 0.5 to 10", "on") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "Reports $10 for California", "value bidding favors them", "full")
    + note("Only one rule applies per conversion.", 440))
D["campaign-status"] = (470, head("Campaign statuses (Google)")
    + two(66, 84, ("Eligible", "can show ads", "full"), ("Eligible (limited)", "budget or bidding", "on")) + down(154, 178)
    + two(186, 84, ("Paused", "no ads, no cost", "off"), ("Not eligible", "nothing active", "off")) + down(274, 298)
    + box(120, 306, 400, 84, "Removed", "cannot be resumed", "bad")
    + note("Pause rather than remove.", 440))
D["ad-rotation"] = (470, head("Two ads in one ad group")
    + two(66, 84, ("Optimize", "better ad shows more", "full"), ("Do not optimize", "even auction entry", "off")) + down(154, 178)
    + two(186, 84, ("Smart Bidding", "always Optimize", "on"), ("Quality still counts", "impressions uneven", "bad")) + down(274, 298)
    + box(120, 306, 400, 84, "Google: Optimize for most", "Do not optimize: not advised", "on")
    + note("Even entry is not even serving.", 440))
D["seasonality-adjustments"] = (470, head("3-day sale (Google's example)")
    + two(66, 84, ("Normal days", "usual conversion rate", "off"), ("Sale days 1-3", "conversion rate +50%", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Adjustment: up to +50%", "for those 3 days only", "full") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "Day 4: back to normal", "no reverse adjustment", "on")
    + note("Best for events of 1 to 7 days.", 440))
D["data-exclusions"] = (470, head("Uploads broken (Google's example)")
    + two(66, 84, ("Broken: Oct 15-18", "uploads failed", "bad"), ("Conversion delay", "5 days", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Exclude clicks Oct 10-18", "9 days, not 4", "full") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "Smart Bidding skips them", "reports keep the data", "on")
    + note("Never remove an exclusion once applied.", 440))
D["remarketing-lists"] = (470, head("Airline (Google's example)")
    + box(120, 66, 400, 84, "Visits flight-deals.html", "rule: URL ends with it", "off") + arrow(320, 154, 320, 182)
    + box(120, 190, 400, 84, "Joins \"Flight deals\"", "membership 30 days", "on") + arrow(320, 278, 320, 306)
    + box(120, 314, 400, 84, "Sees flight deal ads", "a new visit resets 30 days", "full")
    + note("Needs 100 active users in 30 days.", 440))
D["placement-targeting"] = (470, head("Travel packages (Google's example)")
    + two(66, 84, ("Travel website", "added as placement", "on"), ("Other placement", "fewer conversions", "off")) + down(154, 178)
    + two(186, 84, ("Raise its bid", "more exposure", "full"), ("Lower its bid", "spend less there", "off")) + down(274, 298)
    + box(120, 306, 400, 84, "YouTube or Display only", "you still compete in the auction", "on")
    + note("YouTube: add at least 10 channels or videos.", 440))
D["marginal-cpa"] = (470, head("Made-up numbers")
    + two(66, 84, ("$1,000: 50 conv.", "average $20", "off"), ("$1,200: 55 conv.", "average $21.82", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Extra: $200 for 5 conv.", "$200 / 5", "on") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "Marginal CPA $40", "twice the old average", "bad")
    + note("Compare it with what a conversion is worth.", 440))
D["keyword-match-types"] = (470, head("Google's syntax")
    + box(120, 66, 400, 84, "Broad: tennis shoes", "related searches, most reach", "on") + arrow(320, 154, 320, 182)
    + box(120, 190, 400, 84, "Phrase: \"tennis shoes\"", "searches with its meaning", "on") + arrow(320, 278, 320, 306)
    + box(120, 314, 400, 84, "Exact: [red shoe]", "same meaning, most control", "full")
    + note("Broad includes phrase and exact searches.", 440))
D["engaged-view-conversions"] = (470, head("Skippable in-stream ad, no click")
    + two(66, 84, ("Watched 12 seconds", "bought 2 days later", "on"), ("Skipped at 6 seconds", "bought next day", "off")) + down(154, 178)
    + two(186, 84, ("10 seconds reached", "inside 3-day window", "full"), ("Under 10 seconds", "no engagement", "bad")) + down(274, 298)
    + two(306, 84, ("Counts as EVC", "Conversions column", "full"), ("Not an EVC", "", "off"))
    + note("In-feed and Shorts: 5 seconds.", 440))
D["cross-device-conversions"] = (470, head("Google's example")
    + two(66, 84, ("Ad click on mobile", "on the bus", "on"), ("Purchase on desktop", "later, at home", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Cross-device conversion", "observed or modeled", "full") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "By device: counted on mobile", "where the click happened", "on")
    + note("Also a different browser on one device.", 440))
D["close-variants"] = (470, head("Exact keywords (Google's examples)")
    + two(66, 84, ("[bathing suits]", "keyword", "off"), ("swimming suits", "synonym, matches", "on")) + down(154, 178)
    + two(186, 84, ("[daydream vr headset]", "keyword", "off"), ("daydream headset", "implied word, matches", "on")) + down(274, 298)
    + box(120, 306, 400, 84, "No way to opt out", "negatives do not match variants", "bad")
    + note("Every match type matches close variants.", 440))
D["primary-secondary-conversions"] = (470, head("Made-up month")
    + two(66, 84, ("40 purchases", "primary", "full"), ("200 sign-ups", "secondary", "off")) + down(154, 178)
    + two(186, 84, ("Conversions: 40", "Smart Bidding uses it", "full"), ("Not for bidding", "observe only", "off")) + down(274, 298)
    + box(120, 306, 400, 84, "All conversions: 240", "40 + 200", "on")
    + note("In a custom goal, secondary actions do bid.", 440))
D["maximize-clicks"] = (470, head("Made-up settings")
    + box(120, 66, 400, 84, "Max CPC bid limit $2.00", "caps the bids", "on") + down(154, 178)
    + two(186, 84, ("Desktop", "bid up to $2.00", "full"), ("Mobile +20%", "$2.00 x 1.2 = $2.40", "on")) + down(274, 298)
    + box(120, 306, 400, 84, "Goal: most clicks", "not conversions", "bad")
    + note("Adjustments apply on top of the limit.", 440))
D["asset-performance-rating"] = (470, head("Five headlines (made up)")
    + two(66, 84, ("2 rated Best", "add more like them", "full"), ("2 rated Good", "keep them", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "1 rated Low", "replace it", "bad") + arrow(320, 274, 320, 302)
    + box(120, 310, 400, 84, "New headline: Learning", "wait for data", "off")
    + note("Compare only within one asset type.", 440))
D["ad-eligibility"] = (470, head("New ad, policy review")
    + box(120, 66, 400, 84, "Under review", "most: one business day", "off") + arrow(320, 154, 320, 182)
    + two(190, 84, ("Eligible", "runs everywhere", "full"), ("Eligible (limited)", "runs, with limits", "on"))
    + box(120, 310, 400, 84, "Or Disapproved", "cannot run: fix or appeal", "bad")
    + note("Any edit restarts the review.", 440))
D["ab-testing"] = (470, head("Custom experiment (made up)")
    + box(120, 66, 400, 84, "Campaign: $100 a day", "Search", "off") + down(154, 178)
    + two(186, 84, ("Original: ~$50", "old bid strategy", "on"), ("Experiment: ~$50", "new bid strategy", "on")) + down(274, 298)
    + box(120, 306, 400, 84, "After 6 weeks: keep winner", "loser pauses", "full")
    + note("Change nothing while it runs.", 440))
D["cpm"] = (470, head("Display campaign (made up)")
    + two(66, 84, ("Cost: $1,500", "this month", "off"), ("250,000 impr.", "ad shown", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "$1,500 / 250,000 x 1,000", "cost / impressions x 1,000", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "CPM = $6", "per 1,000 impressions", "full")
    + note("vCPM: pay only for viewable impressions.", 440))
D["roi"] = (470, head("Google's example")
    + two(66, 84, ("Sales: $1,200", "6 sold at $200", "on"), ("Costs: $800", "$600 goods + $200 ads", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Profit: $400", "$1,200 - $800", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "ROI = $400 / $800 = 50%", "$1.50 back per $1", "full")
    + note("ROAS here would be 600%: it ignores goods.", 440))
D["impressions"] = (470, head("One ad (made up)")
    + box(120, 66, 400, 84, "2,000 impressions", "ad shown 2,000 times", "off") + down(154, 178)
    + two(186, 84, ("40 clicks", "CTR = 2%", "on"), ("Cost: $12", "CPM = $6", "on"))
    + two(306, 84, ("Shown", "counted as impression", "full"), ("Seen?", "viewable impr. separate", "bad"))
    + note("Shown is not the same as seen.", 440))
D["ppc"] = (470, head("Pay-per-click (made up)")
    + box(120, 66, 400, 84, "150 clicks", "max CPC $2.00", "off") + down(154, 178)
    + two(186, 84, ("Paid: $210", "actual CPC $1.40", "on"), ("Not $300", "max is a ceiling", "bad")) + down(274, 298)
    + box(120, 306, 400, 84, "6 sales: $35 each", "$210 / 6", "full")
    + note("You pay for clicks, not for showings.", 440))
D["search-engine-marketing"] = (470, head("Google's example")
    + box(120, 66, 400, 84, "Keyword: children face painting", "in your ad group", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Someone searches: face painting", "related to the keyword", "on") + down(274, 298)
    + two(306, 84, ("Google Search", "Ad label", "full"), ("Search partners", "on by default", "full"))
    + note("SEM is paid; SEO earns free results.", 440))
D["google-tag"] = (470, head("Shop with the Google tag")
    + box(120, 66, 400, 84, "Ad click lands on site", "Google tag reads it", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Google tag on every page", "keeps the click in cookies", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Event snippet: thank-you page", "purchase counted", "full")
    + note("Tag alone counts no conversions.", 440))
D["google-tag-manager"] = (470, head("GTM container (example)")
    + box(120, 66, 400, 84, "Container: one per site", "2 snippets installed once", "off") + down(154, 178)
    + two(186, 84, ("Tag", "Google Ads conversion", "on"), ("Trigger", "thank-you page viewed", "on")) + down(274, 298)
    + box(120, 306, 400, 84, "Trigger fires the tag", "conversion recorded", "full")
    + note("No developer edits the site.", 440))
D["google-business-profile"] = (470, head("Google's example: a bakery")
    + box(120, 66, 400, 84, "Business Profile: verified", "address, hours, phone", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Linked to Google Ads", "location assets on", "on") + down(274, 298)
    + two(306, 84, ("Distance + address", "in the ad", "full"), ("Call button", "on mobile", "full"))
    + note("Online-only businesses are not eligible.", 440))
D["keyword-research"] = (470, head("Google's example: shoes")
    + box(120, 66, 400, 84, "men's sports shoes", "start with a category", "off") + down(154, 178)
    + two(186, 84, ("men's sneakers", "customer words", "on"), ("men's tennis shoes", "customer words", "on")) + down(274, 298)
    + two(306, 84, ("Specific", "fewer, closer searches", "full"), ("General: shoes", "more, looser searches", "bad"))
    + note("Search like your customer, not your catalog.", 440))
D["youtube-ads"] = (470, head("Skippable ad, CPV (made up)")
    + box(120, 66, 400, 84, "20,000 impressions", "ad starts playing", "off") + down(154, 178)
    + two(186, 84, ("1,000 paid views", "30 s or a click", "on"), ("19,000 skipped", "before 30 s: free", "off")) + down(274, 298)
    + box(120, 306, 400, 84, "1,000 x $0.05 = $50", "average CPV $0.05", "full")
    + note("Six formats: in-stream to Masthead.", 440))
D["cpv"] = (470, head("Skippable ad, CPV (made up)")
    + box(120, 66, 400, 84, "2,500 paid views", "30 s watched or a click", "off") + down(154, 178)
    + two(186, 84, ("Cost: $125", "for those views", "on"), ("Skip at 20 s", "no click: not a view", "bad")) + arrow(165, 274, 165, 298)
    + box(20, 306, 290, 84, "CPV = $0.05", "$125 / 2,500", "full")
    + note("Bumpers and non-skippable ads earn no views.", 440))
D["watch-time"] = (470, head("One video ad (made up)")
    + two(66, 84, ("80,000 seconds", "watch time", "off"), ("10,000 impr.", "ad started", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "80,000 / 10,000", "seconds / impressions", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "8 s per impression", "Avg. watch time/impr.", "full")
    + note("A skip at 20 s still adds 20 seconds.", 440))
D["manager-account"] = (470, head("Agency with a manager account")
    + box(120, 66, 400, 84, "Manager account (MCC)", "one sign-in", "full") + down(154, 178)
    + two(186, 84, ("Client A", "linked", "on"), ("Client B", "linked", "on")) + down(274, 298)
    + two(306, 84, ("Own data, own login", "can unlink anytime", "off"), ("Own data, own login", "can unlink anytime", "off"))
    + note("Clients do not see each other.", 440))
D["google-ads-editor"] = (470, head("Rename a product in 40 ad groups")
    + box(120, 66, 400, 84, "1. Download the account", "to your computer", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "2. Search and replace", "40 ad groups, offline", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "3. Review, then post", "changes go live", "full")
    + note("Download recent changes before editing.", 440))
D["gtin"] = (470, head("One shirt, three colors")
    + box(120, 66, 400, 84, "Shirt: blue, red, green", "3 variants", "off") + down(154, 178)
    + two(186, 84, ("3 GTINs", "one per variant", "full"), ("1 GTIN for all", "wrong", "bad"))
    + box(120, 306, 400, 84, "Store brand, no GTIN", "submit none, never invent", "on")
    + note("UPC 12 digits, EAN 13, ITF-14 14.", 440))
D["serp"] = (470, head("A Google results page")
    + box(120, 66, 400, 84, "Ads: Ad or Sponsored", "above results", "on")
    + two(166, 84, ("Text results", "title, snippet, site", "off"), ("Rich results", "stars, extras", "off"))
    + two(266, 84, ("Image results", "visual queries", "off"), ("Video results", "visual queries", "off"))
    + box(120, 366, 400, 50, "Ads can also show below", "", "on", 22)
    + note("Layout changes by device and country.", 450))
D["keyword-planner"] = (470, head("Keyword Planner: two modes")
    + two(66, 84, ("Discover new keywords", "from words or a site", "off"), ("Get volume, forecasts", "for your list", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Save keywords to a plan", "ideas + monthly searches", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Forecast for your budget", "last 7 to 10 days", "full")
    + note("Very low-volume keywords show no data.", 440))
D["google-ads-transparency-center"] = (470, head("Research a competitor")
    + box(120, 66, 400, 84, "Search: competitor.com", "by name or website", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Filter: region and date", "for example last 30 days", "on") + down(274, 298)
    + two(306, 84, ("Their ads", "Search, YouTube, Display", "full"), ("Who pays", "verified or unverified", "full"))
    + note("No spend or results are shown.", 440))
D["customer-acquisition-cost"] = (470, head("One campaign (made up)")
    + box(120, 66, 400, 84, "Spend $3,000: 100 orders", "60 new + 40 repeat", "off") + down(154, 178)
    + two(186, 84, ("CAC = $40", "$2,400 / 60 new", "full"), ("CPA = $30", "$3,000 / 100 orders", "on"))
    + box(120, 306, 400, 84, "New: no purchase in 540 days", "Google auto-detection", "off")
    + note("CPA hides what a new customer costs.", 440))
D["deep-linking"] = (470, head("Ad click on an App Link")
    + box(120, 66, 400, 84, "Ad: example.com/product_1234", "App Link", "off") + down(154, 178)
    + two(186, 84, ("Has the app", "opens product in app", "full"), ("No app", "same page on website", "on"))
    + box(120, 306, 400, 84, "No redirects", "Google Ads does not support them", "bad")
    + note("Google: 2.8x conversion rate in app vs mobile web.", 440))
D["google-ad-grants"] = (470, head("Ad Grants for a nonprofit")
    + box(120, 66, 400, 84, "Google for Nonprofits", "approved account first", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Up to $329 a day", "in-kind Search budget", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Up to $10,000 a month", "text ads on Google Search", "full")
    + note("Do not create your own Ads account.", 440))
D["price-competitiveness"] = (470, head("One product, same GTIN (made up)")
    + two(66, 84, ("Your price: $55", "what shoppers see", "off"), ("Benchmark: $50", "other sellers, same GTIN", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Price gap = +10%", "($55 - $50) / $50", "full")
    + box(120, 306, 400, 84, "Decide on margin", "not on the gap alone", "on")
    + note("No valid GTIN = no benchmark.", 440))
D["engagement-rate"] = (470, head("In-stream ad (made up)")
    + two(66, 84, ("400 engagements", "10 s watched or click", "off"), ("20,000 impr.", "times shown", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "400 / 20,000", "engagements / impressions", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Engagement rate = 2%", "compare within one format", "full")
    + note("GA4 engagement rate is a different metric.", 440))
D["store-sales"] = (470, head("Store sales value (made up)")
    + box(120, 66, 400, 84, "Ad clicks + store visits", "+ surveys, optional uploads", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "1,200 store sales", "modeled estimate", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "$72,000 value", "1,200 x $60 default value", "full")
    + note("Needs ~300,000 store visits in 90 days.", 440))
D["tracking-template"] = (470, head("One phone click (made up)")
    + two(66, 84, ("Final URL", "example.com/shoes", "off"), ("Template", "{lpurl}?device={device}", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Click from a phone", "Google fills in device = m", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "example.com/shoes?device=m", "landing page URL", "full")
    + note("No {lpurl} = broken landing page.", 440))
D["call-tracking"] = (470, head("Calls from ads (made up)")
    + box(120, 66, 400, 84, "40 calls via forwarding number", "minimum length 60 s", "off") + down(154, 178)
    + two(186, 84, ("25 calls 60 s+", "conversions", "full"), ("15 short calls", "reported, not counted", "bad"))
    + box(120, 306, 400, 84, "Call goes to your number", "Google records time and length", "on")
    + note("Mobile number clicks count clicks only.", 440))
D["insights-page"] = (470, head("Google Ads Insights page")
    + two(66, 84, ("Search trends", "rising demand", "off"), ("Demand forecasts", "upcoming demand", "off"))
    + two(186, 84, ("Budget pacing", "projected spend", "off"), ("Diagnostics", "why not serving", "off"))
    + two(306, 84, ("Performance", "what changed and why", "on"), ("Audiences", "who converts", "on"))
    + note("Updates daily, last 7 or 28 days.", 440))
D["google-tag-gateway"] = (470, head("Google tag gateway")
    + box(120, 66, 400, 84, "Browser loads the tag", "from your own domain", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Events go to your domain", "CDN or load balancer", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Forwarded to Google", "Ads and Analytics", "full")
    + note("Guided setup: re-tag every page.", 440))
D["google-display-network"] = (470, head("One Display campaign")
    + box(120, 66, 400, 84, "Responsive display ad", "your images, headlines, logos", "on") + down(154, 178)
    + two(186, 84, ("Websites and apps", "35 million", "off"), ("YouTube and Gmail", "Google properties", "off"))
    + box(120, 306, 400, 84, "Optimized targeting", "on by default", "full")
    + note("People browse here; they do not search.", 440))
D["maximize-conversion-value"] = (470, head("$200 a day, two outcomes (made up)")
    + two(66, 84, ("10 orders x $40", "= $400 value", "off"), ("6 orders x $90", "= $540 value", "on")) + down(154, 178)
    + two(186, 84, ("Max conversions", "picks more orders", "off"), ("Max conv. value", "picks more value", "full"))
    + box(120, 306, 400, 84, "Needs real values", "tries to spend full budget", "bad")
    + note("Add a target ROAS for a return floor.", 440))
D["travel-ads"] = (470, head("Travel ads for a hotel")
    + box(120, 66, 400, 84, "Hotel Center", "hotels, prices, landing pages", "off") + down(154, 178)
    + two(186, 84, ("Booking links", "ready to book", "full"), ("Travel Promotion Ads", "city searches", "on"))
    + box(120, 306, 400, 84, "From Q4 2026", "Search campaigns for Travel", "off")
    + note("Shows on Google Search and Maps.", 440))
D["audience-segments"] = (470, head("Audience segment types")
    + two(66, 84, ("Affinity", "interests, habits", "off"), ("In-market", "buying intent", "off"))
    + two(186, 84, ("Life events", "milestones", "off"), ("Demographics", "long-term facts", "off"))
    + two(306, 84, ("Custom", "your keywords, URLs", "on"), ("Your data", "past visitors, customers", "full"))
    + note("Search: no custom or life events.", 440))
D["cost-per-acquisition"] = (470, head("CPA (made up)")
    + two(66, 84, ("Cost: $1,200", "one campaign", "off"), ("40 purchases", "counted actions", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "CPA = $30", "$1,200 / 40", "full")
    + box(120, 306, 400, 84, "+ 60 sign-ups counted", "CPA drops to $12, hides sale cost", "bad")
    + note("Count only actions that matter.", 440))
D["store-visits"] = (470, head("Store visits (made up)")
    + box(120, 66, 400, 84, "Ad click or view", "location assets on", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "500 modeled store visits", "aggregated, extrapolated", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Cost per visit = $4", "$2,000 / 500", "full")
    + note("Click window: 30 days default, 7 for bidding.", 440))
D["product-ratings"] = (470, head("Product ratings (made up)")
    + box(120, 66, 400, 84, "47 reviews, 3 products", "below 50", "bad") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "+3 reviews = 50", "eligible", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Stars on Shopping ads", "matched by GTIN", "full")
    + note("Upload all reviews at least monthly.", 440))
D["ad-group"] = (470, head("Account structure (made up)")
    + box(120, 66, 400, 84, "Campaign: Cameras", "budget, locations", "off") + down(154, 178)
    + two(186, 84, ("Ad group", "Digital cameras", "on"), ("Ad group", "Compact cameras", "on")) + down(274, 298)
    + two(306, 84, ("Keywords + 3 ads", "one theme", "full"), ("Keywords + 3 ads", "one theme", "full"))
    + note("Budgets live at campaign level.", 440))
D["lead-form-assets"] = (470, head("Lead form in a Search ad")
    + box(120, 66, 400, 84, "Search or Performance Max", "one form per campaign", "off") + down(154, 178)
    + two(186, 84, ("Extension or button", "general rules", "on"), ("Whole ad (creative)", "spend + verification", "full"))
    + box(120, 306, 400, 84, "$1,800 / 120 leads = $15", "made-up cost per lead", "off")
    + note("Privacy policy URL is required.", 440))
D["performance-planner"] = (470, head("Budget plan (made up)")
    + two(66, 84, ("Existing: $3,000", "110 conversions", "off"), ("Planned: $4,000", "130 conversions", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Diff: +20 conversions", "for +$1,000", "full") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "$50 per extra conversion", "$1,000 / 20", "bad")
    + note("Forecast from the last 7 to 10 days.", 440))
D["location-assets"] = (470, head("Location assets: two types")
    + two(66, 84, ("Your own stores", "Business Profile, Maps", "off"), ("Affiliate stores", "retail chains", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Address, distance, map", "Call button on mobile", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Store visit conversions", "possible when eligible", "full")
    + note("One type per account.", 440))
D["price-assets"] = (470, head("Search ad with price assets (made up)")
    + box(120, 66, 400, 84, "Text ad: cleaning service", "price cards below", "off") + down(154, 178)
    + two(186, 84, ("Standard clean", "$90", "on"), ("Deep clean", "$180", "on"))
    + box(120, 306, 400, 84, "Each card opens its page", "up to 8 cards", "full")
    + note("Edit prices without losing statistics.", 440))
D["brand-safety"] = (470, head("Content suitability")
    + box(120, 66, 400, 84, "Google policies", "unsafe content never monetized", "off") + down(154, 178)
    + two(186, 84, ("Moderate inventory", "most available content", "full"), ("Limited inventory", "strict, less reach", "on")) + down(274, 298)
    + box(120, 306, 400, 84, "A few exclusions", "themes, keywords, placements", "off")
    + note("10+ excluded topics: CPMs 40%+ higher.", 440))
D["youtube-shorts-ads"] = (470, head("A YouTube Shorts ad")
    + box(120, 66, 400, 84, "Vertical 9:16, sound on", "under 60 seconds", "full") + down(154, 178)
    + two(186, 84, ("CTA after 3 s", "PMax, App, Demand Gen", "on"), ("CTA after 10 s", "Video view, Video reach", "on"))
    + box(120, 306, 400, 84, "TrueView view", "CTA, Like, Comment or Share click", "off")
    + note("Lead forms do not work on Shorts.", 440))
D["image-assets"] = (470, head("Image assets in Search")
    + two(66, 84, ("Square 1:1", "required", "full"), ("Landscape 1.91:1", "recommended", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "4+ images per ad group", "up to 20 per campaign", "off") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Image click = headline CPC", "same price", "off")
    + note("No text, logos or overlays on images.", 440))
D["brand-lift"] = (470, head("Brand Lift (made up)")
    + two(66, 84, ("Baseline: 30%", "did not see the ad", "off"), ("Exposed: 36%", "saw the ad", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Absolute lift: 6 points", "36% - 30%", "full") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Cost per lifted user: $3", "$12,000 / 4,000", "off")
    + note("Judge by cost per lifted user.", 440))
D["daily-budget"] = (470, head("Average daily budget (Google's example)")
    + box(120, 66, 400, 84, "Average daily budget: $10", "what you set", "off") + down(154, 178)
    + two(186, 84, ("Daily limit: $20", "budget x 2", "on"), ("Monthly limit: $304", "budget x 30.4", "full"))
    + box(120, 306, 400, 84, "Monthly / 30.4 = daily", "$304 / 30.4 = $10", "off")
    + note("Billed cost never exceeds the limits.", 440))
D["search-network"] = (470, head("Google Search Network")
    + box(120, 66, 400, 84, "Your keywords", "match a search", "off") + down(154, 178)
    + two(186, 84, ("Google search sites", "Search, Images, Maps, Shopping", "full"), ("Search partners", "on by default", "on"))
    + box(120, 306, 400, 84, "Google Search only?", "uncheck search partners", "off")
    + note("Part of the wider Google Network.", 440))
D["change-history"] = (470, head("Change history")
    + box(120, 66, 400, 84, "A change", "budget, bid, keyword, ad", "off") + arrow(320, 154, 320, 178)
    + two(186, 84, ("Who and when", "email, system or tool", "on"), ("Next to results", "clicks, cost, conversions", "on"))
    + box(120, 306, 400, 84, "Undo", "most changes within 30 days", "full")
    + note("History kept for 2 years.", 440))
D["google-ads-billing"] = (470, head("Postpay threshold (Google's example)")
    + box(120, 66, 400, 84, "Costs reach $50", "October 5", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Card charged, threshold $200", "raised without email", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Reached again: threshold $350", "plus a charge on the 1st", "full")
    + note("The threshold sets when you pay, not how much.", 440))
D["invalid-clicks"] = (470, head("Invalid clicks (made up)")
    + box(120, 66, 400, 84, "1,050 clicks", "all clicks on your ads", "off") + down(154, 178)
    + two(186, 84, ("50 invalid", "filtered, not charged", "bad"), ("1,000 valid", "you pay for these", "full"))
    + box(120, 306, 400, 84, "Found after billing?", "credit next cycle", "on")
    + note("Investigations cover the last 60 days.", 440))
D["all-conversions"] = (470, head("All conversions (made up)")
    + two(66, 84, ("80 purchases", "primary", "full"), ("220 sign-ups", "secondary", "off")) + down(154, 178)
    + box(120, 186, 400, 84, "Conversions: 80", "used for bidding", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "All conversions: 300", "80 + 220, watch only", "off")
    + note("Bid on Conversions, read All conversions.", 440))
D["language-targeting"] = (470, head("Language targeting from September 2026")
    + box(120, 66, 400, 84, "Language the person understands", "searches, settings, history", "off") + down(154, 178)
    + two(186, 84, ("Search ads", "match by ad language", "full"), ("YouTube, Display, Gmail", "campaign setting applies", "on"))
    + box(120, 306, 400, 84, "Shopping in Performance Max", "not affected", "off")
    + note("On Search, the ad language is the targeting.", 440))
D["responsive-display-ads"] = (470, head("Responsive display ads")
    + box(120, 66, 400, 84, "Your assets", "images, headlines, logos, text", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Google AI combines them", "best mix for each slot", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Ads for sites, apps, YouTube, Gmail", "any size", "full")
    + note("Up to 15 images per aspect ratio.", 440))
D["promotion-assets"] = (470, head("Promotion assets (made up)")
    + box(120, 66, 400, 84, "Occasion: Black Friday", "Oct 15 to Dec 15", "off") + down(154, 178)
    + two(186, 84, ("20% off", "item $150", "on"), ("Pays $120", "$30 off", "full"))
    + box(120, 306, 400, 84, "Not edited for 6 months?", "it stops serving", "bad")
    + note("A click costs the same as a headline click.", 440))
D["google-ads-scripts"] = (470, head("Google Ads scripts")
    + box(120, 66, 400, 84, "JavaScript in your account", "Tools > Bulk actions > Scripts", "off") + down(154, 178)
    + two(186, 84, ("Preview", "see changes first", "on"), ("Run or schedule", "hourly to monthly", "full"))
    + box(120, 306, 400, 84, "Max 30 minutes per run", "changes cannot be undone", "bad")
    + note("Always preview before you run.", 440))
D["campaign-types"] = (470, head("Google Ads campaign types")
    + box(120, 66, 400, 84, "Performance Max", "all channels in one campaign", "full")
    + two(186, 84, ("Search", "text ads on results", "on"), ("Shopping", "product listings", "on"))
    + two(306, 84, ("Video", "YouTube", "off"), ("App and Display", "Display to Demand Gen", "off"))
    + note("Choose by goal, not by format.", 440))
D["structured-snippets"] = (470, head("Structured snippets")
    + two(66, 84, ("Header", "fixed list, e.g. Brands", "on"), ("3+ values", "Nest, Nexus, Chromebook", "on")) + down(154, 178)
    + box(120, 186, 400, 84, "Shown under the Search ad", "not clickable", "full") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Header and values mismatch", "top reason for disapproval", "bad")
    + note("Up to 2 headers on computers, 1 on mobile.", 440))
D["ad-preview-and-diagnosis"] = (470, head("Ad Preview and Diagnosis")
    + box(120, 66, 400, 84, "Enter a search term", "set location and device", "off") + down(154, 178)
    + two(186, 84, ("Ad shows", "see the preview", "full"), ("Ad not showing", "read the diagnosis", "bad"))
    + box(120, 306, 400, 84, "No impressions added", "unlike searching Google", "on")
    + note("Tools > Troubleshooting.", 440))
D["dynamic-keyword-insertion"] = (470, head("Keyword insertion (Google's example)")
    + box(120, 66, 400, 84, "Buy {KeyWord:Chocolate}", "headline code", "off") + down(154, 178)
    + two(186, 84, ("Keyword fits", "Buy Dark Chocolate", "full"), ("Too long", "Buy Chocolate", "on"))
    + box(120, 306, 400, 84, "Inserts the keyword", "not the search term", "off")
    + note("Default text shows when the keyword does not fit.", 440))
D["manual-cpc"] = (470, head("Manual CPC (Google's example)")
    + box(120, 66, 400, 84, "Max CPC: $0.25", "you set it", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "500 views, 23 clicks", "pay only for clicks", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "At most $5.75", "23 x $0.25, often less", "full")
    + note("You pay the actual CPC, not the max.", 440))
D["google-ads-policies"] = (470, head("Google Ads policies")
    + two(66, 84, ("Prohibited content", "cannot advertise", "bad"), ("Prohibited practices", "cannot do", "bad"))
    + two(186, 84, ("Restricted content", "allowed with limits", "on"), ("Editorial and technical", "quality standards", "off"))
    + box(120, 306, 400, 84, "Violation: ad disapproved", "fix or appeal", "full")
    + note("Egregious violations: suspension without warning.", 440))
D["free-listings"] = (470, head("Free listings")
    + box(120, 66, 400, 84, "Product data in Merchant Center", "file, XML or API", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Free listings on by default", "permission, not a guarantee", "on")
    + two(306, 84, ("Search, Shopping tab", "Maps, Images, Lens", "full"), ("YouTube, Gemini", "no cost per click", "full"))
    + note("Paid Shopping ads can run alongside.", 440))
D["call-assets"] = (470, head("Call assets (Google's example)")
    + box(120, 66, 400, 84, "Search: Chicago pizza", "on a phone", "off") + down(154, 178)
    + two(186, 84, ("Tap call button", "ordering line", "full"), ("Click the ad", "read the menu", "on"))
    + box(120, 306, 400, 84, "Call click = headline click", "standard CPC", "off")
    + note("Call-only ads end in February 2027.", 440))
D["callout-assets"] = (470, head("Callout assets (Google's examples)")
    + two(66, 84, ("Account level", "24/7 phone support", "off"), ("Ad group level", "free gift wrapping", "on"))
    + box(120, 186, 400, 84, "Ad group level wins", "campaign callouts not eligible", "full")
    + box(120, 306, 400, 84, "25 characters each", "up to 10 shown", "off")
    + note("Free to add; ad clicks are charged as usual.", 440))
D["advertiser-verification"] = (470, head("Advertiser verification")
    + box(120, 66, 400, 84, "Account selected", "notice with a deadline", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Complete the tasks", "questions, documents", "on") + down(274, 298)
    + two(306, 84, ("Verified", "name in ad disclosure", "full"), ("Missed deadline", "ads restricted or paused", "bad"))
    + note("Status can take up to 5 business days.", 440))
D["view-rate"] = (470, head("View rate (made up)")
    + box(120, 66, 400, 84, "1,000 impressions", "video ad started", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "120 views", "30 seconds, end or a click", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "12% view rate", "120 / 1,000", "full")
    + note("Google: about 10-15% is average for in-stream.", 440))
D["product-feed"] = (470, head("Product feed (data source)")
    + two(66, 84, ("Text or XML file", "one line = one item", "off"), ("API", "sent by code", "off"))
    + box(120, 186, 400, 84, "Merchant Center", "checks required attributes", "on")
    + two(306, 84, ("Shopping ads", "paid", "full"), ("Free listings", "no cost", "full"))
    + note("Missing required attributes: product cannot serve.", 440))
D["display-url"] = (470, head("Display URL (made up)")
    + box(120, 66, 400, 84, "example.com/Shoes/Running", "what people see", "on") + down(154, 178)
    + two(186, 84, ("Domain", "must match final URL", "full"), ("Path fields", "up to 15 characters", "off"))
    + box(120, 306, 400, 84, "Domain mismatch", "ad disapproved", "bad")
    + note("The final URL is where people land.", 440))
D["automated-rules"] = (470, head("Automated rules")
    + box(120, 66, 400, 84, "Condition", "ad falls off page one", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Action", "raise bid, change budget, email", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Frequency", "one time, daily or weekly", "full")
    + note("Two rules on the same items both run.", 440))
D["smart-campaigns"] = (470, head("Smart campaigns")
    + box(120, 66, 400, 84, "Ad, keyword themes, budget", "set up by you", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Search, Maps, YouTube, Display", "shown automatically", "on")
    + box(120, 306, 400, 84, "Upgraded to Performance Max", "new campaigns go there", "full")
    + note("Existing Smart campaigns can still be managed.", 440))
D["ad-scheduling"] = (470, head("Ad scheduling (made up)")
    + box(120, 66, 400, 84, "Daily budget: $50", "weekends turned off", "off") + down(154, 178)
    + two(186, 84, ("Per month", "up to $1,520", "on"), ("Per day", "never over $100", "on"))
    + box(120, 306, 400, 84, "Ads only on chosen days", "bids adjustable by hour", "full")
    + note("Since June 1, 2026: 30.4x daily budget a month.", 440))
D["call-ads"] = (470, head("Call ads: the end")
    + box(120, 66, 400, 84, "February 2026", "no new call ads", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "February 2027", "existing call ads stop showing", "bad") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Call assets in RSAs", "Google's recommended move", "full")
    + note("Call ads show only on devices that can call.", 440))
D["target-cpm"] = (470, head("Target CPM (made up)")
    + box(120, 66, 400, 84, "tCPM: $8", "average per 1,000 impressions", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "500,000 impressions", "optimized for unique users", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "About $4,000", "average CPM at or below $8", "full")
    + note("Single impressions can cost more or less.", 440))
D["dynamic-remarketing"] = (470, head("Dynamic remarketing")
    + two(66, 84, ("Visitor views products", "tag records item IDs", "off"), ("Product feed", "ID, price, image", "off"))
    + box(120, 186, 400, 84, "Google picks the mix", "popularity and what they viewed", "on")
    + box(120, 306, 400, 84, "Ad shows those products", "abandoned cart items first", "full")
    + note("Remarketing is now called \"your data\".", 440))
D["reach-planner"] = (470, head("Reach Planner")
    + box(120, 66, 400, 84, "Budget, audience, formats", "your media plan", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Forecast", "reach, frequency, views, conversions", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "YouTube Media Planner", "new name in early 2027", "full")
    + note("Data updated weekly.", 440))
D["conversion-goals"] = (470, head("Conversion goals")
    + two(66, 84, ("Online purchase", "conversion action", "off"), ("App purchase", "conversion action", "off"))
    + box(120, 186, 400, 84, "Purchase goal", "actions grouped by category", "on")
    + two(306, 84, ("Account-default", "all campaigns", "full"), ("Campaign-specific", "chosen campaigns", "full"))
    + note("Bidding optimizes toward the chosen goals.", 440))
D["final-url"] = (470, head("Final URL (made up)")
    + box(120, 66, 400, 84, "Ad shows example.com/Shoes", "display URL", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "example.com/running-shoes", "final URL: where the click lands", "on")
    + two(306, 84, ("Same domain", "approved", "full"), ("Other domain", "Destination mismatch", "bad"))
    + note("Tracking goes in the template or suffix.", 440))
D["optimization-score"] = (470, head("Optimization score")
    + box(120, 66, 400, 84, "Stats, settings, status", "plus recommendations", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "0-100% estimate", "100% = full potential", "on")
    + two(306, 84, ("Apply", "score changes", "full"), ("Dismiss", "score changes too", "full"))
    + note("An estimate of setup, not a result.", 440))
D["app-campaigns"] = (470, head("App campaigns")
    + box(120, 66, 400, 84, "Text, bid, budget, assets", "plus your store listing", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "Google tests combinations", "serves the best ads", "on")
    + two(306, 84, ("Search, Google Play", "installs and actions", "full"), ("YouTube, Discover", "and Display", "full"))
    + note("Types: installs, engagement, pre-registration.", 440))
D["sitelinks"] = (470, head("Sitelink assets")
    + box(120, 66, 400, 84, "Ad plus extra links", "25 characters each", "off") + down(154, 178)
    + two(186, 84, ("Headline click", "standard CPC", "on"), ("Sitelink click", "same cost", "on"))
    + box(120, 306, 400, 84, "Max 2 charged clicks", "per ad impression", "full")
    + note("Free to add in Search and Performance Max.", 440))
D["headlines"] = (470, head("Headlines in a responsive search ad")
    + box(120, 66, 400, 84, "You enter 3 to 15", "up to 30 characters each", "off") + down(154, 178)
    + box(120, 186, 400, 84, "Google tests combinations", "matched to each search", "on") + down(274, 298)
    + box(120, 306, 400, 84, "Up to 3 show at a time", "pinned to 1 or 2: always shown", "full")
    + note("Unused headlines can also show as links.", 440))
D["auto-tagging"] = (470, head("Auto-tagging (Google's example)")
    + box(120, 66, 400, 84, "Click on an ad", "for www.example.com", "off") + arrow(320, 154, 320, 178)
    + box(120, 186, 400, 84, "example.com/?gclid=123xyz", "GCLID added to the URL", "on") + arrow(320, 274, 320, 298)
    + box(120, 306, 400, 84, "Click tied to conversion", "Ads and Analytics", "full")
    + note("On by default for new accounts.", 440))
D["targeting-vs-observation"] = (470, head("Targeting vs Observation")
    + box(120, 66, 400, 84, "Audience added", "for example in-market", "off") + down(154, 178)
    + two(186, 84, ("Targeting", "only that audience sees ads", "on"), ("Observation", "everyone still sees ads", "full"))
    + two(306, 84, ("Use for", "Display", "off"), ("Use for", "all Search campaigns", "off"))
    + note("Both allow custom bids on the audience.", 440))
D["audience-manager"] = (470, head("Audience manager")
    + box(120, 66, 400, 84, "Tools > Shared library", "Audience manager", "off") + down(154, 178)
    + two(186, 84, ("Your data segments", "former remarketing", "on"), ("Custom, combined", "segments you define", "on"))
    + box(120, 306, 400, 84, "Your data insights", "who is in your segments", "full")
    + note("Segments can be reused across campaigns.", 440))
D["merchant-promotions"] = (470, head("Merchant Center promotions")
    + two(66, 84, ("Promotions data source", "title max 60 characters", "off"), ("Product data source", "promotion ID mapped", "off"))
    + box(120, 186, 400, 84, "Google reviews it", "policies and editorial rules", "on")
    + two(306, 84, ("Shopping ads", "offer on product", "full"), ("Free listings", "offer on product", "full"))
    + note("Example title: Free mug with purchase.", 440))
SHARE = {  # slug: (question, main line, example)
    "roas": ("What is ROAS?", "ROAS = conversion value / ad cost", "Example: $4,000 / $1,000 = 400%"),
    "target-roas": ("What is Target ROAS?", "Target ROAS = conversion value / ad cost", "Example: $5 of sales per $1 of ads = 500%"),
    "target-cpa": ("What is Target CPA?", "CPA = ad cost / conversions", "Example: $2,000 / 40 orders = $50"),
    "smart-bidding": ("What is Smart Bidding?", "A new bid for every single auction", "You set the goal, Google sets the bid"),
    "bid-strategy": ("What is a bid strategy?", "You set the goal, Google sets the bid", "Goals: conversions, value, clicks, visibility"),
    "performance-max": ("What is Performance Max?", "One campaign, all Google channels", "Search, YouTube, Display, Gmail, Maps"),
    "ai-max": ("What is AI Max?", "Your keywords + searches Google finds", "It works inside your Search campaign"),
    "ai-brief": ("What is AI Brief?", "Your ad rules, in plain words", "Example: never use the word \"cheap\""),
    "merchant-center": ("What is Merchant Center?", "Your products > Shopping ads", "New image minimum: 500 x 500 pixels"),
    "shopping-ads": ("What are Shopping ads?", "Photo + price + store name", "Built from your product feed, no keywords"),
    "ga4": ("What is GA4?", "Event > key event > conversion", "Example: visit > order > Google Ads bids"),
    "gclid": ("What is GCLID?", "example.com/?gclid=123xyz", "It links an ad click to a later sale"),
    "conversion-tracking": ("What is conversion tracking?", "Ad click > action on your site > conversion", "Example: 2 orders + 1 quote request = 3"),
    "attribution-modeling": ("What is attribution modeling?", "Which ad gets the credit for a sale?", "Google Ads: data-driven or last click"),
    "micro-conversions": ("What are micro conversions?", "Click > cart > checkout > sale", "Small steps on the way to a sale"),
    "quality-score": ("What is Quality Score?", "A score from 1 to 10 for each keyword", "Click rate + ad relevance + landing page"),
    "demand-gen": ("What is Demand Gen?", "Daily budget = target CPA x 10", "Example: $20 x 10 = $200 a day"),
    "google-ads-api": ("What is the Google Ads API?", "Software works with Google Ads for you", "Reports and bid changes in bulk"),
    "responsive-search-ads": ("What are responsive search ads?", "15 headlines + 4 descriptions, mixed", "Google picks the mix for every search"),
    "negative-keywords": ("What are negative keywords?", "Words you refuse to pay for", "Example: \"repair\" when you sell new boots"),
    "auction-insights": ("What is auction insights?", "Who you meet in auctions, and who wins", "Overlap 60% = there in 6 of 10 impressions"),
    "customer-match": ("What is Customer Match?", "Your customer list > Google users", "Typical match rate: 29% to 62%"),
    "bid-adjustments": ("What are bid adjustments?", "Bid x device x location x time", "Example: $2.00 x 0.7 x 1.2 x 1.25 = $2.10"),
    "mer": ("What is MER?", "MER = total revenue / marketing spend", "Example: $60,000 / $15,000 = 4"),
    "frequency-capping": ("What is frequency capping?", "Frequency = impressions / people", "Example: 120,000 / 10,000 = 12 times"),
    "supplemental-feed": ("What is a supplemental feed?", "Main feed + extra data, matched by ID", "Example: id + custom_label_0"),
    "listing-group": ("What is a listing group?", "Which products may show, yes or no", "Up to 1,000 per asset group, no bids"),
    "dynamic-search-ads": ("What are Dynamic Search Ads?", "Your website instead of keywords", "They move to AI Max from February 2027"),
    "break-even-roas": ("What is break-even ROAS?", "Break-even ROAS = 1 / margin", "Example: 1 / 0.40 = 2.5 = 250%"),
    "value-based-bidding": ("What is value-based bidding?", "Bid for money, not for order count", "Example: 30 orders for $4,400 beat 50 for $2,900"),
    "enhanced-conversions": ("What are enhanced conversions?", "Email > secret code > matched ad click", "Example: 82 orders seen > 93 orders seen"),
    "impression-share": ("What is impression share?", "Impressions / possible impressions", "Example: 400 / 1,000 = 40%"),
    "search-terms-report": ("What is the search terms report?", "What people really typed before the click", "Keyword: shoes. Search term: shoe repair"),
    "cost-per-click": ("What is CPC?", "CPC = ad cost / clicks", "Example: $300 / 200 = $1.50"),
    "click-through-rate": ("What is CTR?", "CTR = clicks / impressions", "Example: 250 / 5,000 = 5%"),
    "conversion-rate": ("What is conversion rate?", "Conversions / clicks", "Example: 30 / 1,000 = 3%"),
    "landing-page": ("What is a landing page?", "Ad promise = first thing on the page", "Same ad, better page: 15 orders, not 5"),
    "custom-labels": ("What are custom labels?", "Your private tags for products in the feed", "Example: custom_label_0 = high margin"),
    "poas": ("What is POAS?", "POAS = profit before ads / ad cost", "Example: $2,000 / $1,000 = 2"),
    "contribution-margin": ("What is contribution margin?", "Price - variable costs", "Example: $80 - $44 = $36 (45%)"),
    "customer-lifetime-value": ("What is LTV?", "Order value x orders per year x years", "Example: $60 x 3 x 2 = $360"),
    "incrementality": ("What is incrementality?", "Orders with ads - orders without ads", "Example: 150 - 120 = 30 extra orders"),
    "merchant-center-diagnostics": ("Merchant Center diagnostics", "Now it is the \"Needs attention\" tab", "Products > Needs attention"),
    "conversion-value": ("What is conversion value?", "What one conversion is worth to you", "Example: $40 + $120 + $240 = $400"),
    "local-ads": ("What are local ads?", "Ads that bring nearby customers to you", "LSA budget: $350 a week = $50 a day"),
    "key-events": ("What are key events in GA4?", "Event > key event > conversion", "Example: 50 orders, 3,450 key events"),
    "viewability": ("What is viewability?", "Viewable rate = viewable / measurable", "Example: 5,600 / 8,000 = 70%"),
    "contextual-targeting": ("What is contextual targeting?", "Keyword OR topic OR placement", "Example: 40,000 + 900,000 pages"),
    "brand-exclusions": ("What are brand exclusions?", "Keep Performance Max off your own name", "Example: ROAS 800% is 375% without brand"),
    "learning-phase": ("What is the learning phase?", "Label: up to 7 days. Results: 1-2 cycles", "Example: 5-day cycle, judge days 11-24"),
    "bid-landscape": ("What is a bid landscape?", "Extra cost / extra conversions", "Example: $120 / 2 = $60 each"),
    "new-customer-acquisition": ("New customer acquisition", "First orders count for more", "Example: $80 order + $40 extra = $120"),
    "bumper-ads": ("What are bumper ads?", "6 seconds, no skip, paid per 1,000", "Example: $4,000 / $8 x 1,000 = 500,000"),
    "view-through-conversions": ("What are view-through conversions?", "Saw the ad, no click, converted later", "Example: 4 click + 20 view-through"),
    "text-ad": ("What is a text ad?", "Headlines, display URL, descriptions", "RSA: 15 x 30 + 4 x 90 = 810 characters"),
    "ad-rank": ("What is Ad Rank?", "Decides if and where your ad shows", "Google: 80 and 50 top, 30 and 10 below"),
    "ad-auction": ("What is the Google Ads auction?", "Pay just enough to beat the ad below", "Example: 80 pays to beat 50"),
    "search-themes": ("What are search themes?", "A hint to Performance Max, not a fence", "Up to 50 per asset group"),
    "ad-formats": ("What are ad formats?", "Campaign type decides the format", "Text, image, video, Shopping and more"),
    "creative-fatigue": ("What is creative fatigue?", "Add new first, then remove tired ones", "Example: 10 + 2 new, wait 14 days, - 2"),
    "server-side-tagging": ("What is server-side tagging?", "Browser to your server, server to vendors", "Example: 1 request instead of 4"),
    "first-party-data": ("What is a first-party data strategy?", "Collect, connect, use your own data", "Example: 1 CRM link, 2 uses"),
    "enhanced-cpc": ("What is Enhanced CPC?", "Retired from Search and Display in 2025", "Now: $1.00 for every click"),
    "asset-group": ("What is an asset group?", "One theme, its own texts, images, videos", "Up to 15 headlines and 20 images"),
    "active-view": ("What is Active View?", "Viewable, non-viewable, non-measurable", "Example: 1,200 / 1,700 = 70.6%"),
    "maximize-conversions": ("What is Maximize conversions?", "Most conversions, full budget", "Example: $60 to $100, 3 to 4 sales"),
    "demographic-targeting": ("What is demographic targeting?", "Age, gender, parent, income", "Keep Unknown switched on"),
    "cookieless-tracking": ("What is cookieless tracking?", "Consent mode, modeling, own data", "Google: 50% consent, -19% conversions"),
    "ad-strength": ("What is Ad Strength?", "Keywords, variety, 6+ sitelinks", "Not part of Ad Rank or Quality Score"),
    "trueview-ads": ("What are TrueView ads?", "Pay for 30 seconds, full ad or a click", "Example: 3,000 views x $0.05 = $150"),
    "target-impression-share": ("What is Target impression share?", "A set share of the top spots", "Google: 65% on absolute top"),
    "shared-budgets": ("What is a shared budget?", "One wallet for several campaigns", "Google: leftover $10 moves over"),
    "in-market-audiences": ("What are in-market audiences?", "People researching to buy now", "Example: 6% vs 3% conversion rate"),
    "conversion-window": ("What is a conversion window?", "Days after a click that still count", "Default: 30 days click, 1 day view"),
    "conversion-lift": ("What is Conversion Lift?", "With ads minus without ads", "Google: $10,000 / $5,000 = 200%"),
    "consent-mode": ("What is consent mode?", "Basic waits, advanced sends pings", "Not a banner: it carries the choice"),
    "companion-banner": ("What is a companion banner?", "Image next to a YouTube ad", "300 x 60, desktop only"),
    "audience-expansion": ("What is audience expansion?", "More people like your audience", "Optimized targeting: likely buyers"),
    "affinity-audiences": ("What are affinity audiences?", "Lasting interests, not buying now", "Use for awareness"),
    "ad-assets": ("What are ad assets?", "Sitelinks, callouts, images, calls", "Formerly ad extensions"),
    "smart-bidding-exploration": ("What is Smart Bidding Exploration?", "5% to 30% less ROAS, new searches", "Google: 200% target becomes 180%"),
    "modeled-conversions": ("What are modeled conversions?", "The ad link is estimated", "Stable after up to 5 days"),
    "macro-conversions": ("What are macro conversions?", "The action that makes money", "Primary for bidding, micro secondary"),
    "location-targeting": ("What is location targeting?", "Where your ads can show", "Radius at least 1 km"),
    "incremental-roas": ("What is incremental ROAS?", "Only revenue the ads caused", "Google: $10,000 / $5,000 = 200%"),
    "ad-customizers": ("What are ad customizers?", "One ad, many versions", "{Model} for {Price}"),
    "non-skippable-ads": ("What are non-skippable ads?", "No skip, pay per impression", "6, 15 or 30 seconds"),
    "budget-pacing": ("What is budget pacing?", "2x a day, 30.4x a month", "$10 a day: at most $304 a month"),
    "assisted-conversions": ("What are assisted conversions?", "The pass before the goal", "Google: YouTube 2 assists"),
    "unique-reach": ("What is unique reach?", "People, not impressions", "1,000 / 200 = frequency 5"),
    "skippable-in-stream-ads": ("What are skippable in-stream ads?", "Skip after 5 seconds", "CPV: pay at 30 sec or a click"),
    "offline-conversion-imports": ("What are offline conversion imports?", "CRM sales back to Google Ads", "Within 90 days of the click"),
    "custom-segments": ("What are custom segments?", "Keywords, URLs and apps", "Describe your customer"),
    "top-of-page-rate": ("What is top of page rate?", "Impressions above organic / all impressions", "Example: 20 / 100 = 20%"),
    "audience-signals": ("What are audience signals?", "Hints for Performance Max, not limits", "Your data + custom segments"),
    "ad-relevance": ("What is ad relevance?", "Does your ad match the search intent?", "Above average, Average, Below average"),
    "video-action-campaigns": ("What are video action campaigns?", "Conversion video campaigns, now Demand Gen", "Final upgrades by April 2026"),
    "search-partners": ("What are search partners?", "Non-Google sites and YouTube", "On by default in Search"),
    "portfolio-bid-strategy": ("What is a portfolio bid strategy?", "One bid goal, many campaigns", "Not for Performance Max"),
    "feed-rules": ("What are feed rules?", "Fix product data in Merchant Center", "Now called attribute rules"),
    "conversion-value-rules": ("What are conversion value rules?", "Adjust value by audience, place, device", "Example: $5 lead x 2 = $10"),
    "campaign-status": ("What is campaign status?", "Can your campaign show ads?", "Eligible, limited, paused, removed"),
    "ad-rotation": ("What is ad rotation?", "Which ad in the group gets shown", "Optimize vs Do not optimize"),
    "seasonality-adjustments": ("What are seasonality adjustments?", "Tell Smart Bidding about a short sale", "Example: 3 days, conversion rate +50%"),
    "remarketing-lists": ("What are remarketing lists?", "Past visitors, for a set number of days", "30 days default, 540 max"),
    "placement-targeting": ("What is placement targeting?", "Pick the sites, apps and channels", "YouTube and Display only"),
    "marginal-cpa": ("What is marginal CPA?", "Extra cost / extra conversions", "Example: $200 / 5 = $40"),
    "keyword-match-types": ("What are keyword match types?", "Broad, \"phrase\", [exact]", "More reach or more control"),
    "engaged-view-conversions": ("What are engaged-view conversions?", "Watched 10 seconds, converted later", "No click needed"),
    "data-exclusions": ("What are data exclusions?", "Skip clicks from broken tracking days", "Cover the conversion delay"),
    "cross-device-conversions": ("What are cross-device conversions?", "Click on one device, convert on another", "Credit goes to the click device"),
    "close-variants": ("What are close variants?", "Similar searches, every match type", "No way to opt out"),
    "primary-secondary-conversions": ("Primary vs secondary conversions?", "Primary bids, secondary observes", "Example: 40 + 200 = 240 all conv."),
    "maximize-clicks": ("What is Maximize clicks?", "Most clicks for your budget", "Optional max CPC bid limit"),
    "asset-performance-rating": ("What is the asset performance rating?", "Best, Good, Low, Learning", "Compared within one asset type"),
    "ad-eligibility": ("What is ad eligibility?", "Can this ad run after review?", "Most reviews: one business day"),
    "ab-testing": ("What is A/B testing in Google Ads?", "Split a campaign, keep the winner", "Run 4 to 6 weeks"),
    "cpm": ("What is CPM in Google Ads?", "CPM = cost / impressions x 1,000", "Example: $1,500 / 250,000 x 1,000 = $6"),
    "roi": ("What is ROI in Google Ads?", "ROI = (revenue - all costs) / all costs", "Google: ($1,200 - $800) / $800 = 50%"),
    "impressions": ("What are impressions?", "One showing of your ad = one impression", "CTR = clicks / impressions"),
    "ppc": ("What is PPC?", "You pay when someone clicks", "Actual CPC is often below your max"),
    "search-engine-marketing": ("What is SEM?", "Paid ads next to search results", "Triggered by your keywords"),
    "google-tag": ("What is the Google tag?", "One tag, every page, many products", "Add event snippets for conversions"),
    "google-tag-manager": ("What is Google Tag Manager?", "Manage tags without touching site code", "Tags + triggers in one container"),
    "google-business-profile": ("What is Google Business Profile?", "Free listing on Google Search and Maps", "Link it to Ads for location assets"),
    "keyword-research": ("What is keyword research?", "Find the words customers search", "Then check volume and cost"),
    "youtube-ads": ("What are YouTube ads?", "Video ads bought in Google Ads", "Pay per view or per 1,000"),
    "cpv": ("What is CPV in Google Ads?", "Pay per view, not per showing", "In-stream view: 30 s or a click"),
    "watch-time": ("What is watch time?", "Seconds watched, even after a skip", "Compare ads per impression"),
    "manager-account": ("What is a Google Ads manager account?", "Many accounts, one sign-in", "Clients keep their own data"),
    "google-ads-editor": ("What is Google Ads Editor?", "Download, edit offline, post", "Free app for bulk changes"),
    "gtin": ("What is a GTIN?", "The number next to the barcode", "One GTIN per variant"),
    "serp": ("What is a SERP?", "Paid ads + free results on one page", "Ads are labeled Ad or Sponsored"),
    "keyword-planner": ("What is Keyword Planner?", "Keyword ideas, volume, forecasts", "Inside Google Ads"),
    "google-ads-transparency-center": ("What is the Ads Transparency Center?", "See any advertiser's Google ads", "Search by name or website"),
    "customer-acquisition-cost": ("What is CAC in Google Ads?", "Spend on new customers / new customers", "Example: $2,400 / 60 = $40"),
    "deep-linking": ("What is deep linking?", "Ad click straight into your app", "App Links and Universal Links"),
    "google-ad-grants": ("What is Google Ad Grants?", "Free Search ads for nonprofits", "Up to $10,000 a month"),
    "price-competitiveness": ("What is price competitiveness?", "Your price vs the benchmark", "Same GTIN, other sellers"),
    "engagement-rate": ("What is engagement rate?", "Engagements / impressions", "Example: 400 / 20,000 = 2%"),
    "store-sales": ("What is store sales in Google Ads?", "In-store purchases driven by ads", "Modeled, needs big volume"),
    "tracking-template": ("What is a tracking template?", "{lpurl} + ValueTrack parameters", "Click details in the URL"),
    "call-tracking": ("What is call tracking?", "Calls from ads as conversions", "Minimum call length counts"),
    "insights-page": ("What is the Insights page?", "Market trends + why numbers moved", "Updates daily"),
    "google-tag-gateway": ("What is Google tag gateway?", "Your Google tag from your own domain", "Via CDN or load balancer"),
    "google-display-network": ("What is the Google Display Network?", "Visual ads on sites, apps, YouTube", "35 million sites and apps"),
    "maximize-conversion-value": ("What is Maximize conversion value?", "Most value from your budget", "Needs real conversion values"),
    "travel-ads": ("What are travel ads?", "Hotel prices and booking links on Google", "Booking links + promotion ads"),
    "audience-segments": ("What are audience segments?", "Who sees your ads", "Interests, intent, your data"),
    "cost-per-acquisition": ("What is CPA?", "Cost / actions", "Example: $1,200 / 40 = $30"),
    "store-visits": ("What are store visit conversions?", "Ad-driven visits to your stores", "Modeled from aggregated data"),
    "product-ratings": ("What are product ratings?", "Stars on Shopping ads", "From 50 reviews"),
    "ad-group": ("What is an ad group?", "One theme: keywords + ads", "Inside a campaign"),
    "lead-form-assets": ("What are lead form assets?", "A contact form inside your ad", "Search and Performance Max"),
    "performance-planner": ("What is Performance Planner?", "Forecast before you spend", "Planned vs Existing"),
    "location-assets": ("What are location assets?", "Address and distance in your ad", "Own stores or retail chains"),
    "price-assets": ("What are price assets?", "Prices under your Search ad", "Up to 8 cards"),
    "brand-safety": ("What is brand safety in Google Ads?", "Where your ads may appear", "Inventory types + exclusions"),
    "youtube-shorts-ads": ("What are YouTube Shorts ads?", "Vertical ads in the Shorts feed", "Under 60 seconds"),
    "image-assets": ("What are image assets?", "Pictures in your Search ads", "Square required"),
    "brand-lift": ("What is Brand Lift?", "Did the video change minds?", "Exposed vs baseline"),
    "daily-budget": ("What is an average daily budget?", "2x a day, 30.4x a month", "Example: $10, $20, $304"),
    "search-network": ("What is the Google Search Network?", "Google search plus partners", "Partners on by default"),
    "change-history": ("What is change history?", "Who changed what and when", "2 years, undo 30 days"),
    "google-ads-billing": ("How does Google Ads billing work?", "Threshold, prepay, invoice", "Charged at threshold or on the 1st"),
    "invalid-clicks": ("What are invalid clicks?", "Filtered and not charged", "Credits for late finds"),
    "all-conversions": ("What is All conversions?", "Everything, not only what you bid on", "Conversions + secondary"),
    "language-targeting": ("What is language targeting?", "Search now reads your ad", "Ad language decides on Search"),
    "responsive-display-ads": ("What are responsive display ads?", "Your assets, Google builds the ad", "Up to 15 images per ratio"),
    "promotion-assets": ("What are promotion assets?", "The sale sticker on your ad", "Black Friday: 20% off"),
    "google-ads-scripts": ("What are Google Ads scripts?", "A robot inside your account", "30 minutes per run"),
    "campaign-types": ("What are the campaign types?", "Pick the shelf for your ad", "Search, Shopping, Video, PMax"),
    "structured-snippets": ("What are structured snippets?", "A short menu under your ad", "Header + 3 values"),
    "ad-preview-and-diagnosis": ("What is Ad Preview and Diagnosis?", "Check your ad without counting", "No impressions added"),
    "dynamic-keyword-insertion": ("What is keyword insertion?", "A blank filled with your keyword", "Buy {KeyWord:Chocolate}"),
    "manual-cpc": ("What is Manual CPC?", "You set the price per click", "23 x $0.25 = $5.75 max"),
    "google-ads-policies": ("What are Google Ads policies?", "The house rules of Google Ads", "4 policy areas"),
    "free-listings": ("What are free listings?", "A free shelf in Google's shop window", "Products on Google at no cost"),
    "call-assets": ("What are call assets?", "A call button on your ad", "Call click = headline click"),
    "callout-assets": ("What are callout assets?", "Small badges under your ad", "Free shipping, 24/7 support"),
    "advertiser-verification": ("What is advertiser verification?", "Showing Google who you are", "Name in the ad disclosure"),
    "view-rate": ("What is view rate?", "Who stayed to watch", "120 / 1,000 = 12%"),
    "product-feed": ("What is a product feed?", "Your price list for Google", "One line = one item"),
    "display-url": ("What is a display URL?", "The street sign on your ad", "Paths: 15 characters"),
    "automated-rules": ("What are automated rules?", "If this, then that", "Raise bid off page one"),
    "smart-campaigns": ("What are Smart campaigns?", "Google Ads on autopilot", "Now Performance Max"),
    "ad-scheduling": ("What is ad scheduling?", "Opening hours for your ads", "Up to 30.4x daily a month"),
    "call-ads": ("What are call ads?", "A Call button as the ad", "Gone from February 2027"),
    "target-cpm": ("What is Target CPM?", "Average price per 1,000 views", "$8 tCPM, 500k = ~$4,000"),
    "dynamic-remarketing": ("What is dynamic remarketing?", "Ads with what they viewed", "Abandoned cart, back in ads"),
    "reach-planner": ("What is Reach Planner?", "A calculator for YouTube ads", "Renamed in 2027"),
    "conversion-goals": ("What are conversion goals?", "Folders of conversion actions", "Purchase, Lead, Sign-up"),
    "final-url": ("What is a final URL?", "The door your ad opens", "Same domain as display URL"),
    "optimization-score": ("What is optimization score?", "Google's checklist grade", "0-100%, not profit"),
    "app-campaigns": ("What are App campaigns?", "One setup, all Google surfaces", "Installs, engagement, pre-reg"),
    "sitelinks": ("What are sitelinks?", "Shortcuts under your ad", "Max 2 charged clicks"),
    "headlines": ("What are headlines?", "3 to 15 lines, 30 characters", "Up to 3 show at a time"),
    "auto-tagging": ("What is auto-tagging?", "A ticket number on every click", "?gclid=123xyz"),
    "targeting-vs-observation": ("Targeting or Observation?", "Guest list vs name tag", "Observation on Search"),
    "audience-manager": ("What is Audience manager?", "The address book of Google Ads", "Tools > Shared library"),
    "merchant-promotions": ("What are Merchant Center promotions?", "A sticker on your product", "Free mug with purchase"),
}


def fit(s, size, width=1000):  # bold Helvetica is about 0.56 em per character
    return min(size, int(width / (0.56 * len(s))))


def share(slug):
    q, line, ex = SHARE[slug]
    return ('<rect width="1200" height="630" fill="#fff"/><rect width="1200" height="14" fill="#0A8294"/>'
            '<circle cx="92" cy="92" r="12" fill="#0A8294"/>' + text(118, 92, "kampaio", 36, "#1e293b", True, "start")
            + text(1120, 92, "Google Ads glossary", 30, "#475569", False, "end")
            + text(80, 235, q, fit(q, 92, 1040), "#1e293b", True, "start")
            + '<rect x="80" y="335" width="1040" height="130" rx="20" fill="#075E6A"/>' + text(600, 400, line, fit(line, 50), "#fff", True)
            + text(80, 535, ex, 40, "#075E6A", True, "start"))


def render(job):
    kind, slug = job
    W, scale = (1200, 1) if kind == "og" else (640, 2)
    h, body = (630, share(slug)) if kind == "og" else D[slug]
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" viewBox="0 0 {W} {h}" font-family="Helvetica Neue, Arial, sans-serif">'
           '<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#64748b"/></marker></defs>'
           f'<rect width="{W}" height="{h}" fill="#fff"/>{body}</svg>')
    with tempfile.TemporaryDirectory() as t:
        page = os.path.join(t, "p.html")
        open(page, "w").write(f'<meta charset="utf-8"><style>body{{margin:0}}svg{{display:block}}</style>{svg}')
        out = os.path.join(OUT, "..", kind, slug + ".png")
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={t}/u", f"--force-device-scale-factor={scale}",
                        f"--window-size={W},{h}", f"--screenshot={out}", "file://" + page], capture_output=True, timeout=50)
        return f"{kind}/{slug}", W, h, os.path.getsize(out) // 1024


if __name__ == "__main__":
    for d in ("img", "og"):
        os.makedirs(os.path.join(OUT, "..", d), exist_ok=True)
    slugs = sys.argv[1:] or list(D)
    jobs = [("img", s) for s in slugs] + [("og", s) for s in slugs if s in SHARE]
    with ThreadPoolExecutor(4) as ex:
        for r in ex.map(render, jobs):
            print("%s %dx%d %d KB" % r)
