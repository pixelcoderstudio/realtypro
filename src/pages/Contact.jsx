import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Globe2, ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, Field, SuccessPanel, FAQAccordion, Reveal, Img } from "../components/UI";
import { faqCategories } from "../data/faqs";
import { PHOTOS } from "../assets/images";

const offices = [
  { city: "London (Head office)", address: ["42 Meridian House", "Regent Quarter", "London W1B 4AB"], phone: "+44 20 7946 0100", email: "london@realtypro.demo" },
  { city: "Dubai", address: ["Level 21, Marina Gate", "Dubai Marina", "United Arab Emirates"], phone: "+971 4 555 0101", email: "dubai@realtypro.demo" },
  { city: "New York", address: ["318 Franklin Street", "Tribeca, NY 10013", "United States"], phone: "+1 212 555 0104", email: "newyork@realtypro.demo" },
];

const hours = [
  ["Monday – Thursday", "09:00 – 18:00"],
  ["Friday", "09:00 – 16:30"],
  ["Saturday", "10:00 – 15:00 (by appointment)"],
  ["Sunday", "Closed"],
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [activeCat, setActiveCat] = useState(faqCategories[0].id);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: searchParams.get("subject") || "",
    topic: "Buying",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please tell us your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Please enter a valid email address";
    if (!form.subject.trim()) err.subject = "Please add a subject";
    if (form.message.trim().length < 20) err.message = "Please add a little more detail (20 characters or more)";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
  };

  const activeFaqs = faqCategories.find((c) => c.id === activeCat)?.items || [];

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Contact" }]}
        eyebrow="Contact & FAQ"
        title={
          <>
            Talk to someone
            <br />
            <span className="display-italic gold">who knows</span>.
          </>
        }
        body="Questions about a property, a valuation, a mortgage figure or a neighbourhood — send us a note and the right advisor will come back to you."
        image={PHOTOS.living}
        imageAlt="Calm living room interior with soft natural light"
      />

      <Section index="01" label="Get In Touch">
        <div className="grid grid-cols-12 gap-x-12 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            {sent ? (
              <SuccessPanel
                title="Thank you — your message has been noted."
                body={`We have recorded your enquiry about “${form.subject}”. This is a demonstration form: no email has been sent, no data has been stored on a server and no advisor has been contacted. In a live deployment you would receive a confirmation at ${form.email}.`}
                onReset={() => {
                  setForm({ name: "", email: "", subject: "", topic: "Buying", message: "" });
                  setSent(false);
                }}
              />
            ) : (
              <form onSubmit={submit} noValidate className="panel hair-soft border p-8 sm:p-10">
                <Eyebrow>Contact form</Eyebrow>
                <h2 className="display mt-4 text-[2.15rem] leading-tight">Send us a message.</h2>
                <div className="rule-gold my-8" />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Full name" required error={errors.name}>
                    <input className={`field ${errors.name ? "field-error" : ""}`} value={form.name} onChange={set("name")} placeholder="Your name" />
                  </Field>
                  <Field label="Email address" required error={errors.email}>
                    <input type="email" className={`field ${errors.email ? "field-error" : ""}`} value={form.email} onChange={set("email")} placeholder="you@example.com" />
                  </Field>
                  <Field label="Topic">
                    <select className="field" value={form.topic} onChange={set("topic")}>
                      {["Buying", "Renting", "Selling", "Valuation", "Mortgage", "Developments", "Careers", "Other"].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Subject" required error={errors.subject}>
                    <input className={`field ${errors.subject ? "field-error" : ""}`} value={form.subject} onChange={set("subject")} placeholder="How can we help?" />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Message" required error={errors.message}>
                      <textarea rows={6} className={`field ${errors.message ? "field-error" : ""}`} value={form.message} onChange={set("message")} placeholder="Tell us a little about what you are looking for…" />
                    </Field>
                  </div>
                </div>

                <button type="submit" className="btn btn-gold btn-block mt-8">
                  Send message <Send size={15} />
                </button>
                <p className="muted mt-4 text-[0.76rem] leading-relaxed">
                  Demonstration form with front-end validation only. Nothing is transmitted to a server and no real email
                  is sent — connect your own form endpoint in <span className="ink">src/pages/Contact.jsx</span> to make
                  it live.
                </p>
              </form>
            )}

            <div className="mt-10">
              <Img src={PHOTOS.cityLondon} alt="Rooftops of a European capital at dusk" className="aspect-[16/9] w-full" />
              <p className="t-caps-sm muted mt-3">Regent Quarter, London — head office neighbourhood</p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="panel border border-[var(--gold)] p-8">
              <Eyebrow>Direct lines</Eyebrow>
              <ul className="mt-6 space-y-6">
                <li className="flex gap-4">
                  <Phone size={17} className="gold mt-1 shrink-0" />
                  <div>
                    <p className="t-caps-sm muted">Telephone</p>
                    <a href="tel:+442079460100" className="display sweeplink mt-1 block text-[1.28rem]">+44 20 7946 0100</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail size={17} className="gold mt-1 shrink-0" />
                  <div>
                    <p className="t-caps-sm muted">Email</p>
                    <a href="mailto:hello@realtypro.demo" className="display sweeplink mt-1 block text-[1.28rem]">hello@realtypro.demo</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MessageSquare size={17} className="gold mt-1 shrink-0" />
                  <div>
                    <p className="t-caps-sm muted">WhatsApp / Signal</p>
                    <p className="display num mt-1 text-[1.28rem]">+44 7700 900 118</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="panel hair-soft mt-7 border p-8">
              <Eyebrow>Business hours</Eyebrow>
              <ul className="mt-6 space-y-3">
                {hours.map(([d, t]) => (
                  <li key={d} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3 last:border-0">
                    <span className="flex items-center gap-2 text-[0.92rem]">
                      <Clock size={13} className="gold" />
                      {d}
                    </span>
                    <span className="num muted text-[0.88rem]">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="muted mt-5 text-[0.82rem] leading-relaxed">
                Viewings outside these hours can usually be arranged with a little notice.
              </p>
            </div>

            <div className="mt-7">
              <p className="t-caps gold">Our offices</p>
              <div className="mt-5 grid grid-cols-1 gap-5">
                {offices.map((o) => (
                  <Reveal key={o.city}>
                    <div className="panel hair-soft border p-6">
                      <p className="display text-[1.22rem] leading-tight">{o.city}</p>
                      <p className="muted mt-3 flex items-start gap-2.5 text-[0.88rem] leading-relaxed">
                        <MapPin size={14} className="gold mt-0.5 shrink-0" />
                        <span>
                          {o.address.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </span>
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="num sweeplink text-[0.85rem]">{o.phone}</a>
                        <a href={`mailto:${o.email}`} className="sweeplink text-[0.85rem]">{o.email}</a>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section index="02" label="FAQ" tone="soft" id="faq">
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow>Frequently asked</Eyebrow>
            <SectionTitle className="mt-4">
              Answers before you <span className="display-italic gold">ask</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[0.98rem] leading-relaxed">
              Seven categories covering buying, renting, selling, listings, agents, the mortgage calculator and property
              inquiries.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {faqCategories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  aria-pressed={activeCat === c.id}
                  className={`t-caps-sm border px-4 py-2.5 transition-colors ${
                    activeCat === c.id ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="panel hair-soft mt-8 border p-6">
              <p className="t-caps gold">Still stuck?</p>
              <p className="muted mt-3 text-[0.9rem] leading-relaxed">
                Send a message and we will add your question to this page.
              </p>
              <Link to="#top" className="btn btn-navy btn-sm mt-5">
                Use the contact form <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <div className="mb-6 flex items-center gap-3">
              <Globe2 size={17} className="gold" />
              <p className="t-caps muted">
                {faqCategories.find((c) => c.id === activeCat)?.label} · {activeFaqs.length} questions
              </p>
            </div>
            <FAQAccordion items={activeFaqs} />
          </div>
        </div>
      </Section>
    </>
  );
}
