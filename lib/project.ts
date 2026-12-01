/**
 * Single source of truth for every factual claim on valesofhumberbrampton.com.
 * Both visible pages and JSON-LD structured data read from this module so
 * search engines and visitors always see consistent, verifiable information.
 *
 * Source provenance checked December 1, 2026:
 * - Official builder page: https://trinitypoint.com/communities/vales-of-the-humber
 * - Official Trinity Point builder overview: https://trinitypoint.com/about
 * - City of Brampton Secondary Plan Area 50 (Vales of the Humber) & Gore Meadows
 * - Sibling Team Arora community sites: orchardparkbycaivan.com,
 *   naveraatmayfieldvillage.com, fiveoaksoakville.co, auralakeviewvillage.org
 */

export const SITE_URL = "https://valesofhumberbrampton.com";

export const DATES = {
  published: "2026-12-01",
  modified: "2026-12-01",
  checkedLabel: "December 1, 2026",
} as const;

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const PROJECT = {
  name: "Vales of the Humber",
  longName: "Vales of the Humber Brampton by Trinity Point",
  shortBrand: "Vales of the Humber",
  seoTitle:
    "Vales of the Humber Brampton by Trinity Point | 42′, 45′ & 47′ Detached Homes",
  builder: "Trinity Point",
  builderLegal: "Trinity Point Developments",
  builderGroup: "Greenpark Group",
  officialUrl: "https://trinitypoint.com/communities/vales-of-the-humber",
  builderAboutUrl: "https://trinitypoint.com/about",
  status: "Coming Soon · VIP Registration Open",
  homeTypes: "42′, 45′ & 47′ Single-Detached Homes",
  tagline: "Executive valley living where Brampton, Bolton, and Vaughan meet.",
  summary:
    "Vales of the Humber by Trinity Point is a coming-soon collection of 42′, 45′ and 47′ single-detached homes at Countryside Drive and McVean Drive in northeast Brampton, surrounded by parks, ravines, and green spaces.",
} as const;

export const ADDRESS = {
  intersection: "Countryside Drive & McVean Drive",
  neighbourhood: "Vales of the Humber",
  municipality: "Brampton",
  area: "Northeast Brampton",
  region: "ON",
  regionName: "Ontario",
  country: "CA",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Countryside+Drive+and+McVean+Drive+Brampton+ON",
} as const;

export const CONTACT = {
  team: "Team Arora",
  agent: "Parveen Arora",
  brokerage: "RE/MAX Real Estate Centre Inc., Brokerage",
  phone: "+1-416-910-8923",
  phoneDisplay: "416-910-8923",
  email: "parveen@teamarora.com",
  website: "https://www.teamarora.com/",
} as const;

export const DISCLAIMER =
  "Independent real estate information website operated by Team Arora (RE/MAX Real Estate Centre Inc., Brokerage). We do not represent the builder, Trinity Point Developments. Vales of the Humber pricing, floor plans, model names, exact lot depths, deposit structures, closing dates, and specifications have not yet been publicly released by Trinity Point and are subject to change without notice. Illustrations and neighbourhood imagery are artist’s concepts or illustrative scenes. Registration requests information from Team Arora and does not reserve a home, lot, or builder allocation. Not intended to solicit buyers or sellers already under contract. E.&O.E.";

export const NAV_LINKS = [
  { href: "/#overview", label: "Overview" },
  { href: "/#collections", label: "42′–47′ Homes" },
  { href: "/location", label: "Location & Transit" },
  { href: "/#communities", label: "GTA Communities" },
  { href: "/blog", label: "Blog & Guides" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const KEY_FACTS = [
  {
    label: "Lot Collection",
    value: "42′, 45′ & 47′",
    detail: "Spacious single-detached executive homes",
  },
  {
    label: "Location",
    value: "Countryside & McVean",
    detail: "Vales of the Humber, Northeast Brampton",
  },
  {
    label: "Developer",
    value: "Trinity Point",
    detail: "Greenpark Group division · HCRA & Tarion backed",
  },
  {
    label: "Release Status",
    value: "Coming Soon",
    detail: "Register with Team Arora for first-release alerts",
  },
] as const;

export interface HomeCollectionPreview {
  id: string;
  badge: string;
  lotWidth: string;
  name: string;
  headline: string;
  description: string;
  idealFor: string;
  highlights: string[];
  interestValue: string;
}

export const HOME_COLLECTIONS: HomeCollectionPreview[] = [
  {
    id: "42-foot",
    badge: "Coming Soon · 42′ Lots",
    lotWidth: "42′",
    name: "42′ Single-Detached Collection",
    headline: "Refined family detached living in an executive ravine pocket",
    description:
      "Trinity Point’s 42-foot detached lots offer an attainable entry into Vales of the Humber’s prized single-detached streetscape, balancing generous interior proportions with low-maintenance frontages near parks and trails.",
    idealFor:
      "Move-up townhome and semi-detached owners stepping into full detached space in northeast Brampton",
    highlights: [
      "Full single-detached privacy with architectural brick and stone elevations",
      "Designed for modern family living with open kitchens and bright principal rooms",
      "Register to receive 42′ floor plans, square footages, and first-release pricing",
    ],
    interestValue: "42′ Single-Detached Homes",
  },
  {
    id: "45-foot",
    badge: "Coming Soon · 45′ Lots",
    lotWidth: "45′",
    name: "45′ Single-Detached Collection",
    headline: "Generous proportions built for growing and multi-generational homes",
    description:
      "Stepping up to a 45-foot frontage unlocks wider foyers, expanded great rooms, and flexible upper-floor suites suited for extended families who want room to gather without leaving the Brampton–Vaughan border.",
    idealFor:
      "Growing families and multi-generational households prioritizing bedroom count and backyard depth",
    highlights: [
      "Broader curb presence lining Vales of the Humber’s tree-lined crescents",
      "Room for dedicated main-floor offices, formal dining, and spacious mudrooms",
      "Register to receive 45′ lot availability, model drawings, and deposit schedules",
    ],
    interestValue: "45′ Single-Detached Homes",
  },
  {
    id: "47-foot",
    badge: "Coming Soon · 47′ Lots",
    lotWidth: "47′",
    name: "47′ Executive Detached Collection",
    headline: "Flagship estate-calibre widths at the crest of the Humber Valley",
    description:
      "The widest lots confirmed in Trinity Point’s upcoming Vales of the Humber release bring commanding architectural facades, expansive entertaining zones, and long-term resale prestige in northeast Brampton’s premier corridor.",
    idealFor:
      "Executive buyers seeking flagship lot frontage minutes from Vaughan, Bolton, and Highway 427",
    highlights: [
      "Premier streetscape presence among Vales of the Humber’s luxury detached homes",
      "Ideal canvas for gourmet kitchens, secondary suites, and custom Design Studio finishes",
      "Register early for first access to limited 47′ lots and green-space backing opportunities",
    ],
    interestValue: "47′ Single-Detached Homes",
  },
];

export const BUYER_PILLARS = [
  {
    eyebrow: "01 · Tri-City Hub",
    title: "Brampton, Bolton & Vaughan in minutes",
    body: "Positioned at Countryside Drive and McVean Drive in northeast Brampton, Vales of the Humber connects effortlessly to Vaughan employment hubs, Bolton’s village amenities, and Brampton’s established retail corridors.",
  },
  {
    eyebrow: "02 · Humber Valley Nature",
    title: "Framed by ravines, parks & trails",
    body: "Bordered by the West Humber River Valley system and minutes from Claireville Conservation Area, residents step directly into protected woodlots, walking trails, and neighbourhood green spaces.",
  },
  {
    eyebrow: "03 · Executive Lot Widths",
    title: "True 42′, 45′ & 47′ detached lots",
    body: "Unlike compact infill developments, Trinity Point’s coming-soon release focuses exclusively on wide single-detached lots engineered for multi-generational comfort and lasting neighbourhood value.",
  },
  {
    eyebrow: "04 · Proven Pedigree",
    title: "Trinity Point & Greenpark legacy",
    body: "Operating under the Greenpark Group umbrella with five decades of GTA homebuilding roots, Trinity Point builds HCRA-licensed, Tarion-backed communities focused on connectivity and active streetscapes.",
  },
] as const;

export interface AmenityCategory {
  id: string;
  label: string;
  summary: string;
  items: string[];
  note?: string;
}

export const AMENITY_CATEGORIES: AmenityCategory[] = [
  {
    id: "transit",
    label: "Highways & Transit",
    summary:
      "Direct east-Brampton arterial routes linking smoothly to Highways 427, 407, 410, Vaughan, and GO Transit.",
    items: [
      "Countryside Drive & McVean Drive (community intersection)",
      "The Gore Road & Mayfield Road arterial corridors",
      "Highway 427 (direct north-south link to Major Mackenzie, Hwy 7 & Pearson Airport)",
      "Highway 407 ETR (east-west expressway across Peel & York Region)",
      "Highway 50 (quick connection to Bolton & Vaughan industrial hubs)",
      "Highway 410 (accessible west via Mayfield Rd & Bovaird Dr)",
      "Bramalea GO Station (Kitchener Line commuter rail)",
      "Brampton Transit routes along Countryside, McVean & The Gore Rd + Züm corridors",
    ],
  },
  {
    id: "parks",
    label: "Valley, Parks & Trails",
    summary:
      "Protected Humber River valley ravines, conservation trails, and neighbourhood green spaces surrounding the community.",
    items: [
      "West Humber River Valley & ravine trail network",
      "Claireville Conservation Area (hiking, wildlife & equestrian trails)",
      "Vales of the Humber neighbourhood parks & playgrounds",
      "Gore Meadows Community Park, sports fields & spray pad",
      "Heart Lake Conservation Park (short drive west along Mayfield/Bovaird)",
      "Kortright Centre for Conservation (east in Vaughan)",
      "Boyd Conservation Park (Woodbridge / Vaughan)",
      "Caledon Trailway & Bolton riverfront parks",
    ],
  },
  {
    id: "recreation",
    label: "Recreation & Libraries",
    summary:
      "Anchored by Brampton’s flagship Gore Meadows Community Centre & Library right along The Gore Road.",
    items: [
      "Gore Meadows Community Centre & Library (10150 The Gore Rd)",
      "Gore Meadows Aquatic Centre (lap & leisure pools)",
      "Gore Meadows Indoor Walking Track, Gymnasium & Fitness Centre",
      "Gore Meadows Outdoor Ice Rink Pavilion",
      "Brampton Public Library — Gore Meadows Branch",
      "Castlemore Golf & Country Club",
      "Woodbridge Pool & Memorial Arena (nearby in Vaughan)",
      "Vaughan Mills & Canada’s Wonderland (short drive east)",
    ],
  },
  {
    id: "grocery",
    label: "Shopping & Plazas",
    summary:
      "Boutique local conveniences along The Gore Road plus major supermarkets and regional shopping hubs.",
    items: [
      "Shoppes of Wildfield (The Gore Rd — local retail, dental & services)",
      "The Gore Rd & Castlemore Rd commercial plazas",
      "Fortinos, FreshCo & Sobeys along the Castlemore / Bovaird / Airport corridors",
      "Walmart Supercentre, Canadian Tire & Winners (Airport Rd & Bovaird hubs)",
      "Shoppers Drug Mart & neighbourhood pharmacies",
      "South Asian specialty grocers & fresh produce markets across east Brampton",
      "Bramalea City Centre & Trinity Common Mall",
      "Vaughan Mills & Woodbridge Market Lane",
    ],
  },
  {
    id: "schools",
    label: "Schools & Education",
    summary:
      "Public and Catholic schools serving northeast Brampton under PDSB and DPCDSB.",
    items: [
      "Countryside Village Public School (PDSB · JK–8)",
      "Castlemore Public School (PDSB · JK–8)",
      "Castle Oaks Public School (PDSB · JK–8)",
      "Castlebrooke Secondary School (PDSB · Gr. 9–12)",
      "Louise Arbour Secondary School (PDSB · Gr. 9–12)",
      "St. André Bessette Catholic Elementary School (DPCDSB · JK–8)",
      "Father Francis McSpiritt Catholic Elementary School (DPCDSB · JK–8)",
      "Cardinal Ambrozic Catholic Secondary School (DPCDSB · Gr. 9–12)",
    ],
    note: "Important: School boundaries in fast-growing Brampton subdivisions are reviewed annually and are never guaranteed. Always verify exact assigned schools by street address with the Peel District School Board (PDSB) or Dufferin-Peel Catholic District School Board (DPCDSB).",
  },
  {
    id: "health",
    label: "Healthcare & Services",
    summary:
      "Full-service regional hospital care plus everyday clinics, dental offices, and pharmacies nearby.",
    items: [
      "William Osler Health System — Brampton Civic Hospital",
      "Cortellucci Vaughan Hospital (accessible east along Major Mackenzie Dr)",
      "Family medical & walk-in clinics along McVean Dr, Castlemore Rd & The Gore Rd",
      "Dental, optical & physiotherapy clinics at Shoppes of Wildfield",
      "LifeLabs & diagnostic centres in east Brampton",
      "Major Canadian bank branches along Castlemore & Airport Rd",
    ],
  },
  {
    id: "dining",
    label: "Dining & Everyday Life",
    summary:
      "Cafes, bakeries, family restaurants, and diverse culinary spots spanning northeast Brampton and Woodbridge.",
    items: [
      "Local cafes, bakeries & takeout plazas on The Gore Rd & Castlemore Rd",
      "South Asian fine dining, sweet shops & tandoori kitchens in east Brampton",
      "Classic Italian eateries & espresso bars minutes east in Woodbridge / Vaughan",
      "Bolton village cafes & weekend patios minutes north along Hwy 50",
      "Family casual dining clusters along Bovaird Dr & Airport Rd",
      "Fresh seasonal farm stands across neighbouring Caledon",
    ],
  },
];

export interface RelatedCommunity {
  name: string;
  builder: string;
  city: string;
  intersection: string;
  homeTypes: string;
  highlight: string;
  url: string;
  canonicalUrl: string;
  ctaLabel: string;
  comparisonSlug: string;
}

/**
 * Cross-linked sibling Team Arora pre-construction portals with clean referral UTM tags.
 * Connects Vales of the Humber Brampton seamlessly with Orchard Park (Caledon),
 * Navera at Mayfield Village (Brampton), Five Oaks (Oakville), and Aura (Mississauga).
 */
export const RELATED_COMMUNITIES: RelatedCommunity[] = [
  {
    name: "Orchard Park by Caivan",
    builder: "Caivan Communities",
    city: "South Caledon",
    intersection: "Mayfield Rd & Chinguacousy Rd",
    homeTypes: "Single Detached Homes & Townhomes",
    highlight:
      "Caivan’s upcoming South Caledon master-planned community right along the Mayfield corridor — ideal if you want Caledon conservation living with both townhome and detached options.",
    url: "https://orchardparkbycaivan.com/?utm_source=valesofhumberbrampton.com&utm_medium=referral&utm_campaign=orchard_park",
    canonicalUrl: "https://orchardparkbycaivan.com",
    ctaLabel: "Visit Orchard Park Caledon",
    comparisonSlug: "vales-of-the-humber-brampton-vs-orchard-park-caledon",
  },
  {
    name: "Navera at Mayfield Village",
    builder: "DiGreen Homes",
    city: "Northeast Brampton",
    intersection: "Countryside Dr & Torbram Rd",
    homeTypes: "38′, 41′ & 45′ Single-Detached Homes",
    highlight:
      "Just west along Countryside Drive from Vales of the Humber, Navera offers already-released 38′, 41′ & 45′ detached floor plans and deposit schedules in Brampton’s Mayfield Village.",
    url: "https://naveraatmayfieldvillage.com/?utm_source=valesofhumberbrampton.com&utm_medium=referral&utm_campaign=navera_mayfield_village",
    canonicalUrl: "https://naveraatmayfieldvillage.com",
    ctaLabel: "Visit Navera Mayfield Village",
    comparisonSlug:
      "vales-of-the-humber-brampton-vs-navera-mayfield-village",
  },
  {
    name: "Five Oaks Oakville",
    builder: "Caivan Communities",
    city: "North Oakville",
    intersection: "Dundas St W & Neyagawa Blvd",
    homeTypes: "Freehold Townhomes & 40′–50′ Detached Homes",
    highlight:
      "Flagship North Oakville living beside Lions Valley Park and Sixteen Mile Creek with released floor plans and pricing for buyers cross-shopping Peel and Halton executive homes.",
    url: "https://fiveoaksoakville.co/?utm_source=valesofhumberbrampton.com&utm_medium=referral&utm_campaign=five_oaks_oakville",
    canonicalUrl: "https://fiveoaksoakville.co",
    ctaLabel: "Visit Five Oaks Oakville",
    comparisonSlug: "vales-of-the-humber-brampton-vs-five-oaks-oakville",
  },
  {
    name: "Aura at Lakeview Village",
    builder: "Caivan Communities",
    city: "Mississauga Waterfront",
    intersection: "Lakeshore Rd E & Dixie / Cawthra",
    homeTypes: "Waterfront Stacked Townhomes (Main & Upper)",
    highlight:
      "Lake Ontario waterfront stacked townhomes in Mississauga’s landmark Lakeview Village master plan — a compelling alternative for lower entry pricing and faster downtown Toronto access.",
    url: "https://www.auralakeviewvillage.org/?utm_source=valesofhumberbrampton.com&utm_medium=referral&utm_campaign=aura_lakeview_village",
    canonicalUrl: "https://www.auralakeviewvillage.org/",
    ctaLabel: "Visit Aura Lakeview Village",
    comparisonSlug:
      "vales-of-the-humber-brampton-vs-aura-lakeview-village",
  },
];

export const FAQ = [
  {
    q: "What is Vales of the Humber by Trinity Point in Brampton?",
    a: "Vales of the Humber is a coming-soon collection of 42′, 45′ and 47′ single-detached homes by Trinity Point Developments in northeast Brampton, Ontario. Located at Countryside Drive and McVean Drive, the community sits within Brampton’s established Vales of the Humber executive valley neighbourhood.",
  },
  {
    q: "Where exactly is Trinity Point’s Vales of the Humber located?",
    a: "Trinity Point places its upcoming Vales of the Humber release at Countryside Drive and McVean Drive in east/northeast Brampton (Secondary Plan Area 50). The pocket is framed by parks, green spaces, and the West Humber River Valley, with quick access to Brampton, Bolton, and Vaughan.",
  },
  {
    q: "What lot widths and home types are planned for this release?",
    a: "According to Trinity Point’s official Vales of the Humber page (checked December 1, 2026), this release features single-detached homes on 42′, 45′ and 47′ lots. Specific model names, square footages, bedroom configurations, and architectural elevations will be confirmed upon official release.",
  },
  {
    q: "Are Vales of the Humber prices, floor plans, and deposit schedules out yet?",
    a: "Not yet. Trinity Point currently lists Vales of the Humber as Coming Soon and has not publicly released official price lists, floor plan PDFs, or deposit structures. Registering with Team Arora places you on our priority VIP list to receive official builder packages the moment they are announced.",
  },
  {
    q: "Who is the builder, Trinity Point Developments?",
    a: "Trinity Point Developments is a Vaughan-based real estate developer operating as a division of the Greenpark Group (founded in 1967) and led by Julian Baldassarra. Trinity Point is licensed through the Home Construction Regulatory Authority (HCRA) and backs its new homes with Ontario’s Tarion New Home Warranty Program.",
  },
  {
    q: "How convenient is the commute to Vaughan, Bolton, Highway 427, and Highway 407?",
    a: "Because Vales of the Humber sits in northeast Brampton near Countryside Drive, McVean Drive, and The Gore Road, drivers have rapid access east to Highway 50, Vaughan, and Highway 427, south to Highway 407 ETR, north to Bolton, and west along Mayfield Road or Bovaird Drive toward Highway 410 and Bramalea GO.",
  },
  {
    q: "What parks, recreation centres, and schools are near Countryside & McVean?",
    a: "Residents are minutes from Gore Meadows Community Centre & Library (10150 The Gore Rd), the West Humber River Valley trails, Claireville Conservation Area, and Shoppes of Wildfield. Nearby public and Catholic schools include Countryside Village PS, Castlemore PS, Castlebrooke SS, St. André Bessette CES, and Cardinal Ambrozic CSS — always confirm exact address catchments directly with PDSB or DPCDSB.",
  },
  {
    q: "How does Vales of the Humber compare with Navera at Mayfield Village or Orchard Park by Caivan?",
    a: "Vales of the Humber (Countryside & McVean) puts you right on the Brampton–Vaughan–Bolton border with wider 42′, 45′ and 47′ detached lots by Trinity Point. Just west along Countryside Drive at Torbram Rd, Navera at Mayfield Village (naveraatmayfieldvillage.com) offers released 38′–45′ detached plans by DiGreen Homes; further northwest at Mayfield & Chinguacousy, Orchard Park by Caivan (orchardparkbycaivan.com) offers both Singles and Townhomes in South Caledon.",
  },
  {
    q: "Can I also compare Vales of the Humber with Oakville or Mississauga pre-construction?",
    a: "Yes. Many GTA West buyers cross-shop northeast Brampton executive detached homes against North Oakville’s Five Oaks Oakville (fiveoaksoakville.co) for Halton living, or Mississauga’s Aura at Lakeview Village (auralakeviewvillage.org) for lower-maintenance waterfront townhomes closer to downtown Toronto.",
  },
  {
    q: "Does registering on valesofhumberbrampton.com reserve a lot or home?",
    a: "No. Submitting a registration sends your request to Team Arora (Parveen Arora, RE/MAX Real Estate Centre Inc., Brokerage) for independent buyer representation and VIP release updates. It does not reserve a lot, guarantee builder allocation, or create an Agreement of Purchase and Sale. You can call Team Arora directly at 416-910-8923.",
  },
] as const;

export const FORM_OPTIONS = {
  interest: [
    "42′ Single-Detached Homes",
    "45′ Single-Detached Homes",
    "47′ Single-Detached Homes",
    "All 42′–47′ Detached Options",
    "Help me decide",
  ],
  workingWithRealtor: ["No", "Yes"],
  heardAbout: [
    "Google Search",
    "Google Ads",
    "Social Media (Instagram / Facebook)",
    "Friend or Family Referral",
    "Team Arora Website / Email",
    "Other",
  ],
} as const;
