/** Formatting helpers — all prices are demo content, nothing is transactional. */

export const fmtMoney = (value, currency = "USD") => {
  const n = Number(value) || 0;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `$${n.toLocaleString("en-US")}`;
  }
};

export const fmtCompact = (value) => {
  const n = Number(value) || 0;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1000)}K`;
  return `$${n}`;
};

export const priceLabel = (property) => {
  if (!property) return "—";
  return property.purpose === "rent"
    ? `${fmtMoney(property.price)} / month`
    : fmtMoney(property.price);
};

export const fmtNumber = (value) => new Intl.NumberFormat("en-US").format(Number(value) || 0);

export const fmtDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
};

export const slugify = (str) =>
  String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const initialsOf = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export const readingTime = (words) => `${Math.max(1, Math.round(words / 210))} min read`;
