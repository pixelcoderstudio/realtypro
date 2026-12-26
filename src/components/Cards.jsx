import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Mail, Languages, Briefcase } from "lucide-react";
import { Img, Badge, Monogram, Stars, Reveal } from "./UI";
import { fmtMoney, fmtCompact, fmtDate, readingTime } from "../utils/format";

/* --------------------------------------------------------------- AgentCard */
export function AgentCard({ agent, index = 0, compact = false }) {
  return (
    <Reveal delay={Math.min(index, 5) * 0.05}>
      <article className="plate panel group flex h-full flex-col border">
        <div className="relative flex items-start gap-5 p-6">
          <Monogram name={agent.name} size={compact ? 58 : 76} tone={index % 2 === 0 ? "navy" : "gold"} />
          <div className="min-w-0 flex-1">
            <p className="index-marker num">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="display mt-1 text-[1.32rem] leading-tight">
              <Link to={`/agents/${agent.id}`} className="sweeplink">
                {agent.name}
              </Link>
            </h3>
            <p className="t-caps-sm gold mt-1.5">{agent.role}</p>
            <p className="muted mt-1 text-[0.82rem]">{agent.company}</p>
          </div>
        </div>

        <div className="px-6">
          <div className="rule-gold" />
        </div>

        <div className="flex flex-1 flex-col gap-3 px-6 py-5 text-[0.85rem]">
          <p className="flex items-start gap-2.5">
            <Briefcase size={14} className="gold mt-0.5 shrink-0" />
            <span>
              <span className="muted">Specialisation —</span> {agent.specialization}
            </span>
          </p>
          <p className="flex items-start gap-2.5">
            <Languages size={14} className="gold mt-0.5 shrink-0" />
            <span className="muted">{agent.languages.join(" · ")}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <MapPin size={14} className="gold mt-0.5 shrink-0" />
            <span className="muted">
              {agent.city} · {agent.experience} years experience
            </span>
          </p>
          <div className="mt-auto grid grid-cols-3 gap-3 pt-4">
            {[
              { v: agent.listings, l: "Listings" },
              { v: agent.sales, l: "Sales" },
              { v: agent.rating, l: "Rating" },
            ].map((s) => (
              <div key={s.l} className="border-t border-[var(--line)] pt-3">
                <p className="display num text-[1.28rem] leading-none">{s.v}</p>
                <p className="t-caps-sm muted mt-1.5">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 p-6 pt-2">
          <Link to={`/agents/${agent.id}`} className="btn btn-ghost btn-sm flex-1">
            View Profile
          </Link>
          <Link to={`/agents/${agent.id}#inquiry`} className="btn btn-navy btn-sm flex-1">
            Contact <Mail size={13} />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

/* ------------------------------------------------------------ LocationCard */
export function LocationCard({ location, index = 0 }) {
  return (
    <Reveal delay={Math.min(index, 5) * 0.05}>
      <Link
        to={`/properties?location=${encodeURIComponent(location.name)}`}
        className="group relative block aspect-[4/5] overflow-hidden"
      >
        <Img
          src={location.image}
          alt={`${location.name}, ${location.country}`}
          className="absolute inset-0 h-full w-full"
          imgClass="group-hover:scale-[1.07] transition-transform duration-[1100ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,26,43,0.88)] via-[rgba(11,26,43,0.18)] to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <p className="index-marker num text-[var(--gold)]">{String(index + 1).padStart(2, "0")}</p>
          <Badge tone="paper">{location.tag}</Badge>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="display text-[1.75rem] leading-tight text-white">{location.name}</h3>
          <p className="t-caps-sm mt-1.5 text-white/70">{location.country}</p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="num text-[0.82rem] text-white/85">
              {location.propertyCount.toLocaleString("en-US")} properties · from {fmtCompact(location.avgPrice)}
            </p>
            <span className="t-caps-sm flex items-center gap-1.5 text-[var(--gold)]">
              Explore <ArrowUpRight size={13} />
            </span>
          </div>
          <div className="mt-4 h-px w-full origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-700 group-hover:scale-x-100" />
        </div>
      </Link>
    </Reveal>
  );
}

/* --------------------------------------------------------- DevelopmentCard */
export function DevelopmentCard({ dev, index = 0 }) {
  return (
    <Reveal delay={Math.min(index, 5) * 0.05}>
      <article className="plate panel group flex h-full flex-col border">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Img
            src={dev.image}
            alt={`${dev.name} — ${dev.location}`}
            className="absolute inset-0 h-full w-full"
            imgClass="group-hover:scale-[1.06] transition-transform duration-[1000ms]"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <Badge tone="gold">{dev.status}</Badge>
            <p className="index-marker num text-white">{String(index + 1).padStart(2, "0")}</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="t-caps-sm muted">{dev.developer}</p>
          <h3 className="display mt-2 text-[1.45rem] leading-tight">{dev.name}</h3>
          <p className="muted mt-1.5 flex items-center gap-1.5 text-[0.82rem]">
            <MapPin size={12} /> {dev.location}
          </p>
          <p className="muted mt-4 text-[0.9rem] leading-relaxed">{dev.description}</p>
          <ul className="mt-5 space-y-1.5">
            {dev.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-[0.82rem]">
                <span className="mt-2 h-px w-3 shrink-0 bg-[var(--gold)]" />
                {h}
              </li>
            ))}
          </ul>
          <div className="rule my-5" />
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="t-caps-sm muted">Starting from</p>
              <p className="display num mt-1 text-[1.42rem] leading-none">{fmtMoney(dev.startingPrice)}</p>
            </div>
            <div className="text-right">
              <p className="t-caps-sm muted">Completion</p>
              <p className="num mt-1 text-[0.88rem]">{dev.completion}</p>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <Link to={`/properties?location=${encodeURIComponent(dev.city)}`} className="btn btn-ghost btn-sm flex-1">
              See {dev.city} homes
            </Link>
            <Link to={`/contact?subject=${encodeURIComponent(`Enquiry: ${dev.name}`)}`} className="btn btn-navy btn-sm flex-1">
              Enquire
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* --------------------------------------------------------------- BlogCard */
export function BlogCard({ article, index = 0, featured = false }) {
  return (
    <Reveal delay={Math.min(index, 5) * 0.05}>
      <article className={`plate panel group flex h-full flex-col border ${featured ? "sm:flex-row" : ""}`}>
        <Link
          to={`/blog/${article.slug}`}
          className={`plate-img relative block overflow-hidden ${featured ? "aspect-[16/11] sm:w-1/2" : "aspect-[16/10]"}`}
        >
          <Img
            src={article.image}
            alt={article.title}
            className="absolute inset-0 h-full w-full"
            imgClass="group-hover:scale-[1.06] transition-transform duration-[1000ms]"
          />
          <div className="absolute bottom-3 left-3">
            <Badge tone="paper">{article.category}</Badge>
          </div>
        </Link>
        <div className={`flex flex-1 flex-col p-6 ${featured ? "sm:justify-center sm:p-9" : ""}`}>
          <div className="t-caps-sm muted flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{fmtDate(article.date)}</span>
            <span className="opacity-40">/</span>
            <span>{readingTime(article.words)}</span>
          </div>
          <h3 className={`display mt-3 leading-[1.14] ${featured ? "text-[1.85rem] sm:text-[2.35rem]" : "text-[1.32rem]"}`}>
            <Link to={`/blog/${article.slug}`} className="sweeplink">
              {article.title}
            </Link>
          </h3>
          <p className={`muted mt-3 leading-relaxed ${featured ? "text-[1rem]" : "text-[0.9rem]"}`}>{article.excerpt}</p>
          <div className="mt-6 flex items-center justify-between">
            <p className="t-caps-sm muted">{article.author}</p>
            <Link to={`/blog/${article.slug}`} className="t-caps-sm gold sweeplink flex items-center gap-1.5">
              Read <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------------------------------------------------------- TestimonialRow */
export function AgentStrip({ agent }) {
  return (
    <div className="flex items-center gap-4">
      <Monogram name={agent.name} size={52} />
      <div>
        <p className="text-[0.95rem] font-semibold">{agent.name}</p>
        <p className="t-caps-sm muted mt-0.5">{agent.role}</p>
      </div>
    </div>
  );
}

export { Stars };
