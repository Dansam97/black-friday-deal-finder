// HTML for the deal finder's pages, built from the deal data. Every value is
// escaped before it goes into the page, so a deal's text can never break the
// markup. Two pages: the board (all deals, filtered) and one deal's page.

import { VERDICTS, percentOff, saved, usd, usdWhole, checkedLabel } from "./verdicts.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function verdictChip(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="chip chip-${deal.verdict}" title="${escape(v.blurb)}">${v.label}</span>`;
}

export function dealCard(deal) {
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(deal.store)}</span>
    <span class="category">${escape(deal.category)}</span>
  </div>
  <h2><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h2>
  <p class="price-row"><span class="price">${usdWhole(deal.price)}</span>
    <s class="was">${usdWhole(deal.was)}</s>
    <span class="off">${percentOff(deal)}% off</span></p>
  <p class="save">You save ${usd(saved(deal))}</p>
  <p>${verdictChip(deal)}</p>
  <p class="checked">Checked ${checkedLabel(deal.checked)}</p>
  <p><a class="cta" href="${escape(deal.url)}" rel="noopener">View at ${escape(deal.store)} &rarr;</a></p>
</article>`;
}

export function statsBar(deals) {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const biggest = deals.reduce((a, b) => (percentOff(a) >= percentOff(b) ? a : b));
  const totalSaved = deals.reduce((sum, d) => sum + saved(d), 0);
  const stores = new Set(deals.map((d) => d.store)).size;
  return `<section class="stats" aria-label="Sale at a glance">
  <div><strong>${deals.length}</strong><span>verified deals</span></div>
  <div><strong>${stores}</strong><span>stores checked</span></div>
  <div><strong>${newLows}</strong><span>new lows</span></div>
  <div><strong>${percentOff(biggest)}%</strong><span>biggest cut</span></div>
  <div><strong>${usd(totalSaved)}</strong><span>total savings</span></div>
</section>`;
}

export function board(deals, shown, filters) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const opt = (list, current, allLabel) =>
    [`<option value="">${allLabel}</option>`]
      .concat(list.map((v) => `<option value="${escape(v)}"${v === current ? " selected" : ""}>${escape(v)}</option>`))
      .join("");
  return `${statsBar(deals)}
<section class="toolbar" aria-label="Find a deal">
  <label>Search <input id="q" type="search" value="${escape(filters.q)}" placeholder="Try “AirPods” or “TV”"></label>
  <label>Category <select id="cat">${opt(cats, filters.cat, "All categories")}</select></label>
  <label>Store <select id="store">${opt(stores, filters.store, "All stores")}</select></label>
  <label>Discount <select id="minoff">
    <option value="0"${filters.minoff === 0 ? " selected" : ""}>Any discount</option>
    <option value="25"${filters.minoff === 25 ? " selected" : ""}>25% off or more</option>
    <option value="40"${filters.minoff === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${filters.minoff === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="off"${filters.sort === "off" ? " selected" : ""}>Biggest discount</option>
    <option value="saved"${filters.sort === "saved" ? " selected" : ""}>Most dollars saved</option>
    <option value="price"${filters.sort === "price" ? " selected" : ""}>Lowest price</option>
    <option value="az"${filters.sort === "az" ? " selected" : ""}>Name A–Z</option>
  </select></label>
</section>
<p class="count">${shown.length} of ${deals.length} deals shown</p>
${shown.length === 0 ? '<p class="empty">No deal matches those filters. Try clearing the search.</p>' : `<div class="grid">${shown.map(dealCard).join("")}</div>`}
<p class="method">Every price was read from the store or a deals source that names it, on 27 Nov 2026. Discounts are measured against each store's usual price as reported. A “new low” means no lower price was reported for that product this season.</p>`;
}

export function dealPage(deal) {
  const v = VERDICTS[deal.verdict];
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store">${escape(deal.store)}</span>
    <span class="category">${escape(deal.category)}</span>
  </div>
  <h1>${escape(deal.title)}</h1>
  <p class="price-row"><span class="price big">${usdWhole(deal.price)}</span>
    <s class="was">${usdWhole(deal.was)}</s>
    <span class="off">${percentOff(deal)}% off</span></p>
  <p class="save">You save ${usd(saved(deal))} off the usual price.</p>
  <p>${verdictChip(deal)} <span class="verdict-why">${escape(v.blurb)}.</span></p>
  <h2>Why this is a deal</h2>
  <p>${escape(deal.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Category</dt><dd>${escape(deal.category)}</dd>
    <dt>Sale price</dt><dd>${usdWhole(deal.price)}</dd>
    <dt>Usual price</dt><dd>${usdWhole(deal.was)}</dd>
    <dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd>
    <dt>Read in</dt><dd>${escape(deal.source)}</dd>
  </dl>
  <p><a class="cta big" href="${escape(deal.url)}" rel="noopener">Buy it at ${escape(deal.store)} &rarr;</a></p>
  <p class="method">The link goes to the store's search for this product, so you can confirm the price before you pay.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
