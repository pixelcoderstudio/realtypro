import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, Globe2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, EmptyState, StatBlock } from "../components/UI";
import { LocationCard } from "../components/Cards";
import { locations } from "../data/locations";
import { properties } from "../data/properties";
import { PHOTOS } from "../assets/images";
import { fmtCompact } from "../utils/format";

function CityIndex() {
  const [active, setActive] = useState(locations[0]);

  return (
    <section className="surface py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <Eyebrow>The index</Eyebrow>
            <SectionTitle className="mt-4">
              Eighteen names, <span className="display-italic gold">one list</span>.
            </SectionTitle>
            <p className="muted mt-5 max-w-md text-[1rem] leading-relaxed">
              Hover or tap a city to preview it. Every destination is covered by advisors who live there and a research
              desk that tracks what is actually happening to prices.
            </p>
            <div className="mt-8 border-t border-[var(--line)]">
              {locations.map((l, i) => (
                <button
                  key={l.id}
                  onMouseEnter={() => setActive(l)}
                  onFocus={() => setActive(l)}
                  onClick={() => setActive(l)}
                  aria-pressed={active.id === l.id}
                  className="group flex w-full items-baseline gap-5 border-b border-[var(--line)] py-3.5 text-left"
                >
                  <span className="index-marker num">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`display text-[1.65rem] leading-tight transition-all duration-300 ${
                      active.id === l.id ? "translate-x-2 text-[var(--gold-deep)]" : ""
                    }`}
                  >
                    {l.name}
                  </span>
                  <span className="t-caps-sm muted ml-auto hidden sm:block">{l.country}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={`${active.name}, ${active.country}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,26,43,0.85)] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="t-caps-sm text-[var(--gold)]">{active.tag}</p>
                  <h3 className="display mt-2 text-[1.9rem] leading-tight text-white">{active.name}</h3>
                  <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-white/80">{active.blurb}</p>
                  <Link
                    to={`/properties?location=${encodeURIComponent(active.name)}`}
                    className="btn btn-gold btn-sm mt-5"
                  >
                    Explore {active.name} <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-5">
                <div className="border-t border-[var(--gold)] pt-4">
                  <p className="display num text-[1.5rem] leading-none">{active.propertyCount.toLocaleString("en-US")}</p>
                  <p className="t-caps-sm muted mt-2">Properties</p>
                </div>
                <div className="border-t border-[var(--gold)] pt-4">
                  <p className="display num text-[1.5rem] leading-none">{fmtCompact(active.avgPrice)}</p>
                  <p className="t-caps-sm muted mt-2">Average price</p>
                </div>
                <div className="border-t border-[var(--gold)] pt-4">
                  <p className="display text-[1.5rem] leading-none">{active.country.split(" ")[0]}</p>
                  <p className="t-caps-sm muted mt-2">Region</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Locations() {
  const [q, setQ] = useState("");

  const results = locations.filter((l) =>
    `${l.name} ${l.country} ${l.tag} ${l.blurb}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Locations" }]}
        eyebrow="Where we work"
        title={
          <>
            Eighteen cities,
            <br />
            <span className="display-italic gold">one standard.</span>
          </>
        }
        body="Every market we cover is covered properly: advisors living locally, quarterly price research, and a curated catalogue rather than an endless feed."
        image={PHOTOS.cityDubai}
        imageAlt="Aerial view of a Gulf city skyline in warm evening haze"
      />

      <Section index="01" label="Destinations">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[var(--line)] pb-7">
          <div className="relative w-full max-w-md">
            <Search size={15} className="muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              className="field pl-10"
              placeholder="Search destinations"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search locations"
            />
          </div>
          <p className="t-caps muted">
            Showing <span className="ink num">{results.length}</span> of{" "}
            <span className="ink num">{locations.length}</span> destinations
          </p>
        </div>

        {results.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              icon={<Globe2 size={22} className="gold" />}
              title="No destination matches that search"
              body="We cover eighteen cities today and add new markets carefully. Try another search, or tell us where you would like us to be next."
              action={
                <button className="btn btn-navy" onClick={() => setQ("")}>
                  Show all destinations
                </button>
              }
            />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l, i) => (
              <LocationCard key={l.id} location={l} index={i} />
            ))}
          </div>
        )}
      </Section>

      <CityIndex />

      <Section index="02" label="By The Numbers" tone="soft">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          <StatBlock value={locations.length} label="Cities covered" index="A" />
          <StatBlock value={properties.length} label="Listings in the catalogue" index="B" />
          <StatBlock value={9480} label="Sample properties marketed" index="C" />
          <StatBlock value={26} suffix=" offices" label="Partner offices" index="D" />
        </div>
      </Section>

      <Section index="03" label="Market Notes">
        <div className="grid grid-cols-12 items-start gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Research desk</Eyebrow>
            <SectionTitle className="mt-4">
              One point of view, applied <span className="display-italic gold">consistently</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              Cross-border comparisons only work when the underlying numbers mean the same thing. Our research desk
              normalises price, size and tenure across every market we cover, so a square metre in Lisbon and a square
              foot in Manhattan can be discussed in the same conversation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/blog" className="btn btn-navy">
                Read the market reports <ArrowUpRight size={15} />
              </Link>
              <Link to="/contact?subject=Research%20request" className="btn btn-ghost">
                Request a city brief
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--gold)]">
                    {["City", "Country", "Sample listings", "Average price", "Focus"].map((h) => (
                      <th key={h} className="t-caps-sm muted py-4 pr-6 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {locations.map((l) => (
                    <tr key={l.id} className="border-b border-[var(--line)] transition-colors hover:bg-[var(--panel)]">
                      <td className="py-4 pr-6">
                        <Link to={`/properties?location=${encodeURIComponent(l.name)}`} className="display text-[1.15rem] sweeplink">
                          {l.name}
                        </Link>
                      </td>
                      <td className="muted py-4 pr-6 text-[0.9rem]">{l.country}</td>
                      <td className="num py-4 pr-6 text-[0.9rem]">{l.propertyCount.toLocaleString("en-US")}</td>
                      <td className="num py-4 pr-6 text-[0.9rem]">
                        ${l.avgPrice.toLocaleString("en-US")}
                      </td>
                      <td className="muted py-4 pr-6 text-[0.9rem]">{l.tag}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
