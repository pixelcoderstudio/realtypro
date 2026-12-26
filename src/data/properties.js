/**
 * RealtyPro — demo property dataset.
 * All listings below are fictional sample content created for this template.
 * They do not represent real availability, sales or reservations.
 *
 * HOW TO EDIT: each entry below is one listing. Change any field freely —
 * `images` accepts imported assets (see src/assets/images.js) or remote URLs.
 * Derived fields (reference, slug, amenities, nearby, floor-plan variant) are
 * attached by `enrich()` at the bottom of this file.
 */
import { EXTERIORS, INTERIORS, galleryFor } from "../assets/images";
import { agents } from "./agents";
import { CITY_LANDMARKS } from "./locations";

const AMENITY_POOL = [
  "Infinity swimming pool",
  "Private gym & wellness suite",
  "24-hour concierge",
  "Covered parking",
  "Smart home system",
  "Sea or river view",
  "Private terrace",
  "Gated security",
  "Children's play area",
  "Temperature-controlled wine cellar",
  "EV charging point",
  "Spa & sauna",
  "Residents' co-working lounge",
  "Landscaped roof garden",
  "Maid's room",
  "Outdoor kitchen & BBQ deck",
  "Private lift lobby",
  "Residents' cinema room",
];

const INTERIOR_FEATURES = [
  "Floor-to-ceiling glazing with slim aluminium frames",
  "Wide-plank engineered oak flooring throughout",
  "Bespoke joinery with integrated appliances",
  "Underfloor heating and zoned climate control",
  "Book-matched marble to kitchen and principal bathroom",
  "Hand-finished plaster walls with concealed lighting",
  "Acoustic glazing to all street-facing rooms",
];

const EXTERIOR_FEATURES = [
  "Private landscaped garden with mature planting",
  "Infinity-edge pool with overflow terrace",
  "Shaded outdoor dining loggia",
  "Secure gated entry with video intercom",
  "Stone-paved arrival court with turning circle",
  "Rooftop terrace with panoramic skyline views",
  "Direct access to a landscaped promenade",
];

const rows = [
  // ————————————————————————————— Dubai
  {
    id: "RP-1001", title: "Casa Lumen — Cliffside Villa", type: "Villa", purpose: "buy",
    city: "Dubai", price: 4850000, beds: 5, baths: 6, area: 7400, furnished: "Furnished",
    status: "Available", featured: true, popularity: 96, listedOn: "2026-01-14", yearBuilt: 2023,
    blurb: "A cantilevered stone villa set above the Gulf, with an infinity pool, five bedroom suites and a private gallery wing that opens onto the water.",
  },
  {
    id: "RP-1002", title: "Meridian Tower Skyline Penthouse", type: "Penthouse", purpose: "buy",
    city: "Dubai", price: 3200000, beds: 4, baths: 5, area: 4120, furnished: "Furnished",
    status: "New", featured: true, popularity: 91, listedOn: "2026-02-02", yearBuilt: 2025,
    blurb: "Full-floor penthouse with a 270-degree terrace, private lift lobby and a living room that frames the skyline like a stage set.",
  },
  {
    id: "RP-1003", title: "Marina Gate Residence 2201", type: "Apartment", purpose: "buy",
    city: "Dubai", price: 1180000, beds: 2, baths: 3, area: 1860, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 74, listedOn: "2025-12-08", yearBuilt: 2021,
    blurb: "A calm two-bedroom residence above the marina, with a wide corner balcony and a kitchen designed for people who actually cook.",
  },
  {
    id: "RP-1004", title: "Al Barari Garden Villa", type: "Villa", purpose: "buy",
    city: "Dubai", price: 2650000, beds: 5, baths: 5, area: 6240, furnished: "Semi-Furnished",
    status: "Available", featured: false, popularity: 82, listedOn: "2025-11-19", yearBuilt: 2020,
    blurb: "Wrapped in botanical gardens and water features, this villa trades skyline for birdsong without leaving the city.",
  },

  // ————————————————————————————— London
  {
    id: "RP-1005", title: "Cadogan Crescent Townhouse", type: "House", purpose: "buy",
    city: "London", price: 6400000, beds: 5, baths: 4, area: 4180, furnished: "Unfurnished",
    status: "Available", featured: true, popularity: 94, listedOn: "2026-01-27", yearBuilt: 1884,
    blurb: "A white stucco Victorian townhouse over five floors, restored with a contemporary glass garden room and a rare private garage.",
  },
  {
    id: "RP-1006", title: "Nine Elms Riverside Apartment", type: "Apartment", purpose: "buy",
    city: "London", price: 1450000, beds: 3, baths: 2, area: 1640, furnished: "Furnished",
    status: "New", featured: false, popularity: 79, listedOn: "2026-02-11", yearBuilt: 2024,
    blurb: "River-facing lateral apartment with a 40-foot balcony, residents' spa and a concierge who knows the dry cleaner's name.",
  },
  {
    id: "RP-1007", title: "Shoreditch Warehouse Loft", type: "Apartment", purpose: "rent",
    city: "London", price: 6500, beds: 2, baths: 2, area: 1520, furnished: "Furnished",
    status: "Available", featured: true, popularity: 88, listedOn: "2026-02-18", yearBuilt: 1897,
    blurb: "A converted Victorian warehouse with cast-iron columns, five-metre ceilings and south light all afternoon.",
  },
  {
    id: "RP-1008", title: "Notting Hill Mews House", type: "House", purpose: "rent",
    city: "London", price: 14000, beds: 4, baths: 4, area: 3050, furnished: "Furnished",
    status: "Available", featured: true, popularity: 90, listedOn: "2026-01-06", yearBuilt: 1932,
    blurb: "Behind a quiet cobbled mews: four bedrooms, a double-height living space and a roof terrace with a very English view.",
  },
  {
    id: "RP-1009", title: "Mayfair Curzon Street Offices", type: "Office", purpose: "buy",
    city: "London", price: 8900000, beds: 0, baths: 4, area: 6900, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 63, listedOn: "2025-10-30", yearBuilt: 1928,
    blurb: "A freehold office building with original stone façade, arranged over six floors with a private entrance and roof terrace.",
  },

  // ————————————————————————————— New York
  {
    id: "RP-1010", title: "Tribeca Loft at Franklin Street", type: "Apartment", purpose: "buy",
    city: "New York", price: 3950000, beds: 3, baths: 3, area: 2750, furnished: "Furnished",
    status: "Available", featured: true, popularity: 93, listedOn: "2026-01-21", yearBuilt: 1889,
    blurb: "Cast-iron loft with eleven windows on two exposures, original columns and a kitchen built around a single marble block.",
  },
  {
    id: "RP-1011", title: "West Village Brownstone", type: "House", purpose: "buy",
    city: "New York", price: 5600000, beds: 4, baths: 4, area: 3600, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 86, listedOn: "2025-12-15", yearBuilt: 1854,
    blurb: "An Italianate brownstone with six working fireplaces, a landscaped garden and a stoop that has earned its patina.",
  },
  {
    id: "RP-1012", title: "Hudson Yards Corner Penthouse", type: "Penthouse", purpose: "buy",
    city: "New York", price: 7250000, beds: 4, baths: 5, area: 3980, furnished: "Furnished",
    status: "New", featured: true, popularity: 89, listedOn: "2026-02-24", yearBuilt: 2024,
    blurb: "Corner penthouse with river and skyline views from every room, plus a 900-square-foot terrace facing west for the sunset.",
  },
  {
    id: "RP-1013", title: "Upper East Side Classic Flat", type: "Apartment", purpose: "rent",
    city: "New York", price: 9200, beds: 3, baths: 3, area: 2180, furnished: "Furnished",
    status: "Available", featured: false, popularity: 77, listedOn: "2026-01-30", yearBuilt: 1926,
    blurb: "Pre-war proportions on a tree-lined block: herringbone floors, a windowed kitchen and a library with built-in shelves.",
  },

  // ————————————————————————————— Paris
  {
    id: "RP-1014", title: "Rue de Sévigné Marais Apartment", type: "Apartment", purpose: "buy",
    city: "Paris", price: 2150000, beds: 3, baths: 2, area: 1780, furnished: "Unfurnished",
    status: "Available", featured: true, popularity: 85, listedOn: "2025-12-29", yearBuilt: 1720,
    blurb: "A third-floor Marais apartment with Versailles parquet, marble fireplaces and three tall windows over a courtyard garden.",
  },
  {
    id: "RP-1015", title: "Saint-Germain Haussmann Floor", type: "Apartment", purpose: "buy",
    city: "Paris", price: 3400000, beds: 4, baths: 3, area: 2340, furnished: "Semi-Furnished",
    status: "Available", featured: false, popularity: 81, listedOn: "2025-11-11", yearBuilt: 1868,
    blurb: "Classic Haussmannian volumes — mouldings, herringbone parquet and a balcony that runs the length of the boulevard façade.",
  },
  {
    id: "RP-1016", title: "Saint-Honoré Pied-à-Terre", type: "Apartment", purpose: "rent",
    city: "Paris", price: 5400, beds: 1, baths: 1, area: 780, furnished: "Furnished",
    status: "Available", featured: false, popularity: 70, listedOn: "2026-02-06", yearBuilt: 1901,
    blurb: "A compact, beautifully furnished one-bedroom for those who want the 1st arrondissement at the door and nothing to manage.",
  },

  // ————————————————————————————— Toronto
  {
    id: "RP-1017", title: "Yorkville Penthouse Suite", type: "Penthouse", purpose: "buy",
    city: "Toronto", price: 2280000, beds: 3, baths: 3, area: 2410, furnished: "Furnished",
    status: "Available", featured: true, popularity: 87, listedOn: "2026-01-09", yearBuilt: 2019,
    blurb: "Two terraces, a fireplace and skyline views over Yorkville — with the city's best coffee four minutes from the lobby.",
  },
  {
    id: "RP-1018", title: "Rosedale Family House", type: "House", purpose: "buy",
    city: "Toronto", price: 3150000, beds: 5, baths: 4, area: 4020, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 78, listedOn: "2025-12-03", yearBuilt: 1926,
    blurb: "A ravine-side family home with a renovated kitchen, a screened porch and a garden that has been growing for ninety years.",
  },
  {
    id: "RP-1019", title: "Gastown Townhouse", type: "House", purpose: "rent",
    city: "Toronto", price: 5200, beds: 3, baths: 3, area: 2240, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 68, listedOn: "2026-02-14", yearBuilt: 2016,
    blurb: "A modern three-bedroom townhouse with a private roof terrace, two parking spaces and a walk score that needs no introduction.",
  },

  // ————————————————————————————— Singapore
  {
    id: "RP-1020", title: "Marina Bay Residences 34B", type: "Apartment", purpose: "buy",
    city: "Singapore", price: 2980000, beds: 3, baths: 3, area: 2120, furnished: "Furnished",
    status: "Available", featured: true, popularity: 92, listedOn: "2026-01-18", yearBuilt: 2022,
    blurb: "High above the bay: three bedrooms, a wet-and-dry kitchen and a balcony sized for an actual dinner party.",
  },
  {
    id: "RP-1021", title: "Sentosa Cove Waterfront Villa", type: "Villa", purpose: "buy",
    city: "Singapore", price: 6750000, beds: 6, baths: 6, area: 8100, furnished: "Furnished",
    status: "New", featured: true, popularity: 90, listedOn: "2026-02-20", yearBuilt: 2021,
    blurb: "Private berth, 20-metre pool and a double-height living pavilion that opens entirely to the water.",
  },
  {
    id: "RP-1022", title: "Orchard Road Serviced Apartment", type: "Apartment", purpose: "rent",
    city: "Singapore", price: 7800, beds: 3, baths: 3, area: 2050, furnished: "Furnished",
    status: "Available", featured: false, popularity: 72, listedOn: "2026-01-25", yearBuilt: 2018,
    blurb: "Fully serviced three-bedroom residence with housekeeping, breakfast room and a 30-metre pool above the boulevard.",
  },

  // ————————————————————————————— Istanbul
  {
    id: "RP-1023", title: "Bosphorus Yalı Residence", type: "Villa", purpose: "buy",
    city: "Istanbul", price: 2450000, beds: 5, baths: 4, area: 5300, furnished: "Furnished",
    status: "Available", featured: true, popularity: 88, listedOn: "2025-12-22", yearBuilt: 1912,
    blurb: "A restored waterfront yalı with original timber panelling, a private jetty and a garden that reaches the strait.",
  },
  {
    id: "RP-1024", title: "Nişantaşı Designer Apartment", type: "Apartment", purpose: "buy",
    city: "Istanbul", price: 890000, beds: 2, baths: 2, area: 1420, furnished: "Furnished",
    status: "Available", featured: false, popularity: 71, listedOn: "2026-01-12", yearBuilt: 2017,
    blurb: "A designer-finished apartment in the heart of Nişantaşı, with herringbone floors and a balcony over the plane trees.",
  },
  {
    id: "RP-1025", title: "Kadıköy Family Apartment", type: "Apartment", purpose: "rent",
    city: "Istanbul", price: 1950, beds: 3, baths: 2, area: 1560, furnished: "Semi-Furnished",
    status: "Available", featured: false, popularity: 64, listedOn: "2026-02-09", yearBuilt: 2014,
    blurb: "A bright, practical family flat on the Asian side, five minutes from the ferry and even closer to the market.",
  },

  // ————————————————————————————— Sydney
  {
    id: "RP-1026", title: "Bondi Headland House", type: "House", purpose: "buy",
    city: "Sydney", price: 4200000, beds: 4, baths: 3, area: 3150, furnished: "Unfurnished",
    status: "Available", featured: true, popularity: 89, listedOn: "2026-01-04", yearBuilt: 2019,
    blurb: "An architect-designed house on the headland with a 25-metre lap pool and glass that folds away entirely in summer.",
  },
  {
    id: "RP-1027", title: "Surry Hills Terrace", type: "House", purpose: "rent",
    city: "Sydney", price: 4600, beds: 2, baths: 2, area: 1420, furnished: "Furnished",
    status: "Available", featured: false, popularity: 66, listedOn: "2026-02-16", yearBuilt: 1890,
    blurb: "A restored Victorian terrace with a skylit rear extension, polished concrete floors and a courtyard for long evenings.",
  },

  // ————————————————————————————— Barcelona
  {
    id: "RP-1028", title: "Eixample Modernist Flat", type: "Apartment", purpose: "buy",
    city: "Barcelona", price: 1320000, beds: 3, baths: 2, area: 1690, furnished: "Semi-Furnished",
    status: "Available", featured: true, popularity: 84, listedOn: "2025-12-11", yearBuilt: 1908,
    blurb: "Original hydraulic tiles, ceiling roses and a gallery of shuttered windows typical of the Eixample's finest blocks.",
  },
  {
    id: "RP-1029", title: "Diagonal Mar Terrace Penthouse", type: "Penthouse", purpose: "buy",
    city: "Barcelona", price: 2050000, beds: 3, baths: 3, area: 2080, furnished: "Furnished",
    status: "New", featured: false, popularity: 76, listedOn: "2026-02-27", yearBuilt: 2023,
    blurb: "A sea-facing penthouse with a 1,000-square-foot terrace, outdoor kitchen and communal gardens by a landscape architect.",
  },
  {
    id: "RP-1030", title: "Barceloneta Sea View Apartment", type: "Apartment", purpose: "rent",
    city: "Barcelona", price: 3400, beds: 2, baths: 2, area: 1180, furnished: "Furnished",
    status: "Available", featured: false, popularity: 69, listedOn: "2026-01-31", yearBuilt: 2008,
    blurb: "Two bedrooms, a deep balcony and the beach at the end of the street — the classic Barceloneta arrangement, done properly.",
  },

  // ————————————————————————————— Tokyo
  {
    id: "RP-1031", title: "Azabudai Hills Residence", type: "Apartment", purpose: "buy",
    city: "Tokyo", price: 3600000, beds: 3, baths: 2, area: 1980, furnished: "Furnished",
    status: "Available", featured: true, popularity: 86, listedOn: "2026-01-16", yearBuilt: 2023,
    blurb: "Precise Japanese detailing: cedar joinery, a deep soaking tub, and a garden view that changes with every season.",
  },
  {
    id: "RP-1032", title: "Aoyama Design Residence", type: "Apartment", purpose: "rent",
    city: "Tokyo", price: 8600, beds: 2, baths: 2, area: 1420, furnished: "Furnished",
    status: "Available", featured: false, popularity: 73, listedOn: "2026-02-03", yearBuilt: 2020,
    blurb: "A furnished two-bedroom above Aoyama's galleries, with built-in storage that makes small-space living feel generous.",
  },

  // ————————————————————————————— Abu Dhabi
  {
    id: "RP-1033", title: "Saadiyat Island Beach Villa", type: "Villa", purpose: "buy",
    city: "Abu Dhabi", price: 3850000, beds: 5, baths: 5, area: 6700, furnished: "Furnished",
    status: "Available", featured: true, popularity: 87, listedOn: "2025-12-18", yearBuilt: 2022,
    blurb: "A beachfront villa a short walk from the museum district, with a shaded majlis and a pool that runs the length of the garden.",
  },
  {
    id: "RP-1034", title: "Al Maryah Commercial Floor", type: "Commercial", purpose: "buy",
    city: "Abu Dhabi", price: 2100000, beds: 0, baths: 3, area: 9400, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 58, listedOn: "2025-10-21", yearBuilt: 2015,
    blurb: "A whole office floor on Al Maryah Island, shell-and-core with column-free spans and a direct link to the retail podium.",
  },

  // ————————————————————————————— Lisbon
  {
    id: "RP-1035", title: "Príncipe Real Garden House", type: "House", purpose: "buy",
    city: "Lisbon", price: 1680000, beds: 4, baths: 3, area: 2860, furnished: "Unfurnished",
    status: "Available", featured: true, popularity: 83, listedOn: "2026-01-22", yearBuilt: 1925,
    blurb: "A tiled townhouse with a walled garden, five-metre ceilings and a roof terrace facing the castle across the rooftops.",
  },

  // ————————————————————————————— Miami
  {
    id: "RP-1036", title: "Brickell Bay Sky Apartment", type: "Apartment", purpose: "buy",
    city: "Miami", price: 1950000, beds: 3, baths: 3, area: 2260, furnished: "Furnished",
    status: "New", featured: true, popularity: 85, listedOn: "2026-02-21", yearBuilt: 2024,
    blurb: "Bay-facing residence with floor-to-ceiling glass, a wraparound balcony and resort amenities on the 50th floor.",
  },
  {
    id: "RP-1037", title: "Star Island Vacation Villa", type: "Vacation Home", purpose: "buy",
    city: "Miami", price: 9400000, beds: 6, baths: 7, area: 9250, furnished: "Furnished",
    status: "Available", featured: true, popularity: 95, listedOn: "2025-11-27", yearBuilt: 2018,
    blurb: "A private island villa with 200 feet of water frontage, a deep-water dock and a pool pavilion built for whole summers.",
  },
  {
    id: "RP-1038", title: "Coral Gables Family House", type: "House", purpose: "rent",
    city: "Miami", price: 12500, beds: 4, baths: 4, area: 4300, furnished: "Furnished",
    status: "Available", featured: false, popularity: 72, listedOn: "2026-02-12", yearBuilt: 2011,
    blurb: "A Mediterranean-revival family home with a loggia, tropical garden and a kitchen that opens to the pool terrace.",
  },

  // ————————————————————————————— Bangkok
  {
    id: "RP-1039", title: "Sukhumvit Sky Residence", type: "Apartment", purpose: "buy",
    city: "Bangkok", price: 760000, beds: 2, baths: 2, area: 1340, furnished: "Furnished",
    status: "Available", featured: false, popularity: 67, listedOn: "2026-01-28", yearBuilt: 2019,
    blurb: "High-floor residence with a sky garden, lap pool and one of the best-value square-metre prices in our Bangkok book.",
  },

  // ————————————————————————————— Amsterdam
  {
    id: "RP-1040", title: "Canal House Jordaan", type: "House", purpose: "buy",
    city: "Amsterdam", price: 2320000, beds: 4, baths: 3, area: 2540, furnished: "Unfurnished",
    status: "Available", featured: true, popularity: 82, listedOn: "2025-12-05", yearBuilt: 1723,
    blurb: "A 1723 canal house across four floors, with original beams, a spiral stair and a garden that faces the afternoon sun.",
  },

  // ————————————————————————————— Riyadh
  {
    id: "RP-1041", title: "Diplomatic Quarter Villa", type: "Villa", purpose: "buy",
    city: "Riyadh", price: 2780000, beds: 5, baths: 5, area: 7050, furnished: "Semi-Furnished",
    status: "Available", featured: false, popularity: 70, listedOn: "2025-11-15", yearBuilt: 2020,
    blurb: "A generous compound villa with a shaded courtyard, separate majlis and gardens designed for the desert climate.",
  },

  // ————————————————————————————— Milan
  {
    id: "RP-1042", title: "Brera Loft Milano", type: "Apartment", purpose: "rent",
    city: "Milan", price: 4200, beds: 2, baths: 2, area: 1480, furnished: "Furnished",
    status: "Available", featured: true, popularity: 78, listedOn: "2026-02-07", yearBuilt: 1932,
    blurb: "A designer loft in Brera's art district: terrazzo floors, a mezzanine bedroom and a courtyard shared with two galleries.",
  },

  // ————————————————————————————— Kuala Lumpur
  {
    id: "RP-1043", title: "KLCC Skyline Apartment", type: "Apartment", purpose: "rent",
    city: "Kuala Lumpur", price: 2850, beds: 3, baths: 2, area: 1760, furnished: "Furnished",
    status: "Available", featured: false, popularity: 65, listedOn: "2026-01-20", yearBuilt: 2019,
    blurb: "Three bedrooms facing the towers, with tropical landscaping on the amenity deck and a concierge on call around the clock.",
  },

  // ————————————————————————————— Land
  {
    id: "RP-1044", title: "Costa Brava Sea-View Plot", type: "Land", purpose: "buy",
    city: "Barcelona", price: 1150000, beds: 0, baths: 0, area: 18200, furnished: "Unfurnished",
    status: "Available", featured: false, popularity: 54, listedOn: "2025-10-12", yearBuilt: 0,
    blurb: "An elevated 18,200 sq ft plot with unconditional sea views, planning consent for a single residence and mature pines in place.",
  },
];

const COUNTRY_BY_CITY = {
  Dubai: "United Arab Emirates",
  "Abu Dhabi": "United Arab Emirates",
  London: "United Kingdom",
  "New York": "United States",
  Miami: "United States",
  Toronto: "Canada",
  Paris: "France",
  Singapore: "Singapore",
  Istanbul: "Türkiye",
  Sydney: "Australia",
  Barcelona: "Spain",
  Tokyo: "Japan",
  Lisbon: "Portugal",
  Bangkok: "Thailand",
  Amsterdam: "Netherlands",
  Riyadh: "Saudi Arabia",
  Milan: "Italy",
  "Kuala Lumpur": "Malaysia",
};

const enrich = (row, index) => {
  const agent = agents[index % agents.length];
  const cover = EXTERIORS[index % EXTERIORS.length];
  const landmarks = CITY_LANDMARKS[row.city] || CITY_LANDMARKS.London;
  const amenityStart = index % 6;
  return {
    ...row,
    ref: row.id.replace("RP-", "RP/"),
    slug: row.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    country: COUNTRY_BY_CITY[row.city] || "International",
    images: galleryFor(index, cover),
    cover,
    amenities: [...AMENITY_POOL.slice(amenityStart, amenityStart + 5), ...AMENITY_POOL.slice((amenityStart + 9) % 12, ((amenityStart + 9) % 12) + 2)].filter(
      (v, i, arr) => arr.indexOf(v) === i
    ),
    interior: [
      INTERIOR_FEATURES[index % INTERIOR_FEATURES.length],
      INTERIOR_FEATURES[(index + 2) % INTERIOR_FEATURES.length],
      INTERIOR_FEATURES[(index + 4) % INTERIOR_FEATURES.length],
    ],
    exterior: [
      EXTERIOR_FEATURES[index % EXTERIOR_FEATURES.length],
      EXTERIOR_FEATURES[(index + 3) % EXTERIOR_FEATURES.length],
      EXTERIOR_FEATURES[(index + 5) % EXTERIOR_FEATURES.length],
    ],
    nearby: landmarks.map((label, i) => ({ label, distance: 3 + ((index * 3 + i * 5) % 42) })),
    parking: row.beds > 3 ? 3 : row.beds > 0 ? 2 : 6,
    openHouse: index % 5 === 2 ? ["Saturday 14:00", "Sunday 11:00", "Thursday 17:30"][index % 3] : null,
    oldPrice: index % 6 === 3 ? Math.round(row.price * 1.08) : null,
    scores: {
      walk: 68 + ((index * 13) % 31),
      transit: 62 + ((index * 17) % 36),
      schools: 58 + ((index * 11) % 41),
    },
    priceHistory: Array.from({ length: 12 }, (_, i) => {
      const t = i / 11;
      const drift = 0.94 + t * 0.09;
      const wobble = 1 + Math.sin(index * 3 + i * 1.7) * 0.012;
      return Math.round(row.price * drift * wobble);
    }),
    agentId: agent.id,
    rating: Number((4.5 + ((index * 7) % 5) / 10).toFixed(1)),
    views: 240 + ((index * 137) % 2400),
    tenure: row.purpose === "rent" ? "Assured shorthold / 12 months" : "Freehold / Strata title",
    floorPlanVariant: index % 3,
  };
};

export const properties = rows.map(enrich);

export const getProperty = (idOrSlug) =>
  properties.find((p) => p.id === idOrSlug || p.slug === idOrSlug);

export const PROPERTY_TYPES = [
  "Apartment",
  "Villa",
  "House",
  "Penthouse",
  "Commercial",
  "Office",
  "Land",
  "Vacation Home",
];

export const AMENITIES = AMENITY_POOL;

export const FEATURED = properties.filter((p) => p.featured);
export const FOR_RENT = properties.filter((p) => p.purpose === "rent");
export const FOR_SALE = properties.filter((p) => p.purpose === "buy");

export const propertyCategories = [
  { name: "Apartments", count: properties.filter((p) => p.type === "Apartment").length, from: 285000 },
  { name: "Luxury Villas", count: properties.filter((p) => p.type === "Villa").length, from: 2450000 },
  { name: "Houses", count: properties.filter((p) => p.type === "House").length, from: 890000 },
  { name: "Penthouses", count: properties.filter((p) => p.type === "Penthouse").length, from: 2050000 },
  { name: "Commercial", count: properties.filter((p) => p.type === "Commercial").length, from: 2100000 },
  { name: "Offices", count: properties.filter((p) => p.type === "Office").length, from: 8900000 },
  { name: "Land", count: properties.filter((p) => p.type === "Land").length, from: 1150000 },
  { name: "Vacation Homes", count: properties.filter((p) => p.type === "Vacation Home").length, from: 3400000 },
];
