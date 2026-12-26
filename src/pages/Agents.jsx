import { useEffect, useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowUpRight, Search, Mail, Phone, MapPin, Globe2, Quote } from "lucide-react";
import { SocialIcon } from "../components/Logo";
import { Container, Section, SectionTitle, Eyebrow, Breadcrumbs, EmptyState, Monogram, Field, SuccessPanel, Stars, Reveal, Badge } from "../components/UI";
import { AgentCard } from "../components/Cards";
import PropertyCard from "../components/PropertyCard";
import { agents } from "../data/agents";
import { properties } from "../data/properties";
import { testimonials } from "../data/testimonials";

/* ========================================================== DIRECTORY */
export function AgentDirectory() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("all");
  const [language, setLanguage] = useState("all");

  const cities = useMemo(() => Array.from(new Set(agents.map((a) => a.city))).sort(), []);
  const languages = useMemo(() => Array.from(new Set(agents.flatMap((a) => a.languages))).sort(), []);

  const results = agents.filter((a) => {
    const hay = `${a.name} ${a.role} ${a.company} ${a.specialization} ${a.city}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (city !== "all" && a.city !== city) return false;
    if (language !== "all" && !a.languages.includes(language)) return false;
    return true;
  });

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-end lg:justify-between lg:py-16">
            <div>
              <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Agents" }]} />
              <h1 className="display mt-5 text-[clamp(2.5rem,6vw,4.4rem)] leading-[1.02]">
                Meet the <span className="display-italic gold">advisors</span>.
              </h1>
              <p className="muted mt-4 max-w-2xl text-[1rem] leading-relaxed">
                Twelve specialists across eighteen cities — each one a fictional profile created for this template.
                Filter by city, language or specialisation to find the right person to speak to.
              </p>
            </div>
            <div>
              <p className="display num text-[2.9rem] leading-none">{String(results.length).padStart(2, "0")}</p>
              <p className="t-caps-sm muted mt-2">Advisors matched</p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-4 border-b border-[var(--line)] pb-8 sm:grid-cols-3">
          <div className="relative">
            <Search size={15} className="muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              className="field pl-10"
              placeholder="Search by name or specialisation"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search agents"
            />
          </div>
          <select className="field" value={city} onChange={(e) => setCity(e.target.value)} aria-label="Filter agents by city">
            <option value="all">All cities</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select className="field" value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Filter agents by language">
            <option value="all">All languages</option>
            {languages.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>

        {results.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              title="No advisors match those filters"
              body="Try a different city or language — or browse the full team and get in touch with whichever advisor feels closest to your market."
              action={
                <button
                  className="btn btn-navy"
                  onClick={() => {
                    setQ("");
                    setCity("all");
                    setLanguage("all");
                  }}
                >
                  Reset filters
                </button>
              }
            />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((a, i) => (
              <AgentCard key={a.id} agent={a} index={i} />
            ))}
          </div>
        )}
      </Section>

      <Section index="01" label="Work With Us" tone="navy">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow tone="light">Join the team</Eyebrow>
            <SectionTitle className="mt-4 text-white">
              We hire slowly, and we <span className="display-italic text-[var(--gold)]">stay</span>.
            </SectionTitle>
            <p className="muted mt-5 text-[1rem] leading-relaxed">
              RealtyPro is always interested in advisors who write well, price honestly and prefer a small, well-kept
              catalogue over a large, untidy one.
            </p>
          </div>
          <Link to="/contact?subject=Careers" className="btn btn-gold">
            Get in touch <ArrowUpRight size={15} />
          </Link>
        </div>
      </Section>
    </>
  );
}

/* ============================================================= PROFILE */
function AgentInquiry({ agent }) {
  const [form, setForm] = useState({ name: "", email: "", message: `Hello ${agent.name.split(" ")[0]}, I would like to discuss…` });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please add your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Please enter a valid email address";
    if (form.message.trim().length < 12) err.message = "Please add a little more detail";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <SuccessPanel
        title="Message noted."
        body={`Thank you, ${form.name.split(" ")[0]}. In a live deployment this would reach ${agent.name}. This template does not transmit or store any data — no email has been sent.`}
        onReset={() => {
          setSent(false);
          setForm({ name: "", email: "", message: "" });
        }}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Full name" required error={errors.name}>
        <input className={`field ${errors.name ? "field-error" : ""}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </Field>
      <Field label="Email" required error={errors.email}>
        <input type="email" className={`field ${errors.email ? "field-error" : ""}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </Field>
      <Field label="Message" required error={errors.message}>
        <textarea rows={5} className={`field ${errors.message ? "field-error" : ""}`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </Field>
      <button type="submit" className="btn btn-gold btn-block">
        Send message <ArrowUpRight size={15} />
      </button>
      <p className="muted text-[0.74rem] leading-relaxed">Demonstration form — no data is transmitted or stored.</p>
    </form>
  );
}

export function AgentProfile() {
  const { id } = useParams();
  const agent = agents.find((a) => a.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  const listings = useMemo(
    () => (agent ? properties.filter((p) => p.agentId === agent.id).slice(0, 6) : []),
    [agent]
  );
  const quotes = useMemo(() => testimonials.slice(0, 3), []);

  if (!agent) return <Navigate to="/agents" replace />;

  const socials = [
    { name: "linkedin", label: "LinkedIn", href: agent.socials.linkedin },
    { name: "instagram", label: "Instagram", href: agent.socials.instagram },
    { name: "x", label: "X / Twitter", href: agent.socials.twitter },
  ];

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="py-12 lg:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Agents", to: "/agents" }, { label: agent.name }]} />
            <div className="mt-10 grid grid-cols-12 items-center gap-x-12 gap-y-10">
              <div className="col-span-12 flex items-start gap-8 lg:col-span-7">
                <Monogram name={agent.name} size={132} tone="navy" />
                <div>
                  <Eyebrow>{agent.role}</Eyebrow>
                  <h1 className="display mt-4 text-[clamp(2.3rem,5.4vw,3.9rem)] leading-[1.03]">{agent.name}</h1>
                  <p className="muted mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem]">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} /> {agent.city}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Globe2 size={14} /> {agent.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Stars value={agent.rating} /> <span className="num">{agent.rating}</span>
                    </span>
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={`mailto:${agent.email}`} className="btn btn-gold">
                      <Mail size={14} /> Email {agent.name.split(" ")[0]}
                    </a>
                    <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="btn btn-ghost">
                      <Phone size={14} /> {agent.phone}
                    </a>
                    <div className="flex gap-2">
                      {socials.map(({ name, label, href }) => (
                        <a
                          key={label}
                          href={href}
                          aria-label={`${agent.name} on ${label}`}
                          className="hair flex h-[46px] w-[46px] items-center justify-center border transition-colors hover:border-[var(--gold)]"
                        >
                          <SocialIcon name={name} size={17} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-5">
                <div className="grid grid-cols-2 gap-px bg-[var(--line)]">
                  {[
                    { v: `${agent.experience}`, l: "Years of experience" },
                    { v: `${agent.listings}`, l: "Current listings" },
                    { v: `${agent.sales}`, l: "Completed sales" },
                    { v: agent.since, l: "With RealtyPro since" },
                  ].map((s) => (
                    <div key={s.l} className="surface-soft p-6">
                      <p className="display num text-[2.15rem] leading-none">{s.v}</p>
                      <p className="t-caps-sm muted mt-2.5">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section index="01" label="Biography">
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <SectionTitle>About {agent.name.split(" ")[0]}.</SectionTitle>
            <p className="mt-6 text-[1.05rem] leading-[1.85]">{agent.bio}</p>
            <p className="muted mt-5 text-[1rem] leading-[1.85]">
              Clients describe {agent.name.split(" ")[0]} as unhurried and unusually well prepared: viewings arrive with
              comparable evidence, valuations come with the reasoning attached, and bad news travels fast. It is an
              approach that suits buyers and sellers who would rather know where they stand.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="panel hair-soft border p-6">
                <Eyebrow>Specialisation</Eyebrow>
                <p className="mt-3 text-[0.98rem] leading-relaxed">{agent.specialization}</p>
              </div>
              <div className="panel hair-soft border p-6">
                <Eyebrow>Languages</Eyebrow>
                <div className="mt-3 flex flex-wrap gap-2">
                  {agent.languages.map((l) => (
                    <Badge key={l} tone="outline">
                      {l}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div id="inquiry" className="panel border border-[var(--gold)] p-8">
              <Eyebrow>Send a message</Eyebrow>
              <h2 className="display mt-3 text-[1.75rem] leading-tight">
                Talk to {agent.name.split(" ")[0]} about your move.
              </h2>
              <div className="rule-gold my-6" />
              <AgentInquiry agent={agent} />
            </div>
            <div className="panel hair-soft mt-7 border p-8">
              <Eyebrow>Contact details</Eyebrow>
              <ul className="mt-5 space-y-4 text-[0.92rem]">
                <li className="flex items-start gap-3">
                  <Mail size={15} className="gold mt-0.5" />
                  <a href={`mailto:${agent.email}`} className="sweeplink">{agent.email}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={15} className="gold mt-0.5" />
                  <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="sweeplink">{agent.phone}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={15} className="gold mt-0.5" />
                  <span className="muted">{agent.company} · {agent.city}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section index="02" label="Current Listings" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Represented by {agent.name.split(" ")[0]}</Eyebrow>
            <SectionTitle className="mt-4">Properties currently listed.</SectionTitle>
          </div>
          <Link to="/properties" className="btn btn-ghost">
            All properties <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </Section>

      <Section index="03" label="Client Stories">
        <div className="flex items-start justify-between gap-6">
          <div>
            <Eyebrow>Feedback</Eyebrow>
            <SectionTitle className="mt-4">What clients say.</SectionTitle>
          </div>
          <Quote size={44} className="gold opacity-40" />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {quotes.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.07}>
              <figure className="plate panel flex h-full flex-col justify-between border p-8">
                <div>
                  <Stars value={t.rating} />
                  <blockquote className="display-italic mt-5 text-[1.15rem] leading-[1.6] ink-2">“{t.quote}”</blockquote>
                </div>
                <figcaption className="mt-8">
                  <div className="rule-gold-short mb-4" />
                  <p className="text-[0.95rem] font-semibold">{t.name}</p>
                  <p className="t-caps-sm muted mt-1">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
