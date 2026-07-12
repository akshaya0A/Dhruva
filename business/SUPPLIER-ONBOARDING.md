# Dhruva — Supplier Onboarding Form

Fill one of these per workshop/store in India. This single document powers
three things: your customs paperwork, your payment records, and the
workshop's page on dhruva.shop (map pin + story). Collect it on the first
call, before the first order.

---

## Workshop record

**Business basics**
- Workshop / store name:
- Owner / contact person:
- Phone / WhatsApp:
- Full address:
- City, State: `                    ` ← becomes the map pin
- GPS coordinates (drop a pin in Google Maps, paste):
- Craft / technique (e.g., korvai Kanjivaram weaving):
- In operation since (year):
- Number of artisans / looms:
- GST number (if registered):
- Has export experience / IEC code? (Y/N — if N, plan courier or merchant exporter)

**The story** (for the website — 3–5 sentences)
- How did the workshop start? Family history?
- What makes their technique special?
- Anything to honor: awards, temple commissions, generations of practice?

> Ask permission: "May we tell your story and name your workshop on our
> website?" — record their yes (WhatsApp message is fine).

**Money**
- Payment method (Wise / bank transfer / UPI):
- Account details:
- Currency & agreed terms (e.g., 50% advance, 50% before ship):
- Agreed prices (attach price list with date):
- Who pays India-side shipping to courier/airport:

**Per-product info they must provide with every order** (this is the
customs + labeling data — non-negotiable)
- Item description + technique
- Fiber content percentages
- Price per piece actually charged
- Photos before packing

**Logistics**
- Nearest courier pickup (DHL/FedEx/India Post):
- Typical time from order → ready to ship:
- Packing standard agreed (waterproof wrap, no plastic on zari, etc.):

**Relationship notes**
- Best hours to call (India is 12.5–13.5 hrs ahead of Seattle):
- Festivals/seasons when the workshop closes:
- What they want more of from a US partner:

---

## After onboarding — 10-minute website update

Add the workshop to the site so transparency stays real:

1. Add a row to `prisma/seed.ts` (name, city, state, lat, lng, craft,
   since, story) — or insert directly into the `Source` table.
2. Their products reference this source and automatically get the map pin,
   story, and journey on every product page.
