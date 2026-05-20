export const meta = {
  title: "KR Flower Market",
  subtitle: "Designing for fragility at 3am",
  course: "Creative Engineering Design · PD203",
  habitat: "KR Market, Bengaluru",
  year: "2024",
  team: ["Dania", "Pallav", "Sher", "Shreya", "Yash"],
  role: "Research, ideation, QFD synthesis, FMEA & TRIZ analysis",
  duration: "6-month habitat study",
  tag: "Habitat Study · Systems Design",
};

/** Scroll chapters for project chrome & progress */
export const chapters = [
  { id: "opening", label: "Open", short: "00" },
  { id: "context", label: "Context", short: "01" },
  { id: "problem", label: "Problem", short: "02" },
  { id: "ecosystem", label: "Ecosystem", short: "03" },
  { id: "research", label: "Research", short: "04" },
  { id: "insights", label: "Insights", short: "05" },
  { id: "requirements", label: "Requirements", short: "06" },
  { id: "solutions", label: "Solutions", short: "07" },
  { id: "process", label: "Process", short: "08" },
  { id: "system", label: "System", short: "09" },
  { id: "close", label: "Close", short: "10" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export const stakeholders = [
  {
    id: "florist",
    label: "Florist",
    pain: "2-day lifespan forces panic pricing before 8am",
    need: "Preserve margin during peak competition hours",
  },
  {
    id: "garland",
    label: "Garland maker",
    pain: "Joint strain, finger damage from needle-and-thread repetition",
    need: "Ergonomics without losing craft speed",
  },
  {
    id: "porter",
    label: "Porter",
    pain: "Load-bearing in heat, poor footwear, circulation blocked",
    need: "Stable carry + clear paths in dense stalls",
  },
  {
    id: "infra",
    label: "Infrastructure",
    pain: "Storage, preservation, display density in 47,000 sq m",
    need: "Space-efficient cold-chain at stall scale",
  },
];

export const competitive = {
  title: "Benchmark",
  products: [
    { name: "RipeLocker", freshness: 5, transport: 4, display: 1, stack: 4 },
    { name: "Procona", freshness: 2, transport: 3, display: 4, stack: 4 },
    { name: "Our direction", freshness: 5, transport: 5, display: 5, stack: 5, highlight: true },
  ],
  note: "QFD positioned our concept between industrial cold-chain and market-practical portability.",
};

export const hero = {
  headline: "When flowers live two days,\nevery hour is inventory.",
  dek: "A systems design case study at Asia's largest flower market—mapping invisible labor, engineering requirements, and cold-chain interventions for vendors who never sleep.",
  stats: [
    { value: "47,000", label: "sq m market area" },
    { value: "1,200", label: "vendors" },
    { value: "~48h", label: "target shelf-life extension" },
  ],
};

export const context = {
  title: "Context",
  body: "K.R. Market—named after Krishna Rajendra Wodeyar—is Bangalore's oldest market, buried in the dense commercial heart of Chickpet. Its flower section is one of Asia's largest wholesale markets: a nocturnal economy of fragrance, competition, and perishability.",
  points: [
    "Wholesale and retail trade across every scale of bloom",
    "Peak demand collapses into festival and wedding seasons",
    "Infrastructure, florists, garland makers, porters, and sweepers form interdependent clusters",
  ],
};

export const problem = {
  title: "Problem framing",
  quote: {
    text: "By 8am I'm forced to sell at a lower price—or lose everything when the flowers wither. Most blooms only live two days.",
    attribution: "Subbakka, flower vendor · 30 years at KR Market",
  },
  clusters: [
    {
      id: "freshness",
      label: "Freshness & loss",
      pains: [
        "2-day flower lifespan drives panic pricing",
        "No preservation during transport or display",
        "Wastage erodes already thin margins",
      ],
    },
    {
      id: "labor",
      label: "Invisible labor",
      pains: [
        "Garland makers: joint pain, finger strain, 3am–10pm shifts",
        "Porters: load-bearing, heat, inadequate footwear",
        "Vendors: nocturnal routine, fierce price competition",
      ],
    },
    {
      id: "space",
      label: "Space & display",
      pains: [
        "Bags of flowers block circulation",
        "Cannot stack without damaging blooms",
        "Improper display accelerates wilting",
      ],
    },
  ],
  shortlisted: [
    "Flower storage & preservation",
    "Garland workstation ergonomics",
    "Display & transport containers",
    "Load-bearing aids for porters",
  ],
};

export const research = {
  title: "Research",
  methods: [
    { name: "Ethnography", detail: "On-site observation in underground market sections" },
    { name: "Roleplay", detail: "First-person narratives (vendor, garland maker)" },
    { name: "Interviews", detail: "Florists, garland makers, infrastructure stakeholders" },
    { name: "ISQ & market data", detail: "Indian floriculture growth · Karnataka yield statistics" },
    { name: "Product benchmark", detail: "Existing preservation & logistics systems globally" },
  ],
  personas: [
    {
      name: "Subbakka",
      role: "Wholesale florist",
      insight: "Midnight opening, peak sales 6–8am, outsources garlands to neighborhood women on daily wage.",
    },
    {
      name: "Venkatesh",
      role: "Garland maker",
      insight: "Natural sitting posture preferred over desk; needle-and-thread repetition damages fingers over years.",
    },
  ],
};

export const insights = {
  title: "Key insights",
  items: [
    {
      title: "Perishability is the business model",
      body: "The market doesn't fail because of lack of effort—it fails because time is the primary competitor.",
    },
    {
      title: "Transport is where damage begins",
      body: "Flowers arrive damaged before they are ever displayed; containers lack cushioning, climate control, and stack logic.",
    },
    {
      title: "Display and storage are the same object",
      body: "QFD revealed vendors need one container that transports, displays, and stacks—not three separate hacks.",
    },
    {
      title: "Ergonomics is economic",
      body: "Garland makers reject finger protectors for dexterity—any solution must protect without slowing craft.",
    },
  ],
};

export const requirements = {
  title: "Engineering requirements",
  intro: "We translated qualitative pain into measurable technical targets—competing against systems like RipeLocker and Procona.",
  metrics: [
    { label: "Shelf life", ideal: "0.5–1.5°C · >85% RH · <0.5ppm ethylene", rank: 1 },
    { label: "Transport damage", ideal: "<5% mass damaged per container", rank: 5 },
    { label: "Handling", ideal: "<90s per 100m · ≤3kg container", rank: 5 },
    { label: "Display", ideal: "≥66% transparent surface", rank: 4 },
    { label: "Stacking", ideal: ">2 units per m² vertical", rank: 4 },
  ],
  attributes: [
    "Maintain freshness",
    "Secure transport",
    "Easy to handle",
    "Displayable",
    "Stackable & space efficient",
  ],
};

export const concepts = {
  title: "Design direction",
  intro: "Ideation across transport, packaging, and display converged on three complementary cold-chain concepts—validated through FMEA and TRIZ contradiction solving.",
  solutions: [
    {
      id: "cooling-cart",
      name: "Modular Flower Cooling Cart",
      tagline: "Mobile preservation + display at the stall",
      description:
        "A wheeled modular cart with detachable cooling unit, HDPE structure, PUF insulation, and transparent panels for customer-facing display while maintaining temperature with dry ice.",
      features: [
        "Symmetrical loading to prevent tip-over",
        "Interlocking stack points with grip improvements",
        "Rubber handle grip · upgraded wheels",
        "Double-sealed joints for dry ice containment",
      ],
      materials: "HDPE · PUF foam · synthetic rubber seals",
      impact: "Extends workable selling window by targeting +24h freshness under field conditions.",
      fmea: [
        { risk: "Insufficient cooling", rpn: 12, action: "Recalculate dry ice volume" },
        { risk: "Cart tips over", rpn: 16, action: "Symmetrical loading · lower COG" },
        { risk: "Stack collapse", rpn: 24, action: "Grip + interlocking improvements" },
      ],
      triz: "Cool internal environment without fluctuation when lid opens",
    },
    {
      id: "cool-stack",
      name: "Cool Stack",
      tagline: "Stackable units on a shared refrigeration base",
      description:
        "Trolley-mounted stackable storage units with bottom refrigeration—vertical cold air transfer across interlocked containers for bulk transport without sacrificing lower-unit access.",
      features: [
        "Solar-assisted refrigeration direction",
        "Lightweight fiberglass interlocks",
        "Shock-absorbing padded layers",
        "Elevated bottom compartments for access",
      ],
      materials: "Passive cooling · insulation · airflow channels",
      impact: "Addresses multi-container logistics for high-volume festival weeks.",
      fmea: [
        { risk: "Circulation failure", rpn: 27, action: "Detection + backup cooling loop" },
        { risk: "Stack topple", rpn: 24, action: "Reinforced interlock points" },
        { risk: "Bottom access blocked", rpn: 21, action: "Elevated container lip design" },
      ],
      triz: "Refrigerate multiple units without blocking lower-container access",
    },
    {
      id: "insulating-bag",
      name: "Insulating Flower Bag",
      tagline: "Foldable cold-chain for last-mile carry",
      description:
        "Foldable cuboidal skeleton with dry ice chamber, transparent tarpaulin faces, and canvas insulation—stacks flat when empty, protects during home-to-market commute.",
      features: [
        "Recycled aluminum skeleton",
        "Thermal mass pockets in storage area",
        "Moisture-wicking interior surface",
        "Folds for space-efficient return trips",
      ],
      materials: "Recycled aluminum · canvas · HDPE tarpaulin · insulating foam",
      impact: "Reduces damage and wilting during the vendor's 20-minute pre-dawn commute.",
      fmea: [
        { risk: "Outer layer stress", rpn: 24, action: "Resistant mesh reinforcement" },
        { risk: "Strap degradation", rpn: 32, action: "Multiple strap redundancy" },
        { risk: "Framework buckling", rpn: 20, action: "Angular supports in fold skeleton" },
      ],
      triz: "Insulate without condensation damage to petals",
    },
  ],
};

export const process = {
  title: "Process depth",
  intro: "Six decks. One habitat. Full engineering design arc—from ethnography in Chickpet to FMEA and TRIZ on cold-chain concepts.",
  phases: [
    {
      step: "01",
      name: "Opportunity finding",
      deck: "KR Flower Market 1",
      tools: "Clusters · user groups · roleplay · interviews · ISQ · market study",
      outcome: "12 problems shortlisted to 4 feasible high-impact zones",
      detail: [
        "38 pages of habitat immersion in KR Market, Chickpet",
        "Roleplay narratives: Subbakka (vendor), Venkatesh (garland maker)",
        "Interviews across florists, makers, porters, tea sellers, customers",
        "ISQ on Indian floriculture scale and Karnataka yield data",
      ],
    },
    {
      step: "02",
      name: "Requirements",
      deck: "KR Flower Market 2",
      tools: "Technical metrics · ideal/marginal values · Kano framing",
      outcome: "Measurable targets for temperature, humidity, ethylene, damage rate",
      detail: [
        "Shelf life: 0.5–1.5°C, >85% RH, <0.5ppm ethylene",
        "Transport damage ratio, 100m carry time, container weight ≤3kg",
        "Display transparency ≥66%, vertical stack density >2/m²",
      ],
    },
    {
      step: "03",
      name: "QFD & SNPS",
      deck: "KR Flower Market 3",
      tools: "House of quality · SNPS · problem analysis matrices",
      outcome: "Product attribute priorities vs RipeLocker / Procona",
      detail: [
        "Weighted technical parameters (K1–K9 correlation matrix)",
        "Competitive scoring on freshness, transport, display, stackability",
        "Problem analysis linking vendor statements to engineering metrics",
      ],
    },
    {
      step: "04",
      name: "Function structure & ideation",
      deck: "KR Flower Market 4",
      tools: "Function trees · brainstorming · morphological charts · team scoring",
      outcome: "Top ideas across transport, packaging, display, freshness",
      detail: [
        "Function structure: Display · Payment · Freshness · Transport",
        "Round 1 & 2 scoring across team (Dania, Pallav, Sher, Shreya, Yash)",
        "Winning themes: portable cooling unit, controlled atmosphere packaging, modular display",
      ],
    },
    {
      step: "05",
      name: "FMEA",
      deck: "KR Flower Market 5",
      tools: "Failure modes · RPN prioritization · action tracking",
      outcome: "Risk mitigations for cooling, structure, wheels, stacking",
      detail: [
        "Modular Flower Cooling Cart — primary FMEA artifact",
        "Cool Stack and Insulating Bag — secondary FMEA 2.0 passes",
        "Highest RPN drivers: stacking collapse, cooling inconsistency, wheel wear",
      ],
    },
    {
      step: "06",
      name: "TRIZ",
      deck: "KR Flower Market 6",
      tools: "Function analysis · contradictions · ideal final solutions",
      outcome: "Resolved cooling vs accessibility vs weight tradeoffs",
      detail: [
        "Contradiction: refrigerate without blocking lower-unit access",
        "Ideal: solar-assisted cooling, fiberglass interlocks, vertical air channel",
        "Thermal mass pockets + moisture-wicking to prevent petal condensation",
      ],
    },
  ],
};

export const systemThinking = {
  title: "System thinking",
  body: "The market is not a single user—it is a supply chain that breathes at night.",
  flow: [
    "Farm / auction pickup",
    "Pre-dawn transport",
    "Stall display & negotiation",
    "Garland outsourcing",
    "End-of-day waste or discount dump",
  ],
  note: "Our interventions sit at the transport–display hinge—the highest-leverage point before margin collapse.",
};

export const impact = {
  title: "Impact & scope",
  items: [
    "Projected +24h freshness window under controlled micro-climate",
    "<5% transport damage target vs unprotected baskets",
    "Stackable display enables circulation in dense stalls",
    "Modular cooling reduces forced 8am loss pricing",
  ],
  future: [
    "Vendor co-design pilot with 2–3 stalls",
    "Ethylene absorber integration from ideation shortlist",
    "Garland workstation as phase-two ergonomic system",
    "Low-cost passive cooling variant without grid dependency",
  ],
};

export const reflection = {
  title: "Reflection",
  body: "This project taught me that world-class design research isn't about tools—it's about respecting the tempo of someone's livelihood. TRIZ and FMEA matter only when Subbakka's 8am deadline is the brief.",
  learnings: [
    "Lead with human story, support with engineering rigor",
    "Prototype with vendors, not only in studio foam",
    "A live project experience can carry full process depth—if the narrative is designed, not dumped",
  ],
};

export const enter = {
  title: "KR Flower Market",
  subtitle: "A live project study",
  cta: "Enter project",
  hint: "Scroll · Explore · Full case depth",
};
