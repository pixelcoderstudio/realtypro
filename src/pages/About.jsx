import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, Scale, Eye, HeartHandshake, Quote } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, Reveal, StatBlock, TestimonialCard, Img } from "../components/UI";
import { AgentCard } from "../components/Cards";
import { agents } from "../data/agents";
import { testimonials } from "../data/testimonials";
import { PHOTOS } from "../assets/images";

const values = [
  { icon: Eye, t: "Candour", d: "We tell you when a property is wrong for you, and we tell you when our valuation is the lower number." },
  { icon: Scale, t: "Proportion", d: "Fees that reflect the work involved, published up front and never renegotiated at the last minute." },
  { icon: Compass, t: "Craft", d: "Photography, floor plans and copy produced to an editorial standard, because presentation changes outcomes." },
  { icon: HeartHandshake, t: "Continuity", d: "One advisor from first conversation to completion. No handovers, no call centres, no chasing." },
];

export default function About() {
  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "About" }]}
        eyebrow="About RealtyPro"
        title={
          <>
            A smaller book,
            <br />
            <span className="display-italic gold">kept better</span>.
          </>
        }
        body="RealtyPro was founded on a simple frustration: that property marketing had become louder while becoming less useful. We build the opposite — a considered catalogue, honest pricing and advisors who stay."
        image={PHOTOS.townhouse}
        imageAlt="Elegant restored townhouse facades on a quiet street"
      />

      <Section index="01" label="Our Story">
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>Since 2008</Eyebrow>
            <SectionTitle className="mt-4">
              It started with one <span className="display-italic gold">refusal</span>.
            </SectionTitle>
            <p className="mt-6 text-[1.06rem] leading-[1.85]">
              Our founders were asked to market a house they knew was overpriced. They declined, published the evidence
              instead, and were instructed three months later by the same owner at a realistic figure. It sold in a
              fortnight. That sequence — evidence first, instruction second — became the way the company works.
            </p>
            <p className="muted mt-5 text-[1rem] leading-[1.85]">
              Eighteen years on, RealtyPro operates across eighteen cities with a deliberately small team of twelve
              advisors. We still turn down instructions we cannot represent honestly, and we still publish comparable
              evidence with every valuation. The catalogue stays curated for the same reason a gallery hangs fewer
              pictures: attention is the scarce resource, not inventory.
            </p>
            <p className="muted mt-5 text-[1rem] leading-[1.85]">
              Today the practice covers private residential sales, lettings, new developments and a small commercial
              desk, supported by a research team that publishes quarterly price indices for every market we cover.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <Img src={PHOTOS.model} alt="Architectural model under studio lighting" className="aspect-[4/5] w-full" />
            <p className="t-caps-sm muted mt-4">Planning review, Meridian Quarter — studio, London</p>
          </div>
        </div>
      </Section>

      <Section index="02" label="Mission & Vision" tone="soft">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="panel hair-soft border p-9 sm:p-11">
            <Eyebrow>Our mission</Eyebrow>
            <SectionTitle className="mt-4 text-[1.95rem] sm:text-[2.3rem]">
              To make buying and selling property feel considered rather than chaotic.
            </SectionTitle>
            <p className="muted mt-6 text-[1rem] leading-relaxed">
              Fewer listings, better prepared. Clear information before the viewing rather than after it. Advice that
              survives contact with the numbers.
            </p>
          </div>
          <div className="panel border border-[var(--gold)] p-9 sm:p-11">
            <Eyebrow>Our vision</Eyebrow>
            <SectionTitle className="mt-4 text-[1.95rem] sm:text-[2.3rem]">
              A market where the best-presented, best-documented property wins.
            </SectionTitle>
            <p className="muted mt-6 text-[1rem] leading-relaxed">
              Not the loudest, not the most optimistically priced — the one whose agent did the work. We want that to be
              the norm in every market we enter.
            </p>
          </div>
        </div>
      </Section>

      <Section index="03" label="Our Philosophy">
        <div className="grid grid-cols-12 items-start gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Real estate philosophy</Eyebrow>
            <SectionTitle className="mt-4">
              Property is architecture first, <span className="display-italic gold">asset</span> second.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              Value follows build quality, layout, light and location — the things you cannot change after completion.
              Everything else is decoration, and decoration is negotiable.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="border-t border-[var(--line)]">
              {[
                ["01", "Say what the property is", "Descriptions written from the survey, not from the vendor's memory."],
                ["02", "Photograph honestly", "Natural light, correct verticals, no wide-angle theatre that the viewing cannot deliver."],
                ["03", "Price with evidence", "Comparable sales presented in writing, including the ones that argue against us."],
                ["04", "Move at the client's speed", "We will happily show a property four times. Pressure closes deals badly."],
              ].map(([n, t, d]) => (
                <Reveal key={n}>
                  <div className="grid grid-cols-12 items-baseline gap-5 border-b border-[var(--line)] py-7">
                    <p className="index-marker num col-span-2">{n}</p>
                    <h3 className="display col-span-10 text-[1.45rem] leading-tight sm:col-span-4">{t}</h3>
                    <p className="muted col-span-12 text-[0.94rem] leading-relaxed sm:col-span-6">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section index="04" label="Why Choose Us" tone="navy">
        <Eyebrow tone="light">Why choose RealtyPro</Eyebrow>
        <SectionTitle className="mt-4 max-w-3xl text-white">
          Four reasons clients <span className="display-italic text-[var(--gold)]">come back</span>.
        </SectionTitle>
        <div className="mt-12 grid grid-cols-1 gap-px bg-[rgba(250,250,247,0.16)] sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.06}>
              <div className="h-full bg-[var(--navy)] p-9">
                <v.icon size={21} className="text-[var(--gold)]" />
                <p className="index-marker num mt-5 text-[var(--gold)] opacity-70">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-2 text-[1.55rem] leading-tight text-white">{v.t}</h3>
                <p className="muted mt-3 text-[0.95rem] leading-relaxed">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="05" label="By The Numbers">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          <StatBlock value={18} label="Years in practice" index="A" />
          <StatBlock value={18} label="Cities covered" index="B" />
          <StatBlock value={12480} suffix="+" label="Transactions advised" index="C" />
          <StatBlock value={96} suffix="%" label="Would recommend us" index="D" />
        </div>
      </Section>

      <Section index="06" label="The Team" tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Twelve advisors</Eyebrow>
            <SectionTitle className="mt-4">The people you will actually deal with.</SectionTitle>
          </div>
          <Link to="/agents" className="btn btn-ghost">
            Full directory <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {agents.slice(0, 6).map((a, i) => (
            <AgentCard key={a.id} agent={a} index={i} />
          ))}
        </div>
      </Section>

      <Section index="07" label="Client Stories">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>In their words</Eyebrow>
            <SectionTitle className="mt-4">Trusted, occasionally corrected.</SectionTitle>
          </div>
          <Quote size={44} className="gold opacity-40" />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <TestimonialCard key={t.id} item={t} index={i} />
          ))}
        </div>
      </Section>

      <Section index="08" label="Talk To Us">
        <div className="panel border border-[var(--gold)] p-9 sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Start a conversation</Eyebrow>
              <SectionTitle className="mt-4">Tell us what you are trying to achieve.</SectionTitle>
              <p className="muted mt-5 text-[1rem] leading-relaxed">
                Whether you are buying, selling, letting or simply trying to understand a market, the first conversation
                is free and entirely without obligation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-gold">
                Contact us <ArrowUpRight size={15} />
              </Link>
              <Link to="/agents" className="btn btn-ghost">
                Find an advisor
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
