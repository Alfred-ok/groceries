/* =========================================================
   FreshCart — interactions
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Data ---------- */
  const IMG = "asset/img/";
  const FREE_SHIP = 2000;
  const DELIVERY_FEE = 150;

  // Categories: key, label, sub-label, visual (img or emoji), tint
  const CATS = [
    { key: "fruits", label: "Fruits", sub: "Seasonal picks", img: "apples.jpg", c: "#fff0ee" },
    { key: "vegetables", label: "Vegetables", sub: "Farm fresh", img: "tomatoes.jpg", c: "#eef8ec" },
    { key: "dairy", label: "Dairy & Eggs", sub: "Milk, yogurt, eggs", img: "milk.jpg", c: "#eef5ff" },
    { key: "bakery", label: "Bakery", sub: "Baked daily", img: "bread.jpg", c: "#fdf3e6" },
    { key: "meat", label: "Meat & Seafood", sub: "Halal & fresh", img: "chicken.jpg", c: "#fff0f1" },
    { key: "pantry", label: "Pantry & Staples", sub: "Rice, oils, etc.", img: "olive-oil.jpg", c: "#f6f7e8" },
    { key: "snacks", label: "Snacks & Chocolates", sub: "Treat yourself", img: "nuts.jpg", c: "#fbf1e7" },
    { key: "beverages", label: "Beverages", sub: "Juices, tea, coffee", emoji: "🧃", c: "#fff4dc" },
    { key: "household", label: "Household", sub: "Essentials", emoji: "🧴", c: "#e9f4fb" },
    { key: "frozen", label: "Frozen Foods", sub: "Ready in minutes", emoji: "🍨", c: "#eef0ff" },
  ];
  const NAV_CATS = [
    { label: "Fruits & Vegetables", key: "fruits" },
    { label: "Dairy & Eggs", key: "dairy" },
    { label: "Bakery", key: "bakery" },
    { label: "Meat & Seafood", key: "meat" },
    { label: "Pantry", key: "pantry" },
    { label: "Snacks", key: "snacks" },
    { label: "Beverages", key: "beverages" },
    { label: "Household", key: "household" },
    { label: "Frozen", key: "frozen" },
  ];

  // id, name, unit, price, old (strike price), cat, img|emoji, tint, rating, reviews, tag
  const P = (id, name, unit, price, old, cat, vis, c, rating, reviews, tag) => ({
    id, name, unit, price, old, cat,
    img: vis.endsWith(".jpg") ? vis : null,
    emoji: vis.endsWith(".jpg") ? null : vis,
    c: c || "#fff", rating, reviews, tag,
  });

  const PRODUCTS = [
    P(1, "Fresh Bananas", "1 kg", 120, 170, "fruits", "bananas.jpg", null, 4.8, 1240),
    P(2, "Fresh Tomatoes", "1 kg", 90, 120, "vegetables", "tomatoes.jpg", null, 4.6, 860),
    P(3, "Fresh Pasteurized Milk", "1 L", 190, 240, "dairy", "milk.jpg", null, 4.9, 2105),
    P(4, "Farm Fresh Eggs", "12 pcs", 180, 300, "dairy", "eggs.jpg", null, 4.8, 1730),
    P(5, "Chicken Breast Boneless", "1 kg", 560, 750, "meat", "chicken.jpg", null, 4.7, 940),
    P(6, "Premium Basmati Rice", "1 kg", 320, 460, "pantry", "rice.jpg", null, 4.8, 1380),
    P(7, "Red Apples", "1 kg", 250, null, "fruits", "apples.jpg", null, 4.7, 650),
    P(8, "Natural Yogurt Cup", "400 g", 120, null, "dairy", "yogurt.jpg", null, 4.6, 530),
    P(9, "Whole Wheat Bread", "400 g", 150, null, "bakery", "bread.jpg", null, 4.5, 470),
    P(10, "Extra Virgin Olive Oil", "500 ml", 950, null, "pantry", "olive-oil.jpg", null, 4.8, 390),
    P(11, "Premium Mixed Nuts", "200 g", 420, null, "snacks", "nuts.jpg", null, 4.9, 610),
    P(12, "Fresh Orange Juice", "1 L", 280, null, "beverages", "🧃", "#fff1dc", 4.6, 340, "new"),
    P(13, "Juicy Oranges", "1 kg", 220, 260, "fruits", "🍊", "#fff1e0", 4.6, 410),
    P(14, "Sweet Strawberries", "250 g", 450, 560, "fruits", "🍓", "#ffecef", 4.7, 280, "new"),
    P(15, "Seedless Red Grapes", "500 g", 380, null, "fruits", "🍇", "#f5ecfb", 4.5, 190),
    P(16, "Hass Avocado", "2 pcs", 350, null, "fruits", "🥑", "#eef6e4", 4.6, 150, "org"),
    P(17, "Sweet Watermelon", "approx. 3 kg", 360, null, "fruits", "🍉", "#ffeef0", 4.4, 220),
    P(18, "Potatoes", "1 kg", 110, null, "vegetables", "🥔", "#f8f0e3", 4.5, 720),
    P(19, "Red Onions", "1 kg", 130, null, "vegetables", "🧅", "#fbeef3", 4.4, 690),
    P(20, "Crunchy Carrots", "500 g", 95, null, "vegetables", "🥕", "#fff1e4", 4.6, 310, "org"),
    P(21, "Fresh Broccoli", "500 g", 240, null, "vegetables", "🥦", "#eaf6e8", 4.5, 175),
    P(22, "Green Capsicum", "500 g", 160, null, "vegetables", "🫑", "#ecf7e6", 4.3, 140),
    P(23, "Fresh Cucumber", "1 kg", 120, null, "vegetables", "🥒", "#ecf7e6", 4.4, 205),
    P(24, "Cheddar Cheese Block", "200 g", 690, 820, "dairy", "🧀", "#fff6dc", 4.7, 260),
    P(25, "Salted Butter", "200 g", 520, null, "dairy", "🧈", "#fff8e0", 4.6, 330),
    P(26, "Butter Croissants", "4 pcs", 300, null, "bakery", "🥐", "#fdf0e0", 4.8, 240, "new"),
    P(27, "French Baguette", "1 pc", 220, null, "bakery", "🥖", "#fbf0e2", 4.5, 120),
    P(28, "Vanilla Cupcakes", "6 pcs", 480, null, "bakery", "🧁", "#fdeef4", 4.6, 98),
    P(29, "Atlantic Salmon Fillet", "500 g", 2400, 2900, "meat", "🐟", "#eaf3fb", 4.8, 140),
    P(30, "Mutton Curry Cut", "1 kg", 1900, null, "meat", "🥩", "#fff0f0", 4.7, 300),
    P(31, "Jumbo Prawns", "500 g", 1600, null, "meat", "🦐", "#fff1ea", 4.6, 85),
    P(32, "Pure Organic Honey", "500 g", 890, null, "pantry", "🍯", "#fff5dc", 4.9, 410, "org"),
    P(33, "Durum Wheat Pasta", "500 g", 290, null, "pantry", "🍝", "#fff6e6", 4.5, 160),
    P(34, "Dark Chocolate Bar", "100 g", 350, null, "snacks", "🍫", "#f6ede6", 4.8, 520),
    P(35, "Choc-Chip Cookies", "200 g", 260, null, "snacks", "🍪", "#fbf1e4", 4.6, 380),
    P(36, "Butter Popcorn", "150 g", 180, null, "snacks", "🍿", "#fff7e4", 4.3, 140),
    P(37, "Ground Arabica Coffee", "250 g", 1150, null, "beverages", "☕", "#f3ece6", 4.8, 260),
    P(38, "Green Tea Bags", "25 bags", 480, null, "beverages", "🍵", "#eef6e6", 4.6, 190),
    P(39, "Tender Coconut Water", "1 L", 220, null, "beverages", "🥥", "#f1f4ea", 4.4, 110, "new"),
    P(40, "Liquid Laundry Detergent", "1 L", 650, null, "household", "🧴", "#e9f4fb", 4.5, 230),
    P(41, "Kitchen Sponges", "3 pcs", 190, null, "household", "🧽", "#fff9dc", 4.4, 160),
    P(42, "Soft Tissue Rolls", "6 rolls", 340, null, "household", "🧻", "#f4f6f8", 4.5, 300),
    P(43, "Vanilla Ice Cream Tub", "1 L", 450, null, "frozen", "🍨", "#eef0ff", 4.7, 410),
    P(44, "Crispy Chicken Nuggets", "500 g", 780, null, "frozen", "🍗", "#fff2e2", 4.6, 350),
    P(45, "Frozen French Fries", "1 kg", 420, null, "frozen", "🍟", "#fff4dc", 4.5, 270),
  ];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const DEALS = [1, 2, 3, 4, 5, 6, 13, 14, 24, 29];
  const RECOMMENDED = [7, 8, 9, 10, 11, 12];
  const BEST = [1, 4, 5, 6, 3];

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rs = (n) => "Rs. " + n.toLocaleString("en-PK");
  const off = (p) => (p.old ? Math.round((1 - p.price / p.old) * 100) : 0);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id) => `<svg><use href="#i-${id}"/></svg>`;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };

  const thumb = (p) =>
    `<div class="thumb" style="--c:${p.c}">${
      p.img ? `<img src="${IMG + p.img}" alt="${esc(p.name)}" loading="lazy" />` : `<span class="emoji" role="img" aria-label="${esc(p.name)}">${p.emoji}</span>`
    }</div>`;

  /* ---------- State ---------- */
  let cart = store.get("fc.cart", {}); // { id: qty }
  let wish = new Set(store.get("fc.wish", []));
  const PAGE = 12;
  const explore = { cat: "all", q: "", sort: "pop", limit: PAGE };

  /* ---------- Toasts ---------- */
  function toast(msg, emoji = "✅") {
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<span>${emoji}</span>${msg}`;
    $("#toasts").appendChild(t);
    setTimeout(() => { t.classList.add("out"); t.addEventListener("animationend", () => t.remove()); }, 2200);
  }

  /* ---------- Cards ---------- */
  function ctaHTML(p, compact) {
    const q = cart[p.id] || 0;
    if (q) {
      return `<div class="qty"><button data-dec="${p.id}" aria-label="Decrease ${esc(p.name)}">${icon("minus")}</button><span>${q}</span><button data-inc="${p.id}" aria-label="Increase ${esc(p.name)}">${icon("plus")}</button></div>`;
    }
    return compact
      ? `<button class="add-ic" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${icon("cart")}</button>`
      : `<button class="add" data-add="${p.id}">${icon("cart")} Add</button>`;
  }

  function cardHTML(p, { compact = false } = {}) {
    const d = off(p);
    const tag = d ? `<span class="tag">-${d}%</span>`
      : p.tag === "new" ? `<span class="tag tag--new">New</span>`
      : p.tag === "org" ? `<span class="tag tag--org">Organic</span>` : "";
    return `
      <article class="card ${compact ? "card--compact card--rec" : ""}" data-pid="${p.id}">
        <div class="card__media">
          ${tag}
          <button class="wish ${wish.has(p.id) ? "is-on" : ""}" data-wish="${p.id}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wish.has(p.id)}">${icon("heart")}</button>
          ${thumb(p)}
        </div>
        <h3 class="card__name">${esc(p.name)}</h3>
        <span class="card__unit">(${esc(p.unit)})</span>
        ${compact ? "" : `<span class="card__rate">${icon("star")} ${p.rating} <span>(${p.reviews.toLocaleString()})</span></span>`}
        <div class="price"><b>${rs(p.price)}</b>${p.old ? `<s>${rs(p.old)}</s>` : ""}</div>
        <div class="card__cta" data-cta="${p.id}" data-compact="${compact ? 1 : 0}">${ctaHTML(p, compact)}</div>
      </article>`;
  }

  function bestHTML(p) {
    const q = cart[p.id] || 0;
    return `
      <li class="best__item" data-pid="${p.id}">
        ${thumb(p)}
        <div class="best__info"><b>${esc(p.name)} (${esc(p.unit)})</b><span>${rs(p.price)}</span></div>
        <button class="best__add ${q ? "is-in" : ""}" data-add="${p.id}" data-best="${p.id}" aria-label="Add ${esc(p.name)} to cart">${q ? "×" + q : icon("cart")}</button>
      </li>`;
  }

  /* ---------- Render static sections ---------- */
  function renderCategories() {
    const count = (k) => PRODUCTS.filter((p) => p.cat === k).length;
    $("#catGrid").innerHTML = CATS.map((c) => `
      <a href="#explore" class="cat" data-filter="${c.key}">
        <span class="cat__img" style="--c:${c.c}">${c.img ? `<img src="${IMG + c.img}" alt="" loading="lazy" />` : `<span class="emoji">${c.emoji}</span>`}</span>
        <b>${c.label}<small>${c.sub}</small></b>
      </a>`).join("");

    $("#allCatsMenu").innerHTML = CATS.map((c) => `
      <a href="#explore" data-filter="${c.key}"><span>${c.emoji || catEmoji(c.key)}</span>${c.label}<small>${count(c.key)}</small></a>`).join("");

    $("#catnavList").innerHTML = NAV_CATS.map((c) => `<li><a href="#explore" data-filter="${c.key}">${c.label}</a></li>`).join("");

    $("#mobileNav").innerHTML = CATS.map((c) => `<li><a href="#explore" data-filter="${c.key}"><span>${c.emoji || catEmoji(c.key)}</span>${c.label}</a></li>`).join("") +
      `<li><a href="#deals"><span>🔥</span>Daily Deals</a></li><li><a href="#faq"><span>💬</span>Help &amp; FAQ</a></li>`;

    $("#chips").innerHTML = [{ key: "all", label: "All" }, ...CATS].map((c) => `
      <button class="chip ${c.key === "all" ? "is-active" : ""}" role="tab" data-chip="${c.key}">${c.emoji || catEmoji(c.key)} ${c.label} <i>${c.key === "all" ? PRODUCTS.length : count(c.key)}</i></button>`).join("");
  }
  function catEmoji(k) {
    return { all: "🛒", fruits: "🍎", vegetables: "🥬", dairy: "🥛", bakery: "🍞", meat: "🍗", pantry: "🫙", snacks: "🥜" }[k] || "🛍️";
  }

  function renderRows() {
    $("#dealsRow").innerHTML = DEALS.map((id) => cardHTML(byId[id])).join("");
    $("#recGrid").innerHTML = RECOMMENDED.map((id) => cardHTML(byId[id], { compact: true })).join("");
    $("#bestList").innerHTML = BEST.map((id) => bestHTML(byId[id])).join("");
  }

  /* ---------- Explore (filter / search / sort) ---------- */
  function matches(p, q) {
    if (!q) return true;
    const cat = CATS.find((c) => c.key === p.cat);
    const hay = `${p.name} ${p.unit} ${p.cat} ${cat ? cat.label : ""}`.toLowerCase();
    return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w.replace(/s$/, "")));
  }

  function renderExplore() {
    let list = PRODUCTS.filter((p) => (explore.cat === "all" || p.cat === explore.cat) && matches(p, explore.q));
    const sorters = {
      pop: (a, b) => b.reviews - a.reviews,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      off: (a, b) => off(b) - off(a),
    };
    list = list.sort(sorters[explore.sort]);
    $("#exploreGrid").innerHTML = list.slice(0, explore.limit).map((p) => cardHTML(p)).join("");
    $("#exploreEmpty").hidden = list.length > 0;
    const left = list.length - explore.limit;
    $("#loadMore").hidden = left <= 0;
    $("#loadMore").textContent = `Load more products (${left})`;

    const catLabel = explore.cat === "all" ? "all aisles" : CATS.find((c) => c.key === explore.cat).label;
    $("#exploreNote").textContent = explore.q
      ? `${list.length} result${list.length === 1 ? "" : "s"} for “${explore.q}” in ${catLabel}`
      : `${list.length} products in ${catLabel} — hand-picked and quality-checked.`;
    $$(".chip").forEach((c) => {
      const on = c.dataset.chip === explore.cat;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-selected", on);
    });
  }

  function goExplore(cat, q = "") {
    explore.cat = cat || "all";
    explore.q = q;
    explore.limit = PAGE;
    renderExplore();
    $("#explore").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- Cart ---------- */
  function cartLines() {
    return Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ p: byId[id], q })).filter((l) => l.p);
  }
  function setQty(id, q) {
    id = Number(id);
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 99);
    store.set("fc.cart", cart);
    syncCart();
  }

  function syncCart() {
    const lines = cartLines();
    const items = lines.reduce((s, l) => s + l.q, 0);
    const sub = lines.reduce((s, l) => s + l.q * l.p.price, 0);
    const fee = sub === 0 || sub >= FREE_SHIP ? 0 : DELIVERY_FEE;

    const badge = $("#cartCount");
    if (badge.textContent !== String(items)) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
    badge.textContent = items;
    $("#cartTotalMini").textContent = rs(sub);
    $("#cartItemsLabel").textContent = `(${items} item${items === 1 ? "" : "s"})`;
    $("#cartSubtotal").textContent = rs(sub);
    $("#cartDelivery").textContent = sub === 0 ? "—" : fee ? rs(fee) : "FREE";
    $("#cartTotal").textContent = rs(sub + fee);
    $("#shipFill").style.width = Math.min(100, (sub / FREE_SHIP) * 100) + "%";
    $("#shipMsg").innerHTML = sub >= FREE_SHIP
      ? "🎉 You've unlocked <b>free delivery!</b>"
      : `Add <b>${rs(FREE_SHIP - sub)}</b> more for <b>free delivery</b>`;
    $("#checkoutBtn").disabled = items === 0;
    $("#checkoutBtn").style.opacity = items === 0 ? .5 : 1;

    $("#cartBody").innerHTML = lines.length
      ? lines.map(({ p, q }) => `
        <div class="ci">
          ${thumb(p)}
          <div class="ci__info">
            <b>${esc(p.name)}</b><small>${esc(p.unit)} · ${rs(p.price)}</small>
            <div class="ci__row">
              <div class="qty"><button data-dec="${p.id}" aria-label="Decrease">${icon("minus")}</button><span>${q}</span><button data-inc="${p.id}" aria-label="Increase">${icon("plus")}</button></div>
              <span class="ci__price">${rs(p.price * q)}</span>
            </div>
          </div>
          <button class="ci__del" data-del="${p.id}" aria-label="Remove ${esc(p.name)}">${icon("trash")}</button>
        </div>`).join("")
      : `<div class="cart-empty"><div>🧺</div><b>Your cart is empty</b>Fill it with something fresh!<br/><a href="#deals" class="btn btn--primary" data-close-cart>Browse Deals</a></div>`;

    // refresh every add/qty control on the page
    $$("[data-cta]").forEach((el) => { el.innerHTML = ctaHTML(byId[el.dataset.cta], el.dataset.compact === "1"); });
    $$("[data-best]").forEach((b) => {
      const q = cart[b.dataset.best] || 0;
      b.classList.toggle("is-in", !!q);
      b.innerHTML = q ? "×" + q : icon("cart");
    });
  }

  function flyToCart(fromEl, p) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !fromEl) return;
    const from = fromEl.getBoundingClientRect();
    const to = $("#cartCount").getBoundingClientRect();
    const f = document.createElement("div");
    f.className = "fly";
    f.innerHTML = p.img ? `<img src="${IMG + p.img}" alt="" />` : p.emoji;
    f.style.left = from.left + from.width / 2 - 23 + "px";
    f.style.top = from.top + from.height / 2 - 23 + "px";
    document.body.appendChild(f);
    requestAnimationFrame(() => {
      f.style.transform = `translate(${to.left - from.left - from.width / 2 + 23}px, ${to.top - from.top - from.height / 2 + 13}px) scale(.3)`;
      f.style.opacity = ".4";
    });
    setTimeout(() => f.remove(), 750);
  }

  /* ---------- Drawers ---------- */
  const overlay = $("#overlay");
  function openDrawer(d) {
    closeDrawers();
    d.classList.add("is-open");
    d.setAttribute("aria-hidden", "false");
    overlay.hidden = false;
    document.body.classList.add("lock");
    setTimeout(() => $("[data-close]", d)?.focus(), 50);
  }
  function closeDrawers() {
    $$(".drawer.is-open").forEach((d) => { d.classList.remove("is-open"); d.setAttribute("aria-hidden", "true"); });
    overlay.hidden = true;
    document.body.classList.remove("lock");
  }

  /* ---------- Global click delegation ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-del],[data-wish],[data-filter],[data-chip],[data-close],[data-close-cart],[data-toast],[data-scroll]");
    if (!t) {
      if (!e.target.closest(".allcats")) closeAllCats();
      if (!e.target.closest(".search")) hideResults();
      return;
    }
    const d = t.dataset;

    if (d.add) {
      const p = byId[d.add];
      const wasIn = cart[p.id] || 0;
      flyToCart(t.closest(".card,.best__item")?.querySelector(".thumb"), p);
      setQty(p.id, wasIn + 1);
      toast(`${p.name} added to cart`, "🛒");
    } else if (d.inc) setQty(d.inc, (cart[d.inc] || 0) + 1);
    else if (d.dec) setQty(d.dec, (cart[d.dec] || 0) - 1);
    else if (d.del) { const p = byId[d.del]; setQty(d.del, 0); toast(`${p.name} removed`, "🗑️"); }
    else if (d.wish) {
      const id = Number(d.wish);
      const on = !wish.has(id);
      on ? wish.add(id) : wish.delete(id);
      store.set("fc.wish", [...wish]);
      $$(`[data-wish="${id}"]`).forEach((b) => { b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      toast(on ? "Saved to your wishlist" : "Removed from wishlist", on ? "💚" : "🤍");
    } else if (d.chip) { explore.cat = d.chip; explore.limit = PAGE; renderExplore(); }
    else if (d.filter) {
      e.preventDefault();
      closeDrawers(); closeAllCats();
      goExplore(d.filter === "all" ? "all" : d.filter, "");
    } else if (d.close !== undefined || d.closeCart !== undefined) closeDrawers();
    else if (d.toast) { e.preventDefault(); toast(d.toast, "ℹ️"); }
    else if (d.scroll) {
      const row = document.getElementById(d.scroll);
      row.scrollBy({ left: Number(d.dir) * row.clientWidth * 0.8, behavior: "smooth" });
    }
  });

  overlay.addEventListener("click", closeDrawers);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawers(); closeAllCats(); hideResults(); } });
  $("#openCart").addEventListener("click", () => openDrawer($("#cartDrawer")));
  $("#openMenu").addEventListener("click", () => openDrawer($("#menuDrawer")));
  $("#checkoutBtn").addEventListener("click", () => {
    const lines = cartLines();
    if (!lines.length) return;
    toast(`Order placed for ${$("#citySelect").value}! Arriving in ~60 min`, "🎉");
    cart = {}; store.set("fc.cart", cart); syncCart();
    setTimeout(closeDrawers, 600);
  });

  /* All-categories dropdown */
  const allCats = $(".allcats");
  function closeAllCats() { allCats.classList.remove("is-open"); $("#allCatsBtn").setAttribute("aria-expanded", "false"); }
  $("#allCatsBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const open = !allCats.classList.contains("is-open");
    allCats.classList.toggle("is-open", open);
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  /* ---------- Search with live suggestions ---------- */
  const input = $("#searchInput");
  const results = $("#searchResults");
  let active = -1;
  function hideResults() { results.hidden = true; active = -1; }
  function showResults() {
    const q = input.value.trim();
    if (!q) return hideResults();
    const hits = PRODUCTS.filter((p) => matches(p, q)).slice(0, 6);
    results.innerHTML = hits.length
      ? hits.map((p, i) => `<div class="sr-item" data-sr="${p.id}" data-i="${i}">${thumb(p)}<div><b>${esc(p.name)}</b><small>${esc(p.unit)}</small></div><span class="sr-price">${rs(p.price)}</span></div>`).join("")
      : `<div class="sr-empty">No matches for “${esc(q)}”</div>`;
    results.hidden = false;
    active = -1;
  }
  input.addEventListener("input", showResults);
  input.addEventListener("focus", showResults);
  input.addEventListener("keydown", (e) => {
    const items = $$(".sr-item", results);
    if (!items.length || results.hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle("is-active", i === active));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      pickResult(items[active].dataset.sr);
    }
  });
  results.addEventListener("click", (e) => {
    const it = e.target.closest("[data-sr]");
    if (it) pickResult(it.dataset.sr);
  });
  function pickResult(id) {
    const p = byId[id];
    input.value = p.name;
    hideResults();
    goExplore("all", p.name);
    setTimeout(() => {
      const card = $(`#exploreGrid [data-pid="${id}"]`);
      card?.animate([{ boxShadow: "0 0 0 3px #3fae55" }, { boxShadow: "0 0 0 0 transparent" }], { duration: 1600 });
    }, 500);
  }
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    hideResults();
    goExplore("all", input.value.trim());
  });
  input.addEventListener("search", () => { if (!input.value && explore.q) { explore.q = ""; renderExplore(); } });

  $("#sortSelect").addEventListener("change", (e) => { explore.sort = e.target.value; explore.limit = PAGE; renderExplore(); });
  $("#loadMore").addEventListener("click", () => { explore.limit += PAGE; renderExplore(); });

  /* ---------- Hero slider ---------- */
  const slides = $$(".slide");
  const dots = $("#heroDots");
  let cur = 0, timer;
  dots.innerHTML = slides.map((_, i) => `<button aria-label="Go to slide ${i + 1}"></button>`).join("");
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, j) => { s.classList.toggle("is-active", j === cur); s.setAttribute("aria-hidden", j !== cur); });
    $$("button", dots).forEach((d, j) => d.classList.toggle("is-active", j === cur));
  }
  function auto() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6500); }
  $$("button", dots).forEach((d, i) => d.addEventListener("click", () => { go(i); auto(); }));
  $("#heroPrev").addEventListener("click", () => { go(cur - 1); auto(); });
  $("#heroNext").addEventListener("click", () => { go(cur + 1); auto(); });
  const hero = $(".hero");
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", auto);
  let sx = null;
  hero.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) { go(cur + (dx < 0 ? 1 : -1)); auto(); }
    sx = null;
  });
  go(0); auto();

  /* ---------- Deal countdown (resets at midnight) ---------- */
  function tick() {
    const now = new Date();
    const end = new Date(now); end.setHours(24, 0, 0, 0);
    let s = Math.max(0, Math.floor((end - now) / 1000));
    const pad = (n) => String(n).padStart(2, "0");
    $("#tH").textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $("#tM").textContent = pad(Math.floor(s / 60));
    $("#tS").textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Newsletter ---------- */
  $("#newsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget, email = $("#newsEmail");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      f.classList.remove("is-error"); void f.offsetWidth; f.classList.add("is-error");
      toast("Please enter a valid email address", "⚠️");
      return;
    }
    f.classList.remove("is-error");
    email.value = "";
    toast("Welcome to the Fresh Community! Check your inbox 🎁", "💌");
  });

  /* ---------- Header shadow, back-to-top, reveal ---------- */
  const header = $("#header"), toTop = $("#toTop");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", scrollY > 10);
    toTop.classList.toggle("is-on", scrollY > 700);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { threshold: 0.08 });
    $$("main > section:not(.hero)").forEach((s) => { s.classList.add("reveal"); io.observe(s); });
  }

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  renderCategories();
  renderRows();
  renderExplore();
  syncCart();
})();
