import { Link } from "react-router-dom";

/** RealtyPro mark — drawn as vector so it scales, reverses and prints cleanly. */
export function LogoMark({ size = 38, tone = "navy" }) {
  const ink = tone === "navy" ? "var(--navy)" : "var(--warm-white)";
  const gold = "var(--gold)";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" role="img" aria-label="RealtyPro mark">
      <rect x="0.75" y="0.75" width="38.5" height="38.5" stroke={gold} strokeWidth="1.5" />
      <path d="M8 21.5 L20 10 L32 21.5" stroke={ink} strokeWidth="2.2" strokeLinejoin="miter" />
      <path d="M11.5 21.5 V31.5 H28.5 V21.5" stroke={ink} strokeWidth="2.2" strokeLinejoin="miter" />
      <path d="M17 31.5 V24.5 H23 V31.5" stroke={gold} strokeWidth="1.8" strokeLinejoin="miter" />
      <circle cx="20" cy="17.5" r="1.6" fill={gold} />
    </svg>
  );
}

/** Social glyphs drawn inline so they never depend on an icon package's brand set. */
export function SocialIcon({ name, size = 16 }) {
  const shapes = {
    instagram: (
      <>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.2" />
        <path d="M7.6 10.6v6.1" />
        <path d="M7.6 7.7v.1" />
        <path d="M11.1 16.7v-6.1" />
        <path d="M11.1 12.8c0-1.2.9-2.2 2.1-2.2s2.2 1 2.2 2.2v3.9" />
      </>
    ),
    x: (
      <>
        <path d="M4.4 4.4l15.2 15.2" />
        <path d="M19.6 4.4L4.4 19.6" />
      </>
    ),
    youtube: (
      <>
        <rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" />
        <path d="M10.4 9.4l5.2 2.6-5.2 2.6z" />
      </>
    ),
    facebook: (
      <>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.2" />
        <path d="M15 7.6h-1.4c-1 0-1.8.8-1.8 1.8v2h3.1" />
        <path d="M11.8 11.4v7" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}

export default function Logo({ tone = "navy", stacked = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="RealtyPro — home">
      <LogoMark tone={tone} />
      <span className={stacked ? "block" : "flex flex-col leading-none"}>
        <span
          className="display text-[1.32rem] tracking-[0.01em]"
          style={{ color: tone === "navy" ? "var(--ink)" : "var(--warm-white)" }}
        >
          Realty<span className="gold">Pro</span>
        </span>
        <span
          className="t-caps-sm mt-1 opacity-70"
          style={{ color: tone === "navy" ? "var(--muted)" : "rgba(250,250,247,.7)" }}
        >
          Property Marketplace
        </span>
      </span>
    </Link>
  );
}
