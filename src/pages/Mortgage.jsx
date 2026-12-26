import { Link } from "react-router-dom";
import { ArrowUpRight, Calculator, ShieldCheck, SlidersHorizontal, Info } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, Reveal, FAQAccordion, Img } from "../components/UI";
import MortgageCalculator from "../components/MortgageCalculator";
import { faqCategories } from "../data/faqs";
import { PHOTOS } from "../assets/images";

const assumptions = [
  "Interest is compounded at the payment frequency you select and remains fixed for the full term.",
  "Fees, taxes, insurance, service charges and early repayment costs are excluded from every figure.",
  "Results are rounded to the nearest currency unit and are intended as a guide only.",
  "Nothing you enter is transmitted anywhere — the calculation runs entirely in your browser.",
];

export default function Mortgage() {
  const mortgageFaqs = faqCategories.find((c) => c.id === "mortgage")?.items || [];

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Mortgage Calculator" }]}
        eyebrow="Finance tools"
        title={
          <>
            Know the number
            <br />
            <span className="display-italic gold">before</span> the viewing.
          </>
        }
        body="A repayment mortgage calculator you can actually tune: change the deposit, the rate, the term or the payment frequency and watch the whole picture move."
        image={PHOTOS.living}
        imageAlt="Calm contemporary living room with soft afternoon light"
      />

      <Section index="01" label="Calculator">
        <MortgageCalculator />
      </Section>

      <Section index="02" label="Assumptions" tone="soft">
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>How the estimate is built</Eyebrow>
            <SectionTitle className="mt-4">
              Estimates, clearly <span className="display-italic gold">labelled</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              The calculator models a standard repayment mortgage — each payment covers the interest accrued first, with
              the remainder reducing the balance. Over time the split inverts, which is what the amortisation chart shows.
            </p>
            <ul className="mt-8 space-y-4">
              {assumptions.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[0.94rem] leading-relaxed">
                  <Info size={15} className="gold mt-1 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {[
                {
                  icon: Calculator,
                  t: "Customise everything",
                  d: "Price, deposit, rate, term and payment frequency are all yours to change — the charts redraw instantly.",
                },
                {
                  icon: SlidersHorizontal,
                  t: "Stress-test the rate",
                  d: "Try the calculation two percentage points above your quoted rate. If the result is uncomfortable, fix the rate.",
                },
                {
                  icon: ShieldCheck,
                  t: "Private by design",
                  d: "No account, no credit check, no data leaving the page. Reset returns every field to its default.",
                },
                {
                  icon: Info,
                  t: "Talk to a broker",
                  d: "A calculator models arithmetic. A broker models your actual circumstances — use both, in that order.",
                },
              ].map((c, i) => (
                <Reveal key={c.t} delay={i * 0.06}>
                  <div className="plate panel flex h-full flex-col border p-7">
                    <c.icon size={20} className="gold" />
                    <h3 className="display mt-5 text-[1.32rem] leading-tight">{c.t}</h3>
                    <p className="muted mt-3 text-[0.92rem] leading-relaxed">{c.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-7">
              <Img src={PHOTOS.kitchen} alt="Marble and oak kitchen in a modern home" className="aspect-[16/9] w-full" />
            </div>
          </div>
        </div>
      </Section>

      <Section index="03" label="Mortgage FAQ">
        <div className="grid grid-cols-12 gap-x-12 gap-y-8">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow>Common questions</Eyebrow>
            <SectionTitle className="mt-4">
              Straight <span className="display-italic gold">answers</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[0.98rem] leading-relaxed">
              If your question is not here, our advisors are happy to talk through the numbers with you — with no
              obligation and nothing to sign.
            </p>
            <Link to="/contact?subject=Mortgage%20question" className="btn btn-navy mt-8">
              Ask a question <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FAQAccordion items={mortgageFaqs} />
          </div>
        </div>
      </Section>

      <Section index="04" label="Next Steps" tone="navy">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow tone="light">Ready to look properly</Eyebrow>
            <SectionTitle className="mt-4 text-white">
              Now go and find the <span className="display-italic text-[var(--gold)]">house</span>.
            </SectionTitle>
            <p className="muted mt-5 text-[1rem] leading-relaxed">
              With a budget in mind, the catalogue becomes much easier to read. Filter by city and price and see what is
              genuinely available.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/properties" className="btn btn-gold">
              Browse properties <ArrowUpRight size={15} />
            </Link>
            <Link to="/contact" className="btn btn-light">
              Speak to an advisor
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
