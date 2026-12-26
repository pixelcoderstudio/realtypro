import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Search, FileText, Calculator, Users, ShieldCheck, Clock } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, Reveal, Field, Img } from "../components/UI";
import PropertyCard from "../components/PropertyCard";
import { properties, FOR_RENT } from "../data/properties";
import { locations } from "../data/locations";
import { articles } from "../data/articles";
import { PHOTOS } from "../assets/images";
import { fmtMoney } from "../utils/format";

function SearchBar({ purpose }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ location: "all", type: "all", max: "", beds: "0" });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const p = new URLSearchParams({ purpose });
        if (form.location !== "all") p.set("location", form.location);
        if (form.type !== "all") p.set("type", form.type);
        if (form.max) p.set("max", form.max);
        if (form.beds !== "0") p.set("beds", form.beds);
        navigate(`/properties?${p.toString()}`);
      }}
      className="panel hair-soft grid grid-cols-1 gap-4 border p-6 shadow-[var(--shadow)] sm:grid-cols-2 lg:grid-cols-5"
    >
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
      <Field label="Property type">
        <select className="field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="all">Any type</option>
          {["Apartment", "Villa", "House", "Penthouse", "Vacation Home", "Commercial", "Office"].map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field label={purpose === "rent" ? "Max monthly rent (USD)" : "Max price (USD)"}>
        <input type="number" min="0" className="field num" placeholder="No maximum" value={form.max} onChange={(e) => setForm({ ...form, max: e.target.value })} />
      </Field>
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
      <div className="flex items-end">
        <button type="submit" className="btn btn-navy btn-block">
          <Search size={15} /> Search
        </button>
      </div>
    </form>
  );
}

/* ============================================================== BUY PAGE */
export function Buy() {
  const featured = properties.filter((p) => p.purpose === "buy" && p.featured).slice(0, 6);
  const luxury = properties.filter((p) => p.purpose === "buy" && p.price >= 3500000).slice(0, 3);
  const affordable = properties.filter((p) => p.purpose === "buy" && p.price <= 1500000).slice(0, 3);
  const newest = properties.filter((p) => p.purpose === "buy").sort((a, b) => new Date(b.listedOn) - new Date(a.listedOn)).slice(0, 3);

  const steps = [
    { t: "Establish your budget", d: "Deposit, taxes, fees and moving costs — before the first viewing, not after the offer." },
    { t: "Get your finance agreed", d: "A decision in principle makes you a serious buyer and speeds up every conversation that follows." },
    { t: "View with intent", d: "See fewer properties, twice. Visit at different times of day and walk the neighbourhood each time." },
    { t: "Offer and negotiate", d: "We present comparable evidence with every offer, so the number is defensible rather than hopeful." },
    { t: "Survey, legal, complete", d: "Instruct a survey, appoint a solicitor early, and keep the chain moving with weekly written updates." },
  ];

  const resources = [
    { icon: FileText, t: "Buying guides", d: "Ten long reads on surveying, negotiation and the fine print.", to: "/blog" },
    { icon: Calculator, t: "Mortgage calculator", d: "Model repayments, deposit sizes and total interest.", to: "/mortgage" },
    { icon: Users, t: "Find an advisor", d: "Twelve specialists across eighteen cities.", to: "/agents" },
    { icon: ShieldCheck, t: "Buying FAQ", d: "Ownership rules, fees, taxes and process.", to: "/contact#faq" },
  ];

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Buy" }]}
        eyebrow="Buying with RealtyPro"
        title={
          <>
            Buy the house,
            <br />
            <span className="display-italic gold">not the story.</span>
          </>
        }
        body="Two hundred viewings a year teach you what photographs well and what lives well. We only list the second kind — and we tell you when a property is not right for you."
        image={PHOTOS.villa}
        imageAlt="Modern villa with infinity pool at dusk"
        meta={
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {[
              { v: `${properties.filter((p) => p.purpose === "buy").length}`, l: "Homes for sale" },
              { v: "42 days", l: "Median time to offer" },
              { v: "18", l: "Cities covered" },
            ].map((s) => (
              <div key={s.l}>
                <p className="display num text-[1.9rem] leading-none">{s.v}</p>
                <p className="t-caps-sm muted mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        }
      >
        <SearchBar purpose="buy" />
      </PageHero>

      <Section index="01" label="Featured Homes">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Hand-picked for sale</Eyebrow>
            <SectionTitle className="mt-4">Homes our advisors would live in.</SectionTitle>
          </div>
          <Link to="/properties?purpose=buy" className="btn btn-ghost">
            All homes for sale <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </Section>

      <Section index="02" label="The Luxury Tier" tone="soft">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {luxury.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07}>
              <Link to={`/property/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Img src={p.cover} alt={p.title} className="h-full w-full" imgClass="group-hover:scale-[1.06] transition-transform duration-[1100ms]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,26,43,0.88)] to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="t-caps-sm text-[var(--gold)]">{p.city}</p>
                    <h3 className="display mt-2 text-[1.55rem] leading-tight text-white">{p.title}</h3>
                    <div className="rule-gold my-4 opacity-70" />
                    <p className="num text-white">{fmtMoney(p.price)}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="03" label="Considered Value">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          <div>
            <Eyebrow>Under $1.5M</Eyebrow>
            <SectionTitle className="mt-4">Affordable, not compromised.</SectionTitle>
            <p className="muted mt-5 max-w-lg text-[1rem] leading-relaxed">
              Well-located homes at the entry point of each market, chosen for layout, light and long-term resale rather
              than for the finishing package.
            </p>
            <div className="mt-8 space-y-5">
              {affordable.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" index={0} />
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Newly listed</Eyebrow>
            <SectionTitle className="mt-4">On the market this month.</SectionTitle>
            <p className="muted mt-5 max-w-lg text-[1rem] leading-relaxed">
              The freshest additions to the catalogue, photographed and measured before publication.
            </p>
            <div className="mt-8 space-y-5">
              {newest.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" index={0} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section index="04" label="The Process" tone="navy">
        <Eyebrow tone="light">Buying, step by step</Eyebrow>
        <SectionTitle className="mt-4 max-w-3xl text-white">
          Five stages, one <span className="display-italic text-[var(--gold)]">advisor</span>.
        </SectionTitle>
        <div className="mt-12 border-t border-[rgba(250,250,247,0.2)]">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <div className="grid grid-cols-12 items-start gap-6 border-b border-[rgba(250,250,247,0.2)] py-8">
                <p className="col-span-2 display num text-[2.2rem] leading-none text-[var(--gold)] sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="col-span-10 display text-[1.55rem] leading-tight text-white sm:col-span-4">{s.t}</h3>
                <p className="col-span-12 muted text-[0.96rem] leading-relaxed sm:col-span-7">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="05" label="Buyer Resources" tone="soft">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.06}>
              <Link to={r.to} className="plate panel flex h-full flex-col border p-7">
                <r.icon size={21} className="gold" />
                <h3 className="display mt-5 text-[1.35rem] leading-tight">{r.t}</h3>
                <p className="muted mt-3 flex-1 text-[0.9rem] leading-relaxed">{r.d}</p>
                <span className="t-caps-sm gold mt-6 flex items-center gap-1.5">
                  Open <ArrowUpRight size={13} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="06" label="Talk To Us">
        <div className="panel border border-[var(--gold)] p-9 sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Speak to an advisor</Eyebrow>
              <SectionTitle className="mt-4">Tell us what you are looking for.</SectionTitle>
              <p className="muted mt-5 text-[1rem] leading-relaxed">
                One conversation is usually enough to establish whether we have something that fits — and to give you an
                honest read on the market you are buying into.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact?subject=Buying%20enquiry" className="btn btn-gold">
                Contact an agent <ArrowUpRight size={15} />
              </Link>
              <Link to="/agents" className="btn btn-ghost">
                Browse advisors
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

/* ============================================================= RENT PAGE */
const RENT_TABLE = [
  { city: "London", one: 3200, two: 5400, three: 8600, change: "+3.2%" },
  { city: "New York", one: 3800, two: 6200, three: 9800, change: "+2.4%" },
  { city: "Dubai", one: 2600, two: 4200, three: 7200, change: "+6.1%" },
  { city: "Singapore", one: 2900, two: 4600, three: 7400, change: "+1.8%" },
  { city: "Paris", one: 2100, two: 3400, three: 5600, change: "+1.2%" },
  { city: "Toronto", one: 1900, two: 2800, three: 4100, change: "-0.6%" },
  { city: "Barcelona", one: 1500, two: 2300, three: 3600, change: "+4.4%" },
  { city: "Tokyo", one: 2400, two: 3800, three: 6200, change: "+0.9%" },
];

export function Rent() {
  const apartments = FOR_RENT.filter((p) => p.type === "Apartment").slice(0, 3);
  const houses = FOR_RENT.filter((p) => p.type === "House").slice(0, 3);
  const furnished = FOR_RENT.filter((p) => p.furnished === "Furnished").slice(0, 3);
  const luxury = FOR_RENT.filter((p) => p.price >= 7000).slice(0, 3);

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Rent" }]}
        eyebrow="Lettings with RealtyPro"
        title={
          <>
            Rent well,
            <br />
            <span className="display-italic gold">live better.</span>
          </>
        }
        body="Furnished or unfurnished, short-term or long-let — every rental in the catalogue is inspected, photographed and managed by the same team that listed it."
        image={PHOTOS.penthouse}
        imageAlt="Furnished penthouse living room with city views at dusk"
        meta={
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {[
              { v: `${FOR_RENT.length}`, l: "Homes to rent" },
              { v: "11 days", l: "Average time to let" },
              { v: "24/7", l: "Maintenance line" },
            ].map((s) => (
              <div key={s.l}>
                <p className="display num text-[1.9rem] leading-none">{s.v}</p>
                <p className="t-caps-sm muted mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        }
      >
        <SearchBar purpose="rent" />
      </PageHero>

      <Section index="01" label="Apartments For Rent">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>City living</Eyebrow>
            <SectionTitle className="mt-4">Apartments, properly managed.</SectionTitle>
          </div>
          <Link to="/properties?purpose=rent&type=Apartment" className="btn btn-ghost">
            All apartments <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {apartments.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </Section>

      <Section index="02" label="Houses For Rent" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>More room</Eyebrow>
            <SectionTitle className="mt-4">Houses for families and sharers.</SectionTitle>
          </div>
          <Link to="/properties?purpose=rent&type=House" className="btn btn-ghost">
            All houses <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {houses.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </Section>

      <Section index="03" label="Furnished & Luxury">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Move straight in</Eyebrow>
            <SectionTitle className="mt-4">Furnished properties.</SectionTitle>
            <div className="mt-8 space-y-5">
              {furnished.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" index={0} />
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>The top of the market</Eyebrow>
            <SectionTitle className="mt-4">Luxury rentals.</SectionTitle>
            <div className="mt-8 space-y-5">
              {luxury.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" index={0} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section index="04" label="Monthly Rents" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Indicative asking rents</Eyebrow>
            <SectionTitle className="mt-4">What rents cost, city by city.</SectionTitle>
            <p className="muted mt-5 max-w-xl text-[1rem] leading-relaxed">
              Median asking rents for long lets in USD, updated quarterly by our research desk. Figures on this template
              are demonstration data.
            </p>
          </div>
          <Link to="/blog" className="btn btn-ghost">
            Read the market report <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--gold)]">
                {["City", "1 bedroom", "2 bedrooms", "3 bedrooms", "12-month change"].map((h) => (
                  <th key={h} className="t-caps-sm muted py-4 pr-6 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RENT_TABLE.map((r) => (
                <tr key={r.city} className="border-b border-[var(--line)] transition-colors hover:bg-[var(--panel)]">
                  <td className="py-4 pr-6">
                    <Link to={`/properties?purpose=rent&location=${encodeURIComponent(r.city)}`} className="display text-[1.18rem] sweeplink">
                      {r.city}
                    </Link>
                  </td>
                  <td className="num py-4 pr-6 text-[0.95rem]">{fmtMoney(r.one)}</td>
                  <td className="num py-4 pr-6 text-[0.95rem]">{fmtMoney(r.two)}</td>
                  <td className="num py-4 pr-6 text-[0.95rem]">{fmtMoney(r.three)}</td>
                  <td className={`num py-4 pr-6 text-[0.95rem] ${r.change.startsWith("-") ? "text-[#b4523f]" : "text-[var(--green)]"}`}>
                    {r.change}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section index="05" label="Renting FAQ" tone="navy">
        <Eyebrow tone="light">Before you sign</Eyebrow>
        <SectionTitle className="mt-4 max-w-3xl text-white">
          What tenants ask us <span className="display-italic text-[var(--gold)]">most</span>.
        </SectionTitle>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { icon: Clock, t: "How long does it take?", d: "Furnished homes are typically ready within one to three weeks of an accepted application, subject to referencing." },
            { icon: ShieldCheck, t: "What documents do I need?", d: "Photo ID, proof of income, previous landlord references and a deposit equal to one or two months' rent." },
            { icon: FileText, t: "What is included?", d: "Each listing states the furnishing level. Service charges and utilities are confirmed in writing before signing." },
          ].map((f, i) => (
            <Reveal key={f.t} delay={i * 0.07}>
              <div className="border-t border-[var(--gold)] pt-6">
                <f.icon size={20} className="text-[var(--gold)]" />
                <h3 className="display mt-4 text-[1.35rem] leading-tight text-white">{f.t}</h3>
                <p className="muted mt-3 text-[0.92rem] leading-relaxed">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/contact?subject=Rental%20enquiry" className="btn btn-gold">
            Rental inquiry <ArrowUpRight size={15} />
          </Link>
          <Link to="/contact#faq" className="btn btn-light">
            Full tenancy FAQ
          </Link>
        </div>
      </Section>

      <Section index="06" label="Latest Guides">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
          {articles.filter((a) => a.category === "Renting Guides" || a.category === "Interior Design").slice(0, 3).map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06}>
              <Link to={`/blog/${a.slug}`} className="plate panel group flex h-full flex-col border">
                <div className="aspect-[16/10] overflow-hidden">
                  <Img src={a.image} alt={a.title} className="h-full w-full" imgClass="group-hover:scale-[1.05] transition-transform duration-[900ms]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="t-caps-sm muted">{a.category}</p>
                  <h3 className="display mt-3 text-[1.22rem] leading-snug">{a.title}</h3>
                  <p className="muted mt-3 flex-1 text-[0.88rem] leading-relaxed">{a.excerpt}</p>
                  <span className="t-caps-sm gold mt-5 flex items-center gap-1.5">
                    Read <ArrowUpRight size={13} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
