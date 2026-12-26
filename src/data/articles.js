/**
 * Demo editorial content for the RealtyPro Journal.
 * 15 sample articles with body sections used by the article detail page.
 */
import { PHOTOS, STOCK_ARCH, STOCK_CITY } from "../assets/images";

const a = (id, title, category, author, date, image, excerpt, body) => ({
  id,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  title,
  category,
  author,
  date,
  image,
  excerpt,
  body: body.map(([h, p]) => ({ heading: h, paragraphs: Array.isArray(p) ? p : [p] })),
  words: body.reduce((n, [, p]) => n + (Array.isArray(p) ? p.join(" ") : p).split(" ").length, 0) + 120,
});

export const articles = [
  a(
    "art-01",
    "The quiet case for buying the worst house on the best street",
    "Buying Guides",
    "Beatrice Okonkwo",
    "2026-02-18",
    PHOTOS.townhouse,
    "Why condition is negotiable and location is not — and how to price the difference correctly before you make an offer.",
    [
      [
        "Condition is a number, location is a constant",
        "A tired kitchen, dated bathrooms and a garden that has gone feral all have a price, and that price is usually far lower than the discount buyers imagine. Location cannot be renovated. The street, the catchment, the walk to the station and the light across the park are fixed the day you complete.",
      ],
      [
        "How to price the work honestly",
        "Get three quotes before you offer, not after. Add a contingency of fifteen to twenty per cent, then subtract the full figure from what the street's best comparable property achieved. If the number still works on paper, the house is probably worth a second viewing.",
      ],
      [
        "The traps that look like opportunities",
        "Structural movement, Japanese knotweed, short leases and access disputes are not cosmetic problems with cosmetic prices. Commission a survey, read it properly, and be willing to walk away — the discipline is what makes the strategy work.",
      ],
    ]
  ),
  a(
    "art-02",
    "What a good letting agent actually does for the fee",
    "Renting Guides",
    "Noor Haddad",
    "2026-02-11",
    PHOTOS.living,
    "Referencing, compliance, inventory and negotiation: the unglamorous work that separates a smooth tenancy from an expensive one.",
    [
      [
        "Referencing is the whole job",
        "The difference between a good tenancy and a bad one is usually decided before anyone moves in. Proper referencing checks income, employment, previous landlords and credit history — and, crucially, it interprets what it finds rather than simply collecting documents.",
      ],
      [
        "Compliance is not optional",
        "Gas safety, electrical certification, smoke and carbon monoxide alarms, deposit protection and right-to-rent checks all carry statutory deadlines. A competent agent keeps these on a calendar so the landlord never has to think about them.",
      ],
      [
        "The value of a written inventory",
        "A detailed inventory with dated photographs protects both sides at the end of a tenancy. It is the single most common point of dispute, and the cheapest to get right at the start.",
      ],
    ]
  ),
  a(
    "art-03",
    "Warm minimalism: the interiors trend that finally grew up",
    "Interior Design",
    "Clara Mendes",
    "2026-02-04",
    PHOTOS.kitchen,
    "After a decade of grey, colour and texture are returning — but the discipline of minimalism is staying put.",
    [
      [
        "From cold to considered",
        "The minimalism of the 2010s was about absence: white walls, empty surfaces, nothing on show. The version arriving now keeps the restraint but adds warmth — plaster instead of paint, oak instead of lacquer, linen instead of nothing at all.",
      ],
      [
        "Three materials that do the work",
        "Lime-plastered walls, unfinished or lightly oiled timber and a single natural stone are usually enough. Add texture rather than colour and the room reads as calm without reading as empty.",
      ],
      [
        "Lighting is the real luxury",
        "Layer three sources — one low, one at eye level, one from above — on separate dimmers, and avoid a single central pendant. Almost every interior that photographs beautifully follows this rule.",
      ],
    ]
  ),
  a(
    "art-04",
    "Understanding yield: the number investors get wrong",
    "Property Investment",
    "Priya Raghavan",
    "2026-01-29",
    STOCK_ARCH[3],
    "Gross yield is a headline. Net yield is a decision. Here is how to calculate the figure that actually predicts your return.",
    [
      [
        "Gross versus net",
        "Gross yield divides annual rent by the purchase price. It is quick, comparable and almost always flattering. Net yield subtracts service charges, insurance, maintenance, voids, management fees and taxes — which is where the real answer lives.",
      ],
      [
        "The void assumption",
        "Most investors assume zero empty months. A prudent model assumes one to two per year, particularly in markets with high tenant turnover. That single assumption often changes a marginal deal into a poor one.",
      ],
      [
        "Growth is not yield",
        "Capital appreciation and rental income are different instruments with different risks. Decide which one your strategy depends on, and be honest about what happens if the growth does not arrive.",
      ],
    ]
  ),
  a(
    "art-05",
    "A neighbourhood guide to living in the Eixample",
    "Location Guides",
    "Rafael Duarte",
    "2026-01-22",
    STOCK_CITY[1],
    "Grid streets, interior courtyards and modernista façades: how Barcelona's most famous district actually lives day to day.",
    [
      [
        "Reading a building",
        "In the Eixample the value is in the plan. Cross-ventilated flats with an exterior gallery and an interior courtyard are the ones to fight for; single-aspect apartments on an interior shaft should be priced accordingly.",
      ],
      [
        "Daily life on foot",
        "Markets, schools, clinics and the metro are all within ten minutes of almost any address in the district. It is one of the few European neighbourhoods where a car is genuinely optional.",
      ],
      [
        "What to budget for",
        "Community fees in restored buildings vary widely and can be significant where lifts, façades and roofs are being renewed. Ask for the last three years of meeting minutes before you offer.",
      ],
    ]
  ),
  a(
    "art-06",
    "Selling in winter: why the quiet season can be the smart one",
    "Selling Guides",
    "Julian Ferraro",
    "2026-01-15",
    PHOTOS.living,
    "Fewer listings means less competition. With the right preparation, a winter sale can outperform a spring one.",
    [
      [
        "Less competition is a real advantage",
        "Inventory in most prime markets falls sharply between November and February. The buyers who remain are serious, often chain-free, and typically motivated by a deadline of their own.",
      ],
      [
        "Make the house work in low light",
        "Warm lighting at 2700K, heavy curtains open, a fire lit if you have one, and viewings scheduled between eleven and three when daylight is strongest. Small adjustments, measurable difference in feedback.",
      ],
      [
        "Price to the audience that exists",
        "With fewer buyers active, aspirational pricing is punished quickly. Price within one to two per cent of the best comparable and the property becomes the reference point rather than the outlier.",
      ],
    ]
  ),
  a(
    "art-07",
    "Off-plan purchases: the questions to ask before you commit",
    "Buying Guides",
    "Ingrid Solheim",
    "2026-01-08",
    STOCK_ARCH[2],
    "Deposit stages, build warranties, specification changes and exit options — the checklist every off-plan buyer needs.",
    [
      [
        "Who is building it",
        "Look at the developer's completed schemes, not their renders. Visit one if you can. A track record of handing over on time and to specification is worth more than any brochure.",
      ],
      [
        "Deposits and stage payments",
        "Understand exactly when each payment falls due and what happens if completion is delayed. Stage payments tied to construction milestones are safer than large upfront sums.",
      ],
      [
        "Specification is a contract",
        "Fixtures, finishes and appliance brands should be annexed to the contract. 'Or equivalent' is where value is quietly lost between reservation and handover.",
      ],
    ]
  ),
  a(
    "art-08",
    "How to read a survey without panicking",
    "Buying Guides",
    "Henrik Vos",
    "2025-12-18",
    STOCK_ARCH[7],
    "Most survey reports are long, technical and written defensively. Here is how to extract what matters.",
    [
      [
        "Start with the summary",
        "Surveyors lead with their ratings for a reason. Red items are defects that affect value or safety now; amber items are ones to monitor or budget for. Almost every report contains both.",
      ],
      [
        "Distinguish age from defect",
        "A 1920s house with lime mortar will show movement, damp readings and uneven floors. That is often the building behaving exactly as it should. Subsidence, failed lintels and rot are not.",
      ],
      [
        "Use the report to negotiate properly",
        "Quotes beat adjectives. Get a builder to price the works, then present the figure with the survey attached. Vague requests for money are refused; specific ones are considered.",
      ],
    ]
  ),
  a(
    "art-09",
    "The return of the formal dining room",
    "Interior Design",
    "Clara Mendes",
    "2025-12-11",
    PHOTOS.kitchen,
    "Open-plan living is not disappearing, but a separate room for long dinners is quietly back in demand.",
    [
      [
        "Why the room returned",
        "After years of everything happening in one large space, buyers are rediscovering the pleasure of a room with a door — somewhere to sit for four hours without staring at the washing up.",
      ],
      [
        "How to design one",
        "A table that seats eight comfortably, lighting on a dimmer at roughly 75 centimetres above the surface, and a rug large enough that chairs stay on it when pulled out. Nothing else is essential.",
      ],
      [
        "What it adds in value",
        "In family houses a proper dining room is increasingly cited in buyer briefings. It rarely adds value on its own, but it is frequently the reason a house is chosen over a comparable one.",
      ],
    ]
  ),
  a(
    "art-10",
    "Property taxes across eight markets, explained simply",
    "Property Investment",
    "Priya Raghavan",
    "2025-12-04",
    STOCK_CITY[4],
    "Stamp duties, transfer taxes, annual property taxes and capital gains — a plain-language comparison for cross-border buyers.",
    [
      [
        "The tax you pay once",
        "Purchase taxes vary enormously: from a few per cent in several Gulf and Asian markets to double-digit transfer duties in parts of Europe. It is a first-day cost and should be budgeted before anything else.",
      ],
      [
        "The tax you pay every year",
        "Annual property taxes and wealth taxes are recurring costs that affect net yield directly. In some cities they are modest; in others they materially change the investment case.",
      ],
      [
        "The tax you pay on exit",
        "Capital gains treatment, and whether it applies to primary residences, differs by jurisdiction and by how long you have owned. Take local advice before you plan a disposal.",
      ],
    ]
  ),
  a(
    "art-11",
    "Renovating for resale: the five rooms that pay back",
    "Selling Guides",
    "Theodore Vance",
    "2025-11-27",
    PHOTOS.kitchen,
    "Where renovation money actually returns — and the four places it almost never does.",
    [
      [
        "Kitchen and principal bathroom",
        "These two rooms still return the most, but only at the level of the street. Over-improving for the neighbourhood rarely pays: match the standard of the best comparable, do not exceed it.",
      ],
      [
        "Light, flow and storage",
        "Removing a single awkward wall, adding a roof light or building proper storage often changes how a house feels more than any fixture upgrade. Buyers describe these properties as 'bright' and 'easy'.",
      ],
      [
        "Where the money disappears",
        "Swimming pools, elaborate home cinemas, over-specified landscaping and converted garages are the classic examples of spend that is rarely recovered at sale.",
      ],
    ]
  ),
  a(
    "art-12",
    "Living well in a small footprint",
    "Interior Design",
    "Sakura Mori",
    "2025-11-20",
    PHOTOS.penthouse,
    "Tokyo's compact apartments have perfected the art of generous living in limited space. Five principles worth stealing.",
    [
      [
        "One material, used everywhere",
        "Consistency of floor, wall and joinery finish makes a small apartment read as one continuous space. Visual noise is what makes rooms feel small.",
      ],
      [
        "Furniture that leaves the floor visible",
        "Raised legs, wall-mounted units and floating vanities keep sightlines open. The more floor you can see, the larger the room appears.",
      ],
      [
        "Storage as architecture",
        "Full-height joinery, deep drawers instead of shelves, and a place for everything before you move in. In a compact home, clutter is the enemy of calm.",
      ],
    ]
  ),
  a(
    "art-13",
    "The first twenty-four hours in a new city",
    "Location Guides",
    "Amara Lindqvist",
    "2025-11-13",
    STOCK_CITY[2],
    "Before the viewings start: how to understand a neighbourhood in a single day of walking.",
    [
      [
        "Arrive without an appointment",
        "Walk the street at eight in the morning, at two and at ten at night. A neighbourhood that feels calm at midday may be a very different place after the bars close.",
      ],
      [
        "Follow the daily errands",
        "Find the nearest supermarket, pharmacy, park and transit entrance. These four distances shape daily life more than any architectural detail.",
      ],
      [
        "Talk to people who already live there",
        "Café owners, doormen and dog walkers know more about a street than any listing description. Ask what they would change about living here.",
      ],
    ]
  ),
  a(
    "art-14",
    "Fixed rate or variable: choosing a mortgage structure",
    "Property Investment",
    "Beatrice Okonkwo",
    "2025-11-06",
    STOCK_ARCH[5],
    "Rate cycles, break clauses and the value of certainty — how to think about the decision before you speak to a lender.",
    [
      [
        "What you are really buying",
        "A fixed rate buys certainty: you know the payment for a defined period. A variable rate buys the chance of a lower payment and the risk of a higher one. Neither is objectively better.",
      ],
      [
        "Stress-test your own budget",
        "Model the payment at two percentage points above the rate you are offered. If that figure is uncomfortable, the fixed option is probably the wiser one regardless of the headline rate.",
      ],
      [
        "Read the early repayment terms",
        "Portability, overpayment allowances and early repayment charges matter more than most borrowers expect, particularly if there is any chance of moving during the term.",
      ],
    ]
  ),
  a(
    "art-15",
    "Why the brochure still matters in a digital market",
    "Market Reports",
    "Julian Ferraro",
    "2025-10-30",
    PHOTOS.model,
    "Photography, paper and restraint: what the best agencies understood long before the portals arrived.",
    [
      [
        "Presentation signals value",
        "A listing photographed in flat light with a wide-angle lens tells a buyer the agency is not paying attention. Buyers read presentation as a proxy for how the sale will be run.",
      ],
      [
        "Edit ruthlessly",
        "Twelve excellent photographs beat forty adequate ones. The same applies to description: say what is unusual about the property and leave out the adjectives.",
      ],
      [
        "Paper anchors attention",
        "A printed document is read slowly and kept. In a market where every listing lives on the same portals, the physical piece is often the one that is remembered at the decision stage.",
      ],
    ]
  ),
];

export const ARTICLE_CATEGORIES = [
  "All",
  "Buying Guides",
  "Selling Guides",
  "Renting Guides",
  "Interior Design",
  "Property Investment",
  "Location Guides",
  "Market Reports",
];

export const getArticle = (idOrSlug) => articles.find((x) => x.id === idOrSlug || x.slug === idOrSlug);
