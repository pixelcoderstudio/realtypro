import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Rotate3d, X } from "lucide-react";
import { Img } from "./UI";

const LABELS = ["Exterior", "Living space", "Kitchen", "Neighbourhood", "Garden & terrace"];

export default function PropertyGallery({ images = [], title = "Property" }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [pano, setPano] = useState(false);
  const [panoIdx, setPanoIdx] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef(null);

  const next = useCallback(() => setActive((i) => (i + 1) % images.length), [images.length]);
  const prev = useCallback(() => setActive((i) => (i - 1 + images.length) % images.length), [images.length]);

  const openPano = () => {
    setPanoIdx(active);
    setPan({ x: 0, y: 0 });
    setPano(true);
  };

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [lightbox, next, prev]);

  useEffect(() => {
    if (!pano) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setPano(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [pano]);

  if (!images.length) return null;

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="group relative col-span-1 block aspect-[16/10] overflow-hidden lg:col-span-8"
          aria-label={`Open full-screen gallery for ${title}`}
        >
          <Img src={images[active]} alt={`${title} — photograph ${active + 1}`} className="h-full w-full" imgClass="group-hover:scale-[1.03] transition-transform duration-[900ms]" priority />
          <span className="badge badge-paper absolute bottom-4 left-4">{LABELS[active] || "Photograph"}</span>
          <span className="badge badge-paper absolute bottom-4 right-4 gap-2">
            <Expand size={12} /> View all photos
          </span>
        </button>

        <div className="col-span-1 grid grid-cols-4 gap-3 lg:col-span-4 lg:grid-cols-2">
          {images.slice(1, 5).map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => {
                setActive(i + 1);
                setLightbox(true);
              }}
              className={`relative aspect-[4/3] overflow-hidden border transition-colors ${
                active === i + 1 ? "border-[var(--gold)]" : "border-transparent hover:border-[var(--gold)]"
              }`}
              aria-label={`View photograph ${i + 2}`}
            >
              <Img src={src} alt={`${title} — photograph ${i + 2}`} className="h-full w-full" />
              {i === 3 && images.length > 5 && (
                <span className="badge badge-paper absolute bottom-2 right-2">+{images.length - 5} more</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="thin-scroll mt-3 flex gap-3 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={openPano}
          className="flex h-[70px] w-[112px] shrink-0 flex-col items-center justify-center gap-1.5 border border-[var(--gold)] text-[var(--gold-deep)] transition-colors hover:bg-[var(--gold)] hover:text-[#142b45]"
          aria-label="Open 360 degree tour"
        >
          <Rotate3d size={18} />
          <span className="t-caps-sm">360° tour</span>
        </button>
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => setActive(i)}
            className={`h-[70px] w-[100px] shrink-0 overflow-hidden border transition-all ${
              active === i ? "border-[var(--gold)] opacity-100" : "border-transparent opacity-65 hover:opacity-100"
            }`}
            aria-label={`Show photograph ${i + 1}`}
          >
            <Img src={src} alt="" className="h-full w-full" />
          </button>
        ))}
      </div>

      {/* full-screen lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[130] flex flex-col bg-[#0b1a2b]"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo gallery`}
          >
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="t-caps-sm text-white/70">
                {title} · {LABELS[active] || "Photograph"} —{" "}
                <span className="num text-[var(--gold)]">{String(active + 1).padStart(2, "0")}</span> /{" "}
                {String(images.length).padStart(2, "0")}
              </p>
              <button
                onClick={() => setLightbox(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--gold)]"
                aria-label="Close gallery"
              >
                <X size={19} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 pb-4 sm:px-16">
              <motion.img
                key={images[active]}
                src={images[active]}
                alt={`${title} — photograph ${active + 1}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full object-contain"
              />
              <button
                onClick={prev}
                aria-label="Previous photograph"
                className="absolute left-2 flex h-12 w-12 items-center justify-center border border-white/25 bg-[rgba(11,26,43,0.6)] text-white transition-colors hover:border-[var(--gold)] sm:left-5"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={next}
                aria-label="Next photograph"
                className="absolute right-2 flex h-12 w-12 items-center justify-center border border-white/25 bg-[rgba(11,26,43,0.6)] text-white transition-colors hover:border-[var(--gold)] sm:right-5"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="thin-scroll flex justify-center gap-2 overflow-x-auto px-5 pb-6">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setActive(i)}
                  className={`h-12 w-16 shrink-0 overflow-hidden border transition-opacity ${
                    active === i ? "border-[var(--gold)] opacity-100" : "border-white/20 opacity-50 hover:opacity-90"
                  }`}
                  aria-label={`Show photograph ${i + 1}`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 360° drag-pan tour */}
      <AnimatePresence>
        {pano && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[140] flex flex-col bg-[#0b1a2b]"
            role="dialog"
            aria-modal="true"
            aria-label={`360 degree tour of ${title}`}
          >
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="t-caps-sm text-white/70">360° tour — drag to look around</p>
              <button
                onClick={() => setPano(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--gold)]"
                aria-label="Close tour"
              >
                <X size={19} />
              </button>
            </div>

            <div
              className="relative flex-1 cursor-grab touch-none overflow-hidden active:cursor-grabbing"
              onPointerDown={(e) => {
                dragRef.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragRef.current) return;
                const dx = e.clientX - dragRef.current.sx;
                const dy = e.clientY - dragRef.current.sy;
                setPan({
                  x: Math.max(-460, Math.min(460, dragRef.current.px + dx)),
                  y: Math.max(-280, Math.min(280, dragRef.current.py + dy)),
                });
              }}
              onPointerUp={() => (dragRef.current = null)}
              onPointerCancel={() => (dragRef.current = null)}
            >
              <img
                src={images[panoIdx]}
                alt={`${title} — panorama view`}
                draggable={false}
                className="absolute left-1/2 top-1/2 max-w-none select-none"
                style={{
                  width: "230%",
                  transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))`,
                }}
              />
              <span className="badge badge-paper pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
                {LABELS[panoIdx] || "Photograph"}
              </span>
            </div>

            <div className="flex items-center justify-between px-5 pb-6 sm:px-8">
              <button
                onClick={() => {
                  setPanoIdx((panoIdx - 1 + images.length) % images.length);
                  setPan({ x: 0, y: 0 });
                }}
                aria-label="Previous view"
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--gold)]"
              >
                <ChevronLeft size={20} />
              </button>
              <p className="t-caps-sm text-white/60">
                {String(panoIdx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </p>
              <button
                onClick={() => {
                  setPanoIdx((panoIdx + 1) % images.length);
                  setPan({ x: 0, y: 0 });
                }}
                aria-label="Next view"
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--gold)]"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
