import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Layers, Menu, MoonStar, Sun, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { useApp } from "../context/AppContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/buy", label: "Buy" },
  { to: "/rent", label: "Rent" },
  { to: "/sell", label: "Sell" },
  { to: "/developments", label: "Projects" },
  { to: "/agents", label: "Agents" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme, favorites, compare } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  return (
    <header
      className={`no-print sticky top-0 z-[90] border-b transition-colors duration-500 ${
        scrolled ? "border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md" : "border-transparent bg-[var(--bg)]"
      }`}
    >
      <div
        className={`overflow-hidden bg-[var(--navy)] transition-all duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-9 w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <p className="t-caps-sm hidden text-white/65 sm:block">Private office — viewings by appointment</p>
          <p className="t-caps-sm text-white/65 sm:hidden">By appointment</p>
          <a href="tel:+442079460100" className="t-caps-sm text-[var(--gold)]">
            +44 20 7946 0100
          </a>
        </div>
      </div>
      <div className="mx-auto flex h-[76px] w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Logo />

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `sweeplink t-caps-sm transition-colors ${isActive ? "text-[var(--gold-deep)]" : "ink hover:text-[var(--gold-deep)]"}`
              }
              data-active={location.pathname === l.to}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
            className="hair flex h-10 w-10 items-center justify-center border transition-colors hover:border-[var(--gold)]"
          >
            {theme === "dark" ? <Sun size={17} /> : <MoonStar size={17} />}
          </button>

          <Link
            to="/favorites"
            aria-label={`Favorites, ${favorites.length} saved`}
            className="hair relative flex h-10 w-10 items-center justify-center border transition-colors hover:border-[var(--gold)]"
          >
            <Heart size={17} />
            {favorites.length > 0 && (
              <span className="num absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center bg-[var(--gold)] px-1 text-[10px] font-semibold text-[#142b45]">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            to="/compare"
            aria-label={`Compare, ${compare.length} selected`}
            className="hair relative hidden h-10 w-10 items-center justify-center border transition-colors hover:border-[var(--gold)] sm:flex"
          >
            <Layers size={17} />
            {compare.length > 0 && (
              <span className="num absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center bg-[var(--gold)] px-1 text-[10px] font-semibold text-[#142b45]">
                {compare.length}
              </span>
            )}
          </Link>

          <Link to="/sell" className="btn btn-navy btn-sm hidden lg:inline-flex">
            List Your Property <ArrowUpRight size={14} />
          </Link>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="hair flex h-10 w-10 items-center justify-center border xl:hidden"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[var(--bg)] xl:hidden"
          >
            <div className="flex h-[76px] items-center justify-between px-5 sm:px-8">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="hair flex h-10 w-10 items-center justify-center border">
                <X size={18} />
              </button>
            </div>
            <motion.nav
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="thin-scroll max-h-[calc(100vh-76px)] overflow-y-auto px-5 pb-10 sm:px-8"
              aria-label="Mobile"
            >
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.06 + i * 0.045 }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    className="flex items-baseline justify-between border-b border-[var(--line)] py-4"
                  >
                    <span className="display text-[1.75rem]">{l.label}</span>
                    <span className="index-marker num">{String(i + 1).padStart(2, "0")}</span>
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-8 grid grid-cols-2 gap-3">
                <Link to="/sell" className="btn btn-gold">
                  List Property
                </Link>
                <Link to="/properties" className="btn btn-ghost">
                  All Properties
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link to="/favorites" className="hair flex items-center justify-center gap-2 border py-3 text-[0.85rem]">
                  <Heart size={15} /> Favorites ({favorites.length})
                </Link>
                <Link to="/compare" className="hair flex items-center justify-center gap-2 border py-3 text-[0.85rem]">
                  <Layers size={15} /> Compare ({compare.length})
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
