/** "Just now" / "Nm ago" / "Nh ago" / "Nd ago" / "MMM d"; `fallback` for empty or invalid input. */
export function formatRelativeTime<F extends string | null>(dateStr: string | null | undefined, fallback: F): string | F {
  if (!dateStr) return fallback;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return fallback;
  const diffMins = Math.floor((Date.now() - d.getTime()) / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(d);
}

const moneyFormatters = new Map<string, Intl.NumberFormat>();

export function formatMoney(value: number | null | undefined, currency = "USD", compact = false): string {
  if (value === null || value === undefined) return "—";
  const key = `${currency}:${compact}`;
  let formatter = moneyFormatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: compact ? 0 : 2,
      notation: compact ? "compact" : "standard",
    });
    moneyFormatters.set(key, formatter);
  }
  return formatter.format(value);
}
