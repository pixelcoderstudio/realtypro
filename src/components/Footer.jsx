import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import Logo, { SocialIcon } from "./Logo";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Properties", to: "/properties" },
      { label: "Buy a home", to: "/buy" },
      { label: "Rent a home", to: "/rent" },
      { label: "Developments", to: "/developments" },
      { label: "Locations", to: "/locations" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Sell your property", to: "/sell" },
      { label: "Mortgage calculator", to: "/mortgage" },
      { label: "Compare properties", to: "/compare" },
      { label: "Find an agent", to: "/agents" },
      { label: "Property journal", to: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About RealtyPro", to: "/about" },
      { label: "Contact & FAQ", to: "/contact" },
      { label: "Demo profile", to: "/profile" },
      { label: "Favorites", to: "/favorites" },
      { label: "List your property", to: "/sell" },
    ],
  },
];

const socials = [
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "x", label: "X / Twitter", href: "https://x.com/" },
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
];

export default function Footer() {
  return (
    <footer className="no-print band-navy grain relative">
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-[rgba(250,250,247,0.72)]">
              A premium property marketplace template for agencies, developers and studios who care about how property is
              presented.
            </p>
            <p className="display-italic mt-6 text-[1.15rem] text-[rgba(250,250,247,0.9)]">
              Find Your Place. Build Your Future.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ name, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-[rgba(250,250,247,0.22)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  <SocialIcon name={name} size={17} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="col-span-6 sm:col-span-4 lg:col-span-2">
              <p className="t-caps text-[var(--gold)]">{col.title}</p>
              <div className="rule-gold-short mt-3" />
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="sweeplink text-[0.92rem] text-[rgba(250,250,247,0.75)] transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-12 lg:col-span-2">
            <p className="t-caps text-[var(--gold)]">Contact</p>
            <div className="rule-gold-short mt-3" />
            <ul className="mt-5 space-y-4 text-[0.88rem] text-[rgba(250,250,247,0.75)]">
              <li className="flex gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                <span>
                  42 Meridian House
                  <br />
                  Regent Quarter, London
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                <a href="tel:+442079460100" className="sweeplink hover:text-white">
                  +44 20 7946 0100
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                <a href="mailto:hello@realtypro.demo" className="sweeplink hover:text-white">
                  hello@realtypro.demo
                </a>
              </li>
            </ul>
            <Link to="/contact" className="btn btn-gold btn-sm mt-6">
              Get in touch <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="mt-20 overflow-hidden" aria-hidden="true">
          <p
            className="display whitespace-nowrap text-center text-[clamp(4rem,13vw,12rem)] leading-[0.85] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(197,164,109,0.45)" }}
          >
            RealtyPro
          </p>
        </div>

        <div className="mt-10 border-t border-[rgba(250,250,247,0.16)] pt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="display text-[1.05rem] text-white">RealtyPro</p>
              <p className="t-caps-sm mt-2 text-[rgba(250,250,247,0.6)]">
                Designed by PixelCoderStudio at Megamart
              </p>
            </div>
            <p className="max-w-2xl text-[0.78rem] leading-relaxed text-[rgba(250,250,247,0.5)]">
              This is a demonstration website template. All properties, agents, prices, developments and testimonials are
              fictional sample content and do not represent real listings, availability, sales or reservations. No
              inquiries are transmitted to a server.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/contact" className="sweeplink t-caps-sm text-[rgba(250,250,247,0.7)] hover:text-white">
                Terms
              </Link>
              <Link to="/contact" className="sweeplink t-caps-sm text-[rgba(250,250,247,0.7)] hover:text-white">
                Privacy
              </Link>
              <Link to="/contact" className="sweeplink t-caps-sm text-[rgba(250,250,247,0.7)] hover:text-white">
                Licensing
              </Link>
              <span className="t-caps-sm text-[rgba(250,250,247,0.45)]">© {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
