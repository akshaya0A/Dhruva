# Dhruva — Social Media Content Kit

Everything in `marketing/assets/` is ready to post. This file has the
matching captions, hashtags, reel scripts, and a 2-week launch calendar.

**Before posting:** the assets say `dhruva.shop` and `@dhruva.shop` — if you
buy a different domain/handle, update `marketing/src/*.html` and re-render
with `node marketing/render.mjs`.

---

## Ready-to-paste captions

### post-1-launch.png — the announcement
> Seattle, we have something to tell you. 🧵
>
> We're Dhruva (ధ్రువ) — named for the pole star, the one fixed light that
> guides you home. We bring authentic Indian clothing and handloom fabric
> from artisan workshops across India to Seattle — and we show you exactly
> where every piece was born, who made it, and what they were paid.
>
> No mystery inventory. No anonymous "imported" tags. Just real looms, real
> families, real towns.
>
> Opening soon at dhruva.shop 🌟

`#SeattleSmallBusiness #IndianFashion #Saree #Handloom #FairFashion
#SouthAsianSeattle #DesiFashion #MadeInIndia #SlowFashion #ShopSmall`

### post-2-transparency.png — the money post (your strongest content)
> Let's talk about the thing fashion brands never talk about: the money. 💰
>
> This is a real breakdown from our shop. One handwoven Kanjivaram saree,
> $349 — and exactly where every dollar goes. The artisan and their
> workshop receive the majority. We publish this split on every single
> item we sell. Not once a year in a "sustainability report." On the
> product page, next to the add-to-cart button.
>
> Why? Because "supporting artisans" shouldn't require trusting us.
> You can just check.

`#RadicalTransparency #FairTrade #EthicalFashion #WhoMadeMyClothes
#Kanjivaram #HandloomSaree #ConsciousConsumer #SlowFashion`

### post-3-spotlight.png — product spotlight (template for every product)
> 12 days. One loom. Zero shortcuts. 🌼
>
> This marigold Kanjivaram comes from Kanchi Heritage Looms — a cooperative
> of 40 weaving families in Kanchipuram, Tamil Nadu, working looms their
> grandparents worked. The korvai temple border isn't printed — it's woven
> separately and interlocked by hand, thread by thread.
>
> Every piece on dhruva.shop has a map pin showing exactly where it was
> born. This one points to Kanchipuram. 📍

`#Kanjivaram #KanchipuramSaree #SilkSaree #TempleBorder #HandloomLove
#SareeLove #IndianWeaves #SeattleShopping`

### post-4-sources.png — the sources post
> Our entire supply chain, on one map. 🗺️
>
> Most clothing brands guard their supplier list like a state secret. Ours
> is a page on our website. Eight workshops across India — Banarasi silk
> from Varanasi, ikat from Pochampally, bandhani from Bhuj, chikankari
> from Lucknow — every one named, pictured, and pinned.
>
> When you know where your clothes come from, you wear them differently.
> dhruva.shop/sources

`#SupplyChainTransparency #MadeInIndia #ArtisanMade #Banarasi #Ikat
#Bandhani #Chikankari #EthicalSourcing #KnowYourMaker`

### Stories
- **story-1-launch.png** — post with a countdown sticker to launch day, or
  a link sticker to the site.
- **story-2-transparency.png** — add a link sticker pointed at any product
  page ("see the split ↗").
- **story-3-poll.png** — add the IG poll sticker in the marked space
  (options: Bandhani / Chikankari). Post the winner as a follow-up story —
  instant engagement + it genuinely tells you what to stock.

---

## Reel scripts (film on your phone — real footage beats graphics)

### Reel 1 — "The unboxing with receipts" (~25s, strongest hook)
| Shot | On-screen text | What to film |
|---|---|---|
| 1 (3s) | "This saree cost $349." | You holding the wrapped saree, looking at camera |
| 2 (4s) | "Here's what the weaver got." | Cut to the website's cost-split bar on your phone |
| 3 (5s) | "$191.95. It's on the product page." | Zoom on the numbers |
| 4 (8s) | "12 days on a loom in Kanchipuram" | Slow unwrap of the saree, zari catching light |
| 5 (5s) | "Every item. Every split. dhruva.shop" | Drape shot / twirl |

Audio: any trending "storytelling" audio, low volume. Caption: reuse
post-2's caption. This concept can be re-filmed for every new product.

### Reel 2 — "POV: your saree's passport" (~20s)
Journey format: photo/video of the workshop in India (ask your supplier
for 3 clips on WhatsApp — they will happily film the loom) → airport/box
footage → Seattle skyline → the saree hanging in your space. On-screen
text follows the journey steps from the website: "Made in Kanchipuram →
Quality checked → Flown to Seattle → Home." End card: feather logo +
dhruva.shop (use post-1 as the end frame).

### Reel 3 — "Things fashion brands hide, part 1" (~30s, talking head)
You, on camera, holding up items: "Where it was made — we show the town.
Who made it — we name the workshop. What they were paid — it's on the
product page. Why? Because you shouldn't have to trust us. You can just
check." End with the site scrolling on screen. This series (part 2, 3…)
builds the brand voice.

**Reel posting notes:** 1080×1920, keep text inside the middle safe zone,
post reels 3×/week max, always reply to every comment in the first hour.

---

## 2-week launch calendar

| Day | Post |
|---|---|
| Mon W1 | post-1-launch.png (feed) + story-1 with countdown sticker |
| Wed W1 | Reel 1 (unboxing with receipts) |
| Fri W1 | post-2-transparency.png (feed) + story-2 with link sticker |
| Sun W1 | story-3-poll.png (poll: next craft) |
| Mon W2 | post-4-sources.png (feed) + poll results story |
| Wed W2 | Reel 2 (saree's passport) |
| Fri W2 | post-3-spotlight.png (feed) — swap in your best seller |
| Sat W2 | Reel 3 (things fashion brands hide) |

Then repeat the rhythm: 2 feed posts + 1–2 reels + 2–3 stories per week.
Product spotlights (post-3 format) are infinitely repeatable — one per
product.

## Flyer distribution (flyer-letter-300dpi.png)

Print at FedEx Office/Staples ("US Letter, color, 100lb gloss text").
Post at: Indian grocery stores (ask first — Apna Bazar, Mayuri Foods),
Seattle Public Library community boards, UW/Seattle U South Asian student
association boards, temple community boards (BAPS, HTCC), Crossroads
Bellevue community wall, coffee shops in Capitol Hill/U-District.

## Re-rendering after edits

```bash
node marketing/render.mjs
```
Designs live in `marketing/src/*.html` — edit text there, re-run, done.
