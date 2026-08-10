import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// Workshops. Textile houses weave the garment; jewellery houses make the
// bangles and earrings that complete each set.
// ---------------------------------------------------------------------------

const sources = [
  {
    slug: "kashi-silk-emporium",
    name: "Kashi Silk Emporium",
    city: "Varanasi",
    state: "Uttar Pradesh",
    lat: 25.3176,
    lng: 82.9739,
    craft: "Banarasi brocade weaving",
    discipline: "textile",
    since: 1962,
    story:
      "A third-generation family loom house in the Peeli Kothi weaving quarter of Varanasi. Twenty-two weavers work handlooms that have been in continuous use for over sixty years, producing brocades with real zari thread.",
  },
  {
    slug: "kanchi-heritage-looms",
    name: "Kanchi Heritage Looms",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    lat: 12.8342,
    lng: 79.7036,
    craft: "Kanjivaram silk weaving",
    discipline: "textile",
    since: 1978,
    story:
      "A weavers' cooperative of forty families near the Ekambareswarar temple. Each Kanjivaram saree takes 10–15 days on the loom; the korvai borders are woven separately and interlocked by hand.",
  },
  {
    slug: "pochampally-ikat-collective",
    name: "Pochampally Ikat Collective",
    city: "Bhoodan Pochampally",
    state: "Telangana",
    lat: 17.3475,
    lng: 78.9945,
    craft: "Double ikat tie-dye weaving",
    discipline: "textile",
    since: 1985,
    story:
      "In the town that gave its name to Pochampally ikat, this collective of sixty artisan families dyes every thread before it touches the loom — the pattern lives in the yarn itself, not printed on top.",
  },
  {
    slug: "chanderi-weaver-society",
    name: "Chanderi Weaver Society",
    city: "Chanderi",
    state: "Madhya Pradesh",
    lat: 24.7195,
    lng: 78.1385,
    craft: "Chanderi sheer cotton-silk",
    discipline: "textile",
    since: 1991,
    story:
      "Chanderi's signature translucent weave comes from unglued yarn spun so fine it feels like air. This society keeps 300 pit looms running in the old fort town.",
  },
  {
    slug: "kutch-bandhani-house",
    name: "Kutch Bandhani House",
    city: "Bhuj",
    state: "Gujarat",
    lat: 23.2419,
    lng: 69.6669,
    craft: "Bandhani tie-dye",
    discipline: "textile",
    since: 1974,
    story:
      "Women artisans in Bhuj tie thousands of pinhead knots by fingernail before each dye bath. A single fine bandhani dupatta can carry over 4,000 individually tied dots.",
  },
  {
    slug: "sanganer-print-workshop",
    name: "Sanganer Print Workshop",
    city: "Jaipur",
    state: "Rajasthan",
    lat: 26.9124,
    lng: 75.7873,
    craft: "Hand block printing",
    discipline: "textile",
    since: 1968,
    story:
      "In Sanganer, just south of Jaipur, carvers cut teak blocks and printers stamp fabric by eye — no registration marks, just muscle memory passed down five generations.",
  },
  {
    slug: "srikalahasti-kalamkari-studio",
    name: "Srikalahasti Kalamkari Studio",
    city: "Srikalahasti",
    state: "Andhra Pradesh",
    lat: 13.7498,
    lng: 79.6983,
    craft: "Pen kalamkari painting",
    discipline: "textile",
    since: 1989,
    story:
      "Artists here draw freehand with a bamboo kalam pen dipped in fermented jaggery-iron ink, then build color with myrobalan, madder root, and indigo. Every piece is literally drawn by one hand.",
  },
  {
    slug: "lucknow-chikan-atelier",
    name: "Lucknow Chikan Atelier",
    city: "Lucknow",
    state: "Uttar Pradesh",
    lat: 26.8467,
    lng: 80.9462,
    craft: "Chikankari hand embroidery",
    discipline: "textile",
    since: 1980,
    story:
      "A women-led atelier in old Lucknow practicing all 32 traditional chikankari stitches. Embroiderers are paid per piece at rates set openly by the atelier's own council.",
  },

  // --- Jewellery houses -----------------------------------------------------
  {
    slug: "jaipur-manihar-lac-works",
    name: "Manihar Lac Works",
    city: "Jaipur",
    state: "Rajasthan",
    lat: 26.9239,
    lng: 75.8267,
    craft: "Lac bangle making",
    discipline: "jewellery",
    since: 1971,
    story:
      "The Manihar families of Jaipur's old city warm sticks of lac over coals and roll them into bangles by hand, pressing in mirror and foil while the lac is still soft. A stack is sized to the wearer's wrist on the spot.",
  },
  {
    slug: "firozabad-glass-bangles",
    name: "Firozabad Glass Bangle Union",
    city: "Firozabad",
    state: "Uttar Pradesh",
    lat: 27.1591,
    lng: 78.3958,
    craft: "Lampworked glass bangles",
    discipline: "jewellery",
    since: 1994,
    story:
      "Firozabad has blown glass since the Mughal era. This union of small furnaces draws molten glass into spirals, cuts them into rings, and joins each one over a flame — a single bangle passes through six pairs of hands.",
  },
  {
    slug: "hyderabad-pearl-house",
    name: "Charminar Pearl House",
    city: "Hyderabad",
    state: "Telangana",
    lat: 17.385,
    lng: 78.4867,
    craft: "Pearl drilling and stringing",
    discipline: "jewellery",
    since: 1983,
    story:
      "Hyderabad has been the pearl-finishing capital of the subcontinent for four centuries. In the lanes behind Charminar, this family drills, bleaches, and strings freshwater pearls entirely by hand and by eye.",
  },
  {
    slug: "cuttack-silver-filigree",
    name: "Cuttack Tarakasi Silversmiths",
    city: "Cuttack",
    state: "Odisha",
    lat: 20.4625,
    lng: 85.883,
    craft: "Tarakasi silver filigree",
    discipline: "jewellery",
    since: 1965,
    story:
      "Tarakasi is silver drawn into wire finer than thread, then coiled and soldered into lace. A single pair of filigree earrings can take a Cuttack silversmith three days, working with tweezers under a lamp.",
  },
  {
    slug: "madurai-temple-jewellers",
    name: "Madurai Temple Jewellers",
    city: "Madurai",
    state: "Tamil Nadu",
    lat: 9.9252,
    lng: 78.1198,
    craft: "Temple jewellery in gold-washed silver",
    discipline: "jewellery",
    since: 1976,
    story:
      "Temple jewellery began as adornment for deities and dancers. This workshop near the Meenakshi temple still strikes each motif from the back with a hammer and punch — repoussé — rather than casting it.",
  },
];

// ---------------------------------------------------------------------------
// Sets. Dhruva sells the complete look: garment, bangles, earrings. Each piece
// records its own maker and its own share of what the artisans were paid.
// ---------------------------------------------------------------------------

type PieceSeed = {
  kind: "outfit" | "bangles" | "earrings";
  name: string;
  material: string;
  technique: string;
  detail: string;
  sourceSlug: string;
  /** Share of the artisan pool this piece's maker receives. Shares sum to 1. */
  share: number;
};

type SetSeed = {
  slug: string;
  name: string;
  setType: "bridal" | "festive" | "ceremony" | "everyday";
  priceCents: number;
  description: string;
  imageHue: number;
  motif: string;
  inStock?: number;
  pieces: [PieceSeed, PieceSeed, PieceSeed];
};

const lac = (name: string, detail: string, share = 0.15): PieceSeed => ({
  kind: "bangles",
  name,
  material: "Lac with foil and mirror inlay",
  technique: "Hand-rolled lac work",
  detail,
  sourceSlug: "jaipur-manihar-lac-works",
  share,
});

const glass = (name: string, detail: string, share = 0.13): PieceSeed => ({
  kind: "bangles",
  name,
  material: "Lampworked glass",
  technique: "Flame-joined glass bangles",
  detail,
  sourceSlug: "firozabad-glass-bangles",
  share,
});

const filigreeBangles = (name: string, detail: string, share = 0.19): PieceSeed => ({
  kind: "bangles",
  name,
  material: "Sterling silver",
  technique: "Tarakasi filigree",
  detail,
  sourceSlug: "cuttack-silver-filigree",
  share,
});

const templeBangles = (name: string, detail: string, share = 0.2): PieceSeed => ({
  kind: "bangles",
  name,
  material: "Gold-washed silver",
  technique: "Repoussé temple work",
  detail,
  sourceSlug: "madurai-temple-jewellers",
  share,
});

const pearlEarrings = (name: string, detail: string, share = 0.2): PieceSeed => ({
  kind: "earrings",
  name,
  material: "Freshwater pearl and silver",
  technique: "Hand-drilled and strung",
  detail,
  sourceSlug: "hyderabad-pearl-house",
  share,
});

const templeEarrings = (name: string, detail: string, share = 0.24): PieceSeed => ({
  kind: "earrings",
  name,
  material: "Gold-washed silver",
  technique: "Repoussé temple work",
  detail,
  sourceSlug: "madurai-temple-jewellers",
  share,
});

const filigreeEarrings = (name: string, detail: string, share = 0.22): PieceSeed => ({
  kind: "earrings",
  name,
  material: "Sterling silver",
  technique: "Tarakasi filigree",
  detail,
  sourceSlug: "cuttack-silver-filigree",
  share,
});

const sets: SetSeed[] = [
  {
    slug: "banarasi-bridal-set-crimson",
    name: "Banarasi Bridal Set — Crimson & Gold",
    setType: "bridal",
    priceCents: 78000,
    description:
      "The full bridal look: a crimson katan silk Banarasi with gold zari kalga-and-bel work, matched with lac bangles rolled in the same gold and temple jhumkas struck by hand in Madurai.",
    imageHue: 350,
    motif: "paisley",
    inStock: 6,
    pieces: [
      {
        kind: "outfit",
        name: "Banarasi Katan Silk Saree — Crimson & Gold",
        material: "Katan silk",
        technique: "Handloom brocade with zari",
        detail:
          "Fifteen days on a pit loom in Peeli Kothi. Real gold-tested zari, kalga-and-bel motifs across the pallu.",
        sourceSlug: "kashi-silk-emporium",
        share: 0.61,
      },
      lac(
        "Crimson Lac Bangle Stack — 12 pieces",
        "Twelve bangles graded in tone from deep crimson to rose, pressed with gold foil while the lac is warm.",
      ),
      templeEarrings(
        "Temple Jhumkas — Lakshmi Motif",
        "Domed jhumkas with a seated Lakshmi struck from the back, finished with a fringe of gold-washed beads.",
      ),
    ],
  },
  {
    slug: "banarasi-festive-set-teal",
    name: "Banarasi Festive Set — Peacock Teal",
    setType: "festive",
    priceCents: 38500,
    description:
      "Lightweight georgette Banarasi in peacock teal with silver zari butis, paired with teal glass bangles from Firozabad and Hyderabadi pearl drops.",
    imageHue: 185,
    motif: "temple",
    pieces: [
      {
        kind: "outfit",
        name: "Banarasi Georgette Saree — Peacock Teal",
        material: "Georgette",
        technique: "Handloom brocade with zari",
        detail:
          "An everyday-elegant Banarasi — georgette ground scattered with silver zari butis, woven in Varanasi.",
        sourceSlug: "kashi-silk-emporium",
        share: 0.64,
      },
      glass(
        "Peacock Glass Bangle Stack — 18 pieces",
        "Thin lampworked bangles in three teals with a silver-leaf line, sized to slide over the hand.",
      ),
      pearlEarrings(
        "Pearl Drop Jhumkas",
        "A single row of rice pearls under a silver dome, drilled and strung behind Charminar.",
      ),
    ],
  },
  {
    slug: "kanjivaram-bridal-set-marigold",
    name: "Kanjivaram Bridal Set — Marigold & Temple Border",
    setType: "bridal",
    priceCents: 69000,
    description:
      "A korvai-bordered Kanjivaram in marigold, with temple jewellery made ninety miles south — the border motif and the earrings share the same gopuram silhouette.",
    imageHue: 38,
    motif: "temple",
    inStock: 5,
    pieces: [
      {
        kind: "outfit",
        name: "Kanjivaram Silk Saree — Marigold with Temple Border",
        material: "Mulberry silk",
        technique: "Korvai temple border weaving",
        detail:
          "Body and border woven separately in different colours, then interlocked by hand — the join is the mark of a true korvai.",
        sourceSlug: "kanchi-heritage-looms",
        share: 0.6,
      },
      templeBangles(
        "Temple Kada Pair — Gopuram Band",
        "A heavy pair of kadas banded with miniature temple towers, raised from the reverse with a punch.",
      ),
      templeEarrings(
        "Gopuram Jhumkas",
        "Tiered like a temple roof, each tier struck separately and soldered, hung with gold-washed drops.",
      ),
    ],
  },
  {
    slug: "kanjivaram-festive-set-emerald",
    name: "Kanjivaram Festive Set — Emerald Checks",
    setType: "festive",
    priceCents: 61000,
    description:
      "Emerald and gold checked Kanjivaram with Cuttack filigree — silver drawn finer than thread and coiled into lace, against heavy silk.",
    imageHue: 155,
    motif: "temple",
    pieces: [
      {
        kind: "outfit",
        name: "Kanjivaram Silk Saree — Emerald Checks",
        material: "Mulberry silk",
        technique: "Handloom with zari border",
        detail: "A fine emerald-and-gold check across the body, with a plain zari border and contrast pallu.",
        sourceSlug: "kanchi-heritage-looms",
        share: 0.59,
      },
      filigreeBangles(
        "Tarakasi Filigree Bangles — Pair",
        "Two silver bangles built entirely from coiled wire, weighing almost nothing on the wrist.",
      ),
      filigreeEarrings(
        "Filigree Chandbali",
        "Crescent chandbalis filled with silver lace — three days of work per pair under a lamp in Cuttack.",
      ),
    ],
  },
  {
    slug: "bandhani-bridal-lehenga-set-maroon",
    name: "Bandhani Bridal Lehenga Set — Deep Maroon",
    setType: "bridal",
    priceCents: 74000,
    description:
      "A Kutch bandhani lehenga carrying several thousand hand-tied dots, with Jaipur lac bangles and temple jhumkas — three crafts, three states, one look.",
    imageHue: 345,
    motif: "bandhani",
    inStock: 4,
    pieces: [
      {
        kind: "outfit",
        name: "Bandhani Lehenga Set — Deep Maroon",
        material: "Gaji silk",
        technique: "Bandhani tie-dye",
        detail:
          "Every dot tied by fingernail before dyeing. The lehenga, blouse piece and dupatta are dyed as one lot so the maroon matches exactly.",
        sourceSlug: "kutch-bandhani-house",
        share: 0.62,
      },
      lac(
        "Maroon Lac Bangle Stack — 16 pieces",
        "A full forearm stack in maroon and gold, with tiny mirrors set into every fourth bangle.",
        0.16,
      ),
      templeEarrings(
        "Temple Jhumkas — Peacock Motif",
        "Peacocks raised from the back of each dome, with a double fringe of gold-washed beads.",
        0.22,
      ),
    ],
  },
  {
    slug: "kalamkari-lehenga-set-indigo",
    name: "Kalamkari Lehenga Set — Indigo Garden",
    setType: "festive",
    priceCents: 66000,
    description:
      "A lehenga drawn freehand with a bamboo kalam pen — no two panels identical — with silver filigree that echoes the linework.",
    imageHue: 220,
    motif: "paisley",
    inStock: 5,
    pieces: [
      {
        kind: "outfit",
        name: "Kalamkari Lehenga — Indigo Garden",
        material: "Cotton with silk lining",
        technique: "Hand-painted pen kalamkari",
        detail:
          "Drawn with fermented jaggery-iron ink, then built up in madder and indigo over seventeen washes in the Swarnamukhi river.",
        sourceSlug: "srikalahasti-kalamkari-studio",
        share: 0.6,
      },
      filigreeBangles(
        "Filigree Bangles — Vine Pattern",
        "Coiled silver vines that mirror the kalamkari border, left unpolished for a soft grey sheen.",
      ),
      filigreeEarrings(
        "Filigree Jhumkas — Open Dome",
        "Domes built from bare wire so the light passes straight through them.",
      ),
    ],
  },
  {
    slug: "pochampally-ikat-set-indigo",
    name: "Pochampally Ikat Set — Indigo Diamonds",
    setType: "everyday",
    priceCents: 27500,
    description:
      "Double ikat where the pattern lives in the yarn itself, with indigo glass bangles and small filigree studs — an everyday set that survives an office and a dinner.",
    imageHue: 225,
    motif: "ikat",
    inStock: 14,
    pieces: [
      {
        kind: "outfit",
        name: "Pochampally Ikat Saree — Indigo Diamonds",
        material: "Cotton silk",
        technique: "Double ikat resist dyeing",
        detail:
          "Warp and weft both resist-dyed before weaving, so the diamonds line up only if the weaver's tension is perfect.",
        sourceSlug: "pochampally-ikat-collective",
        share: 0.63,
      },
      glass(
        "Indigo Glass Bangle Stack — 12 pieces",
        "Two indigos and a clear, thin enough to wear a dozen without noticing them.",
      ),
      filigreeEarrings(
        "Filigree Studs — Small Rosette",
        "Coin-sized rosettes of coiled silver, light enough for all day.",
        0.24,
      ),
    ],
  },
  {
    slug: "pochampally-ikat-set-rust",
    name: "Pochampally Ikat Set — Rust & Ivory",
    setType: "everyday",
    priceCents: 26500,
    description:
      "Rust and ivory single ikat with pearl studs and clear glass bangles — the quietest set we make, and the one that goes with most things.",
    imageHue: 20,
    motif: "ikat",
    inStock: 16,
    pieces: [
      {
        kind: "outfit",
        name: "Pochampally Ikat Saree — Rust & Ivory",
        material: "Cotton silk",
        technique: "Single ikat weaving",
        detail: "Weft-dyed only, giving the soft feathered edge that tells single ikat from double.",
        sourceSlug: "pochampally-ikat-collective",
        share: 0.64,
      },
      glass(
        "Ivory Glass Bangle Stack — 10 pieces",
        "Milk-glass bangles with a single rust thread of enamel around each.",
      ),
      pearlEarrings(
        "Pearl Studs — Single Button",
        "One button pearl each, drilled and set on a silver post.",
        0.23,
      ),
    ],
  },
  {
    slug: "chanderi-ceremony-set-ivory",
    name: "Chanderi Ceremony Set — Ivory & Gold Buti",
    setType: "ceremony",
    priceCents: 23500,
    description:
      "Chanderi so sheer it reads as air, scattered with gold butis, with ivory lac bangles and pearl drops — made for daytime ceremonies.",
    imageHue: 45,
    motif: "blockprint",
    inStock: 12,
    pieces: [
      {
        kind: "outfit",
        name: "Chanderi Saree — Ivory with Gold Buti",
        material: "Chanderi silk-cotton",
        technique: "Handloom with zari buti",
        detail:
          "Woven from unglued yarn on a pit loom, which is what gives Chanderi its transparency and its faint sheen.",
        sourceSlug: "chanderi-weaver-society",
        share: 0.62,
      },
      lac(
        "Ivory Lac Bangle Stack — 8 pieces",
        "Pale lac bangles with a fine gold foil line, warm to the touch in a way glass never is.",
        0.16,
      ),
      pearlEarrings(
        "Pearl Drops — Twin Rice",
        "Two rice pearls on a plain silver hook. Nothing else.",
        0.22,
      ),
    ],
  },
  {
    slug: "chanderi-everyday-set-rose",
    name: "Chanderi Everyday Set — Rose Quartz",
    setType: "everyday",
    priceCents: 21500,
    description:
      "A soft rose Chanderi with rose glass bangles and small pearl studs — the set most of our customers buy first.",
    imageHue: 340,
    motif: "blockprint",
    inStock: 18,
    pieces: [
      {
        kind: "outfit",
        name: "Chanderi Saree — Rose Quartz",
        material: "Chanderi cotton-silk",
        technique: "Handloom with zari border",
        detail: "A plain rose body with a narrow zari border — Chanderi at its least decorated.",
        sourceSlug: "chanderi-weaver-society",
        share: 0.64,
      },
      glass(
        "Rose Glass Bangle Stack — 14 pieces",
        "Graded rose tones, from almost-clear to dusty pink.",
      ),
      pearlEarrings("Pearl Studs — Grey Button", "Naturally grey freshwater buttons, unbleached.", 0.23),
    ],
  },
  {
    slug: "chikankari-everyday-set-white",
    name: "Chikankari Set — White on White",
    setType: "everyday",
    priceCents: 19500,
    description:
      "White-on-white chikankari from a women-led atelier in old Lucknow, with clear glass bangles and filigree studs.",
    imageHue: 50,
    motif: "paisley",
    inStock: 20,
    pieces: [
      {
        kind: "outfit",
        name: "Chikankari Kurta — White on White",
        material: "Fine cotton mulmul",
        technique: "Chikankari hand embroidery",
        detail:
          "Six of the thirty-two chikankari stitches appear on this kurta, including the shadow-work bakhiya on the reverse.",
        sourceSlug: "lucknow-chikan-atelier",
        share: 0.63,
      },
      glass("Clear Glass Bangle Stack — 12 pieces", "Plain clear glass with a white enamel line.", 0.13),
      filigreeEarrings("Filigree Studs — Open Circle", "A ring of coiled silver, barely there.", 0.24),
    ],
  },
  {
    slug: "chikankari-ceremony-set-powder-blue",
    name: "Chikankari Ceremony Set — Powder Blue",
    setType: "ceremony",
    priceCents: 21000,
    description:
      "Powder blue chikankari with pearl jhumkas and lac bangles in a matching blue — cool enough for a summer ceremony.",
    imageHue: 205,
    motif: "paisley",
    inStock: 15,
    pieces: [
      {
        kind: "outfit",
        name: "Chikankari Kurta — Powder Blue",
        material: "Cotton-modal",
        technique: "Chikankari hand embroidery",
        detail: "Murri and phanda knots worked in white thread over a powder-blue ground.",
        sourceSlug: "lucknow-chikan-atelier",
        share: 0.62,
      },
      lac("Powder Blue Lac Bangles — 10 pieces", "Lac tinted to match the kurta, with silver foil.", 0.16),
      pearlEarrings("Pearl Jhumkas — Small Dome", "A shallow silver dome fringed with rice pearls.", 0.22),
    ],
  },
  {
    slug: "sanganer-everyday-set-indigo",
    name: "Sanganer Block Print Set — Indigo Buti",
    setType: "everyday",
    priceCents: 17500,
    description:
      "Hand block printed in Sanganer with carved teak blocks, no registration marks — small misalignments are the proof it was stamped by eye.",
    imageHue: 215,
    motif: "blockprint",
    inStock: 22,
    pieces: [
      {
        kind: "outfit",
        name: "Sanganer Block Print Kurta — Indigo Buti",
        material: "Cotton cambric",
        technique: "Hand block printing",
        detail: "A repeating buti stamped by hand across the body; the block itself was cut in the same workshop.",
        sourceSlug: "sanganer-print-workshop",
        share: 0.64,
      },
      glass("Indigo Glass Bangles — 10 pieces", "Deep indigo, flame-joined, slightly uneven by nature.", 0.13),
      filigreeEarrings("Filigree Studs — Square", "A small square of silver lace on a post.", 0.23),
    ],
  },
  {
    slug: "bandhani-festive-set-marigold",
    name: "Bandhani Festive Set — Marigold Dots",
    setType: "festive",
    priceCents: 24500,
    description:
      "Marigold bandhani from Bhuj with a matching lac stack from Jaipur — two Rajasthani-adjacent crafts that have travelled together for centuries.",
    imageHue: 40,
    motif: "bandhani",
    inStock: 13,
    pieces: [
      {
        kind: "outfit",
        name: "Bandhani Dupatta Set — Marigold",
        material: "Cotton",
        technique: "Bandhani tie-dye",
        detail: "Around four thousand knots tied by fingernail, then dyed in two baths.",
        sourceSlug: "kutch-bandhani-house",
        share: 0.62,
      },
      lac("Marigold Lac Bangles — 14 pieces", "Marigold and green lac, mirrored, in the Kutch palette.", 0.16),
      templeEarrings("Temple Studs — Sun Motif", "A small raised sun, struck rather than cast.", 0.22),
    ],
  },
  {
    slug: "kalamkari-ceremony-set-madder",
    name: "Kalamkari Ceremony Set — Madder & Indigo",
    setType: "ceremony",
    priceCents: 34500,
    description:
      "Narrative kalamkari panels in madder red and indigo, with filigree that took longer to make than the painting did.",
    imageHue: 10,
    motif: "paisley",
    inStock: 8,
    pieces: [
      {
        kind: "outfit",
        name: "Kalamkari Saree — Madder & Indigo Panels",
        material: "Handloom cotton",
        technique: "Hand-painted pen kalamkari",
        detail:
          "Each pallu panel tells a section of a story, drawn freehand — the artist signs the reverse of the border.",
        sourceSlug: "srikalahasti-kalamkari-studio",
        share: 0.6,
      },
      filigreeBangles("Filigree Bangles — Wide Cuff", "A single wide cuff of silver lace per wrist.", 0.18),
      filigreeEarrings("Filigree Chandbali — Large", "Full crescents, the largest pair we stock.", 0.22),
    ],
  },
  {
    slug: "banarasi-ceremony-set-ivory",
    name: "Banarasi Ceremony Set — Ivory & Silver Zari",
    setType: "ceremony",
    priceCents: 42000,
    description:
      "Ivory Banarasi with silver zari, pearl drops and clear glass — a deliberately quiet set for ceremonies where the bride is someone else.",
    imageHue: 48,
    motif: "temple",
    inStock: 9,
    pieces: [
      {
        kind: "outfit",
        name: "Banarasi Saree — Ivory & Silver Zari",
        material: "Katan silk",
        technique: "Handloom brocade with zari",
        detail: "Silver zari on an ivory ground, with a restrained border — about nine days on the loom.",
        sourceSlug: "kashi-silk-emporium",
        share: 0.63,
      },
      glass("Clear Glass Bangles — 16 pieces", "Plain clear glass with a silver-leaf line.", 0.13),
      pearlEarrings("Pearl Drops — Long Single", "One long baroque pearl on a silver hook.", 0.24),
    ],
  },
];

// ---------------------------------------------------------------------------
// Derived fields
// ---------------------------------------------------------------------------

const ARTISAN_SHARE = 0.55;
const LOGISTICS_SHARE = 0.18;

type SourceRow = (typeof sources)[number];

/** Split the artisan pool across pieces, giving the remainder to the garment
 *  so the parts always add back up to the pool exactly. */
function artisanPayments(set: SetSeed): number[] {
  const pool = Math.round(set.priceCents * ARTISAN_SHARE);
  const paid = set.pieces.map((p) => Math.round(pool * p.share));
  const drift = pool - paid.reduce((a, b) => a + b, 0);
  paid[0] += drift;
  return paid;
}

/** The set's journey is genuinely multi-town now: each piece is made somewhere
 *  different, then the three are brought together before export. */
function journeyFor(set: SetSeed, find: (slug: string) => SourceRow) {
  const steps = set.pieces.map((piece) => {
    const s = find(piece.sourceSlug);
    const verb =
      piece.kind === "outfit" ? "Garment made" : piece.kind === "bangles" ? "Bangles made" : "Earrings made";
    return {
      step: verb,
      place: `${s.city}, ${s.state}`,
      detail: `${piece.technique} at ${s.name}. Bought directly at the workshop's asking price.`,
    };
  });

  return JSON.stringify([
    ...steps,
    {
      step: "Matched as a set",
      place: "Mumbai consolidation hub",
      detail:
        "The three pieces meet for the first time here, where we check the colours against each other in daylight before packing.",
    },
    {
      step: "Export",
      place: "Mumbai air freight",
      detail: "Customs-cleared and fully insured as a single parcel.",
    },
    {
      step: "Home",
      place: "Seattle, Washington",
      detail: "Unpacked, inspected, photographed and listed by the Dhruva team.",
    },
  ]);
}

/** Artisan pay now lives per piece, so the product only carries the two shares
 *  that are not attributable to a single maker. */
function costBreakdownFor(priceCents: number) {
  const artisan = Math.round(priceCents * ARTISAN_SHARE);
  const logistics = Math.round(priceCents * LOGISTICS_SHARE);
  return JSON.stringify({ logisticsCents: logistics, marginCents: priceCents - artisan - logistics });
}

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.setPiece.deleteMany();
  await prisma.product.deleteMany();
  await prisma.source.deleteMany();
  await prisma.user.deleteMany();

  const find = (slug: string) => {
    const s = sources.find((x) => x.slug === slug);
    if (!s) throw new Error(`Unknown source slug: ${slug}`);
    return s;
  };

  const sourceIds = new Map<string, string>();
  for (const s of sources) {
    const created = await prisma.source.create({ data: s });
    sourceIds.set(s.slug, created.id);
  }

  let pieceCount = 0;
  for (const set of sets) {
    const lead = find(set.pieces[0].sourceSlug);
    const paid = artisanPayments(set);

    await prisma.product.create({
      data: {
        slug: set.slug,
        name: set.name,
        setType: set.setType,
        region: `${lead.city}, ${lead.state}`,
        priceCents: set.priceCents,
        description: set.description,
        journey: journeyFor(set, find),
        costBreakdown: costBreakdownFor(set.priceCents),
        imageHue: set.imageHue,
        motif: set.motif,
        inStock: set.inStock ?? 10,
        sourceId: sourceIds.get(set.pieces[0].sourceSlug)!,
        pieces: {
          create: set.pieces.map((piece, i) => ({
            kind: piece.kind,
            name: piece.name,
            material: piece.material,
            technique: piece.technique,
            detail: piece.detail,
            artisanCents: paid[i],
            position: i,
            sourceId: sourceIds.get(piece.sourceSlug)!,
          })),
        },
      },
    });
    pieceCount += set.pieces.length;
  }

  // Demo account for trying the site: demo@dhruva.shop / dhruva-demo-1
  await prisma.user.create({
    data: {
      email: "demo@dhruva.shop",
      name: "Demo Shopper",
      passwordHash: await bcrypt.hash("dhruva-demo-1", 12),
    },
  });

  console.log(
    `Seeded ${sources.length} workshops, ${sets.length} sets, ${pieceCount} pieces, 1 demo user.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
