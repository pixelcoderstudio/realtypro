import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Search,
  ShieldCheck,
  Compass,
  LineChart,
  KeyRound,
  Camera,
  Globe2,
  Quote,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Clock,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Container, Section, SectionTitle, Eyebrow, Img, Reveal, Badge, StatBlock, TestimonialCard, Field, Stars } from "../components/UI";
import { useApp } from "../context/AppContext";
import PropertyCard from "../components/PropertyCard";
import { AgentCard, LocationCard, DevelopmentCard, BlogCard } from "../components/Cards";
import { PHOTOS } from "../assets/images";
import { properties, propertyCategories, FEATURED } from "../data/properties";
import { locations } from "../data/locations";
import { agents } from "../data/agents";
import { developments } from "../data/developments";
import { testimonials } from "../data/testimonials";
import { articles } from "../data/articles";
import { fmtMoney } from "../utils/format";

const HERO_IMAGE = PHOTOS.hero;

function HeroSearch() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("buy");
  const [form, setForm] = useState({ location: "all", type: "all", min: "", max: "", beds: "0" });

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tab === "buy" || tab === "rent") params.set("purpose", tab);
    if (tab === "commercial") params.set("type", "Commercial");
    if (form.location !== "all") params.set("location", form.location);
    if (tab !== "commercial" && form.type !== "all") params.set("type", form.type);
    if (form.min) params.set("min", form.min);
    if (form.max) params.set("max", form.max);
    if (form.beds !== "0") params.set("beds", form.beds);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={submit}
      className="panel hair-soft relative z-20 border p-5 shadow-[var(--shadow)] sm:p-7"
      aria-label="Property search"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] pb-5">
        {[
          { v: "buy", l: "Buy" },
          { v: "rent", l: "Rent" },
          { v: "commercial", l: "Commercial" },
        ].map((t) => (
          <button
            key={t.v}
            type="button"
            onClick={() => setTab(t.v)}
            className={`t-caps-sm border px-5 py-2.5 transition-colors ${
              tab === t.v ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
            }`}
            aria-pressed={tab === t.v}
          >
            {t.l}
          </button>
        ))}
        <p className="t-caps-sm muted ml-auto hidden lg:block">Demo search — filters the sample catalogue</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Field label="Location">
            <select className="field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
              <option value="all">All locations</option>
              {locations.map((l) => (
                <option key={l.id} value={l.name}>
                  {l.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="lg:col-span-3">
          <Field label="Property type">
            <select
              className="field"
              value={tab === "commercial" ? "Commercial" : form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              disabled={tab === "commercial"}
            >
              <option value="all">Any type</option>
              {["Apartment", "Villa", "House", "Penthouse", "Commercial", "Office", "Land", "Vacation Home"].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="lg:col-span-2">
          <Field label="Min price">
            <input
              type="number"
              min="0"
              className="field num"
              placeholder="Any"
              value={form.min}
              onChange={(e) => setForm({ ...form, min: e.target.value })}
            />
          </Field>
        </div>
        <div className="lg:col-span-2">
          <Field label="Max price">
            <input
              type="number"
              min="0"
              className="field num"
              placeholder="Any"
              value={form.max}
              onChange={(e) => setForm({ ...form, max: e.target.value })}
            />
          </Field>
        </div>
        <div className="lg:col-span-2">
          <Field label="Bedrooms">
            <select className="field num" value={form.beds} onChange={(e) => setForm({ ...form, beds: e.target.value })}>
              <option value="0">Any</option>
              {[1, 2, 3, 4, 5].map((b) => (
                <option key={b} value={b}>
                  {b}+
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-navy sm:px-10">
          <Search size={15} /> Search Properties
        </button>
        <Link to="/properties" className="btn btn-ghost">
          Explore Listings <ArrowUpRight size={15} />
        </Link>
      </div>
    </form>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const words = ["Find", "Your", "Place."];
  const [cityIdx, setCityIdx] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const t = window.setInterval(() => setCityIdx((v) => (v + 1) % locations.length), 3200);
    return () => window.clearInterval(t);
  }, [reduce]);

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-12 items-center gap-y-10 pt-12 lg:pt-16">
          <div className="relative z-10 col-span-12 lg:col-span-6 lg:bg-[var(--bg)] lg:py-14 lg:pr-14">
            <Reveal>
              <div className="flex items-center gap-4">
                <div className="rule-gold-short" />
                <Eyebrow>International Property Marketplace</Eyebrow>
              </div>
            </Reveal>

            <h1 className="display mt-7 text-[clamp(3rem,8.4vw,6.6rem)] leading-[0.94]">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  className="mr-[0.22em] inline-block"
                  initial={reduce ? false : { opacity: 0, y: 34 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.1 + i * 0.11, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              ))}
              <motion.span
                className="display-italic gold-grad block"
                initial={reduce ? false : { opacity: 0, y: 34 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                Build Your Future.
              </motion.span>
            </h1>

            <Reveal delay={0.25}>
              <p className="muted mt-7 max-w-[30rem] text-[1.02rem] leading-[1.75]">
                Discover exceptional properties, explore beautiful neighbourhoods and find the perfect place to call home.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="t-caps-sm muted mt-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--gold)]" />
                Now showing residences in
                <AnimatePresence mode="wait">
                  <motion.span
                    key={locations[cityIdx].id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="gold inline-block min-w-[92px]"
                  >
                    {locations[cityIdx].name}
                  </motion.span>
                </AnimatePresence>
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to="/properties" className="btn btn-gold">
                  Search Properties <Search size={15} />
                </Link>
                <Link to="/buy" className="btn btn-ghost">
                  Explore Listings <ArrowUpRight size={15} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.45}>
              <div className="mt-11 grid max-w-[30rem] grid-cols-3 gap-6 border-t border-[var(--line)] pt-7">
                {[
                  { v: `${properties.length}`, l: "Live listings" },
                  { v: `${locations.length}`, l: "Global cities" },
                  { v: "18", l: "Years advising" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="display num text-[1.85rem] leading-none">{s.v}</p>
                    <p className="t-caps-sm muted mt-2">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 hidden items-center gap-4 lg:flex">
              <span className="block h-12 w-px bg-[var(--gold)]" />
              <span className="t-caps-sm muted">Scroll to explore the catalogue</span>
            </div>
          </div>

          <div className="relative col-span-12 lg:col-span-6 lg:-ml-16">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={reduce ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: imgY }}
              className="relative h-[420px] overflow-hidden sm:h-[520px] lg:h-[680px]"
            >
              <Img
                src={HERO_IMAGE}
                alt="Contemporary cliffside villa at golden hour overlooking the sea"
                className="h-full w-full"
                imgClass="kenburns"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(20,43,69,0.32)] via-transparent to-transparent" />
              <div className="absolute right-5 top-6 flex items-start gap-3">
                <div className="h-16 w-px bg-[var(--gold)]" />
                <p className="t-caps-sm text-right text-white/85">
                  Places
                  <br />
                  People
                  <br />
                  Belong
                </p>
              </div>
              <div className="absolute bottom-6 right-6 text-right">
                <p className="t-caps-sm text-white/85">Natural light</p>
                <p className="t-caps-sm text-[var(--gold)]">Lasting value</p>
              </div>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="floaty absolute bottom-6 left-6 z-10 hidden max-w-[330px] sm:block"
              >
                <Link
                  to={`/property/${FEATURED[0].slug}`}
                  className="panel flex items-center gap-4 border border-[var(--gold)] p-4 shadow-[var(--shadow)]"
                >
                  <img src={FEATURED[0].cover} alt="" className="h-16 w-20 shrink-0 object-cover" />
                  <div className="min-w-0">
                    <p className="t-caps-sm gold">Featured listing</p>
                    <p className="display mt-1 truncate text-[1.05rem] leading-tight">{FEATURED[0].title}</p>
                    <p className="num mt-1 text-[0.9rem]">{fmtMoney(FEATURED[0].price)}</p>
                  </div>
                  <ArrowUpRight size={16} className="gold shrink-0" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-20 mt-10 lg:-mt-16 lg:pl-[8%]">
          <HeroSearch />
        </div>
      </Container>

      <div className="mt-16 overflow-hidden border-y border-[var(--line)] py-5">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {locations.map((l) => (
                <span key={`${dup}-${l.id}`} className="flex items-center whitespace-nowrap">
                  <span className="display text-[1.65rem] text-[var(--ink)] opacity-80">{l.name}</span>
                  <span className="mx-7 h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyPoints = [
  {
    icon: ShieldCheck,
    title: "Vetted, never volume",
    body: "Every listing in the catalogue is photographed, measured and written up by our own team before it goes live.",
  },
  {
    icon: Compass,
    title: "Local knowledge, global reach",
    body: "Advisors on the ground in eighteen cities, backed by a single research desk producing one consistent point of view.",
  },
  {
    icon: LineChart,
    title: "Evidence over opinion",
    body: "Comparable data, transparent fee structures and honest valuations — even when the answer is not what you hoped for.",
  },
  {
    icon: KeyRound,
    title: "From first viewing to keys",
    body: "One named advisor throughout: viewings, negotiation, survey, legal liaison and completion, coordinated end to end.",
  },
];

const steps = [
  { n: "01", t: "Tell us what you want", d: "Shortlist properties, compare up to four side by side, and send an inquiry when something feels right." },
  { n: "02", t: "View with an advisor", d: "Private viewings arranged around your schedule, with comparable evidence sent before, not after." },
  { n: "03", t: "Offer, negotiate, complete", d: "We handle the negotiation, keep the legal chain moving and stay involved until the keys change hands." },
];

/* ------------------------------------------------------------ market pulse */
function seriesFor(city) {
  let seed = 0;
  for (const ch of city) seed = (seed * 31 + ch.charCodeAt(0)) % 997;
  const pts = [];
  let v = 100;
  for (let i = 0; i < 25; i += 1) {
    const drift = Math.sin(seed + i * 1.35) * 1.5 + ((seed * (i + 3)) % 7) / 7;
    v += drift * 0.85;
    pts.push({ m: `M${i + 1}`, index: Math.round(v * 10) / 10 });
  }
  return pts;
}

function MarketPulse() {
  const [city, setCity] = useState(locations[0]);
  const data = useMemo(() => seriesFor(city.name), [city]);
  const latest = data[data.length - 1].index;
  const yearAgo = data[data.length - 13].index;
  const change = (((latest - yearAgo) / yearAgo) * 100).toFixed(1);

  return (
    <section className="surface-soft border-y border-[var(--line)] py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow>Market pulse</Eyebrow>
            <SectionTitle className="mt-4">
              Prices, <span className="display-italic gold">plotted</span>.
            </SectionTitle>
            <p className="muted mt-5 text-[1rem] leading-relaxed">
              Twenty-four months of price-index movement across the cities we cover. Select a destination to see how its
              market has actually moved — not how it was described.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-[var(--line)] pt-7">
              <div>
                <p className="display num text-[1.7rem] leading-none">{latest}</p>
                <p className="t-caps-sm muted mt-2">Index now</p>
              </div>
              <div>
                <p className={`display num text-[1.7rem] leading-none ${change.startsWith("-") ? "text-[#b4523f]" : "text-[var(--green)]"}`}>
                  {change}%
                </p>
                <p className="t-caps-sm muted mt-2">12 months</p>
              </div>
              <div>
                <p className="display num text-[1.7rem] leading-none">{fmtMoney(city.avgPrice)}</p>
                <p className="t-caps-sm muted mt-2">Average price</p>
              </div>
            </div>
            <p className="muted mt-7 flex items-start gap-2.5 text-[0.78rem] leading-relaxed">
              <TrendingUp size={14} className="gold mt-0.5 shrink-0" />
              Illustrative index (base = 100) generated for this template. Replace with your research desk data in
              src/data/locations.js.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <div className="panel hair-soft border p-6 sm:p-8">
              <div className="thin-scroll no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {locations.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setCity(l)}
                    aria-pressed={city.id === l.id}
                    className={`t-caps-sm shrink-0 border px-4 py-2.5 transition-colors ${
                      city.id === l.id ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
              <div className="mt-6 h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
                    <defs>
                      <linearGradient id="pulseFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" vertical={false} />
                    <XAxis dataKey="m" tickLine={false} axisLine={{ stroke: "var(--line)" }} interval={4} />
                    <YAxis domain={["dataMin - 4", "dataMax + 4"]} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: "var(--panel)",
                        border: "1px solid var(--line)",
                        borderRadius: 2,
                        fontSize: 12,
                        color: "var(--ink)",
                      }}
                      formatter={(v) => [v, "Price index"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="index"
                      stroke="var(--gold)"
                      strokeWidth={2}
                      fill="url(#pulseFill)"
                      animationDuration={900}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="t-caps-sm muted">
                  {city.name}, {city.country} — {city.propertyCount.toLocaleString("en-US")} sample properties
                </p>
                <Link to={`/properties?location=${encodeURIComponent(city.name)}`} className="t-caps-sm gold sweeplink flex items-center gap-1.5">
                  View homes <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- spotlight */
function Spotlight() {
  const spot = properties.find((p) => p.id === "RP-1002") || FEATURED[0];
  const [idx, setIdx] = useState(0);
  const { toggleFavorite, isFavorite, toggleCompare, inCompare } = useApp();

  return (
    <section className="surface py-16 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Property of the week</Eyebrow>
            <SectionTitle className="mt-4">
              One residence, <span className="display-italic gold">properly</span> looked at.
            </SectionTitle>
          </div>
          <Link to={`/property/${spot.slug}`} className="btn btn-ghost">
            Full presentation <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={spot.images[idx]}
                  src={spot.images[idx]}
                  alt={`${spot.title} — photograph ${idx + 1}`}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute left-4 top-4 flex gap-2">
                <Badge tone="gold">Property of the week</Badge>
                <Badge tone="paper">{spot.type}</Badge>
              </div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  onClick={() => setIdx((idx - 1 + spot.images.length) % spot.images.length)}
                  aria-label="Previous photograph"
                  className="flex h-10 w-10 items-center justify-center border border-white/60 bg-[rgba(20,43,69,0.5)] text-white transition-colors hover:border-[var(--gold)]"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  onClick={() => setIdx((idx + 1) % spot.images.length)}
                  aria-label="Next photograph"
                  className="flex h-10 w-10 items-center justify-center border border-white/60 bg-[rgba(20,43,69,0.5)] text-white transition-colors hover:border-[var(--gold)]"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
            <div className="thin-scroll no-scrollbar mt-3 flex gap-3 overflow-x-auto">
              {spot.images.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setIdx(i)}
                  aria-label={`Show photograph ${i + 1}`}
                  className={`h-[64px] w-[92px] shrink-0 overflow-hidden border transition-all ${
                    idx === i ? "border-[var(--gold)] opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <p className="t-caps-sm muted">{spot.city}, {spot.country}</p>
            <h3 className="display mt-3 text-[2.1rem] leading-[1.08]">{spot.title}</h3>
            <div className="rule-gold my-6" />
            <div className="flex flex-wrap items-end justify-between gap-4">
              <p className="display num text-[2.2rem] leading-none">{fmtMoney(spot.price)}</p>
              <p className="t-caps-sm muted">
                {fmtMoney(Math.round(spot.price / spot.area))} per sq ft
              </p>
            </div>
            <p className="muted mt-6 text-[1rem] leading-[1.8]">{spot.blurb}</p>
            <div className="mt-7 grid grid-cols-3 gap-5 border-y border-[var(--line)] py-6">
              {[
                { v: `${spot.beds}`, l: "Bedrooms" },
                { v: `${spot.baths}`, l: "Bathrooms" },
                { v: `${spot.area.toLocaleString("en-US")}`, l: "Sq ft" },
              ].map((f) => (
                <div key={f.l}>
                  <p className="display num text-[1.6rem] leading-none">{f.v}</p>
                  <p className="t-caps-sm muted mt-2">{f.l}</p>
                </div>
              ))}
            </div>
            {spot.openHouse && (
              <p className="mt-6 flex items-center gap-2.5 text-[0.92rem]">
                <Clock size={15} className="gold" />
                Open house — {spot.openHouse}. Viewings by appointment.
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/property/${spot.slug}`} className="btn btn-navy">
                View details <ArrowUpRight size={15} />
              </Link>
              <button
                onClick={() => toggleFavorite(spot.id)}
                aria-pressed={isFavorite(spot.id)}
                className={`btn ${isFavorite(spot.id) ? "btn-gold" : "btn-ghost"}`}
              >
                {isFavorite(spot.id) ? "Saved" : "Save"}
              </button>
              <button
                onClick={() => toggleCompare(spot.id)}
                aria-pressed={inCompare(spot.id)}
                className={`btn ${inCompare(spot.id) ? "btn-gold" : "btn-ghost"}`}
              >
                {inCompare(spot.id) ? "In comparison" : "Compare"}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ sold ticker */
function SoldTicker() {
  const sold = properties.slice(0, 8);
  return (
    <section className="band-navy py-6" aria-label="Recently sold properties">
      <div className="overflow-hidden">
        <div className="marquee-track marquee-slow">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="t-caps-sm mx-6 flex items-center gap-2 text-[var(--gold)]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" /> Recently sold
              </span>
              {sold.map((p) => (
                <span key={`${dup}-${p.id}`} className="flex items-center whitespace-nowrap">
                  <span className="text-[0.92rem] text-white/85">
                    {p.title} — {p.city} · <span className="num text-[var(--gold)]">{fmtMoney(p.price)}</span>
                  </span>
                  <span className="mx-7 h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- featured quote */
function FeaturedQuote() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;
    const t = window.setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => window.clearInterval(t);
  }, [reduce]);

  const t = testimonials[i];

  return (
    <div className="panel border border-[var(--gold)] p-9 sm:p-12">
      <div className="flex items-start justify-between gap-6">
        <Quote size={38} className="gold opacity-60" />
        <div className="flex gap-2">
          <button
            onClick={() => setI((i - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
            className="hair flex h-10 w-10 items-center justify-center border transition-colors hover:border-[var(--gold)]"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            onClick={() => setI((i + 1) % testimonials.length)}
            aria-label="Next testimonial"
            className="hair flex h-10 w-10 items-center justify-center border transition-colors hover:border-[var(--gold)]"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={t.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="display-italic mt-6 text-[1.45rem] leading-[1.5] sm:text-[1.9rem]"
        >
          “{t.quote}”
        </motion.blockquote>
      </AnimatePresence>
      <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <Stars value={t.rating} />
          <div>
            <p className="text-[0.95rem] font-semibold">{t.name}</p>
            <p className="t-caps-sm muted mt-0.5">{t.role}</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          {testimonials.map((_, d) => (
            <button
              key={d}
              onClick={() => setI(d)}
              aria-label={`Show testimonial ${d + 1}`}
              className={`h-2 w-2 rotate-45 transition-colors ${d === i ? "bg-[var(--gold)]" : "bg-[var(--line)] hover:bg-[var(--gold)]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- recently viewed */
function RecentlyViewed() {
  const { recent } = useApp();
  const items = recent.map((id) => properties.find((p) => p.id === id)).filter(Boolean);
  if (!items.length) return null;

  return (
    <section className="surface-soft border-y border-[var(--line)] py-14 lg:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Continue browsing</Eyebrow>
            <h2 className="display mt-3 text-[1.9rem] leading-tight">Recently viewed</h2>
          </div>
          <Link to="/profile" className="t-caps-sm gold sweeplink flex items-center gap-1.5">
            Your profile <ArrowUpRight size={13} />
          </Link>
        </div>
        <div className="thin-scroll no-scrollbar -mx-5 mt-8 flex gap-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          {items.map((p) => (
            <Link key={p.id} to={`/property/${p.slug}`} className="group w-[260px] shrink-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.cover}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="badge badge-paper absolute left-3 top-3">{p.type}</span>
              </div>
              <p className="t-caps-sm muted mt-3">{p.city}</p>
              <p className="display mt-1 text-[1.05rem] leading-tight">{p.title}</p>
              <p className="num mt-1 text-[0.9rem]">{fmtMoney(p.price)}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featured = FEATURED.slice(0, 6);
  const newest = [...properties].sort((a, b) => new Date(b.listedOn) - new Date(a.listedOn)).slice(0, 3);
  const luxury = properties.filter((p) => p.price >= 3000000).slice(0, 3);

  return (
    <>
      <Hero />

      {/* 01 — featured */}
      <Section index="01" label="Featured Residences">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Selected from the catalogue</Eyebrow>
            <SectionTitle className="mt-4">
              Residences worth <span className="display-italic gold">lingering</span> over.
            </SectionTitle>
          </div>
          <Link to="/properties" className="btn btn-ghost">
            View all properties <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </Section>

      <MarketPulse />

      {/* 02 — locations */}
      <Section index="02" label="Locations" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Eighteen destinations</Eyebrow>
            <SectionTitle className="mt-4">Where our clients are buying.</SectionTitle>
            <p className="muted mt-5 max-w-xl text-[1rem] leading-relaxed">
              From Gulf waterfronts to European period streets — each city is covered by advisors who live there and a
              research desk that publishes what is actually happening to prices.
            </p>
          </div>
          <Link to="/locations" className="btn btn-ghost">
            All locations <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {locations.slice(0, 6).map((l, i) => (
            <LocationCard key={l.id} location={l} index={i} />
          ))}
        </div>
      </Section>

      {/* 03 — categories */}
      <Section index="03" label="Categories">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Browse by type</Eyebrow>
            <SectionTitle className="mt-4">
              Eight ways to <span className="display-italic gold">own</span> a piece of somewhere.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              Every category is curated by the same editorial standard: accurate floor areas, honest descriptions and
              photography that shows the property as it actually is.
            </p>
            <Link to="/properties" className="btn btn-navy mt-8">
              Browse the catalogue <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="border-t border-[var(--line)]">
              {propertyCategories.map((c, i) => (
                <Link
                  key={c.name}
                  to={`/properties?type=${encodeURIComponent(c.name === "Luxury Villas" ? "Villa" : c.name === "Vacation Homes" ? "Vacation Home" : c.name)}`}
                  className="group grid grid-cols-12 items-center gap-4 border-b border-[var(--line)] py-5 transition-colors hover:bg-[var(--bg-soft)]"
                >
                  <span className="index-marker num col-span-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display col-span-6 text-[1.35rem] transition-colors group-hover:text-[var(--gold-deep)] sm:col-span-5">
                    {c.name}
                  </span>
                  <span className="t-caps-sm muted col-span-4 text-right sm:col-span-3">
                    from {fmtMoney(c.from)}
                  </span>
                  <span className="col-span-12 flex items-center justify-end gap-2 sm:col-span-2">
                    <span className="num muted text-[0.82rem]">{String(c.count).padStart(2, "0")}</span>
                    <ArrowUpRight size={16} className="text-[var(--gold-deep)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 04 — new listings */}
      <Section index="04" label="New to Market" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Added this month</Eyebrow>
            <SectionTitle className="mt-4">Fresh keys, freshly photographed.</SectionTitle>
          </div>
          <Link to="/properties?sort=newest" className="btn btn-ghost">
            See everything new <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {newest.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </Section>

      <Spotlight />

      {/* 05 — luxury collection */}
      <Section index="05" label="The Luxury Collection" tone="navy">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow tone="light">Off-market & trophy assets</Eyebrow>
            <SectionTitle className="mt-4 text-white">
              The quiet end of the <span className="display-italic text-[var(--gold)]">market</span>.
            </SectionTitle>
            <p className="muted mt-5 max-w-xl text-[1rem] leading-relaxed">
              Our private office handles a small number of significant residences each year. Introductions are made by
              appointment, and much of what we hold never reaches a portal.
            </p>
          </div>
          <Link to="/properties?max=&min=3000000" className="btn btn-gold">
            View luxury homes <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {luxury.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link to={`/property/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Img src={p.cover} alt={p.title} className="h-full w-full" imgClass="group-hover:scale-[1.07] transition-transform duration-[1100ms]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,26,43,0.85)] to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="t-caps-sm text-[var(--gold)]">{p.city}</p>
                    <h3 className="display mt-2 text-[1.55rem] leading-tight text-white">{p.title}</h3>
                    <div className="rule-gold my-4 opacity-70" />
                    <div className="flex items-center justify-between">
                      <p className="num text-white">{fmtMoney(p.price)}</p>
                      <span className="t-caps-sm flex items-center gap-1.5 text-white/80">
                        Details <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 06 — why */}
      <Section index="06" label="Why RealtyPro">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Our approach</Eyebrow>
            <SectionTitle className="mt-4">
              A brokerage built around <span className="display-italic gold">restraint</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              We would rather show you three properties that genuinely fit than thirty that do not. It is a slower way of
              working, and it is the reason most of our business comes from people who have used us before.
            </p>
            <div className="mt-9">
              <Img src={PHOTOS.model} alt="Architectural model of a residential development in the RealtyPro studio" className="aspect-[4/3] w-full" />
              <p className="t-caps-sm muted mt-3">In the studio — planning review, Meridian Quarter</p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="grid grid-cols-1 gap-px bg-[var(--line)] sm:grid-cols-2">
              {whyPoints.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.07}>
                  <div className="surface h-full p-8">
                    <div className="flex items-start gap-4">
                      <w.icon size={20} className="gold mt-1 shrink-0" />
                      <div>
                        <p className="index-marker num">{String(i + 1).padStart(2, "0")}</p>
                        <h3 className="display mt-2 text-[1.35rem] leading-tight">{w.title}</h3>
                        <p className="muted mt-3 text-[0.92rem] leading-relaxed">{w.body}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 07 — statistics */}
      <Section index="07" label="By the Numbers" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Demonstration statistics</Eyebrow>
            <SectionTitle className="mt-4">Two decades, measured.</SectionTitle>
          </div>
          <p className="muted max-w-sm text-[0.92rem] leading-relaxed">
            Figures below are sample content for this template. Replace them with your own agency statistics in{" "}
            <span className="ink num">src/data</span>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          <StatBlock value={12480} suffix="+" label="Transactions advised" index="A" />
          <StatBlock value={18} label="Cities covered" index="B" />
          <StatBlock value={96} suffix="%" label="Clients who would recommend" index="C" />
          <StatBlock value={42} suffix=" days" label="Median time to offer" index="D" />
        </div>
      </Section>

      {/* 08 — how it works */}
      <Section index="08" label="How It Works">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Three steps</Eyebrow>
            <SectionTitle className="mt-4">Buying, without the noise.</SectionTitle>
          </div>
          <Link to="/contact" className="btn btn-ghost">
            Speak to an advisor <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="relative border-t border-[var(--gold)] pt-7">
                <p className="display num text-[3.4rem] leading-none text-[var(--gold-deep)] opacity-45">{s.n}</p>
                <h3 className="display mt-5 text-[1.5rem] leading-tight">{s.t}</h3>
                <p className="muted mt-3 text-[0.94rem] leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 09 — agents */}
      <Section index="09" label="Our Agents" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>The people behind the listings</Eyebrow>
            <SectionTitle className="mt-4">
              Advisors, not <span className="display-italic gold">salespeople</span>.
            </SectionTitle>
          </div>
          <Link to="/agents" className="btn btn-ghost">
            All twelve advisors <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {agents.slice(0, 3).map((a, i) => (
            <AgentCard key={a.id} agent={a} index={i} />
          ))}
        </div>
      </Section>

      <SoldTicker />

      {/* 10 — testimonials */}
      <Section index="10" label="Client Stories">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>In their words</Eyebrow>
            <SectionTitle className="mt-4">What it is like to work with us.</SectionTitle>
          </div>
          <Quote size={44} className="gold opacity-40" />
        </div>
        <div className="mt-12">
          <FeaturedQuote />
        </div>
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <TestimonialCard key={t.id} item={t} index={i} />
          ))}
        </div>
      </Section>

      {/* 11 — developments */}
      <Section index="11" label="Developments" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Off-plan & new build</Eyebrow>
            <SectionTitle className="mt-4">Projects we are representing.</SectionTitle>
          </div>
          <Link to="/developments" className="btn btn-ghost">
            All developments <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {developments.slice(0, 3).map((d, i) => (
            <DevelopmentCard key={d.id} dev={d} index={i} />
          ))}
        </div>
      </Section>

      {/* 12 — journal */}
      <Section index="12" label="The Journal">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Property journal</Eyebrow>
            <SectionTitle className="mt-4">Reading for people who take their time.</SectionTitle>
          </div>
          <Link to="/blog" className="btn btn-ghost">
            Read the journal <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <BlogCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </Section>

      {/* 13 — newsletter */}
      <Section index="13" label="Newsletter" tone="soft" id="newsletter">
        <div className="grid grid-cols-12 items-center gap-10">
          <div className="col-span-12 lg:col-span-6">
            <Eyebrow>The monthly dispatch</Eyebrow>
            <SectionTitle className="mt-4">
              Market notes, quietly delivered.
            </SectionTitle>
            <p className="muted mt-5 max-w-lg text-[1rem] leading-relaxed">
              One email a month: price movements in the cities we cover, three listings worth your attention and one long
              read from the journal. No property alerts, no chasing.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6">
            {subscribed ? (
              <div className="panel border border-[var(--gold)] p-8">
                <Badge tone="green">Subscribed</Badge>
                <h3 className="display mt-4 text-[1.65rem]">Thank you — you are on the list.</h3>
                <p className="muted mt-3 text-[0.92rem] leading-relaxed">
                  This is a demonstration form, so nothing has actually been sent anywhere. Connect your email provider
                  in <span className="ink">src/pages/Home.jsx</span> to make it live.
                </p>
                <button className="btn btn-ghost btn-sm mt-5" onClick={() => { setSubscribed(false); setEmail(""); }}>
                  Use another address
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!email) return;
                  setSubscribed(true);
                }}
                className="panel hair-soft border p-8"
              >
                <Field label="Email address" required>
                  <input
                    type="email"
                    required
                    className="field"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>
                <button type="submit" className="btn btn-gold btn-block mt-5">
                  Subscribe <ArrowUpRight size={15} />
                </button>
                <p className="muted mt-4 text-[0.75rem] leading-relaxed">
                  Demonstration form — no data is transmitted or stored on a server.
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>

      <RecentlyViewed />

      {/* 14 — final CTA */}
      <section className="band-navy grain relative">
        <div className="absolute inset-0">
          <Img src={PHOTOS.villa} alt="" className="h-full w-full opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142b45] via-[rgba(20,43,69,0.86)] to-[rgba(20,43,69,0.55)]" />
        </div>
        <div className="relative mx-auto w-full max-w-[1320px] px-5 py-24 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <Eyebrow tone="light">Ready when you are</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02] text-white">
              Let us find the place that <span className="display-italic text-[var(--gold)]">fits</span>.
            </h2>
            <p className="muted mt-6 max-w-xl text-[1.02rem] leading-relaxed">
              Tell us what you are looking for — or what you are looking to sell — and one of our advisors will come back
              to you with an honest view of the market.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-gold">
                Book a consultation <ArrowUpRight size={15} />
              </Link>
              <Link to="/sell" className="btn btn-light">
                List your property <Camera size={15} />
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-white/70">
              <Globe2 size={16} className="text-[var(--gold)]" />
              <p className="t-caps-sm">18 cities · 12 advisors · one point of contact</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
