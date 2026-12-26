import { Link } from "react-router-dom";
import { ArrowUpRight, Heart, Layers, Trash2, Check, X, BedDouble, Bath, Maximize, Sofa, CalendarDays } from "lucide-react";
import { Container, Section, SectionTitle, Eyebrow, Breadcrumbs, EmptyState, Img, Badge, Reveal } from "../components/UI";
import { properties } from "../data/properties";
import { useApp } from "../context/AppContext";
import { fmtMoney, fmtNumber } from "../utils/format";

/* ============================================================ FAVORITES */
export function Favorites() {
  const { favorites, toggleFavorite, clearFavorites, toggleCompare, inCompare } = useApp();
  const saved = favorites.map((id) => properties.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="py-12 lg:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Favorites" }]} />
            <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="display text-[clamp(2.5rem,6vw,4.4rem)] leading-[1.02]">
                  Your <span className="display-italic gold">shortlist</span>.
                </h1>
                <p className="muted mt-4 max-w-xl text-[1rem] leading-relaxed">
                  Saved properties are kept in your browser using local storage. Nothing is uploaded, shared or sent
                  anywhere — clear your browser data and the list resets.
                </p>
              </div>
              <div className="flex items-end gap-8">
                <div>
                  <p className="display num text-[2.9rem] leading-none">{String(saved.length).padStart(2, "0")}</p>
                  <p className="t-caps-sm muted mt-2">Saved properties</p>
                </div>
                {saved.length > 0 && (
                  <button onClick={clearFavorites} className="btn btn-ghost btn-sm">
                    <Trash2 size={13} /> Clear all
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        {saved.length === 0 ? (
          <EmptyState
            icon={<Heart size={22} className="gold" />}
            title="Your shortlist is empty"
            body="Browse the catalogue and select the heart on any property to keep it here. Your saved homes will be waiting the next time you visit."
            actionLabel="Browse properties"
            to="/properties"
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
              <p className="t-caps muted">
                Showing <span className="ink num">{saved.length}</span> saved{" "}
                {saved.length === 1 ? "property" : "properties"}
              </p>
              <Link to="/compare" className="btn btn-navy btn-sm">
                Compare selected <Layers size={13} />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i, 5) * 0.05}>
                  <article className="plate panel flex h-full flex-col overflow-hidden border">
                    <Link to={`/property/${p.slug}`} className="relative aspect-[4/3] overflow-hidden">
                      <Img src={p.cover} alt={p.title} className="h-full w-full" imgClass="hover:scale-[1.05] transition-transform duration-[900ms]" />
                      <div className="absolute left-3 top-3">
                        <Badge tone="paper">{p.type}</Badge>
                      </div>
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="t-caps-sm muted">{p.city}, {p.country}</p>
                      <h2 className="display mt-2 text-[1.32rem] leading-tight">
                        <Link to={`/property/${p.slug}`} className="sweeplink">{p.title}</Link>
                      </h2>
                      <div className="rule-gold my-4" />
                      <p className="display num text-[1.45rem] leading-none">
                        {fmtMoney(p.price)}
                        {p.purpose === "rent" && <span className="t-caps-sm muted ml-2">/ month</span>}
                      </p>
                      <div className="muted mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.82rem]">
                        <span className="flex items-center gap-1.5"><BedDouble size={13} /> {p.beds}</span>
                        <span className="flex items-center gap-1.5"><Bath size={13} /> {p.baths}</span>
                        <span className="flex items-center gap-1.5"><Maximize size={13} /> {fmtNumber(p.area)} sq ft</span>
                      </div>
                      <div className="mt-6 flex items-center gap-2">
                        <button
                          onClick={() => toggleCompare(p.id)}
                          className={`btn btn-sm flex-1 ${inCompare(p.id) ? "btn-gold" : "btn-ghost"}`}
                          aria-pressed={inCompare(p.id)}
                        >
                          {inCompare(p.id) ? "In compare" : "Compare"}
                        </button>
                        <button onClick={() => toggleFavorite(p.id)} className="btn btn-ghost btn-sm" aria-label={`Remove ${p.title} from favorites`}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </Section>
    </>
  );
}

/* ============================================================= COMPARE */
function CompareRow({ label, values, icon: Icon }) {
  return (
    <tr className="border-b border-[var(--line)]">
      <th scope="row" className="t-caps-sm muted w-[150px] py-4 pr-6 text-left align-top">
        <span className="flex items-center gap-2">
          {Icon && <Icon size={13} className="gold" />}
          {label}
        </span>
      </th>
      {values.map((v, i) => (
        <td key={i} className="py-4 pr-6 align-top text-[0.92rem] leading-relaxed">
          {v}
        </td>
      ))}
    </tr>
  );
}

export function Compare() {
  const { compare, removeCompare, clearCompare, toggleFavorite, isFavorite } = useApp();
  const items = compare.map((id) => properties.find((p) => p.id === id)).filter(Boolean);
  const best = items.length
    ? items.reduce((a, b) => (a.price / a.area <= b.price / b.area ? a : b))
    : null;

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="py-12 lg:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Compare" }]} />
            <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="display text-[clamp(2.5rem,6vw,4.4rem)] leading-[1.02]">
                  Side by <span className="display-italic gold">side</span>.
                </h1>
                <p className="muted mt-4 max-w-xl text-[1rem] leading-relaxed">
                  Compare up to four properties on price, size, layout, furnishing and amenities. Your selection is saved
                  locally in this browser.
                </p>
              </div>
              <div className="flex items-end gap-8">
                <div>
                  <p className="display num text-[2.9rem] leading-none">{String(items.length).padStart(2, "0")} / 04</p>
                  <p className="t-caps-sm muted mt-2">Properties selected</p>
                </div>
                {items.length > 0 && (
                  <button onClick={clearCompare} className="btn btn-ghost btn-sm">
                    <Trash2 size={13} /> Clear comparison
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        {items.length === 0 ? (
          <EmptyState
            icon={<Layers size={22} className="gold" />}
            title="Nothing to compare yet"
            body="Add up to four properties to see them side by side — price, size, layout, furnishing and amenities, all in one table."
            actionLabel="Browse properties"
            to="/properties"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Comparison of selected properties</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[150px] py-4 pr-6">
                    <span className="t-caps muted">Property</span>
                  </th>
                  {items.map((p) => (
                    <th key={p.id} scope="col" className="min-w-[220px] py-4 pr-6 align-top">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Img src={p.cover} alt={p.title} className="h-full w-full" />
                        <button
                          onClick={() => removeCompare(p.id)}
                          aria-label={`Remove ${p.title} from comparison`}
                          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center border border-white/60 bg-[rgba(20,43,69,0.5)] text-white transition-colors hover:border-[var(--gold)]"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <p className="t-caps-sm gold mt-4">{p.city}</p>
                      <p className="display mt-1.5 text-[1.22rem] leading-snug">{p.title}</p>
                      <p className="display num mt-3 text-[1.35rem] leading-none">
                        {fmtMoney(p.price)}
                        {p.purpose === "rent" && <span className="t-caps-sm muted ml-2">/ mo</span>}
                      </p>
                      {best && p.id === best.id && (
                        <Badge tone="gold" className="mt-3">
                          Best value · {fmtMoney(Math.round(p.price / p.area))}/sq ft
                        </Badge>
                      )}
                      <Link to={`/property/${p.slug}`} className="btn btn-ghost btn-sm mt-4">
                        View details <ArrowUpRight size={12} />
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <CompareRow label="Location" values={items.map((p) => `${p.city}, ${p.country}`)} />
                <CompareRow label="Type" values={items.map((p) => <Badge tone="navy">{p.type}</Badge>)} />
                <CompareRow label="Status" values={items.map((p) => <Badge tone={p.status === "New" ? "gold" : "green"}>{p.status}</Badge>)} />
                <CompareRow label="Bedrooms" icon={BedDouble} values={items.map((p) => <span className="num">{p.beds || "—"}</span>)} />
                <CompareRow label="Bathrooms" icon={Bath} values={items.map((p) => <span className="num">{p.baths || "—"}</span>)} />
                <CompareRow label="Area" icon={Maximize} values={items.map((p) => <span className="num">{fmtNumber(p.area)} sq ft</span>)} />
                <CompareRow label="Price / sq ft" values={items.map((p) => <span className="num">{fmtMoney(Math.round(p.price / p.area))}</span>)} />
                <CompareRow label="Furnishing" icon={Sofa} values={items.map((p) => p.furnished)} />
                <CompareRow label="Built" icon={CalendarDays} values={items.map((p) => <span className="num">{p.yearBuilt || "—"}</span>)} />
                <CompareRow label="Tenure" values={items.map((p) => p.tenure)} />
                <CompareRow label="Parking" values={items.map((p) => <span className="num">{p.parking} spaces</span>)} />
                <CompareRow
                  label="Amenities"
                  values={items.map((p) => (
                    <ul className="space-y-1.5">
                      {p.amenities.slice(0, 6).map((a) => (
                        <li key={a} className="flex items-start gap-2">
                          <Check size={13} className="gold mt-1 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  ))}
                />
                <CompareRow
                  label="Interior"
                  values={items.map((p) => (
                    <ul className="space-y-1.5">
                      {p.interior.slice(0, 2).map((a) => (
                        <li key={a} className="flex items-start gap-2">
                          <Check size={13} className="gold mt-1 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  ))}
                />
                <CompareRow
                  label="Exterior"
                  values={items.map((p) => (
                    <ul className="space-y-1.5">
                      {p.exterior.slice(0, 2).map((a) => (
                        <li key={a} className="flex items-start gap-2">
                          <Check size={13} className="gold mt-1 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  ))}
                />
                <tr>
                  <th scope="row" className="t-caps-sm muted py-6 pr-6 text-left align-top">
                    Actions
                  </th>
                  {items.map((p) => (
                    <td key={p.id} className="py-6 pr-6 align-top">
                      <button
                        onClick={() => toggleFavorite(p.id)}
                        className={`btn btn-sm ${isFavorite(p.id) ? "btn-gold" : "btn-ghost"}`}
                        aria-pressed={isFavorite(p.id)}
                      >
                        <Heart size={13} /> {isFavorite(p.id) ? "Saved" : "Save"}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link to="/properties" className="btn btn-navy">
                Add another property <ArrowUpRight size={15} />
              </Link>
              <Link to="/contact?subject=Comparison%20advice" className="btn btn-ghost">
                Ask an advisor for advice
              </Link>
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
