# Search Terms Review Prompt: find negative keywords with Claude or ChatGPT

A free prompt by kampaio.com. Paste your search terms report into Claude, ChatGPT or Gemini and get a list of negative keyword candidates, with the reason, match type and level for each one. Nothing is changed in your account: you review the list and add what you agree with.

## Step 1. Export your search terms

1. In Google Ads, go to **Insights and reports > Search terms**.
2. Pick the last 30 or 90 days.
3. Make sure these columns are on: Search term, Match type, Added/Excluded, Campaign, Ad group, Clicks, Cost, Conversions.
4. Click the download icon and choose .csv.

Source: [About the search terms report](https://support.google.com/google-ads/answer/2472708?hl=en)

## Step 2. Copy this prompt, then paste your CSV under it

```
You are a careful Google Ads specialist. Below is a search terms report export.

About my business (fill this in):
- What I sell: [e.g. dental implants in Rotterdam]
- What I do NOT sell or offer: [e.g. free treatment, dental school, jobs]
- My brand name and spellings: [e.g. Smile Clinic, smileclinic]

Task: find search terms that waste money and suggest negative keywords.

Rules:
1. Never suggest excluding a search term that has 1 or more conversions.
2. Only suggest a negative when the term clearly does not match what I sell, or shows the wrong intent (jobs, free, DIY, courses, wrong location, a different product). If you are unsure, put it in "Check by hand", not in the main list.
3. Negative keywords do not match close variants. If you suggest a word, also list its singular/plural form and obvious synonyms that I need to add separately. Casing and misspellings are handled automatically, so do not list those.
4. Prefer short negatives that block a whole group of bad terms (one word in phrase match) over many exact negatives. Use exact match only when the words in the term are fine on their own but the full term is wrong.
5. Suggest the level: "account list" for terms that are wrong for the whole business, "campaign" for terms wrong only for one campaign.
6. Do not suggest excluding my own brand. List competitor brand terms separately; that is a business decision, not a waste.
7. Do not invent data. Use only the numbers in the export.

Output, in this order:
A. Summary: total cost in the export, cost on terms you flag, and that share in %.
B. Table "Negative keywords to add": Negative keyword | Match type | Level | Example search terms it blocks | Clicks | Cost | Reason (max 10 words).
C. Table "Also add these forms": negative | extra forms to add.
D. List "Check by hand": term | why you are unsure.
E. List "Competitor terms": term | cost | conversions.

Search terms export:
[paste CSV here]
```

## Step 3. Check before you add

- Read every row. The model can be wrong about what you sell.
- Search a suggested negative in the search terms report first, to see which converting terms it would also block.
- "Account list" negatives: put them in a negative keyword list in **Tools > Shared library > Exclusion lists**, then apply the list to your campaigns (a list does nothing until it is applied). "Campaign" negatives: add them in that campaign's negative keywords. Source: [Create and apply negative keyword lists](https://support.google.com/google-ads/answer/7449003).

Source: [About negative keywords](https://support.google.com/google-ads/answer/2453972?hl=en). Key line from it: negative keywords don't match close variants, so you need to add singular, plural and synonyms yourself; casing and misspellings are handled for you.

Checked against Google Ads Help: December 2026.
