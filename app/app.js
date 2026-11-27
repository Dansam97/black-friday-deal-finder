// DealBeacon's controller: hash routing, live search, filters and sorting.
// The board re-renders from the deal data on every change; nothing is fetched
// over the network, so the finder works offline from its own files.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal's page
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./deals.js";
import { board, dealPage, missing } from "./views.js";
import { percentOff, saved } from "./verdicts.js";

const app = document.getElementById("app");

const filters = { q: "", cat: "", store: "", minoff: 0, sort: "off" };

// A filtered board can be linked to: #/?cat=Audio&store=Amazon&minoff=50
// &sort=saved&q=airpods. Unknown keys are ignored.
function readHashFilters() {
  const query = location.hash.split("?")[1];
  if (!query) return;
  const params = new URLSearchParams(query);
  const q = params.get("q");
  const cat = params.get("cat");
  const store = params.get("store");
  const minoff = params.get("minoff");
  const sort = params.get("sort");
  if (q !== null) filters.q = q;
  if (cat !== null) filters.cat = cat;
  if (store !== null) filters.store = store;
  if (minoff !== null && !Number.isNaN(Number(minoff))) filters.minoff = Number(minoff);
  if (sort !== null && ["off", "saved", "price", "az"].includes(sort)) filters.sort = sort;
}

function applyFilters() {
  const q = filters.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (filters.cat && d.category !== filters.cat) return false;
    if (filters.store && d.store !== filters.store) return false;
    if (percentOff(d) < filters.minoff) return false;
    return true;
  });
  const by = {
    off: (a, b) => percentOff(b) - percentOff(a),
    saved: (a, b) => saved(b) - saved(a),
    price: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  shown = [...shown].sort(by[filters.sort] ?? by.off);
  return shown;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealBeacon`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = "DealBeacon — Black Friday 2026";
    app.innerHTML = board(deals, applyFilters(), filters);
    const q = app.querySelector("#q");
    const cat = app.querySelector("#cat");
    const store = app.querySelector("#store");
    const minoff = app.querySelector("#minoff");
    const sort = app.querySelector("#sort");
    q.addEventListener("input", () => {
      filters.q = q.value;
      render();
      const again = app.querySelector("#q");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
    cat.addEventListener("change", () => {
      filters.cat = cat.value;
      render();
    });
    store.addEventListener("change", () => {
      filters.store = store.value;
      render();
    });
    minoff.addEventListener("change", () => {
      filters.minoff = Number(minoff.value);
      render();
    });
    sort.addEventListener("change", () => {
      filters.sort = sort.value;
      render();
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", () => {
  readHashFilters();
  render();
});
readHashFilters();
render();
