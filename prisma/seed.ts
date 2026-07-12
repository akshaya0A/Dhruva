import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const sources = [
  {
    slug: "kashi-silk-emporium",
    name: "Kashi Silk Emporium",
    city: "Varanasi",
    state: "Uttar Pradesh",
    lat: 25.3176,
    lng: 82.9739,
    craft: "Banarasi brocade weaving",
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
    since: 1980,
    story:
      "A women-led atelier in old Lucknow practicing all 32 traditional chikankari stitches. Embroiderers are paid per piece at rates set openly by the atelier's own council.",
  },
];

type ProductSeed = {
  slug: string;
  name: string;
  category: string;
  fabric: string;
  technique: string;
  priceCents: number;
  description: string;
  imageHue: number;
  motif: string;
  sourceSlug: string;
  inStock?: number;
};

// Journey + cost breakdown are generated per-product below.
const products: ProductSeed[] = [
  {
    slug: "banarasi-katan-silk-saree-crimson",
    name: "Banarasi Katan Silk Saree — Crimson & Gold",
    category: "saree",
    fabric: "Katan silk",
    technique: "Handloom brocade with zari",
    priceCents: 28900,
    description:
      "A classic Banarasi in deep crimson katan silk, woven with gold zari kalga-and-bel motifs. Fifteen days on the loom in Peeli Kothi, Varanasi.",
    imageHue: 350,
    motif: "paisley",
    sourceSlug: "kashi-silk-emporium",
  },
  {
    slug: "banarasi-georgette-saree-teal",
    name: "Banarasi Georgette Saree — Peacock Teal",
    category: "saree",
    fabric: "Georgette",
    technique: "Handloom brocade with zari",
    priceCents: 21500,
    description:
      "Lightweight georgette Banarasi in peacock teal with silver zari butis — an everyday-elegant take on the Varanasi classic.",
    imageHue: 185,
    motif: "temple",
    sourceSlug: "kashi-silk-emporium",
  },
  {
    slug: "kanjivaram-silk-saree-marigold",
    name: "Kanjivaram Silk Saree — Marigold with Temple Border",
    category: "saree",
    fabric: "Mulberry silk",
    technique: "Korvai temple border weaving",
    priceCents: 34900,
    description:
      "Pure mulberry silk in marigold yellow with a hand-interlocked maroon korvai temple border. Woven over twelve days in Kanchipuram.",
    imageHue: 40,
    motif: "temple",
    sourceSlug: "kanchi-heritage-looms",
  },
  {
    slug: "kanjivaram-silk-saree-emerald",
    name: "Kanjivaram Silk Saree — Emerald Checks",
    category: "saree",
    fabric: "Mulberry silk",
    technique: "Korvai temple border weaving",
    priceCents: 31900,
    description:
      "Emerald green body with traditional kattam checks and a gold zari pallu depicting rudraksha beads.",
    imageHue: 150,
    motif: "temple",
    sourceSlug: "kanchi-heritage-looms",
  },
  {
    slug: "pochampally-ikat-saree-indigo",
    name: "Pochampally Ikat Saree — Indigo Geometric",
    category: "saree",
    fabric: "Cotton-silk",
    technique: "Double ikat resist dyeing",
    priceCents: 18500,
    description:
      "Telangana double ikat where the geometric pattern is dyed into the threads before weaving — the design is identical on both faces.",
    imageHue: 230,
    motif: "ikat",
    sourceSlug: "pochampally-ikat-collective",
  },
  {
    slug: "chanderi-saree-blush",
    name: "Chanderi Cotton-Silk Saree — Blush & Silver",
    category: "saree",
    fabric: "Chanderi cotton-silk",
    technique: "Handloom with zari buti",
    priceCents: 14500,
    description:
      "Featherlight sheer Chanderi in blush pink with scattered silver ashrafi butis. Woven on pit looms in the old fort town.",
    imageHue: 345,
    motif: "blockprint",
    sourceSlug: "chanderi-weaver-society",
  },
  {
    slug: "kalamkari-saree-madder",
    name: "Kalamkari Narrative Saree — Madder Red",
    category: "saree",
    fabric: "Cotton",
    technique: "Hand-painted pen kalamkari",
    priceCents: 24500,
    description:
      "A hand-drawn kalamkari saree telling scenes from the Ramayana in natural madder, indigo, and iron-black inks. One artist, one pen, six weeks.",
    imageHue: 15,
    motif: "paisley",
    sourceSlug: "srikalahasti-kalamkari-studio",
  },
  {
    slug: "chikankari-kurta-white",
    name: "Chikankari Kurta — Classic White on White",
    category: "kurta",
    fabric: "Fine cotton mulmul",
    technique: "Chikankari hand embroidery",
    priceCents: 8900,
    description:
      "White-on-white shadow-work chikankari on breathable mulmul cotton. Hand-embroidered in old Lucknow using six traditional stitches.",
    imageHue: 45,
    motif: "blockprint",
    sourceSlug: "lucknow-chikan-atelier",
  },
  {
    slug: "chikankari-kurta-sage",
    name: "Chikankari Kurta — Sage Green",
    category: "kurta",
    fabric: "Cotton-modal",
    technique: "Chikankari hand embroidery",
    priceCents: 9800,
    description:
      "Sage green kurta with murri and phanda stitchwork across the yoke — everyday chikankari with modern drape.",
    imageHue: 120,
    motif: "blockprint",
    sourceSlug: "lucknow-chikan-atelier",
  },
  {
    slug: "block-print-kurta-indigo",
    name: "Sanganeri Block Print Kurta — Indigo Buti",
    category: "kurta",
    fabric: "Cotton cambric",
    technique: "Hand block printing",
    priceCents: 6500,
    description:
      "Crisp cambric kurta stamped with indigo floral butis using hand-carved teak blocks in Sanganer, Jaipur.",
    imageHue: 225,
    motif: "blockprint",
    sourceSlug: "sanganer-print-workshop",
  },
  {
    slug: "ikat-kurta-rust",
    name: "Pochampally Ikat Kurta — Rust Arrows",
    category: "kurta",
    fabric: "Handloom cotton",
    technique: "Single ikat weaving",
    priceCents: 7800,
    description:
      "Rust and off-white single ikat kurta with the arrowhead pattern Pochampally is famous for.",
    imageHue: 20,
    motif: "ikat",
    sourceSlug: "pochampally-ikat-collective",
  },
  {
    slug: "bandhani-lehenga-maroon",
    name: "Bandhani Lehenga Set — Deep Maroon",
    category: "lehenga",
    fabric: "Gaji silk",
    technique: "Bandhani tie-dye",
    priceCents: 42000,
    description:
      "A festive Kutchi lehenga in deep maroon gaji silk carrying over 6,000 hand-tied bandhani dots, paired with a mirror-work blouse and dupatta.",
    imageHue: 355,
    motif: "bandhani",
    sourceSlug: "kutch-bandhani-house",
  },
  {
    slug: "kalamkari-lehenga-indigo",
    name: "Kalamkari Lehenga — Indigo Garden",
    category: "lehenga",
    fabric: "Cotton with silk lining",
    technique: "Hand-painted pen kalamkari",
    priceCents: 38500,
    description:
      "Hand-painted tree-of-life panels in indigo and madder circle the full flare of this lehenga. Painted over five weeks in Srikalahasti.",
    imageHue: 240,
    motif: "paisley",
    sourceSlug: "srikalahasti-kalamkari-studio",
  },
  {
    slug: "chanderi-lehenga-gold",
    name: "Chanderi Lehenga — Turmeric Gold",
    category: "lehenga",
    fabric: "Chanderi silk-cotton",
    technique: "Handloom with zari border",
    priceCents: 29500,
    description:
      "Sheer turmeric-gold Chanderi lehenga with a woven zari border — light enough to dance in, rich enough for a wedding.",
    imageHue: 42,
    motif: "temple",
    sourceSlug: "chanderi-weaver-society",
  },
  {
    slug: "bandhani-dupatta-marigold",
    name: "Bandhani Dupatta — Marigold & Rose",
    category: "dupatta",
    fabric: "Georgette",
    technique: "Bandhani tie-dye",
    priceCents: 5900,
    description:
      "Marigold georgette dupatta with rose-pink bandhani dots, tied knot by knot by women artisans in Bhuj.",
    imageHue: 38,
    motif: "bandhani",
    sourceSlug: "kutch-bandhani-house",
  },
  {
    slug: "banarasi-dupatta-silver",
    name: "Banarasi Dupatta — Ivory & Silver Zari",
    category: "dupatta",
    fabric: "Katan silk",
    technique: "Handloom brocade",
    priceCents: 9500,
    description:
      "Ivory katan silk dupatta with silver zari jaal — a single piece can lift the plainest outfit.",
    imageHue: 200,
    motif: "paisley",
    sourceSlug: "kashi-silk-emporium",
  },
  {
    slug: "phulkari-style-dupatta-kalamkari",
    name: "Kalamkari Dupatta — Peacock Story",
    category: "dupatta",
    fabric: "Cotton silk",
    technique: "Hand-painted pen kalamkari",
    priceCents: 7200,
    description:
      "A hand-drawn peacock-and-vine narrative in natural dyes, from a single artist's pen in Srikalahasti.",
    imageHue: 165,
    motif: "paisley",
    sourceSlug: "srikalahasti-kalamkari-studio",
  },
  {
    slug: "sanganeri-fabric-jaal",
    name: "Sanganeri Block Print Fabric — Mughal Jaal (per yard)",
    category: "fabric",
    fabric: "Cotton cambric",
    technique: "Hand block printing",
    priceCents: 1800,
    description:
      "Classic Mughal jaal in madder red and black on off-white cambric, block printed by hand. Sold by the yard, 44-inch width.",
    imageHue: 10,
    motif: "blockprint",
    sourceSlug: "sanganer-print-workshop",
    inStock: 200,
  },
  {
    slug: "pochampally-ikat-fabric-teal",
    name: "Pochampally Ikat Fabric — Teal Diamonds (per yard)",
    category: "fabric",
    fabric: "Handloom cotton",
    technique: "Single ikat weaving",
    priceCents: 2400,
    description:
      "Teal-and-white diamond ikat yardage woven in Bhoodan Pochampally. Perfect for cushions, jackets, and dresses. 44-inch width.",
    imageHue: 180,
    motif: "ikat",
    sourceSlug: "pochampally-ikat-collective",
    inStock: 150,
  },
  {
    slug: "chanderi-fabric-rose",
    name: "Chanderi Fabric — Rose with Gold Buti (per yard)",
    category: "fabric",
    fabric: "Chanderi cotton-silk",
    technique: "Handloom with zari buti",
    priceCents: 2900,
    description:
      "Sheer rose Chanderi with woven gold butis, straight off the pit looms of Chanderi. 44-inch width, sold by the yard.",
    imageHue: 340,
    motif: "temple",
    sourceSlug: "chanderi-weaver-society",
    inStock: 120,
  },
];

function journeyFor(p: ProductSeed, city: string, state: string) {
  return JSON.stringify([
    {
      step: "Made",
      place: `${city}, ${state}`,
      detail: `${p.technique} by artisans at the partner workshop.`,
    },
    {
      step: "Quality check & purchase",
      place: `${city}, ${state}`,
      detail:
        "Bought directly from the workshop at their asking price — no middlemen, price recorded below.",
    },
    {
      step: "Export",
      place: "Mumbai / Chennai air freight",
      detail: "Consolidated shipment, customs-cleared, fully insured.",
    },
    {
      step: "Home",
      place: "Seattle, Washington",
      detail: "Inspected, photographed, and listed by the Dhruva team.",
    },
  ]);
}

// Transparent cost split: what the artisan/store received, logistics, our margin.
function costBreakdownFor(priceCents: number) {
  const artisan = Math.round(priceCents * 0.55);
  const logistics = Math.round(priceCents * 0.18);
  const margin = priceCents - artisan - logistics;
  return JSON.stringify({ artisanCents: artisan, logisticsCents: logistics, marginCents: margin });
}

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.source.deleteMany();
  await prisma.user.deleteMany();

  const sourceMap = new Map<string, string>();
  for (const s of sources) {
    const created = await prisma.source.create({ data: s });
    sourceMap.set(s.slug, created.id);
  }

  for (const p of products) {
    const src = sources.find((s) => s.slug === p.sourceSlug)!;
    await prisma.product.create({
      data: {
        slug: p.slug,
        name: p.name,
        category: p.category,
        fabric: p.fabric,
        technique: p.technique,
        region: `${src.city}, ${src.state}`,
        priceCents: p.priceCents,
        description: p.description,
        journey: journeyFor(p, src.city, src.state),
        costBreakdown: costBreakdownFor(p.priceCents),
        imageHue: p.imageHue,
        motif: p.motif,
        inStock: p.inStock ?? 10,
        sourceId: sourceMap.get(p.sourceSlug)!,
      },
    });
  }

  // Demo account for trying the site: demo@dhruva.shop / dhruva-demo-1
  await prisma.user.create({
    data: {
      email: "demo@dhruva.shop",
      name: "Demo Shopper",
      passwordHash: await bcrypt.hash("dhruva-demo-1", 12),
    },
  });

  console.log(`Seeded ${sources.length} sources, ${products.length} products, 1 demo user.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
