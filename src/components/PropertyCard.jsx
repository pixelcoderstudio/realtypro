import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Layers, ArrowUpRight, BedDouble, Bath, Maximize, MapPin, Clock } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Img, Badge, StatusBadge } from "./UI";
import { priceLabel, fmtNumber, fmtMoney } from "../utils/format";

export function FavoriteButton({ property, className = "" }) {
  const { isFavorite, toggleFavorite } = useApp();
  const active = isFavorite(property.id);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(property.id);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${property.title} from favorites` : `Save ${property.title} to favorites`}
      title={active ? "Remove from favorites" : "Save to favorites"}
      className={`flex h-9 w-9 items-center justify-center border transition-all duration-300 ${
        active ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "border-white/60 bg-[rgba(20,43,69,0.42)] text-white hover:border-[var(--gold)]"
      } ${className}`}
    >
      <Heart size={15} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

export function CompareButton({ property, className = "" }) {
  const { inCompare, toggleCompare } = useApp();
  const active = inCompare(property.id);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleCompare(property.id);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${property.title} from comparison` : `Compare ${property.title}`}
      title={active ? "Remove from comparison" : "Add to comparison"}
      className={`flex items-center gap-1.5 border px-2.5 py-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
        active ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
      } ${className}`}
    >
      <Layers size={12} /> Compare
    </button>
  );
}

function Meta({ property, light }) {
  const cls = light ? "text-white/85" : "muted";
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] ${cls}`}>
      {property.beds > 0 && (
        <span className="flex items-center gap-1.5">
          <BedDouble size={14} /> {property.beds} bed
        </span>
      )}
      {property.baths > 0 && (
        <span className="flex items-center gap-1.5">
          <Bath size={14} /> {property.baths} bath
        </span>
      )}
      <span className="flex items-center gap-1.5">
        <Maximize size={14} /> {fmtNumber(property.area)} sq ft
      </span>
    </div>
  );
}

export default function PropertyCard({ property, index = 0, variant = "grid" }) {
  const isList = variant === "list";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`plate panel group relative flex h-full overflow-hidden border ${isList ? "flex-col sm:flex-row" : "flex-col"}`}
    >
      <Link
        to={`/property/${property.slug}`}
        className={`plate-img relative block aspect-[4/3] w-full ${isList ? "sm:w-[46%] lg:w-[38%]" : ""}`}
        aria-label={`View details for ${property.title}`}
      >
        <Img
          src={property.cover}
          alt={property.title}
          className="h-full w-full transition-opacity duration-700 group-hover:opacity-0"
          style={{ position: "absolute", inset: 0 }}
        />
        <Img
          src={property.images[1] || property.cover}
          alt=""
          className="h-full w-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ position: "absolute", inset: 0 }}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <div className="flex flex-wrap gap-2">
            {property.featured && <Badge tone="gold">Featured</Badge>}
            {property.oldPrice && <Badge tone="navy">Price reduced</Badge>}
            <Badge tone="paper">{property.purpose === "rent" ? "For rent" : "For sale"}</Badge>
          </div>
          <FavoriteButton property={property} />
        </div>
        <div className="absolute bottom-0 left-0 flex flex-wrap items-center gap-2 p-3">
          <Badge tone="navy">{property.type}</Badge>
          <StatusBadge status={property.status} />
          {property.openHouse && (
            <Badge tone="gold">
              <Clock size={10} /> Open house {property.openHouse}
            </Badge>
          )}
        </div>
      </Link>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${isList ? "sm:justify-center" : ""}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="t-caps-sm muted flex items-center gap-1.5 truncate">
              <MapPin size={12} /> {property.city}, {property.country}
            </p>
            <h3 className="display mt-2 text-[1.28rem] leading-tight">
              <Link to={`/property/${property.slug}`} className="sweeplink">
                {property.title}
              </Link>
            </h3>
          </div>
          <p className="index-marker num shrink-0 pt-1 opacity-70">{String(index + 1).padStart(2, "0")}</p>
        </div>

        <div className="rule-gold my-4" />

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            {property.oldPrice && (
              <p className="muted num mb-1 text-[0.78rem]">
                <span className="line-through">{fmtMoney(property.oldPrice)}</span> was
              </p>
            )}
            <p className="display num text-[1.45rem] leading-none">{priceLabel(property)}</p>
          </div>
          <p className="t-caps-sm muted">
            {fmtMoney(Math.round(property.price / property.area))}
            {property.purpose === "rent" ? " /mo psf" : " psf"}
          </p>
        </div>

        <div className="mt-4">
          <Meta property={property} />
        </div>

        {isList && (
          <p className="muted mt-4 line-clamp-3 text-[0.92rem] leading-relaxed">{property.blurb}</p>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <Link to={`/property/${property.slug}`} className="btn btn-ghost btn-sm">
            View Details <ArrowUpRight size={13} />
          </Link>
          <CompareButton property={property} />
        </div>
      </div>
      <div className="goldline absolute bottom-0 left-0 h-[3px] w-full bg-[var(--gold)]" aria-hidden="true" />
    </motion.article>
  );
}

export function PropertyGrid({ items, variant = "grid", columns = 3, emptyLabel = "No properties match your filters." }) {
  if (!items.length) {
    return (
      <div className="panel hair-soft border px-8 py-16 text-center">
        <p className="display text-2xl">{emptyLabel}</p>
        <p className="muted mx-auto mt-3 max-w-md text-[0.93rem]">
          Try widening your price range, removing an amenity, or clearing the filters to see the full collection.
        </p>
      </div>
    );
  }
  const cols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 gap-7 ${cols} ${variant === "list" ? "!grid-cols-1 gap-6" : ""}`}>
      {items.map((p, i) => (
        <PropertyCard key={p.id} property={p} index={i} variant={variant} />
      ))}
    </div>
  );
}

export { Meta as PropertyMeta };
