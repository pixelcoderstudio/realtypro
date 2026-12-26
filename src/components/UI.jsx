import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, X, Check, AlertCircle, Info, Heart, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { PHOTOS } from "../assets/images";
import { fmtMoney, initialsOf } from "../utils/format";

/* ------------------------------------------------------------------ layout */
export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Section({ children, index, label, className = "", id, tone = "paper", flush = false }) {
  const bg = tone === "soft" ? "surface-soft" : tone === "navy" ? "band-navy grain" : "surface";
  return (
    <section id={id} className={`relative ${bg} ${flush ? "" : "py-16 sm:py-20 lg:py-28"} ${className}`}>
      {index && (
        <span className="ghost-num" aria-hidden="true">
          {index}
        </span>
      )}
      <Container className="relative z-[1]">
        {(index || label) && (
          <div className="grid grid-cols-12 gap-x-6 gap-y-4">
            <div className="col-span-12 lg:col-span-2">
              <div className="flex items-center gap-3 lg:sticky lg:top-28 lg:block">
                <div className="rule-gold-short hidden lg:block" />
                <p className="index-marker lg:mt-3">
                  {index}
                  {label ? ` — ${label}` : ""}
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-10">{children}</div>
          </div>
        )}
        {!index && !label && children}
      </Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "gold", className = "" }) {
  return <p className={`t-caps ${tone === "gold" ? "gold" : "muted"} ${className}`}>{children}</p>;
}

export function SectionTitle({ children, className = "", as: Tag = "h2" }) {
  return <Tag className={`display text-[2.15rem] leading-[1.06] sm:text-[2.85rem] lg:text-[3.55rem] ${className}`}>{children}</Tag>;
}

/* ------------------------------------------------------------------- image */
export function Img({ src, alt, className = "", imgClass = "", priority = false, style }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`img-fallback ${className}`}
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(197,164,109,.35), rgba(20,43,69,.9)), url(${PHOTOS.model})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          ...style,
        }}
      />
    );
  }
  return (
    <div className={`plate-img ${className}`} style={style}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClass}`}
      />
    </div>
  );
}

/* ------------------------------------------------------------ parallax img */
export function ParallaxImg({ src, alt, className = "", amount = 12 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="absolute -top-[15%] left-0 h-[130%] w-full object-cover"
      />
    </div>
  );
}

/* --------------------------------------------------------------- animation */
export function Reveal({ children, delay = 0, y = 26, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", prefix = "", duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className="num">
      {prefix}
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ badges */
export function Badge({ children, tone = "navy", className = "" }) {
  return <span className={`badge badge-${tone} ${className}`}>{children}</span>;
}

export function StatusBadge({ status }) {
  const tone = status === "New" ? "gold" : status === "Reserved" ? "outline" : "green";
  return <Badge tone={tone}>{status}</Badge>;
}

export function Stars({ value = 5, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${value} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M10 1.6l2.47 5.28 5.53.72-4.06 3.9 1.03 5.6L10 14.4l-4.97 2.7 1.03-5.6L2 7.6l5.53-.72z"
            fill={i < Math.round(value) ? "var(--gold)" : "var(--line)"}
          />
        </svg>
      ))}
    </span>
  );
}

export function Monogram({ name, size = 72, tone = "navy" }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center"
      style={{
        width: size,
        height: size,
        background: tone === "navy" ? "var(--navy)" : "var(--gold)",
        color: tone === "navy" ? "var(--gold)" : "#142b45",
        borderRadius: 2,
        fontFamily: "'Playfair Display', serif",
        fontSize: size * 0.34,
        letterSpacing: "0.04em",
      }}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </div>
  );
}

/* ------------------------------------------------------------ empty states */
export function EmptyState({ icon, title, body, action, actionLabel = "Browse properties", to = "/properties" }) {
  return (
    <div className="panel hair-soft flex flex-col items-center gap-5 border px-8 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center border border-[var(--gold)]">{icon || <Heart size={22} className="gold" />}</div>
      <h3 className="display text-2xl">{title}</h3>
      <p className="muted max-w-md text-[0.95rem]">{body}</p>
      {action || (
        <Link to={to} className="btn btn-navy">
          {actionLabel} <ArrowUpRight size={15} />
        </Link>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- accordion */
export function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-[var(--line)]">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-[var(--line)]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-[var(--gold-deep)]"
            >
              <span className="flex items-start gap-5">
                <span className="index-marker num mt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[1.15rem] leading-snug sm:text-[1.35rem]">{item.q}</span>
              </span>
              <ChevronDown
                size={19}
                className={`mt-1 shrink-0 transition-transform duration-500 ${isOpen ? "rotate-180 text-[var(--gold-deep)]" : ""}`}
              />
            </button>
            <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-7 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="muted max-w-3xl pl-0 text-[0.95rem] leading-relaxed sm:pl-[3.4rem]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------- testimonials */
export function TestimonialCard({ item, index }) {
  return (
    <figure className="plate panel flex h-full flex-col justify-between border p-8">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <Stars value={item.rating || 5} />
          <span className="index-marker num">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <blockquote className="display-italic text-[1.22rem] leading-[1.55] ink-2">“{item.quote}”</blockquote>
      </div>
      <figcaption className="mt-8">
        <div className="rule-gold-short mb-4" />
        <p className="text-[0.95rem] font-semibold">{item.name}</p>
        <p className="muted t-caps-sm mt-1">{item.role}</p>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ toasts */
export function ToastStack() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="no-print pointer-events-none fixed bottom-6 right-4 z-[120] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-3 sm:right-6">
      {toasts.map((t) => {
        const Icon = t.type === "error" ? AlertCircle : t.type === "info" ? Info : Check;
        return (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 30, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-start gap-3 border border-[var(--line)] bg-[var(--panel)] px-4 py-3.5 shadow-[var(--shadow-soft)]"
            role="status"
          >
            <Icon
              size={17}
              className={t.type === "error" ? "mt-0.5 text-[#b4523f]" : t.type === "info" ? "muted mt-0.5" : "mt-0.5 text-[var(--green)]"}
            />
            <p className="flex-1 text-[0.85rem] leading-snug">{t.message}</p>
            <button onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" className="muted hover:opacity-70">
              <X size={15} />
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- pagin. */
export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const nums = [];
  for (let i = 1; i <= pages; i += 1) nums.push(i);
  return (
    <nav className="mt-14 flex items-center justify-center gap-2" aria-label="Pagination">
      <button className="btn btn-ghost btn-sm" onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}>
        Prev
      </button>
      {nums.map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-current={n === page ? "page" : undefined}
          className={`num h-11 w-11 border text-[0.85rem] transition-colors ${
            n === page
              ? "border-[var(--gold)] bg-[var(--gold)] font-semibold text-[#142b45]"
              : "hair border hover:border-[var(--gold)]"
          }`}
        >
          {n}
        </button>
      ))}
      <button className="btn btn-ghost btn-sm" onClick={() => onChange(Math.min(pages, page + 1))} disabled={page === pages}>
        Next
      </button>
    </nav>
  );
}

/* ---------------------------------------------------------- forms & fields */
export function Field({ label, error, hint, children, required }) {
  return (
    <label className="block">
      <span className="t-caps-sm muted mb-2 flex items-center gap-1.5">
        {label} {required && <span className="text-[var(--gold-deep)]">*</span>}
      </span>
      {children}
      {error ? <span className="err-text mt-1.5 block">{error}</span> : hint ? <span className="muted mt-1.5 block text-[0.75rem]">{hint}</span> : null}
    </label>
  );
}

export function SuccessPanel({ title, body, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="panel flex flex-col items-start gap-4 border border-[var(--gold)] p-8"
      role="status"
    >
      <div className="flex h-12 w-12 items-center justify-center border border-[var(--gold)]">
        <Check size={20} className="gold" />
      </div>
      <h3 className="display text-2xl">{title}</h3>
      <p className="muted max-w-md text-[0.93rem] leading-relaxed">{body}</p>
      {onReset && (
        <button className="btn btn-ghost btn-sm" onClick={onReset}>
          Send another message
        </button>
      )}
    </motion.div>
  );
}

/* --------------------------------------------------------------- misc bits */
export function StatBlock({ value, suffix, prefix, label, index }) {
  return (
    <div className="border-t border-[var(--gold)] pt-6">
      <p className="display text-[2.9rem] leading-none sm:text-[3.6rem]">
        <Counter to={value} suffix={suffix} prefix={prefix} />
      </p>
      <p className="t-caps-sm muted mt-3">{label}</p>
      {index && <p className="index-marker num mt-2 opacity-60">{index}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="t-caps-sm muted flex flex-wrap items-center gap-2">
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-2">
          {i > 0 && <span className="opacity-50">/</span>}
          {it.to ? (
            <Link to={it.to} className="sweeplink hover:text-[var(--gold-deep)]">
              {it.label}
            </Link>
          ) : (
            <span className="ink">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PriceTag({ value, purpose, className = "", size = "lg" }) {
  return (
    <p className={`display num ${size === "lg" ? "text-[1.65rem]" : "text-[1.15rem]"} ${className}`}>
      {fmtMoney(value)}
      {purpose === "rent" && <span className="t-caps-sm muted ml-2">/ month</span>}
    </p>
  );
}
