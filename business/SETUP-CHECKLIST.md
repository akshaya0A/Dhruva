# Dhruva — Business Setup Checklist

Ordered path from "just an idea" to legally operating. Costs are approximate
as of mid-2026; links are the official government sites (never pay a
third-party "filing service" for things these sites do cheaply).

> ⚠️ Not legal or tax advice. Do the one-hour consults in Phase 0 — they are
> free or cheap and will save you real money.

---

## Phase 0 — Before you file anything (Week 0)

- [ ] **Name check.** Search "Dhruva" availability:
  - WA Secretary of State business search: https://ccfs.sos.wa.gov/
  - USPTO trademark search (Class 25 = clothing, Class 24 = textiles):
    https://tmsearch.uspto.gov/
  - If there's a clothing trademark conflict, pick a variant now
    (e.g., "Dhruva Threads") — renaming later is painful.
- [ ] **Buy the domain** (~$12–15/yr): dhruva.shop / dhruvathreads.com etc.
  Namecheap or Cloudflare Registrar.
- [ ] **Free expert help — book these now**, they have waitlists:
  - Washington SBDC (free small-business advisors): https://wsbdc.org/
  - SCORE Seattle (free mentors, many are retired importers):
    https://www.score.org/seattle
- [ ] Decide structure: **single-member LLC** is the standard choice here —
  liability protection, simple taxes (profits flow to your personal return).

## Phase 1 — Make it legal (Weeks 1–2, ~$360 total)

- [ ] **1. Form the LLC** — WA Secretary of State, online, **$200**.
  https://www.sos.wa.gov/corporations-charities
  - You can be your own registered agent (use your address).
  - Online filings approve in ~2 business days.
  - Save the **Certificate of Formation** PDF — banks and Stripe want it.
- [ ] **2. Get an EIN** — IRS, online, **free, 10 minutes**, do it the day the
  LLC approves: https://www.irs.gov/ein
  - Never pay anyone for this. Save the CP-575 letter.
- [ ] **3. Sign an Operating Agreement** — even single-member. Free templates
  exist (SBA.gov); banks sometimes ask for it. Keep it in your records.
- [ ] **4. WA Business License Application** — Dept. of Revenue, **$90** +
  **$5** to register "Dhruva" as your trade name:
  https://dor.wa.gov/open-business
  - This one application also: opens your state tax account, registers you
    for sales tax collection, and lets you request a **Reseller Permit**
    (free) — this is what lets you buy inventory without paying sales tax
    on it.
- [ ] **5. Seattle business license tax certificate** — via FileLocal
  (https://www.filelocal-wa.gov/), **~$59/yr** at small revenue levels.
  Required for any business operating in Seattle, even from home.

## Phase 2 — Money plumbing (Weeks 2–3)

- [ ] **6. Business bank account.** Bring: Certificate of Formation, EIN
  letter, operating agreement, ID. Good options: Mercury or Relay (free,
  online, startup-friendly) or BECU (local credit union).
  - **Rule #1 of small business: never mix personal and business money.**
- [ ] **7. Business debit/credit card** — every business expense goes on it.
- [ ] **8. Accounting software** — start free with **Wave**
  (https://www.waveapps.com) or QuickBooks Simple Start (~$35/mo).
  Connect the bank account; categorize weekly, not "someday."
- [ ] **9. Activate Stripe live mode** — needs: EIN, bank account, and your
  site to have real Return, Privacy, Shipping, and Contact pages
  (Stripe checks). Then swap the live API key into the site's `.env`.
- [ ] **10. Insurance** — general liability, ~$25–50/mo (Next Insurance,
  Hiscox, or Thimble). Add cargo/shipment insurance per-shipment later.
- [ ] **11. Paying India** — open a **Wise Business** account for INR
  transfers (far cheaper than bank wires; ~0.5–1% vs $45 + bad rates).
  Every payment must match a supplier invoice — customs and the IRS both
  care.

## Phase 3 — Sales tax & ongoing taxes (set up once, then routine)

- [ ] **WA sales tax**: destination-based — the rate depends on the buyer's
  address. Turn on **Stripe Tax** (it calculates automatically) or use the
  DOR rate lookup. You collect it, then remit to DOR.
- [ ] **DOR excise returns**: DOR assigns you monthly/quarterly/annual
  filing when you register. This return covers sales tax remittance AND
  the **B&O tax** (WA's gross-receipts tax — at small revenue the Small
  Business Credit usually zeroes it out, but you still must file).
- [ ] **Federal income tax**: single-member LLC = report on your personal
  return, Schedule C. Set aside ~25–30% of profit. Quarterly estimated
  payments once you're profitable.
- [ ] **Annual recurring**: WA LLC annual report **$70/yr**; Seattle license
  renewal; domain renewal.

## Phase 4 — Selling legally (before first sale)

- [ ] Add site pages: **Returns policy, Shipping policy, Privacy policy,
  Terms of Service, Contact** (Stripe requires; customers expect).
- [ ] **Product labels** — see IMPORT-PLAYBOOK.md § Labeling. Every garment
  sold in the US must show fiber content, "Made in India", your business
  name, and care instructions.
- [ ] Domestic shipping: **Pirate Ship** (free, cheapest USPS/UPS rates —
  https://www.pirateship.com), a kitchen scale, poly mailers, tissue paper.
- [ ] Real product photography (phone + daylight + cream backdrop is fine to
  start).

## Phase 5 — Operating rhythm

| Cadence   | Task |
|-----------|------|
| Weekly    | Categorize transactions in Wave; check inventory levels |
| Monthly   | Reconcile bank statement; review which products move |
| Quarterly | DOR excise return; inventory count; set aside tax money |
| Annually  | WA annual report ($70); Seattle renewal; Schedule C; insurance review |
| Always    | Keep **all import records 5 years** (federal requirement) |

---

## Startup cost summary

| Item | Cost |
|---|---|
| WA LLC formation | $200 |
| WA business license + trade name | $95 |
| Seattle license | ~$59 |
| EIN, reseller permit, operating agreement | $0 |
| Domain | ~$15 |
| Insurance (first year) | ~$300–600 |
| **Legal minimum to operate** | **~$670–970** |
| First inventory buy + freight + duties | your call — start small ($1–3k) |

## The order matters

LLC → EIN → bank account → state license → Stripe. Each one needs the one
before it. Total elapsed time if you push: **about 3 weeks.**
