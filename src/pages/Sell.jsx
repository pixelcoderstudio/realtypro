import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Camera, Megaphone, LineChart, Handshake, ClipboardCheck, Globe2, Quote, Check } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, Reveal, Field, SuccessPanel, Stars, Img } from "../components/UI";
import { PHOTOS } from "../assets/images";
import { locations } from "../data/locations";
import { PROPERTY_TYPES } from "../data/properties";
import { sellerTestimonials } from "../data/testimonials";

const benefits = [
  { t: "Photography that sells the light", d: "A full-day architectural shoot, including dusk images where the property warrants them." },
  { t: "Written by people who write well", d: "Descriptions that say what is unusual about your home instead of reaching for adjectives." },
  { t: "Priced with evidence", d: "A valuation backed by comparables you can read, and an honest conversation about the asking figure." },
  { t: "A private launch first", d: "Our registered buyer list sees your property before any portal, which is where many sales actually begin." },
  { t: "One named advisor", d: "A single point of contact from valuation to completion, with written feedback after every viewing." },
  { t: "No long lock-ins", d: "Straightforward terms, transparent fees and an exit clause you do not need a lawyer to find." },
];

const valuationFactors = [
  { f: "Location & micro-location", impact: "Very high", note: "Street, catchment, orientation and transport links — the only factor you cannot change." },
  { f: "Condition & specification", impact: "High", note: "Kitchens, bathrooms, glazing and services. Renovations should match the street, not exceed it." },
  { f: "Layout & natural light", impact: "High", note: "Lateral plans, ceiling heights and dual aspect command a measurable premium." },
  { f: "Outdoor space", impact: "Medium", note: "Gardens, terraces and balconies added roughly 6–12% to achieved prices in our sample." },
  { f: "Floor & outlook", impact: "Medium", note: "Upper floors with open views consistently outperform lower, overlooked equivalents." },
  { f: "Lease, tenure & charges", impact: "Medium", note: "Short leases and high service charges are deducted directly from achievable value." },
  { f: "Market timing", impact: "Low–Medium", note: "Seasonality and rate expectations move the buyer pool more than they move the asset." },
];

const process = [
  { n: "01", t: "Valuation", d: "A visit, a walk-through, and a written valuation with the comparable evidence behind it." },
  { n: "02", t: "Preparation", d: "Photography, floor plans, styling advice and a launch date agreed around your availability." },
  { n: "03", t: "Launch", d: "Private list first, then the catalogue, portals and targeted digital placement." },
  { n: "04", t: "Viewings", d: "Accompanied where appropriate, with written feedback within twenty-four hours of every visit." },
  { n: "05", t: "Offers", d: "Presented in writing with the buyer's position, finance and chain clearly set out." },
  { n: "06", t: "Completion", d: "Weekly progress updates through the legal process until the day the keys change hands." },
];

const marketing = [
  { icon: Camera, t: "Architectural photography", d: "Natural-light shoots with dusk coverage and, where useful, a short film." },
  { icon: ClipboardCheck, t: "Floor plans & measured survey", d: "Accurate drawings produced to RICS standards for every listing." },
  { icon: Megaphone, t: "Portal & press placement", d: "Premium positioning on the major portals plus selected print titles." },
  { icon: Globe2, t: "International syndication", d: "Distribution to our partner networks across eighteen cities." },
  { icon: LineChart, t: "Campaign reporting", d: "Weekly statistics on views, saves, viewings and price feedback." },
  { icon: Handshake, t: "Private client outreach", d: "Direct introductions to registered buyers before the public launch." },
];

const initialForm = {
  title: "",
  type: "Apartment",
  location: "Dubai",
  price: "",
  size: "",
  beds: "3",
  baths: "2",
  description: "",
  name: "",
  email: "",
  phone: "",
};

export default function Sell() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.title.trim()) err.title = "Please give the property a title";
    if (!form.price) err.price = "Please add an expected price";
    if (!form.size) err.size = "Please add the approximate size";
    if (form.description.trim().length < 30) err.description = "Please describe the property in at least 30 characters";
    if (!form.name.trim()) err.name = "Please add your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Please enter a valid email address";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Sell" }]}
        eyebrow="Selling with RealtyPro"
        title={
          <>
            Sell with a plan,
            <br />
            <span className="display-italic gold">not a hope.</span>
          </>
        }
        body="Every sale we handle starts with evidence: what has sold, what is competing, and what your buyer is actually comparing you against. Submit your property below and we will come back with an honest view."
        image={PHOTOS.townhouse}
        imageAlt="Restored townhouse facades in warm evening light"
        meta={
          <Link to="#submit" className="btn btn-gold">
            Submit your property <ArrowUpRight size={15} />
          </Link>
        }
      />

      <Section index="01" label="Why List With Us">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>What you get</Eyebrow>
            <SectionTitle className="mt-4">
              Marketing that treats your home like <span className="display-italic gold">architecture</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              Buyers decide in the first twelve photographs and the first two sentences. We spend disproportionate time
              on exactly those, because that is where the difference between a good sale and a slow one is made.
            </p>
            <Img src={PHOTOS.kitchen} alt="Styled kitchen interior prepared for a property photography shoot" className="mt-8 aspect-[4/3] w-full" />
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="grid grid-cols-1 gap-px bg-[var(--line)] sm:grid-cols-2">
              {benefits.map((b, i) => (
                <Reveal key={b.t} delay={i * 0.05}>
                  <div className="surface h-full p-8">
                    <p className="index-marker num">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="display mt-3 text-[1.32rem] leading-tight">{b.t}</h3>
                    <p className="muted mt-3 text-[0.92rem] leading-relaxed">{b.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section index="02" label="Valuation Guide" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>How value is really made</Eyebrow>
            <SectionTitle className="mt-4">The seven factors we price against.</SectionTitle>
            <p className="muted mt-5 max-w-xl text-[1rem] leading-relaxed">
              Use this as a checklist before you request a formal valuation — it is the same framework our advisors use
              on the first visit.
            </p>
          </div>
          <Link to="/contact?subject=Valuation%20request" className="btn btn-navy">
            Request a valuation <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--gold)]">
                {["Factor", "Impact", "What we look at"].map((h) => (
                  <th key={h} className="t-caps-sm muted py-4 pr-6 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {valuationFactors.map((v) => (
                <tr key={v.f} className="border-b border-[var(--line)] align-top transition-colors hover:bg-[var(--panel)]">
                  <td className="py-5 pr-6">
                    <p className="display text-[1.18rem] leading-snug">{v.f}</p>
                  </td>
                  <td className="py-5 pr-6">
                    <span
                      className={`badge ${
                        v.impact === "Very high" ? "badge-gold" : v.impact === "High" ? "badge-navy" : "badge-outline"
                      }`}
                    >
                      {v.impact}
                    </span>
                  </td>
                  <td className="muted py-5 pr-6 text-[0.92rem] leading-relaxed">{v.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section index="03" label="The Process" tone="navy">
        <Eyebrow tone="light">From valuation to keys</Eyebrow>
        <SectionTitle className="mt-4 max-w-3xl text-white">
          Six stages, <span className="display-italic text-[var(--gold)]">written down</span>.
        </SectionTitle>
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <div className="border-t border-[var(--gold)] pt-6">
                <p className="display num text-[2.4rem] leading-none text-[var(--gold)]">{s.n}</p>
                <h3 className="display mt-4 text-[1.45rem] leading-tight text-white">{s.t}</h3>
                <p className="muted mt-3 text-[0.93rem] leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="04" label="Marketing Strategy">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>How your property is presented</Eyebrow>
            <SectionTitle className="mt-4">Six channels, one campaign.</SectionTitle>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {marketing.map((m, i) => (
            <Reveal key={m.t} delay={i * 0.05}>
              <div className="plate panel flex h-full flex-col border p-8">
                <m.icon size={21} className="gold" />
                <h3 className="display mt-5 text-[1.35rem] leading-tight">{m.t}</h3>
                <p className="muted mt-3 text-[0.92rem] leading-relaxed">{m.d}</p>
                <div className="rule-gold mt-auto pt-6" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="05" label="Seller Stories" tone="soft">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>From people who sold</Eyebrow>
            <SectionTitle className="mt-4">Straightforward, start to finish.</SectionTitle>
          </div>
          <Quote size={44} className="gold opacity-40" />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {sellerTestimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.07}>
              <figure className="plate panel flex h-full flex-col justify-between border p-8">
                <div>
                  <Stars value={5} />
                  <blockquote className="display-italic mt-5 text-[1.18rem] leading-[1.6] ink-2">“{t.quote}”</blockquote>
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

      <Section index="06" label="Submit Your Property" id="submit">
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Property submission</Eyebrow>
            <SectionTitle className="mt-4">
              Tell us about your <span className="display-italic gold">home</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              The more detail you give us here, the more useful our first conversation will be. Nothing is transmitted to
              a server — this is a demonstration form for the template.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "A written valuation within two working days",
                "No obligation and no fee for the valuation",
                "Your details never leave this browser in the demo",
              ].map((l) => (
                <li key={l} className="flex items-start gap-3 text-[0.95rem]">
                  <Check size={16} className="gold mt-1 shrink-0" />
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Img src={PHOTOS.model} alt="Architectural model used during a property marketing review" className="aspect-[4/3] w-full" />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            {submitted ? (
              <SuccessPanel
                title="Thank you — your property has been recorded."
                body={`We have noted “${form.title}” at ${form.location} with an expected price of ${Number(form.price).toLocaleString("en-US")} USD. This is a demonstration form: nothing has been transmitted, stored or published, and no advisor has been contacted.`}
                onReset={() => {
                  setForm(initialForm);
                  setSubmitted(false);
                }}
              />
            ) : (
              <form onSubmit={submit} noValidate className="panel hair-soft border p-7 sm:p-9">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label="Property title" required error={errors.title}>
                      <input className={`field ${errors.title ? "field-error" : ""}`} placeholder="e.g. Riverside garden apartment" value={form.title} onChange={set("title")} />
                    </Field>
                  </div>
                  <Field label="Property type" required>
                    <select className="field" value={form.type} onChange={set("type")}>
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Location" required>
                    <select className="field" value={form.location} onChange={set("location")}>
                      {locations.map((l) => (
                        <option key={l.id}>{l.name}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Expected price (USD)" required error={errors.price}>
                    <input type="number" min="0" className={`field num ${errors.price ? "field-error" : ""}`} placeholder="e.g. 1250000" value={form.price} onChange={set("price")} />
                  </Field>
                  <Field label="Property size (sq ft)" required error={errors.size}>
                    <input type="number" min="0" className={`field num ${errors.size ? "field-error" : ""}`} placeholder="e.g. 1850" value={form.size} onChange={set("size")} />
                  </Field>
                  <Field label="Bedrooms">
                    <select className="field num" value={form.beds} onChange={set("beds")}>
                      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Bathrooms">
                    <select className="field num" value={form.baths} onChange={set("baths")}>
                      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Description" required error={errors.description}>
                      <textarea rows={5} className={`field ${errors.description ? "field-error" : ""}`} placeholder="Tell us about the layout, condition, outdoor space and anything unusual." value={form.description} onChange={set("description")} />
                    </Field>
                  </div>
                </div>

                <div className="rule-gold my-8" />
                <p className="t-caps gold">Your contact details</p>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Contact name" required error={errors.name}>
                    <input className={`field ${errors.name ? "field-error" : ""}`} value={form.name} onChange={set("name")} />
                  </Field>
                  <Field label="Email" required error={errors.email}>
                    <input type="email" className={`field ${errors.email ? "field-error" : ""}`} value={form.email} onChange={set("email")} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Phone">
                      <input className="field" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set("phone")} />
                    </Field>
                  </div>
                </div>

                <button type="submit" className="btn btn-gold btn-block mt-8">
                  Submit property <ArrowUpRight size={15} />
                </button>
                <p className="muted mt-4 text-[0.75rem] leading-relaxed">
                  Demonstration form — this template shows a front-end confirmation only. No listing is created, no data
                  is stored on a server and no email is sent.
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
