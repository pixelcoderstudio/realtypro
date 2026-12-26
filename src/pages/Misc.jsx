import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Compass, Heart, Layers, Clock, MoonStar, Sun, Save, User, Check } from "lucide-react";
import { Container, Section, SectionTitle, Eyebrow, Field, Reveal, EmptyState, Breadcrumbs, Badge } from "../components/UI";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import { useApp, DEMO_PROFILE } from "../context/AppContext";

/* ================================================================== 404 */
export function NotFound() {
  const navigate = useNavigate();
  return (
    <section className="surface relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-12 items-center gap-x-12 gap-y-12 py-20 lg:py-32">
          <div className="col-span-12 lg:col-span-6">
            <Eyebrow>Error 404</Eyebrow>
            <h1 className="display mt-6 text-[clamp(4.2rem,14vw,10rem)] leading-[0.88]">
              Wrong
              <br />
              <span className="display-italic gold">address</span>.
            </h1>
            <p className="muted mt-8 max-w-lg text-[1.05rem] leading-[1.8]">
              The page you were looking for has been sold, withdrawn, or never listed in the first place. The catalogue
              is still very much open.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => navigate("/")} className="btn btn-gold">
                Return home <ArrowUpRight size={15} />
              </button>
              <Link to="/properties" className="btn btn-ghost">
                Browse properties
              </Link>
              <button onClick={() => navigate(-1)} className="btn btn-ghost">
                Go back
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-4">
              {[
                { to: "/properties", l: "Properties", icon: Compass },
                { to: "/favorites", l: "Favorites", icon: Heart },
                { to: "/compare", l: "Compare", icon: Layers },
                { to: "/contact", l: "Contact", icon: User },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="group">
                  <l.icon size={18} className="gold" />
                  <p className="t-caps-sm muted mt-3 group-hover:text-[var(--gold-deep)]">{l.l}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="grid grid-cols-2 gap-5">
              {properties.slice(0, 4).map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08}>
                  <Link to={`/property/${p.slug}`} className="plate block overflow-hidden">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={p.cover}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-[900ms] hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4">
                      <p className="t-caps-sm muted">{p.city}</p>
                      <p className="display mt-1.5 text-[1.05rem] leading-snug">{p.title}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ============================================================== PROFILE */
export function Profile() {
  const { profile, setProfile, favorites, recent, theme, setTheme, toggleFavorite, toast } = useApp();
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = (e) => {
    e.preventDefault();
    setProfile(form);
    setSaved(true);
    toast("Profile preferences saved to this browser");
    window.setTimeout(() => setSaved(false), 3200);
  };

  const savedProps = favorites.map((id) => properties.find((p) => p.id === id)).filter(Boolean);
  const recentProps = recent.map((id) => properties.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="py-12 lg:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Profile" }]} />
            <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
              <div className="flex items-center gap-6">
                <div
                  className="flex h-[104px] w-[104px] items-center justify-center"
                  style={{ background: "var(--navy)", color: "var(--gold)", fontFamily: "'Playfair Display', serif", fontSize: "2.4rem" }}
                  aria-hidden="true"
                >
                  {profile.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <Eyebrow>Demo user profile</Eyebrow>
                  <h1 className="display mt-3 text-[clamp(2.3rem,5.4vw,3.7rem)] leading-[1.03]">{profile.name}</h1>
                  <p className="muted mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.92rem]">
                    <span>{profile.role}</span>
                    <span className="opacity-40">/</span>
                    <span>{profile.city}</span>
                    <span className="opacity-40">/</span>
                    <span className="num">Budget {profile.budget ? `$${profile.budget}` : "—"}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-end gap-8">
                <div>
                  <p className="display num text-[2.6rem] leading-none">{String(savedProps.length).padStart(2, "0")}</p>
                  <p className="t-caps-sm muted mt-2">Saved</p>
                </div>
                <div>
                  <p className="display num text-[2.6rem] leading-none">{String(recentProps.length).padStart(2, "0")}</p>
                  <p className="t-caps-sm muted mt-2">Recently viewed</p>
                </div>
              </div>
            </div>
            <p className="muted mt-8 max-w-3xl border-l-2 border-[var(--gold)] pl-5 text-[0.92rem] leading-relaxed">
              This is a demonstration profile interface. There is no authentication, no account and no server: every
              detail below is stored in your browser's local storage and can be reset at any time by clearing site data.
            </p>
          </div>
        </Container>
      </section>

      <Section index="01" label="Profile Details">
        <div className="grid grid-cols-12 gap-x-12 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <form onSubmit={save} className="panel hair-soft border p-8 sm:p-9">
              <Eyebrow>Editable information</Eyebrow>
              <h2 className="display mt-4 text-[1.95rem] leading-tight">Your details</h2>
              <div className="rule-gold my-7" />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field label="Full name">
                  <input className="field" value={form.name} onChange={set("name")} />
                </Field>
                <Field label="Email">
                  <input type="email" className="field" value={form.email} onChange={set("email")} />
                </Field>
                <Field label="Phone">
                  <input className="field" value={form.phone} onChange={set("phone")} />
                </Field>
                <Field label="City of interest">
                  <input className="field" value={form.city} onChange={set("city")} />
                </Field>
                <Field label="Budget (USD)">
                  <input className="field num" value={form.budget} onChange={set("budget")} />
                </Field>
                <Field label="Preferred property type">
                  <select className="field" value={form.preferredType} onChange={set("preferredType")}>
                    {["Apartment", "Villa", "House", "Penthouse", "Commercial", "Office", "Land", "Vacation Home"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="About you">
                    <textarea rows={4} className="field" value={form.bio} onChange={set("bio")} />
                  </Field>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button type="submit" className="btn btn-gold">
                  <Save size={15} /> Save changes
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setForm(DEMO_PROFILE);
                    setProfile(DEMO_PROFILE);
                    toast("Profile reset to the demo defaults", "info");
                  }}
                >
                  Reset to defaults
                </button>
                {saved && (
                  <span className="flex items-center gap-2 text-[0.85rem] text-[var(--green)]">
                    <Check size={15} /> Saved to this browser
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="panel border border-[var(--gold)] p-8">
              <Eyebrow>Appearance</Eyebrow>
              <h2 className="display mt-4 text-[1.75rem] leading-tight">Theme preference</h2>
              <p className="muted mt-4 text-[0.92rem] leading-relaxed">
                Choose how RealtyPro looks on this device. Your choice is remembered locally and applied instantly.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTheme("light")}
                  aria-pressed={theme === "light"}
                  className={`flex flex-col items-center gap-3 border p-6 transition-colors ${
                    theme === "light" ? "border-[var(--gold)] bg-[var(--bg-soft)]" : "hair hover:border-[var(--gold)]"
                  }`}
                >
                  <Sun size={22} className="gold" />
                  <span className="t-caps-sm">Light</span>
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  aria-pressed={theme === "dark"}
                  className={`flex flex-col items-center gap-3 border p-6 transition-colors ${
                    theme === "dark" ? "border-[var(--gold)] bg-[var(--bg-soft)]" : "hair hover:border-[var(--gold)]"
                  }`}
                >
                  <MoonStar size={22} className="gold" />
                  <span className="t-caps-sm">Dark</span>
                </button>
              </div>
              <div className="rule-gold my-7" />
              <p className="t-caps-sm muted">Motion</p>
              <p className="muted mt-3 text-[0.88rem] leading-relaxed">
                Animations automatically reduce when your operating system requests reduced motion.
              </p>
            </div>

            <div className="panel hair-soft mt-7 border p-8">
              <Eyebrow>Data & privacy</Eyebrow>
              <ul className="mt-5 space-y-3 text-[0.88rem] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Check size={14} className="gold mt-1 shrink-0" /> Favorites and comparison lists are stored locally.
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={14} className="gold mt-1 shrink-0" /> No account, password or authentication of any kind.
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={14} className="gold mt-1 shrink-0" /> Nothing is transmitted to a server from this template.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section index="02" label="Saved Properties" tone="soft">
        {savedProps.length === 0 ? (
          <EmptyState
            icon={<Heart size={22} className="gold" />}
            title="No saved properties yet"
            body="Select the heart on any listing to keep it here — your shortlist is stored in this browser and survives a refresh."
            actionLabel="Browse the catalogue"
            to="/properties"
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SectionTitle>Your shortlist.</SectionTitle>
              <Link to="/favorites" className="btn btn-ghost">
                Open shortlist <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {savedProps.slice(0, 6).map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </>
        )}
      </Section>

      <Section index="03" label="Recently Viewed">
        {recentProps.length === 0 ? (
          <EmptyState
            icon={<Clock size={22} className="gold" />}
            title="Nothing viewed yet"
            body="Properties you open will appear here for quick access, most recent first. This history is kept in your browser only."
            actionLabel="Start browsing"
            to="/properties"
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SectionTitle>Where you have been looking.</SectionTitle>
              <Badge tone="outline">Stored locally</Badge>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {recentProps.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </>
        )}
      </Section>
    </>
  );
}
