import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, HardHat, FileCheck2, Building2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { Container, Section, SectionTitle, Eyebrow, Reveal, EmptyState, Img } from "../components/UI";
import { DevelopmentCard } from "../components/Cards";
import { developments } from "../data/developments";
import { PHOTOS } from "../assets/images";

const STATUSES = ["All", "Under construction", "Now selling", "Off-plan", "Completed"];

export default function Developments() {
  const [status, setStatus] = useState("All");

  const results = status === "All" ? developments : developments.filter((d) => d.status === status);

  return (
    <>
      <PageHero
        items={[{ label: "Home", to: "/" }, { label: "Projects" }]}
        eyebrow="New developments"
        title={
          <>
            Projects we
            <br />
            <span className="display-italic gold">represent</span>.
          </>
        }
        body="Off-plan and newly completed schemes chosen for the quality of the architecture, the credibility of the developer and the honesty of the paperwork behind them."
        image={PHOTOS.model}
        imageAlt="White architectural model of a residential development in the studio"
      />

      <Section index="01" label="Project Directory">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[var(--line)] pb-7">
          <div className="flex flex-wrap gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                aria-pressed={status === s}
                className={`t-caps-sm border px-4 py-2.5 transition-colors ${
                  status === s ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="t-caps muted">
            Showing <span className="ink num">{results.length}</span> projects
          </p>
        </div>

        {results.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              icon={<Building2 size={22} className="gold" />}
              title="No projects with that status"
              body="Statuses are demonstration content and can be edited in src/data/developments.js. Try another status to see the rest of the directory."
              action={
                <button className="btn btn-navy" onClick={() => setStatus("All")}>
                  Show all projects
                </button>
              }
            />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
            {results.map((d, i) => (
              <DevelopmentCard key={d.id} dev={d} index={i} />
            ))}
          </div>
        )}
      </Section>

      <Section index="02" label="Buying Off-Plan" tone="navy">
        <div className="grid grid-cols-12 gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow tone="light">Before you reserve</Eyebrow>
            <SectionTitle className="mt-4 text-white">
              Three checks that <span className="display-italic text-[var(--gold)]">matter</span>.
            </SectionTitle>
            <p className="muted mt-6 max-w-md text-[1rem] leading-relaxed">
              Off-plan purchases can be excellent value and genuinely poor decisions, often in the same street. These are
              the checks we run before agreeing to represent a scheme.
            </p>
            <Link to="/blog" className="btn btn-gold mt-8">
              Read the off-plan guide <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                { icon: HardHat, t: "Track record", d: "Visit a completed scheme by the same developer. Renders are easy; handover is the hard part." },
                { icon: FileCheck2, t: "Contract & warranty", d: "Specification annexed to the contract, stage payments tied to milestones, and a real build warranty." },
                { icon: Building2, t: "Exit options", d: "Understand assignment rules and resale restrictions before the reservation, not after." },
              ].map((c, i) => (
                <Reveal key={c.t} delay={i * 0.07}>
                  <div className="border-t border-[var(--gold)] pt-6">
                    <c.icon size={20} className="text-[var(--gold)]" />
                    <h3 className="display mt-4 text-[1.35rem] leading-tight text-white">{c.t}</h3>
                    <p className="muted mt-3 text-[0.92rem] leading-relaxed">{c.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section index="03" label="For Developers">
        <div className="grid grid-cols-12 items-center gap-x-12 gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <Eyebrow>Development partnerships</Eyebrow>
            <SectionTitle className="mt-4">
              Marketing a scheme from <span className="display-italic gold">plan</span> to completion.
            </SectionTitle>
            <p className="muted mt-6 max-w-lg text-[1rem] leading-relaxed">
              We work with a small number of developers each year on naming, positioning, pricing strategy, show homes
              and phased release programmes — then sell the scheme ourselves, which keeps everyone honest.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact?subject=Development%20partnership" className="btn btn-gold">
                Discuss a project <ArrowUpRight size={15} />
              </Link>
              <Link to="/sell" className="btn btn-ghost">
                List a property instead
              </Link>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <Img src={PHOTOS.apartment} alt="Contemporary apartment building facade with bronze balconies" className="aspect-[16/11] w-full" />
          </div>
        </div>
      </Section>
    </>
  );
}
