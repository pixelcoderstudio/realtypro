import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X, LayoutGrid, Rows3, Search } from "lucide-react";
import { Container, Eyebrow, Breadcrumbs, Pagination, Reveal } from "../components/UI";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters, { defaultFilters, applyFilters, activeFilterChips } from "../components/PropertyFilters";
import { properties } from "../data/properties";
import { fmtMoney } from "../utils/format";

const SORTS = [
  { v: "featured", l: "Featured first" },
  { v: "newest", l: "Newest listed" },
  { v: "price-asc", l: "Price: low to high" },
  { v: "price-desc", l: "Price: high to low" },
  { v: "popularity", l: "Most popular" },
  { v: "area", l: "Largest area" },
];

const PER_PAGE = 9;

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const next = { ...defaultFilters };
    const purpose = searchParams.get("purpose");
    const location = searchParams.get("location");
    const type = searchParams.get("type");
    const min = searchParams.get("min");
    const max = searchParams.get("max");
    const beds = searchParams.get("beds");
    const q = searchParams.get("q");
    const sortParam = searchParams.get("sort");
    if (purpose) next.purpose = purpose;
    if (location) next.location = location;
    if (type) next.type = type;
    if (min) next.priceMin = min;
    if (max) next.priceMax = max;
    if (beds) next.beds = Number(beds);
    if (q) next.q = q;
    if (sortParam && SORTS.some((s) => s.v === sortParam)) setSort(sortParam);
    setFilters(next);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", drawer);
    return () => document.body.classList.remove("no-scroll");
  }, [drawer]);

  const results = useMemo(() => {
    const filtered = applyFilters(properties, filters);
    const sorted = [...filtered];
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => new Date(b.listedOn) - new Date(a.listedOn));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "popularity":
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
      case "area":
        sorted.sort((a, b) => b.area - a.area);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.popularity - a.popularity);
    }
    return sorted;
  }, [filters, sort]);

  useEffect(() => setPage(1), [filters, sort]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const chips = activeFilterChips(filters);
  const avg = results.length ? Math.round(results.reduce((s, p) => s + p.price, 0) / results.length) : 0;
  const median = results.length
    ? [...results].sort((a, b) => a.price - b.price)[Math.floor(results.length / 2)].price
    : 0;

  const clearKey = (key) => {
    if (key.startsWith("amenity:")) {
      const a = key.slice(8);
      setFilters((f) => ({ ...f, amenities: f.amenities.filter((x) => x !== a) }));
      return;
    }
    setFilters((f) => ({
      ...f,
      [key]: defaultFilters[key],
    }));
  };

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="flex flex-col gap-6 py-12 lg:flex-row lg:items-end lg:justify-between lg:py-16">
            <div>
              <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Properties" }]} />
              <h1 className="display mt-5 text-[clamp(2.5rem,6vw,4.4rem)] leading-[1.02]">
                The <span className="display-italic gold">catalogue</span>.
              </h1>
              <p className="muted mt-4 max-w-xl text-[1rem] leading-relaxed">
                Every listing below is demonstration content for this template. Filter by city, budget, layout and
                amenities — everything runs entirely in your browser.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <p className="display num text-[2.9rem] leading-none">{String(results.length).padStart(2, "0")}</p>
                <p className="t-caps-sm muted mt-2">Residences matched</p>
              </div>
              <div className="h-16 w-px bg-[var(--line)]" />
              <div>
                <p className="display num text-[2.9rem] leading-none">{properties.length}</p>
                <p className="t-caps-sm muted mt-2">In the catalogue</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="surface py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-12 gap-x-10">
            {/* desktop rail */}
            <aside className="col-span-12 hidden lg:col-span-3 lg:block">
              <div className="sticky top-[100px] max-h-[calc(100vh-130px)] overflow-y-auto pr-2 thin-scroll">
                <PropertyFilters filters={filters} setFilters={setFilters} onClear={() => setFilters(defaultFilters)} />
              </div>
            </aside>

            <div className="col-span-12 lg:col-span-9">
              {/* toolbar */}
              <div className="flex flex-wrap items-center gap-3 border-b border-[var(--line)] pb-5">
                <button onClick={() => setDrawer(true)} className="btn btn-ghost btn-sm lg:hidden">
                  <SlidersHorizontal size={14} /> Filters {chips.length > 0 && `(${chips.length})`}
                </button>

                <div className="relative flex-1 min-w-[200px]">
                  <Search size={15} className="muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    className="field pl-10"
                    placeholder="Search the catalogue"
                    value={filters.q}
                    onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                    aria-label="Search properties"
                  />
                </div>

                <select className="field w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort properties">
                  {SORTS.map((s) => (
                    <option key={s.v} value={s.v}>
                      {s.l}
                    </option>
                  ))}
                </select>

                <div className="hair flex border">
                  <button
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                    aria-pressed={view === "grid"}
                    className={`flex h-[46px] w-[46px] items-center justify-center transition-colors ${
                      view === "grid" ? "bg-[var(--gold)] text-[#142b45]" : "hover:text-[var(--gold-deep)]"
                    }`}
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    aria-label="List view"
                    aria-pressed={view === "list"}
                    className={`flex h-[46px] w-[46px] items-center justify-center border-l border-[var(--line)] transition-colors ${
                      view === "list" ? "bg-[var(--gold)] text-[#142b45]" : "hover:text-[var(--gold-deep)]"
                    }`}
                  >
                    <Rows3 size={16} />
                  </button>
                </div>
              </div>

              {/* active filters */}
              {chips.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="t-caps-sm muted mr-1">Active filters</span>
                  {chips.map((c) => (
                    <button
                      key={c.key}
                      onClick={() => clearKey(c.key)}
                      className="flex items-center gap-1.5 border border-[var(--gold)] px-3 py-1.5 text-[0.72rem] transition-colors hover:bg-[var(--gold)] hover:text-[#142b45]"
                    >
                      {c.label} <X size={11} />
                    </button>
                  ))}
                  <button onClick={() => setFilters(defaultFilters)} className="t-caps-sm gold sweeplink ml-1">
                    Clear all
                  </button>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[var(--line)] pb-5">
                <p className="t-caps-sm muted">
                  Showing <span className="ink num">{current.length}</span> of{" "}
                  <span className="ink num">{results.length}</span> results · page{" "}
                  <span className="ink num">{page}</span>/<span className="ink num">{pages}</span>
                </p>
                {results.length > 0 && (
                  <p className="t-caps-sm muted">
                    Average <span className="ink num">{fmtMoney(avg)}</span> · Median{" "}
                    <span className="ink num">{fmtMoney(median)}</span>
                  </p>
                )}
              </div>

              <div className="mt-8">
                {current.length === 0 ? (
                  <Reveal>
                    <div className="panel hair-soft border px-8 py-20 text-center">
                      <p className="display text-[2rem]">Nothing matches that combination — yet.</p>
                      <p className="muted mx-auto mt-4 max-w-lg text-[0.95rem] leading-relaxed">
                        The catalogue is finite by design. Try removing one or two filters, widening the price range, or
                        browsing a neighbouring city.
                      </p>
                      <button onClick={() => setFilters(defaultFilters)} className="btn btn-navy mt-7">
                        Reset all filters
                      </button>
                    </div>
                  </Reveal>
                ) : (
                  <div
                    className={
                      view === "grid"
                        ? "grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3"
                        : "flex flex-col gap-6"
                    }
                  >
                    {current.map((p, i) => (
                      <PropertyCard key={p.id} property={p} index={(page - 1) * PER_PAGE + i} variant={view === "list" ? "list" : "grid"} />
                    ))}
                  </div>
                )}
              </div>

              <Pagination page={page} pages={pages} onChange={(n) => { setPage(n); window.scrollTo({ top: 320, behavior: "smooth" }); }} />
            </div>
          </div>
        </Container>
      </section>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Property filters"
          >
            <div className="absolute inset-0 bg-[rgba(20,43,69,0.55)]" onClick={() => setDrawer(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 flex w-[min(420px,92vw)] flex-col bg-[var(--bg)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
                <p className="t-caps muted">Filter the catalogue</p>
                <button onClick={() => setDrawer(false)} aria-label="Close filters" className="hair flex h-9 w-9 items-center justify-center border">
                  <X size={17} />
                </button>
              </div>
              <div className="thin-scroll flex-1 overflow-y-auto px-5">
                <PropertyFilters filters={filters} setFilters={setFilters} onClear={() => setFilters(defaultFilters)} />
              </div>
              <div className="flex gap-3 border-t border-[var(--line)] p-5">
                <button className="btn btn-ghost flex-1" onClick={() => setFilters(defaultFilters)}>
                  Reset
                </button>
                <button className="btn btn-navy flex-1" onClick={() => setDrawer(false)}>
                  Show {results.length} results
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
