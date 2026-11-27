// Verdicts and money formatting for the deal finder. Each deal carries one
// verdict: whether the checked price is really a deal, and on what evidence.

export const VERDICTS = {
  "new-low": { label: "NEW LOW", blurb: "Lowest price reported this season" },
  strong: { label: "STRONG PRICE", blurb: "Well below its usual price" },
  routine: { label: "ROUTINE SALE", blurb: "A real saving, but a modest cut" },
};

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return deal.was - deal.price;
}

export function usd(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function usdWhole(n) {
  const v = Number(n);
  return Number.isInteger(v) ? `$${v.toLocaleString("en-US")}` : usd(v);
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return (
    d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" }) +
    " UTC"
  );
}
