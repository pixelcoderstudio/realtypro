import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, X, Home, Building2, Heart, Layers, Users } from "lucide-react";
import { useApp } from "../context/AppContext";
import { LogoMark } from "./Logo";
import { properties } from "../data/properties";

/* ------------------------------------------------------------- preloader */
export function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (reduce) return false;
    try {
      return !window.sessionStorage.getItem("realtypro.preloader");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!show) return undefined;
    const t = window.setTimeout(() => {
      setShow(false);
      try {
        window.sessionStorage.setItem("realtypro.preloader", "1");
      } catch {
        /* session storage unavailable */
      }
    }, 1500);
    return () => window.clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0e1e31]"
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeOut" } }}
          role="status"
          aria-label="RealtyPro is loading"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <LogoMark size={56} tone="light" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.34em" }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="display mt-6 text-[1.05rem] text-white"
          >
            REALTY<span className="text-[var(--gold)]">PRO</span>
          </motion.p>
          <div className="mt-6 h-px w-44 overflow-hidden bg-white/15">
            <motion.div
              className="h-full w-full bg-[var(--gold)]"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="t-caps-sm mt-5 text-white/45"
          >
            Find your place
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------- scroll progress */
export function ScrollProgress() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setP(max > 0 ? el.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-[95] h-[3px] bg-[var(--gold)] transition-[width] duration-150 ease-out"
      style={{ width: `${p * 100}%` }}
      aria-hidden="true"
    />
  );
}

/* -------------------------------------------------------------- back top */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="no-print fixed bottom-24 right-5 z-[85] flex h-11 w-11 items-center justify-center border border-[var(--gold)] bg-[var(--panel)] text-[var(--gold-deep)] shadow-[var(--shadow-soft)] transition-colors hover:bg-[var(--gold)] hover:text-[#142b45] sm:bottom-6 sm:right-6"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------- compare bar */
export function CompareBar() {
  const { compare, clearCompare } = useApp();
  const { pathname } = useLocation();
  const items = compare.map((id) => properties.find((p) => p.id === id)).filter(Boolean);

  if (!items.length || pathname === "/compare") return null;

  return (
    <motion.div
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="no-print fixed bottom-[84px] left-4 right-4 z-[85] sm:bottom-5 sm:left-5 sm:right-auto sm:w-[min(560px,calc(100vw-2.5rem))]"
    >
      <div className="panel flex items-center gap-4 border border-[var(--gold)] p-4 shadow-[var(--shadow)]">
        <div className="flex -space-x-3">
          {items.map((p) => (
            <img
              key={p.id}
              src={p.cover}
              alt=""
              loading="lazy"
              className="h-11 w-14 border border-[var(--panel)] object-cover"
            />
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <p className="t-caps-sm gold">{items.length} to compare</p>
          <p className="truncate text-[0.85rem]">
            {items.map((p) => p.title.split("—")[0].trim()).join(" · ")}
          </p>
        </div>
        <Link to="/compare" className="btn btn-gold btn-sm shrink-0">
          Compare
        </Link>
        <button
          onClick={clearCompare}
          aria-label="Clear comparison"
          className="muted shrink-0 transition-colors hover:text-[var(--gold-deep)]"
        >
          <X size={16} />
        </button>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------ custom cursor */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef(null);
  const activeRef = useRef(false);

  useEffect(() => {
    if (reduce) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    setEnabled(true);

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target;
      const isActive = !!(
        t &&
        t.closest &&
        t.closest("a, button, input, select, textarea, label, [role='button']")
      );
      if (isActive !== activeRef.current) {
        activeRef.current = isActive;
        ringRef.current?.classList.toggle("is-active", isActive);
      }
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (!enabled) return null;
  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" />;
}

/* --------------------------------------------------------------- mobile nav */
export function MobileNav() {
  const { pathname } = useLocation();
  const { favorites, compare } = useApp();

  const items = [
    { to: "/", label: "Home", Icon: Home, badge: 0 },
    { to: "/properties", label: "Properties", Icon: Building2, badge: 0 },
    { to: "/favorites", label: "Saved", Icon: Heart, badge: favorites.length },
    { to: "/compare", label: "Compare", Icon: Layers, badge: compare.length },
    { to: "/agents", label: "Agents", Icon: Users, badge: 0 },
  ];

  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-[86] border-t border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="grid grid-cols-5">
        {items.map(({ to, label, Icon, badge }) => {
          const active = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 py-2.5 transition-colors ${
                active ? "text-[var(--gold-deep)]" : "muted"
              }`}
            >
              {active && <span className="absolute top-0 h-[2px] w-8 bg-[var(--gold)]" aria-hidden="true" />}
              <span className="relative">
                <Icon size={19} />
                {badge > 0 && (
                  <span className="num absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center bg-[var(--gold)] px-0.5 text-[9px] font-semibold text-[#142b45]">
                    {badge}
                  </span>
                )}
              </span>
              <span className="t-caps-sm" style={{ fontSize: "0.55rem" }}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
