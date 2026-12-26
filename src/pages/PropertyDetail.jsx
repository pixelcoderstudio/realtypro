import { useEffect, useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Share2,
  Printer,
  ArrowUpRight,
  BedDouble,
  Bath,
  Maximize,
  CalendarDays,
  Car,
  Landmark,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Check,
} from "lucide-react";
import { Container, Eyebrow, Breadcrumbs, Img, Badge, Reveal, Field, SuccessPanel, Monogram, EmptyState } from "../components/UI";
import PropertyCard, { FavoriteButton, CompareButton } from "../components/PropertyCard";
import PropertyGallery from "../components/PropertyGallery";
import { properties, getProperty } from "../data/properties";
import { getAgent } from "../data/agents";
import { useApp } from "../context/AppContext";
import { fmtMoney, fmtNumber } from "../utils/format";

const PLAN_LABELS = [
  [
    { x: 118, y: 122, t: "Living Room", d: "7.2 × 5.4 m" },
    { x: 320, y: 122, t: "Kitchen / Dining", d: "6.1 × 4.8 m" },
    { x: 118, y: 268, t: "Principal Suite", d: "5.6 × 4.4 m" },
    { x: 320, y: 268, t: "Bedroom Two", d: "4.4 × 3.9 m" },
    { x: 470, y: 122, t: "Terrace", d: "8.0 × 3.2 m" },
    { x: 470, y: 268, t: "Entry", d: "—" },
  ],
  [
    { x: 118, y: 122, t: "Great Room", d: "9.4 × 5.8 m" },
    { x: 320, y: 122, t: "Dining", d: "5.2 × 4.2 m" },
    { x: 118, y: 268, t: "Suite One", d: "5.8 × 4.6 m" },
    { x: 320, y: 268, t: "Suite Two", d: "4.8 × 4.0 m" },
    { x: 470, y: 122, t: "Loggia", d: "7.4 × 3.0 m" },
    { x: 470, y: 268, t: "Study", d: "3.8 × 3.2 m" },
  ],
  [
    { x: 118, y: 122, t: "Reception", d: "8.6 × 5.2 m" },
    { x: 320, y: 122, t: "Gallery", d: "6.4 × 3.4 m" },
    { x: 118, y: 268, t: "Principal", d: "5.4 × 4.6 m" },
    { x: 320, y: 268, t: "Bedroom", d: "4.2 × 3.8 m" },
    { x: 470, y: 122, t: "Garden", d: "—" },
    { x: 470, y: 268, t: "Utility", d: "3.2 × 2.4 m" },
  ],
];

function Donut({ value, label }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[88px] w-[88px]">
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" role="img" aria-label={`${label} score ${value} out of 100`}>
          <circle cx="42" cy="42" r={r} fill="none" stroke="var(--line)" strokeWidth="6" />
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke="var(--gold)"
            strokeWidth="6"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - value / 100)}
            strokeLinecap="round"
          />
        </svg>
        <span className="num absolute inset-0 flex items-center justify-center text-[1.1rem] font-semibold">{value}</span>
      </div>
      <span className="t-caps-sm muted">{label}</span>
    </div>
  );
}

function FloorPlan({ variant = 0, title }) {
  const labels = PLAN_LABELS[variant % PLAN_LABELS.length];
  return (
    <svg viewBox="0 0 620 380" className="h-auto w-full" role="img" aria-label={`Illustrative floor plan for ${title}`}>
      <rect x="40" y="50" width="540" height="290" fill="var(--bg-soft)" stroke="var(--ink)" strokeWidth="2.5" />
      <line x1="300" y1="50" x2="300" y2="340" stroke="var(--ink)" strokeWidth="1.6" />
      <line x1="440" y1="50" x2="440" y2="340" stroke="var(--ink)" strokeWidth="1.6" />
      <line x1="40" y1="196" x2="580" y2="196" stroke="var(--ink)" strokeWidth="1.6" />
      <rect x="440" y="50" width="140" height="146" fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="5 5" />
      <rect x="112" y="176" width="66" height="8" fill="var(--gold)" />
      <rect x="300" y="120" width="8" height="58" fill="var(--gold)" />
      <rect x="440" y="240" width="8" height="58" fill="var(--gold)" />
      <circle cx="86" cy="96" r="4" fill="var(--gold)" />
      <circle cx="546" cy="300" r="4" fill="var(--gold)" />
      {labels.map((l) => (
        <g key={l.t}>
          <text x={l.x} y={l.y} fill="var(--ink)" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" letterSpacing="0.06em">
            {l.t.toUpperCase()}
          </text>
          <text x={l.x} y={l.y + 19} fill="var(--muted)" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="0.08em">
            {l.d}
          </text>
        </g>
      ))}
      <text x="40" y="34" fill="var(--muted)" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="0.22em">
        ILLUSTRATIVE FLOOR PLAN — NOT TO SCALE
      </text>
      <line x1="470" y1="360" x2="580" y2="360" stroke="var(--ink)" strokeWidth="1.2" />
      <line x1="470" y1="355" x2="470" y2="365" stroke="var(--ink)" strokeWidth="1.2" />
      <line x1="580" y1="355" x2="580" y2="365" stroke="var(--ink)" strokeWidth="1.2" />
      <text x="500" y="352" fill="var(--muted)" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="0.14em">
        5 M
      </text>
    </svg>
  );
}

function LocationMap({ title, city }) {
  return (
    <svg viewBox="0 0 800 420" className="h-auto w-full" role="img" aria-label={`Illustrative location map for ${title}`}>
      <rect width="800" height="420" fill="var(--bg-soft)" />
      <path d="M0 300 C160 268 240 330 380 306 C520 282 620 336 800 306 L800 420 L0 420 Z" fill="rgba(79,128,106,0.16)" />
      <path d="M0 300 C160 268 240 330 380 306 C520 282 620 336 800 306" stroke="rgba(79,128,106,0.5)" strokeWidth="2" fill="none" />
      {[60, 170, 290, 420, 560, 690].map((x) => (
        <line key={x} x1={x} y1="0" x2={x - 30} y2="420" stroke="var(--line)" strokeWidth="8" />
      ))}
      {[90, 190, 250].map((y) => (
        <line key={y} x1="0" y1={y} x2="800" y2={y - 20} stroke="var(--line)" strokeWidth="8" />
      ))}
      {[
        [96, 116], [232, 128], [372, 108], [520, 132], [648, 112],
        [128, 224], [268, 232], [412, 214], [566, 228], [700, 210],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={72} height={54} fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      ))}
      <circle cx="400" cy="188" r="46" fill="rgba(197,164,109,0.18)" stroke="var(--gold)" strokeWidth="1.5" strokeDasharray="6 6" />
      <path d="M400 150 C382 150 368 164 368 182 C368 206 400 236 400 236 C400 236 432 206 432 182 C432 164 418 150 400 150 Z" fill="var(--gold)" />
      <circle cx="400" cy="181" r="10" fill="var(--navy)" />
      <rect x="452" y="150" width="196" height="42" fill="var(--panel)" stroke="var(--gold)" strokeWidth="1.5" />
      <text x="468" y="177" fill="var(--ink)" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" letterSpacing="0.12em">
        {title.length > 22 ? `${title.slice(0, 22)}…` : title}
      </text>
      <text x="24" y="40" fill="var(--muted)" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="0.22em">
        APPROXIMATE LOCATION — {city.toUpperCase()}
      </text>
    </svg>
  );
}

function InquiryForm({ property, agent }) {
  const { toast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: `I would like to arrange a viewing of ${property.title} (${property.ref}).`, when: "Any time" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please tell us your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Please enter a valid email address";
    if (form.message.trim().length < 12) err.message = "Please add a little more detail (12 characters or more)";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
    toast("Inquiry recorded locally — demonstration only");
  };

  if (sent) {
    return (
      <SuccessPanel
        title="Your inquiry has been noted."
        body={`Thank you, ${form.name.split(" ")[0]}. In a live deployment this would be delivered to ${agent.name}. This template does not transmit or store any data — no email has been sent.`}
        onReset={() => {
          setSent(false);
          setForm({ name: "", email: "", phone: "", message: "", when: "Any time" });
        }}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.name}>
          <input className={`field ${errors.name ? "field-error" : ""}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input type="email" className={`field ${errors.email ? "field-error" : ""}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Phone (optional)">
          <input className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </Field>
        <Field label="Preferred contact time">
          <select className="field" value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value })}>
            <option>Any time</option>
            <option>Weekday mornings</option>
            <option>Weekday afternoons</option>
            <option>Weekends</option>
          </select>
        </Field>
      </div>
      <Field label="Message" required error={errors.message}>
        <textarea className={`field ${errors.message ? "field-error" : ""}`} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </Field>
      <button type="submit" className="btn btn-gold btn-block">
        Send Inquiry <ArrowUpRight size={15} />
      </button>
      <p className="muted text-[0.74rem] leading-relaxed">
        Demonstration form. No email is sent, no data is stored on a server and no agent is contacted.
      </p>
    </form>
  );
}

export default function PropertyDetail() {
  const { slug } = useParams();
  const property = getProperty(slug);
  const { addRecent, toast, isFavorite, inCompare, toggleFavorite, toggleCompare } = useApp();

  useEffect(() => {
    if (property) {
      addRecent(property.id);
      window.scrollTo({ top: 0 });
    }
  }, [property, addRecent]);

  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 760);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const agent = useMemo(() => (property ? getAgent(property.agentId) : null), [property]);
  const similar = useMemo(() => {
    if (!property) return [];
    return properties
      .filter((p) => p.id !== property.id && (p.type === property.type || p.city === property.city))
      .slice(0, 3);
  }, [property]);

  if (!property) {
    return (
      <Container>
        <div className="py-24">
          <EmptyState
            title="That property is not in the catalogue"
            body="The listing you followed may have been renamed or removed. Browse the full catalogue to find something comparable."
          />
        </div>
      </Container>
    );
  }

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: property.title, text: property.blurb, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("Link copied to clipboard");
    } catch {
      toast("Sharing was cancelled", "info");
    }
  };

  const facts = [
    { icon: BedDouble, label: property.beds ? `${property.beds} bedrooms` : "No bedrooms" },
    { icon: Bath, label: property.baths ? `${property.baths} bathrooms` : "—" },
    { icon: Maximize, label: `${fmtNumber(property.area)} sq ft` },
    { icon: CalendarDays, label: property.yearBuilt ? `Built ${property.yearBuilt}` : "Land" },
    { icon: Car, label: `${property.parking} parking` },
    { icon: Landmark, label: property.tenure },
  ];

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-5 py-6">
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Properties", to: "/properties" },
                { label: property.city, to: `/properties?location=${encodeURIComponent(property.city)}` },
                { label: property.title },
              ]}
            />
            <div className="no-print flex flex-wrap items-center gap-2">
              <button onClick={share} className="btn btn-ghost btn-sm">
                <Share2 size={13} /> Share
              </button>
              <button onClick={() => window.print()} className="btn btn-ghost btn-sm">
                <Printer size={13} /> Print
              </button>
              <button
                onClick={() => toggleFavorite(property.id)}
                className={`btn btn-sm ${isFavorite(property.id) ? "btn-gold" : "btn-ghost"}`}
                aria-pressed={isFavorite(property.id)}
              >
                {isFavorite(property.id) ? "Saved" : "Save"} to favorites
              </button>
              <button
                onClick={() => toggleCompare(property.id)}
                className={`btn btn-sm ${inCompare(property.id) ? "btn-gold" : "btn-ghost"}`}
                aria-pressed={inCompare(property.id)}
              >
                {inCompare(property.id) ? "In comparison" : "Compare"}
              </button>
            </div>
          </div>
        </Container>
      </section>

      <section className="surface py-10 lg:py-14">
        <Container>
          <PropertyGallery images={property.images} title={property.title} />

          <AnimatePresence>
            {showBar && (
              <motion.div
                initial={{ y: -72, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -72, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="no-print fixed inset-x-0 top-[76px] z-[80] border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md"
              >
                <Container>
                  <div className="flex h-[64px] items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="display truncate text-[1.05rem] leading-tight">{property.title}</p>
                      <p className="t-caps-sm muted truncate">
                        {property.city} · {fmtMoney(property.price)}
                        {property.purpose === "rent" ? " / month" : ""}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <FavoriteButton property={property} />
                      <CompareButton property={property} />
                      <Link to="#inquiry" className="btn btn-gold btn-sm hidden sm:inline-flex">
                        Enquire
                      </Link>
                    </div>
                  </div>
                </Container>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-12 grid grid-cols-12 gap-x-12 gap-y-12">
            {/* main column */}
            <div className="col-span-12 lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="navy">{property.type}</Badge>
                    <Badge tone={property.status === "New" ? "gold" : "green"}>{property.status}</Badge>
                    <Badge tone="outline">{property.purpose === "rent" ? "For rent" : "For sale"}</Badge>
                    {property.oldPrice && <Badge tone="navy">Price reduced</Badge>}
                    {property.openHouse && <Badge tone="gold">Open house · {property.openHouse}</Badge>}
                  </div>
                  <h1 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.05]">{property.title}</h1>
                  <p className="muted mt-3 flex items-center gap-2 text-[0.95rem]">
                    <MapPin size={15} /> {property.city}, {property.country} · Reference{" "}
                    <span className="num ink">{property.ref}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="t-caps-sm muted">{property.purpose === "rent" ? "Monthly rent" : "Guide price"}</p>
                  {property.oldPrice && (
                    <p className="muted num mt-2 text-[0.9rem]">
                      <span className="line-through">{fmtMoney(property.oldPrice)}</span> was
                    </p>
                  )}
                  <p className="display num mt-2 text-[2.45rem] leading-none">{fmtMoney(property.price)}</p>
                  <p className="muted num mt-2 text-[0.82rem]">
                    {fmtMoney(Math.round(property.price / property.area))} per sq ft
                  </p>
                </div>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[var(--line)] py-7 sm:grid-cols-3 lg:grid-cols-6">
                {facts.map((f) => (
                  <div key={f.label}>
                    <f.icon size={17} className="gold" />
                    <p className="mt-2.5 text-[0.86rem] leading-snug">{f.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <Eyebrow>Price trend</Eyebrow>
                <div className="panel hair-soft mt-5 border p-6 sm:p-8">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h3 className="display text-[1.5rem] leading-tight">
                      {property.purpose === "rent" ? "Rent trend" : "Guide price"}, last 12 months
                    </h3>
                    <p className="t-caps-sm muted">Illustrative — demonstration data</p>
                  </div>
                  <div className="mt-5 h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={property.priceHistory.map((v, i) => ({ m: `M${i + 1}`, price: v }))}
                        margin={{ top: 8, right: 8, left: -6, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.5} />
                            <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.05} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
                        <XAxis dataKey="m" tickLine={false} axisLine={{ stroke: "var(--line)" }} interval={2} />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          domain={["dataMin - 20000", "dataMax + 20000"]}
                          tickFormatter={(v) =>
                            v >= 1000000 ? `$${(v / 1000000).toFixed(1)}M` : `$${Math.round(v / 1000)}k`
                          }
                        />
                        <Tooltip
                          contentStyle={{
                            background: "var(--panel)",
                            border: "1px solid var(--line)",
                            borderRadius: 2,
                            fontSize: 12,
                            color: "var(--ink)",
                          }}
                          formatter={(v) => [fmtMoney(v), property.purpose === "rent" ? "Monthly rent" : "Guide price"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="price"
                          stroke="var(--gold)"
                          strokeWidth={2}
                          fill="url(#priceFill)"
                          animationDuration={1000}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Eyebrow>The residence</Eyebrow>
                <p className="mt-5 text-[1.06rem] leading-[1.85]">{property.blurb}</p>
                <p className="muted mt-5 text-[1rem] leading-[1.85]">
                  Photographed in natural light and measured to RICS standards, {property.title} sits within{" "}
                  {property.city}'s established residential fabric. The plan is arranged to separate entertaining from
                  private accommodation, with service access discreetly tucked away. Rooms are generous without being
                  ostentatious, and the material palette — warm stone, wide-plank timber and hand-finished plaster — has
                  been chosen to age well rather than to date quickly.
                </p>
                <p className="muted mt-5 text-[1rem] leading-[1.85]">
                  Viewings are by appointment through the listing advisor. Ask for the full information pack, which
                  includes measured survey drawings, service charge history and the comparable evidence behind our guide
                  price.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="panel hair-soft border p-7">
                  <Eyebrow>Interior</Eyebrow>
                  <ul className="mt-5 space-y-3.5">
                    {property.interior.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[0.92rem] leading-relaxed">
                        <Check size={15} className="gold mt-1 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="panel hair-soft border p-7">
                  <Eyebrow>Exterior</Eyebrow>
                  <ul className="mt-5 space-y-3.5">
                    {property.exterior.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[0.92rem] leading-relaxed">
                        <Check size={15} className="gold mt-1 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-12">
                <Eyebrow>Amenities</Eyebrow>
                <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {property.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-3 border-b border-[var(--line)] py-3 text-[0.9rem]">
                      <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <Eyebrow>Floor plan</Eyebrow>
                <div className="panel hair-soft mt-5 border p-6 sm:p-9">
                  <FloorPlan variant={property.floorPlanVariant} title={property.title} />
                  <p className="muted mt-5 text-[0.78rem] leading-relaxed">
                    Plans are illustrative and produced for this template. Dimensions are approximate and not to scale.
                  </p>
                </div>
              </div>

              <div className="mt-12">
                <Eyebrow>Location</Eyebrow>
                <div className="panel hair-soft mt-5 border p-4 sm:p-6">
                  <LocationMap title={property.title} city={property.city} />
                  <p className="muted mt-5 text-[0.78rem] leading-relaxed">
                    Map illustration is stylised and does not represent an exact address. Request the precise location
                    from the listing advisor.
                  </p>
                </div>

                <div className="mt-8">
                  <h3 className="display text-[1.55rem]">Nearby</h3>
                  <div className="mt-5 border-t border-[var(--line)]">
                    {property.nearby.map((n) => (
                      <div key={n.label} className="flex items-center justify-between border-b border-[var(--line)] py-3.5">
                        <span className="flex items-center gap-3 text-[0.92rem]">
                          <ShieldCheck size={15} className="gold" />
                          {n.label}
                        </span>
                        <span className="num muted text-[0.85rem]">{n.distance} min</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12">
                  <Eyebrow>Neighbourhood scores</Eyebrow>
                  <div className="panel hair-soft mt-5 border p-8">
                    <div className="flex flex-wrap items-start justify-around gap-8">
                      <Donut value={property.scores.walk} label="Walkability" />
                      <Donut value={property.scores.transit} label="Transport" />
                      <Donut value={property.scores.schools} label="Schools" />
                    </div>
                    <p className="muted mt-7 text-center text-[0.78rem] leading-relaxed">
                      Scores are illustrative and derived from sample data for this template.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* sidebar */}
            <aside className="col-span-12 lg:col-span-4">
              <div className="sticky top-[104px] space-y-7">
                <div className="panel border border-[var(--gold)] p-7">
                  <p className="t-caps gold">Listed by</p>
                  <div className="mt-5 flex items-center gap-4">
                    <Monogram name={agent.name} size={62} />
                    <div>
                      <p className="display text-[1.28rem] leading-tight">{agent.name}</p>
                      <p className="t-caps-sm muted mt-1">{agent.role}</p>
                      <p className="muted mt-1 text-[0.8rem]">{agent.company}</p>
                    </div>
                  </div>
                  <div className="rule-gold my-6" />
                  <div className="space-y-3 text-[0.88rem]">
                    <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-[var(--gold-deep)]">
                      <Phone size={15} className="gold" /> {agent.phone}
                    </a>
                    <a href={`mailto:${agent.email}`} className="flex items-center gap-3 hover:text-[var(--gold-deep)]">
                      <Mail size={15} className="gold" /> {agent.email}
                    </a>
                  </div>
                  <Link to={`/agents/${agent.id}`} className="btn btn-ghost btn-block mt-6">
                    View agent profile <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div id="inquiry" className="panel hair-soft border p-7">
                  <p className="t-caps gold">Request a viewing</p>
                  <h3 className="display mt-3 text-[1.55rem] leading-tight">
                    Interested in {property.title.split("—")[0].trim()}?
                  </h3>
                  <div className="rule-gold my-5" />
                  <InquiryForm property={property} agent={agent} />
                </div>

                <div className="panel hair-soft border p-7">
                  <p className="t-caps gold">Mortgage estimate</p>
                  <p className="muted mt-3 text-[0.88rem] leading-relaxed">
                    With 25% down at 5.2% over 25 years, repayments on this property would be approximately{" "}
                    <span className="ink num">
                      {fmtMoney(
                        Math.round(
                          ((property.price * 0.75) * (0.052 / 12)) /
                            (1 - Math.pow(1 + 0.052 / 12, -300))
                        )
                      )}
                    </span>{" "}
                    per month.
                  </p>
                  <Link to="/mortgage" className="btn btn-navy btn-block mt-5">
                    Open the calculator <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="surface-soft py-16 lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Comparable</Eyebrow>
              <h2 className="display mt-4 text-[2.2rem] leading-tight sm:text-[2.9rem]">Similar properties</h2>
            </div>
            <Link to="/properties" className="btn btn-ghost">
              Browse all <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
