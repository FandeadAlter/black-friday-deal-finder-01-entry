// Deal Verdict — renders the deal cards and wires up search + filters.
// Data lives in deals.js; this file only renders and filters it.

import { DEALS } from "./deals.js";

const VERDICT_LABEL = {
  genuine: "Genuine deal",
  strong: "Strong price",
  "check-first": "Check first",
};

const grid = document.getElementById("grid");
const resultLine = document.getElementById("result-line");
const emptyNote = document.getElementById("empty");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("discount");
const sortBox = document.getElementById("sort");
const genuineBox = document.getElementById("genuine-only");

function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function fillOptions(box, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    box.appendChild(option);
  }
}

function cardFor(deal) {
  const pct = discountPct(deal);
  const saved = deal.usual - deal.sale;
  const card = document.createElement("article");
  card.className = "card";

  const top = document.createElement("div");
  top.className = "card-top";
  const store = document.createElement("span");
  store.className = "store";
  store.textContent = deal.store;
  const cat = document.createElement("span");
  cat.className = "category";
  cat.textContent = deal.category;
  top.append(store, cat);

  const title = document.createElement("h2");
  title.textContent = deal.product;

  const prices = document.createElement("p");
  prices.className = "prices";
  const sale = document.createElement("span");
  sale.className = "sale";
  sale.textContent = money(deal.sale);
  const usual = document.createElement("span");
  usual.className = "usual";
  usual.textContent = "was " + money(deal.usual);
  const off = document.createElement("span");
  off.className = "off";
  off.textContent = pct + "% off";
  prices.append(sale, usual, off);

  const save = document.createElement("p");
  save.className = "save";
  save.textContent = "You save " + money(saved) + " vs the usual price.";

  const badge = document.createElement("span");
  badge.className = "badge " + deal.verdict;
  badge.textContent = VERDICT_LABEL[deal.verdict];

  const reason = document.createElement("p");
  reason.className = "reason";
  reason.textContent = deal.reason;

  const meta = document.createElement("div");
  meta.className = "meta";
  const checked = document.createElement("span");
  checked.textContent = "Price checked: " + deal.checked + ".";
  const source = document.createElement("span");
  source.textContent = "Source: " + deal.source + ".";
  meta.append(checked, source);

  const link = document.createElement("a");
  link.className = "shop";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View at " + deal.store + " \u2197";

  card.append(top, title, prices, save, badge, reason, meta, link);
  return card;
}

function readState() {
  return {
    q: searchBox.value.trim().toLowerCase(),
    category: categoryBox.value,
    store: storeBox.value,
    minDiscount: discountBox.value === "" ? 0 : Number(discountBox.value),
    sort: sortBox.value,
    genuineOnly: genuineBox.checked,
  };
}

function applyFilters(state) {
  return DEALS.filter((deal) => {
    if (state.genuineOnly && deal.verdict !== "genuine") return false;
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (state.q) {
      const hay = (deal.product + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  });
}

function sortDeals(list, sort) {
  const copy = list.slice();
  if (sort === "discount") copy.sort((a, b) => discountPct(b) - discountPct(a));
  if (sort === "saving") copy.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
  if (sort === "price-asc") copy.sort((a, b) => a.sale - b.sale);
  if (sort === "price-desc") copy.sort((a, b) => b.sale - a.sale);
  return copy;
}

function render() {
  const state = readState();
  const shown = sortDeals(applyFilters(state), state.sort);
  grid.replaceChildren(...shown.map(cardFor));
  resultLine.textContent =
    "Showing " + shown.length + " of " + DEALS.length + " deals" +
    (state.q ? ' for "' + searchBox.value.trim() + '"' : "") + ".";
  emptyNote.hidden = shown.length !== 0;
}

function initFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("q")) searchBox.value = params.get("q");
  if (params.get("category")) categoryBox.value = params.get("category");
  if (params.get("store")) storeBox.value = params.get("store");
  if (params.get("discount")) discountBox.value = params.get("discount");
  if (params.get("sort")) sortBox.value = params.get("sort");
  if (params.get("genuine") === "1") genuineBox.checked = true;
}

function updateStats() {
  const genuine = DEALS.filter((d) => d.verdict === "genuine").length;
  const savings = DEALS.reduce((sum, d) => sum + (d.usual - d.sale), 0);
  document.getElementById("stat-count").textContent = String(DEALS.length);
  document.getElementById("stat-genuine").textContent = String(genuine);
  document.getElementById("stat-savings").textContent = "$" + Math.round(savings).toLocaleString("en-US");
}

fillOptions(categoryBox, [...new Set(DEALS.map((d) => d.category))].sort());
fillOptions(storeBox, [...new Set(DEALS.map((d) => d.store))].sort());
initFromUrl();
updateStats();
render();

for (const el of [searchBox, categoryBox, storeBox, discountBox, sortBox, genuineBox]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}
