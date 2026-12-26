import { PROPERTY_TYPES, AMENITIES, properties } from "../data/properties";
import { locations } from "../data/locations";
import { X } from "lucide-react";

const PRICE_BUCKETS = [
  { label: "Under $500k", min: 0, max: 500000 },
  { label: "$500k – $1M", min: 500000, max: 1000000 },
  { label: "$1M – $2M", min: 1000000, max: 2000000 },
  { label: "$2M – $3M", min: 2000000, max: 3000000 },
  { label: "$3M – $5M", min: 3000000, max: 5000000 },
  { label: "$5M+", min: 5000000, max: Infinity },
];

const BUCKET_COUNTS = PRICE_BUCKETS.map(
  (b) => properties.filter((p) => p.price >= b.min && p.price < b.max).length
);
const BUCKET_MAX = Math.max(...BUCKET_COUNTS, 1);

export const defaultFilters = {
  q: "",
  purpose: "all",
  location: "all",
  type: "all",
  priceMin: "",
  priceMax: "",
  beds: 0,
  baths: 0,
  areaMin: "",
  furnished: "any",
  status: "any",
  amenities: [],
};

export function applyFilters(list, f) {
  return list.filter((p) => {
    if (f.q) {
      const q = f.q.toLowerCase();
      const hay = `${p.title} ${p.city} ${p.country} ${p.type} ${p.blurb}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.purpose !== "all" && p.purpose !== f.purpose) return false;
    if (f.location !== "all" && p.city !== f.location) return false;
    if (f.type !== "all" && p.type !== f.type) return false;
    if (f.priceMin && p.price < Number(f.priceMin)) return false;
    if (f.priceMax && p.price > Number(f.priceMax)) return false;
    if (f.beds && p.beds < Number(f.beds)) return false;
    if (f.baths && p.baths < Number(f.baths)) return false;
    if (f.areaMin && p.area < Number(f.areaMin)) return false;
    if (f.furnished !== "any" && p.furnished !== f.furnished) return false;
    if (f.status !== "any" && p.status !== f.status) return false;
    if (f.amenities?.length && !f.amenities.every((a) => p.amenities.includes(a))) return false;
    return true;
  });
}

export function activeFilterChips(f) {
  const chips = [];
  if (f.q) chips.push({ key: "q", label: `“${f.q}”` });
  if (f.purpose !== "all") chips.push({ key: "purpose", label: f.purpose === "rent" ? "For rent" : "For sale" });
  if (f.location !== "all") chips.push({ key: "location", label: f.location });
  if (f.type !== "all") chips.push({ key: "type", label: f.type });
  if (f.priceMin) chips.push({ key: "priceMin", label: `From $${Number(f.priceMin).toLocaleString("en-US")}` });
  if (f.priceMax) chips.push({ key: "priceMax", label: `Up to $${Number(f.priceMax).toLocaleString("en-US")}` });
  if (f.beds) chips.push({ key: "beds", label: `${f.beds}+ beds` });
  if (f.baths) chips.push({ key: "baths", label: `${f.baths}+ baths` });
  if (f.areaMin) chips.push({ key: "areaMin", label: `${Number(f.areaMin).toLocaleString("en-US")}+ sq ft` });
  if (f.furnished !== "any") chips.push({ key: "furnished", label: f.furnished });
  if (f.status !== "any") chips.push({ key: "status", label: f.status });
  (f.amenities || []).forEach((a) => chips.push({ key: `amenity:${a}`, label: a }));
  return chips;
}

function Group({ title, children, count }) {
  return (
    <div className="border-b border-[var(--line)] py-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="t-caps muted">{title}</h3>
        {count !== undefined && <span className="index-marker num">{String(count).padStart(2, "0")}</span>}
      </div>
      {children}
    </div>
  );
}

export default function PropertyFilters({ filters, setFilters, onClear }) {
  const set = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const toggleAmenity = (a) =>
    setFilters((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));

  return (
    <div>
      <div className="flex items-center justify-between gap-4 pb-5">
        <p className="display text-[1.35rem]">Filters</p>
        <button onClick={onClear} className="t-caps-sm gold sweeplink inline-flex items-center gap-1.5">
          <X size={13} /> Clear all
        </button>
      </div>

      <div className="rule-gold" />

      <Group title="Price distribution" count={0}>
        <div className="flex h-[72px] items-end gap-1.5" role="group" aria-label="Filter by price band">
          {PRICE_BUCKETS.map((b, i) => {
            const active =
              Number(filters.priceMin || 0) === b.min &&
              (b.max === Infinity ? filters.priceMax === "" : Number(filters.priceMax || 0) === b.max);
            return (
              <button
                key={b.label}
                type="button"
                title={`${b.label} — ${BUCKET_COUNTS[i]} listings`}
                aria-label={`Show properties ${b.label}`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    priceMin: b.min === 0 ? "" : String(b.min),
                    priceMax: b.max === Infinity ? "" : String(b.max),
                  }))
                }
                className={`flex-1 transition-all duration-300 ${
                  active ? "bg-[var(--gold)]" : "bg-[var(--line)] hover:bg-[var(--gold)]"
                }`}
                style={{ height: `${Math.max(14, (BUCKET_COUNTS[i] / BUCKET_MAX) * 100)}%` }}
              />
            );
          })}
        </div>
        <div className="t-caps-sm muted mt-2.5 flex justify-between">
          <span>0</span>
          <span>$1M</span>
          <span>$2M</span>
          <span>$3M</span>
          <span>$5M+</span>
        </div>
        <p className="muted mt-2 text-[0.72rem]">Select a band to filter by price.</p>
      </Group>

      <Group title="Keyword" count={1}>
        <input
          type="search"
          className="field"
          placeholder="Search by name, city or feature"
          value={filters.q}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
          aria-label="Search properties by keyword"
        />
      </Group>

      <Group title="Listing type" count={2}>
        <div className="grid grid-cols-3 gap-2">
          {[
            { v: "all", l: "All" },
            { v: "buy", l: "Buy" },
            { v: "rent", l: "Rent" },
          ].map((o) => (
            <button
              key={o.v}
              onClick={() => set("purpose", o.v)}
              className={`t-caps-sm border py-2.5 transition-colors ${
                filters.purpose === o.v ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
              }`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Location" count={3}>
        <select className="field" value={filters.location} onChange={(e) => set("location", e.target.value)} aria-label="Filter by location">
          <option value="all">All locations</option>
          {locations.map((l) => (
            <option key={l.id} value={l.name}>
              {l.name}
            </option>
          ))}
        </select>
      </Group>

      <Group title="Property type" count={4}>
        <select className="field" value={filters.type} onChange={(e) => set("type", e.target.value)} aria-label="Filter by property type">
          <option value="all">All property types</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Group>

      <Group title="Price range (USD)" count={5}>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            min="0"
            className="field"
            placeholder="Minimum"
            value={filters.priceMin}
            onChange={(e) => set("priceMin", e.target.value)}
            aria-label="Minimum price"
          />
          <input
            type="number"
            min="0"
            className="field"
            placeholder="Maximum"
            value={filters.priceMax}
            onChange={(e) => set("priceMax", e.target.value)}
            aria-label="Maximum price"
          />
        </div>
      </Group>

      <Group title="Bedrooms" count={6}>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => set("beds", n)}
              className={`num h-10 w-11 border text-[0.85rem] transition-colors ${
                filters.beds === n ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
              }`}
              aria-label={n === 0 ? "Any bedrooms" : `${n} or more bedrooms`}
            >
              {n === 0 ? "Any" : `${n}+`}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Bathrooms" count={7}>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => set("baths", n)}
              className={`num h-10 w-11 border text-[0.85rem] transition-colors ${
                filters.baths === n ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
              }`}
              aria-label={n === 0 ? "Any bathrooms" : `${n} or more bathrooms`}
            >
              {n === 0 ? "Any" : `${n}+`}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Minimum size (sq ft)" count={8}>
        <input
          type="number"
          min="0"
          step="100"
          className="field"
          placeholder="e.g. 1500"
          value={filters.areaMin}
          onChange={(e) => set("areaMin", e.target.value)}
          aria-label="Minimum property size"
        />
      </Group>

      <Group title="Furnishing" count={9}>
        <select className="field" value={filters.furnished} onChange={(e) => set("furnished", e.target.value)} aria-label="Filter by furnishing">
          <option value="any">Any furnishing</option>
          <option value="Furnished">Furnished</option>
          <option value="Semi-Furnished">Semi-furnished</option>
          <option value="Unfurnished">Unfurnished</option>
        </select>
      </Group>

      <Group title="Property status" count={10}>
        <select className="field" value={filters.status} onChange={(e) => set("status", e.target.value)} aria-label="Filter by status">
          <option value="any">Any status</option>
          <option value="Available">Available</option>
          <option value="New">New to market</option>
          <option value="Reserved">Reserved</option>
        </select>
      </Group>

      <Group title="Amenities" count={11}>
        <div className="thin-scroll max-h-[260px] space-y-0.5 overflow-y-auto pr-1">
          {AMENITIES.map((a) => (
            <label key={a} className="checkline">
              <input type="checkbox" checked={filters.amenities.includes(a)} onChange={() => toggleAmenity(a)} />
              <span>{a}</span>
            </label>
          ))}
        </div>
      </Group>
    </div>
  );
}
