/*
 * Ayubhakti storefront — single-page app (no build step).
 * Views are rendered from window.AYU (js/data.js) into #app via hash routes.
 *
 * NOTE: login, cart and orders are stored in the visitor's browser
 * (localStorage) so the store works without a server. Before going live,
 * connect a real backend + payment gateway (see README.md).
 */
(() => {
  "use strict";
  const D = window.AYU;
  const S = D.site;
  const app = document.getElementById("app");

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const byId = (id) => D.products.find((p) => p.id === id);
  const bySlug = (slug) => D.products.find((p) => p.slug === slug);
  const ING = D.ingredients;
  const off = (p) => Math.round((1 - p.price / p.mrp) * 100);
  const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
  const sentences = (t) => (t.match(/[^.!?]+[.!?]+["”']?|[^.!?]+$/g) || [t]).map((s) => s.trim()).filter(Boolean);
  const spanify = (t) => sentences(t).map((s) => `<span class="s">${esc(s)}</span>`).join(" ");

  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };

  /* ---------------- icons ---------------- */
  const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    heart: sv('<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/>'),
    shield: sv('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
    scroll: sv('<path d="M8 4h10a2 2 0 0 1 2 2v2h-4"/><path d="M16 8v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h9"/><path d="M8 4a2 2 0 0 0-2 2v11"/><path d="M9.5 9h3.5M9.5 12.5h3.5"/>'),
    flask: sv('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>'),
    leaf: sv('<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 14 10"/>'),
    seal: sv('<path d="M12 2l2.4 2.1 3.1-.4.9 3 2.7 1.6-1 3 1 3-2.7 1.6-.9 3-3.1-.4L12 22l-2.4-2.1-3.1.4-.9-3L2.9 15.7l1-3-1-3 2.7-1.6.9-3 3.1.4z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
    truck: sv('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>'),
    lock: sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    ret: sv('<path d="M4 10h11a5 5 0 0 1 0 10H9"/><path d="m8 6-4 4 4 4"/>'),
    chev: sv('<path d="m6 9 6 6 6-6"/>'),
    vaidya: sv('<circle cx="12" cy="7" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M12 14v4M10 16h4"/>'),
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    lotus: '<svg viewBox="0 0 64 64" aria-hidden="true" fill="currentColor"><path d="M32 14c5 7 6 14 0 24-6-10-5-17 0-24z"/><path d="M18 24c8 2 13 7 14 14-8 0-13-5-14-14z" opacity=".8"/><path d="M46 24c-8 2-13 7-14 14 8 0 13-5 14-14z" opacity=".8"/><path d="M12 36c8-1 15 2 20 6-7 3-15 2-20-6z" opacity=".6"/><path d="M52 36c-8-1-15 2-20 6 7 3 15 2 20-6z" opacity=".6"/></svg>',
  };
  const ornament = () => `<div class="ornament">${ICON.lotus}</div>`;

  /* ---------------- generative art ---------------- */
  function mandala(stroke = "#b8892b") {
    let s = `<svg class="mandala" viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="${stroke}" stroke-width="1" transform="translate(200 200)">`;
    for (const r of [60, 96, 150, 190]) s += `<circle r="${r}" opacity=".45"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M0 -20 Q16 -40 0 -60 Q-16 -40 0 -20Z" transform="rotate(${i * 45})"/>`;
    for (let i = 0; i < 16; i++) s += `<path d="M0 -60 Q22 -100 0 -150 Q-22 -100 0 -60Z" transform="rotate(${i * 22.5})" opacity=".7"/>`;
    for (let i = 0; i < 24; i++) s += `<path d="M0 -150 Q12 -170 0 -190 Q-12 -170 0 -150Z" transform="rotate(${i * 15})" opacity=".55"/>`;
    for (let i = 0; i < 48; i++) s += `<circle cx="0" cy="-196" r="1.6" fill="${stroke}" transform="rotate(${i * 7.5})"/>`;
    return s + "</g></svg>";
  }

  let artN = 0;
  /* Draws a product pack (bottle / jar / dropper) in the product's colour. */
  function productArt(p, cls = "pa") {
    const n = ++artN, c = p.color;
    const shapes = {
      bottle: { body: [40, 54, 120, 176, 22], cap: `<rect x="70" y="14" width="60" height="32" rx="5" fill="url(#gd${n})"/><rect x="78" y="44" width="44" height="12" fill="${c}"/>`, label: [48, 92, 104, 104] },
      jar: { body: [24, 72, 152, 156, 28], cap: `<rect x="30" y="40" width="140" height="38" rx="9" fill="url(#gd${n})"/><path d="M36 52h128M36 64h128" stroke="#8a6420" stroke-width="1" opacity=".5"/>`, label: [40, 106, 120, 96] },
      dropper: { body: [54, 74, 92, 156, 20], cap: `<rect x="86" y="6" width="28" height="44" rx="14" fill="#2a1c10"/><rect x="76" y="46" width="48" height="30" rx="5" fill="url(#gd${n})"/>`, label: [60, 110, 80, 96] },
    };
    const sh = shapes[p.form] || shapes.bottle;
    const [bx, by, bw, bh, br] = sh.body;
    const [lx, ly, lw, lh] = sh.label;
    const fs = Math.min(17, (lw * 1.55) / [...p.sanskritName].length);
    return `<svg class="${cls}" viewBox="0 0 200 240" role="img" aria-label="${esc(p.name)} pack">
      <defs>
        <linearGradient id="gd${n}" x1="0" x2="1"><stop offset="0" stop-color="#8a6420"/><stop offset=".45" stop-color="#e8c26a"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
        <linearGradient id="sh${n}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
      </defs>
      <ellipse cx="100" cy="232" rx="${bw / 2}" ry="6" fill="#000" opacity=".15"/>
      ${sh.cap}
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${br}" fill="${c}"/>
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${br}" fill="url(#sh${n})"/>
      <rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="6" fill="#f6ead0" stroke="#b8892b" stroke-width="2"/>
      <rect x="${lx + 5}" y="${ly + 5}" width="${lw - 10}" height="${lh - 10}" rx="4" fill="none" stroke="#b8892b" stroke-width=".8" stroke-dasharray="3 2"/>
      <text x="100" y="${ly + 19}" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="${lw > 90 ? 9 : 7.5}" letter-spacing="2.4" fill="${c}" font-weight="700">AYUBHAKTI</text>
      <g transform="translate(100 ${ly + lh * 0.4}) scale(.55)" fill="${c}" opacity=".85"><path d="M0 -16c5 6 6 12 0 20-6-8-5-14 0-20z"/><path d="M-14 -6c8 1 12 5 14 10-8 0-12-4-14-10z"/><path d="M14 -6c-8 1-12 5-14 10 8 0 12-4 14-10z"/></g>
      <text x="100" y="${ly + lh * 0.7}" text-anchor="middle" font-family="Tiro Devanagari Sanskrit, serif" font-size="${fs.toFixed(1)}" fill="#2a1c10">${esc(p.sanskritName)}</text>
      <text x="100" y="${ly + lh - 11}" text-anchor="middle" font-family="Mulish, sans-serif" font-size="6.5" letter-spacing="1" fill="#7d6a52">${esc(p.size.toUpperCase())}</text>
    </svg>`;
  }
  const leafBadge = (id) => `<span class="ing-leaf" style="background:${ING[id].hue};color:#fbf3df">${ICON.leaf}</span>`;

  /* ---------------- state: cart, wishlist, auth, orders ---------------- */
  const Cart = {
    items: () => store.get("ayu_cart", []).filter((i) => byId(i.id)),
    save(items) { store.set("ayu_cart", items); refreshChrome(); },
    add(id, qty = 1) {
      const items = Cart.items();
      const it = items.find((i) => i.id === id);
      if (it) it.qty = Math.min(it.qty + qty, 20); else items.push({ id, qty });
      Cart.save(items);
    },
    set(id, qty) { Cart.save(Cart.items().map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0)); },
    remove(id) { Cart.save(Cart.items().filter((i) => i.id !== id)); },
    clear() { Cart.save([]); },
    count: () => Cart.items().reduce((n, i) => n + i.qty, 0),
  };

  const Wish = {
    all: () => store.get("ayu_wish", []),
    has: (id) => Wish.all().includes(id),
    toggle(id) {
      const w = Wish.all();
      const on = !w.includes(id);
      store.set("ayu_wish", on ? [...w, id] : w.filter((x) => x !== id));
      refreshChrome();
      return on;
    },
  };

  async function hashPw(pw, salt) {
    const data = new TextEncoder().encode(salt + ":" + pw);
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", data);
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    let h = 0;
    for (const b of data) h = (h * 31 + b) | 0;
    return "f" + h;
  }

  const Auth = {
    user() { const e = store.get("ayu_session", null); return e ? store.get("ayu_users", {})[e] || null : null; },
    async register(name, email, pw) {
      const users = store.get("ayu_users", {});
      if (users[email]) throw new Error("An account with this email already exists. Please sign in.");
      const salt = Math.random().toString(36).slice(2);
      users[email] = { name, email, salt, hash: await hashPw(pw, salt) };
      store.set("ayu_users", users);
      store.set("ayu_session", email);
    },
    async login(email, pw) {
      const u = store.get("ayu_users", {})[email];
      if (!u || u.hash !== (await hashPw(pw, u.salt))) throw new Error("Email or password is incorrect.");
      store.set("ayu_session", email);
    },
    logout() { store.set("ayu_session", null); },
  };

  const Orders = {
    all: () => store.get("ayu_orders", []),
    mine() { const u = Auth.user(); return u ? Orders.all().filter((o) => o.email === u.email).reverse() : []; },
    add(o) { store.set("ayu_orders", [...Orders.all(), o]); },
    get: (id) => Orders.all().find((o) => o.id === id),
  };

  function totals(items, { coupon = store.get("ayu_coupon", ""), ship = "standard", payment = "upi" } = {}) {
    const sub = items.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
    const mrp = items.reduce((s, i) => s + byId(i.id).mrp * i.qty, 0);
    const rate = D.coupons[coupon] || 0;
    const disc = Math.round(sub * rate);
    const after = sub - disc;
    const shipping = !items.length ? 0 : ship === "express" ? S.shipping.express : after >= S.freeShippingAbove ? 0 : S.shipping.standard;
    const cod = payment === "cod" ? S.codFee : 0;
    return { sub, mrp, disc, rate, coupon: rate ? coupon : "", shipping, cod, total: after + shipping + cod };
  }

  /* ---------------- UI chrome: badges, drawer, toasts ---------------- */
  function toast(msg, type = "") {
    const t = document.createElement("div");
    t.className = "toast " + type;
    t.textContent = msg;
    $("#toasts").appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }

  function refreshChrome() {
    const c = Cart.count(), w = Wish.all().length;
    $("#cartCount").textContent = c; $("#cartCount").dataset.n = c;
    $("#wishCount").textContent = w; $("#wishCount").dataset.n = w;
    renderDrawer();
  }

  function lineItem(i) {
    const p = byId(i.id);
    return `<div class="line-item">
      <a class="li-art" href="#/product/${p.slug}">${productArt(p, "")}</a>
      <div><h4><a href="#/product/${p.slug}">${esc(p.name)}</a></h4><small>${esc(p.size)}</small>
        <div class="qty sm"><button data-act="dec" data-id="${p.id}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-act="inc" data-id="${p.id}" aria-label="Increase">+</button></div>
      </div>
      <div class="li-right"><b>${inr(p.price * i.qty)}</b><button class="remove" data-act="remove" data-id="${p.id}">Remove</button></div>
    </div>`;
  }

  function freeShipBar(sub) {
    const left = S.freeShippingAbove - sub;
    const pct = Math.min(100, (sub / S.freeShippingAbove) * 100);
    return `<div class="free-ship">${left > 0 ? `Add <b>${inr(left)}</b> more for free shipping` : "🎉 You've unlocked <b>free shipping</b>"}<div class="bar"><i style="width:${pct}%"></i></div></div>`;
  }

  function renderDrawer() {
    const items = Cart.items();
    const t = totals(items);
    $("#drawerBody").innerHTML = items.length
      ? items.map(lineItem).join("")
      : `<div class="empty">${ICON.leaf}<p>Your cart is waiting to be filled with ancient goodness.</p><a class="btn btn-ghost btn-sm" href="#/shop" data-act="close-cart">Explore the collection</a></div>`;
    $("#drawerFoot").innerHTML = items.length
      ? `${freeShipBar(t.sub - t.disc)}
         <div class="sum-row"><span>Subtotal</span><b>${inr(t.sub)}</b></div>
         ${t.disc ? `<div class="sum-row"><span>Coupon ${esc(t.coupon)}</span><span class="green">−${inr(t.disc)}</span></div>` : ""}
         <a class="btn btn-primary btn-block" href="#/checkout" data-act="close-cart">Checkout · ${inr(t.sub - t.disc)}</a>
         <a class="btn btn-ghost btn-block" href="#/cart" data-act="close-cart">View cart</a>`
      : "";
  }
  const openCart = () => { $("#drawer").classList.add("show"); $("#overlay").classList.add("show"); };
  const closeCart = () => { $("#drawer").classList.remove("show"); $("#overlay").classList.remove("show"); };

  /* ---------------- narration (text-to-speech) ---------------- */
  const Narrator = {
    ok: "speechSynthesis" in window,
    rate: 1, els: [], i: 0, btn: null, on: false, token: 0,
    voice() {
      const vs = speechSynthesis.getVoices();
      return vs.find((v) => /en[-_]IN/i.test(v.lang)) || vs.find((v) => /en[-_]GB/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
    },
    toggle(btn) {
      if (!this.ok) return;
      if (this.btn === btn && this.on) return this.pause();
      if (this.btn === btn && this.els.length && this.i > 0) return this.play();
      const target = $(btn.dataset.target);
      if (!target) return;
      if (typer && target.contains(typer.el)) typer.finish();
      this.stop();
      this.els = $$(".s", target);
      this.i = 0;
      this.btn = btn;
      this.play();
    },
    play() { this.on = true; this.ui(); this.speak(); },
    speak() {
      const tok = ++this.token;
      this.els.forEach((e) => e.classList.remove("speaking"));
      if (this.i >= this.els.length) { this.on = false; this.i = 0; this.ui(); return; }
      const el = this.els[this.i];
      el.classList.add("speaking");
      const r = el.getBoundingClientRect();
      if (r.top < 90 || r.bottom > innerHeight - 20) el.scrollIntoView({ block: "center", behavior: "smooth" });
      const u = new SpeechSynthesisUtterance(el.textContent);
      const v = this.voice();
      if (v) u.voice = v;
      u.lang = v?.lang || "en-IN";
      u.rate = this.rate;
      u.onend = u.onerror = () => { if (tok !== this.token) return; this.i++; this.speak(); };
      speechSynthesis.speak(u);
    },
    pause() { this.token++; this.on = false; speechSynthesis.cancel(); this.ui(); },
    restartSentence() { if (this.on) { this.token++; speechSynthesis.cancel(); this.speak(); } },
    stop() {
      this.token++;
      this.on = false;
      if (this.ok) speechSynthesis.cancel();
      this.els.forEach((e) => e.classList.remove("speaking"));
      const b = this.btn;
      this.els = []; this.i = 0;
      this.ui(b);
      this.btn = null;
    },
    ui(b = this.btn) {
      if (!b) return;
      b.closest(".narrator")?.classList.toggle("on", this.on);
      b.classList.toggle("playing", this.on);
      b.querySelector(".ico").innerHTML = this.on ? ICON.pause : ICON.play;
      b.querySelector(".lbl").textContent = this.on ? "Pause" : this.i > 0 ? "Resume" : b.dataset.label;
    },
  };
  if (Narrator.ok) speechSynthesis.getVoices();

  function narratorControls(targetId, label = "Listen") {
    if (!Narrator.ok) return `<span class="no-tts">Audio narration isn't supported in this browser.</span>`;
    const rates = [0.85, 1, 1.15, 1.3].map((r) => `<option value="${r}" ${r === Narrator.rate ? "selected" : ""}>${r}×</option>`).join("");
    return `<div class="narrator">
      <button class="narr-btn" data-act="narrate" data-target="#${targetId}" data-label="${label}"><span class="ico">${ICON.play}</span><span class="lbl">${label}</span></button>
      <span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <select class="narr-rate" aria-label="Narration speed">${rates}</select>
      <button class="narr-stop" data-act="narr-stop">Stop</button>
    </div>`;
  }

  /* Types text into `el` sentence by sentence (sentences stay as .s spans for narration). */
  let typer = null;
  function typewrite(el, text) {
    const parts = sentences(text);
    el.innerHTML = parts.map(() => '<span class="s"></span>').join(" ") + '<span class="caret"></span>';
    const spans = $$(".s", el), caret = $(".caret", el);
    let i = 0, j = 0, timer, done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      spans.forEach((s, k) => (s.textContent = parts[k]));
      caret.remove();
    };
    const step = () => {
      if (done) return;
      if (i >= parts.length) return finish();
      j += 3;
      spans[i].textContent = parts[i].slice(0, j);
      spans[i].after(caret);
      if (j >= parts[i].length) { i++; j = 0; timer = setTimeout(step, 160); } else timer = setTimeout(step, 16);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish(); else timer = setTimeout(step, 350);
    return (typer = { el, finish });
  }

  /* ---------------- shared view pieces ---------------- */
  function card(p) {
    const o = off(p);
    return `<article class="card reveal">
      <button class="wish-btn ${Wish.has(p.id) ? "on" : ""}" data-act="wish" data-id="${p.id}" aria-label="Save ${esc(p.name)} to wishlist">${ICON.heart}</button>
      <a href="#/product/${p.slug}" class="card-art" aria-label="${esc(p.name)}">
        ${p.featured ? '<span class="card-tag">Bestseller</span>' : `<span class="card-tag">${esc(p.category)}</span>`}
        ${o > 0 ? `<span class="card-off">−${o}%</span>` : ""}
        ${productArt(p)}
      </a>
      <div class="card-body">
        <span class="card-sk">${esc(p.sanskritName)}</span>
        <h3><a href="#/product/${p.slug}">${esc(p.name)}</a></h3>
        <div class="stars">${stars(p.rating)}<small>${p.rating} (${p.reviews})</small></div>
        <p class="card-short">${esc(p.short)}</p>
        <div class="card-foot">
          <div class="price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s></div>
          <button class="btn btn-primary btn-sm" data-act="add" data-id="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
  }

  const HISTORY = [
    ["c. 1500–500 BCE", "The Vedic Seeds", "Hymns of the Rig Veda and Atharva Veda praise healing plants. Ayurveda is honoured as an Upaveda, a sacred limb of the Atharva Veda."],
    ["c. 6th c. BCE (traditional)", "Sushruta Samhita", "Sushruta, revered as the father of surgery, describes hundreds of procedures, instruments and medicinal plants."],
    ["c. 2nd c. BCE – 2nd c. CE", "Charaka Samhita", "The great treatise of internal medicine sets out the doshas, diagnosis, Rasayana and hundreds of herbal remedies."],
    ["Ancient universities", "Takshashila & Nalanda", "Scholars travelled from across Asia to study Ayurveda. Jivaka, physician to the Buddha, trained at Takshashila."],
    ["7th c. CE", "Ashtanga Hridaya", "Vagbhata unites the wisdom of Charaka and Sushruta in elegant verse, still memorised by students today."],
    ["16th c. CE", "Bhavaprakasha", "Bhavamishra records new herbs and refines the classical Materia Medica, the Nighantu."],
    ["2014 CE", "Ministry of AYUSH", "India establishes a ministry for traditional medicine, setting standards for licensing and quality."],
    ["Today", "Ayubhakti", "We carry this unbroken lineage forward: classical formulas, honest sourcing, and every batch tested."],
  ];
  const timeline = (cls = "") => `<div class="timeline ${cls}">${HISTORY.map(([era, t, d]) => `<div class="tl-item reveal"><span class="tl-era">${era}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;

  function verifyBox(code = "") {
    const hints = Object.keys(D.batches).slice(0, 4).map((c) => `<code data-act="fill-batch" data-code="${c}">${c}</code>`).join(" ");
    return `<div class="verify-box">
      <h3>${ICON.seal.replace("<svg", '<svg style="width:28px;display:inline;vertical-align:-6px;color:var(--ok)"')} Verify your bottle</h3>
      <p>Every Ayubhakti pack carries a batch code. Enter it to see the full laboratory certificate for the exact jar in your hands: heavy metals, microbial purity, herb origins and the vaidya who approved it.</p>
      <form class="verify-form" data-form="verify"><input name="code" placeholder="e.g. AYB-TRI-2609" value="${esc(code)}" aria-label="Batch code" required><button class="btn btn-primary">Verify batch</button></form>
      <p class="hint">Try a demo code: ${hints}</p>
      <div id="coa"></div>
    </div>`;
  }

  function coaHtml(code, b) {
    if (!b) return `<div class="coa-fail"><b>We couldn't find batch “${esc(code)}”.</b><br>Please check the code printed near the expiry date. If it still doesn't match, the product may not be genuine. Write to ${esc(S.email)} and we'll investigate.</div>`;
    const p = byId(b.productId);
    return `<div class="coa">
      <div class="coa-head">${ICON.seal}<div><b>Genuine Ayubhakti product · All tests passed</b><br><span>${esc(p.name)} · Batch ${esc(code)}</span></div></div>
      <div class="coa-meta">
        <div><span>Manufactured</span>${esc(b.manufactured)}</div>
        <div><span>Best before</span>${esc(b.expiry)}</div>
        <div><span>Tested by</span>${esc(b.lab)}</div>
        <div><span>Approved by</span>${esc(b.approvedBy)}</div>
        <div style="grid-column:1/-1"><span>Herb origins</span>${b.harvest.map(esc).join(" · ")}</div>
      </div>
      <table class="tbl"><thead><tr><th>Test</th><th>Permissible limit</th><th>Result</th><th></th></tr></thead>
      <tbody>${b.results.map(([t, l, r]) => `<tr><td>${t}</td><td>${l}</td><td>${r}</td><td class="pass">✓ Pass</td></tr>`).join("")}</tbody></table>
    </div>`;
  }

  function summaryRows(t, withTotal = true) {
    return `<div class="sum-row"><span>MRP total</span><span><s>${inr(t.mrp)}</s></span></div>
      <div class="sum-row"><span>Subtotal</span><b>${inr(t.sub)}</b></div>
      ${t.disc ? `<div class="sum-row"><span>Coupon ${esc(t.coupon)} (${t.rate * 100}%)</span><span class="green">−${inr(t.disc)}</span></div>` : ""}
      <div class="sum-row"><span>Shipping</span><span>${t.shipping ? inr(t.shipping) : '<span class="green">Free</span>'}</span></div>
      ${t.cod ? `<div class="sum-row"><span>Cash on delivery fee</span><span>${inr(t.cod)}</span></div>` : ""}
      ${withTotal ? `<div class="sum-row total"><span>Total</span><span>${inr(t.total)}</span></div>` : ""}
      <div class="sum-row"><span></span><span class="green">You save ${inr(t.mrp - t.total + t.shipping + t.cod)}</span></div>`;
  }

  /* ---------------- views ---------------- */
  function viewHome() {
    const featured = D.products.filter((p) => p.featured);
    const hero = byId("p4") || D.products[0];
    const spotlight = ["ashwagandha", "amalaki", "brahmi", "haritaki", "guduchi", "shilajit"].filter((k) => ING[k]);
    return {
      title: "Classical Ayurveda",
      html: `
      <section class="hero"><div class="container hero-grid">
        <div>
          <span class="eyebrow">Classical Ayurveda · Since the Samhitas</span>
          <h1>Ancient wisdom, <em>faithfully</em> preserved.</h1>
          <p class="lead">Ayubhakti formulas are made exactly as the great physicians Charaka, Sushruta and Vagbhata recorded them: pure herbs, honest sourcing and every single batch tested, so you never have to wonder what is inside.</p>
          <div class="hero-cta"><a class="btn btn-primary" href="#/shop">Shop the collection</a><a class="btn btn-ghost" href="#/verify">${ICON.seal.replace("<svg", '<svg style="width:18px"')} Verify a batch</a></div>
          <div class="hero-stats">
            <div><b>${D.products.length}</b><span>Classical formulas</span></div>
            <div><b>${Object.keys(ING).length}</b><span>Heritage herbs</span></div>
            <div><b>100%</b><span>Batches lab-tested</span></div>
            <div><b>2,000+</b><span>Years of tradition</span></div>
          </div>
        </div>
        <div class="hero-art"><span class="hero-sanskrit">आयु</span>${mandala()}<a href="#/product/${hero.slug}" class="hero-product" aria-label="${esc(hero.name)}">${productArt(hero, "")}</a></div>
      </div></section>

      <section class="trust-strip"><div class="container">
        <div class="trust-item">${ICON.scroll}<div><b>Classical texts</b>Every formula has a reference</div></div>
        <div class="trust-item">${ICON.flask}<div><b>Lab-tested batches</b>Verify any bottle online</div></div>
        <div class="trust-item">${ICON.vaidya}<div><b>Vaidya approved</b>Signed off by physicians</div></div>
        <div class="trust-item">${ICON.leaf}<div><b>Ethically sourced</b>Herbs traced to origin</div></div>
      </div></section>

      <section class="section"><div class="container">
        <div class="section-head"><span class="eyebrow">The Collection</span><h2>From the ancient pharmacopoeia</h2>${ornament()}<p>Each remedy is chosen from the classical texts and prepared in the traditional way, with a story thousands of years in the making.</p></div>
        <div class="grid">${featured.map(card).join("")}</div>
        <p style="text-align:center;margin-top:40px"><a class="btn btn-ghost" href="#/shop">View all ${D.products.length} remedies</a></p>
      </div></section>

      <section class="section dark"><div class="container">
        <div class="section-head"><span class="eyebrow">The Ayubhakti Promise</span><h2>Why families trust what is inside</h2><p>Authenticity is not a claim we make. It is something you can check for yourself.</p></div>
        <div class="pillars">
          <div class="pillar reveal"><div class="num">१</div><h3>Rooted in the Samhitas</h3><p>Every product names the classical text and chapter it comes from. No invented "proprietary blends".</p></div>
          <div class="pillar reveal"><div class="num">२</div><h3>Tested, batch by batch</h3><p>Heavy metals, microbes and aflatoxins are tested for each batch, and the certificate is public.</p></div>
          <div class="pillar reveal"><div class="num">३</div><h3>Traced to the soil</h3><p>We tell you where every herb grew, from Neemuch Ashwagandha to Himalayan Shilajit.</p></div>
          <div class="pillar reveal"><div class="num">४</div><h3>Approved by vaidyas</h3><p>Qualified Ayurvedic physicians oversee every formula and sign off each batch before release.</p></div>
        </div>
      </div></section>

      <section class="section"><div class="container">
        <div class="section-head"><span class="eyebrow">Our Lineage</span><h2>Thousands of years, one unbroken thread</h2>${ornament()}<p>From the hymns of the Vedas to your doorstep: the journey of Ayurveda.</p></div>
        ${timeline()}
        <p style="text-align:center"><a class="link" href="#/heritage">Explore our full heritage →</a></p>
      </div></section>

      <section class="section dark"><div class="container">
        <div class="section-head"><span class="eyebrow">Radical Transparency</span><h2>Don't take our word for it</h2></div>
        ${verifyBox()}
      </div></section>

      <section class="section"><div class="container">
        <div class="section-head"><span class="eyebrow">The Herbs</span><h2>Meet the ancient healers</h2>${ornament()}<p>Every herb we use carries centuries of history. Read their stories or listen to them told aloud.</p></div>
        <div class="ing-grid">${spotlight.map((k) => `<a class="ing-tile reveal" href="#/ingredient/${k}">${leafBadge(k)}<span class="deva">${ING[k].sanskrit}</span><h3>${ING[k].name}</h3><small>${ING[k].latin}</small></a>`).join("")}</div>
        <p style="text-align:center;margin-top:36px"><a class="btn btn-ghost" href="#/ingredients">Open the herb library</a></p>
      </div></section>

      <section class="section" style="padding-top:0"><div class="container">
        <div class="section-head"><span class="eyebrow">Voices</span><h2>Words from our family</h2><p style="font-size:.8rem">(Sample reviews for the demo store)</p></div>
        <div class="quotes">
          <div class="quote reveal"><p>Being able to check the lab report for my exact jar of Shilajit is what made me switch. No other brand shows this.</p><b>Rohan M.</b><small>Pune · Verified buyer</small></div>
          <div class="quote reveal"><p>The Chyawanprash tastes just like the one my grandmother made. You can tell it's cooked slowly, the traditional way.</p><b>Lakshmi I.</b><small>Chennai · Verified buyer</small></div>
          <div class="quote reveal"><p>I love listening to the history of each herb before I buy. It feels like learning from a vaidya.</p><b>Aditi S.</b><small>Delhi · Verified buyer</small></div>
        </div>
      </div></section>`,
    };
  }

  function viewShop(q) {
    const st = { cat: q.get("cat") || "", concern: q.get("concern") || "", sort: q.get("sort") || "featured", q: q.get("q") || "" };
    const list = () => {
      const term = st.q.toLowerCase();
      let ps = D.products.filter((p) =>
        (!st.cat || p.category === st.cat) &&
        (!st.concern || p.concerns.includes(st.concern)) &&
        (!term || [p.name, p.sanskritName, p.short, p.category, ...p.concerns, ...p.ingredients.map(([id]) => ING[id].name)].join(" ").toLowerCase().includes(term)));
      if (st.sort === "low") ps.sort((a, b) => a.price - b.price);
      else if (st.sort === "high") ps.sort((a, b) => b.price - a.price);
      else if (st.sort === "rating") ps.sort((a, b) => b.rating - a.rating);
      else ps.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      return ps;
    };
    const draw = () => {
      const ps = list();
      $("#shopGrid").innerHTML = ps.length ? ps.map(card).join("") : `<div class="empty" style="grid-column:1/-1">${ICON.leaf}<p>No remedies match. Try another filter.</p></div>`;
      $("#shopCount").textContent = `${ps.length} remed${ps.length === 1 ? "y" : "ies"}${st.q ? ` for “${st.q}”` : ""}`;
      $$("[data-cat]").forEach((c) => c.classList.toggle("on", c.dataset.cat === st.cat));
      const qs = new URLSearchParams(Object.entries(st).filter(([k, v]) => v && !(k === "sort" && v === "featured"))).toString();
      history.replaceState(null, "", "#/shop" + (qs ? "?" + qs : ""));
      observeReveal();
    };
    return {
      title: "Shop",
      html: `<section class="page-head container"><span class="eyebrow">The Apothecary</span><h1>All remedies</h1><p>Classical formulas for every season of life, each one traceable to its text and its soil.</p></section>
      <section class="container" style="padding-bottom:80px">
        <div class="shop-bar">
          <div class="chips"><button class="chip" data-cat="">All</button>${D.categories.map((c) => `<button class="chip" data-cat="${c}">${c}</button>`).join("")}</div>
          <div class="shop-tools">
            <select class="input" id="fConcern" aria-label="Filter by concern"><option value="">All concerns</option>${D.concerns.map((c) => `<option ${c === st.concern ? "selected" : ""}>${c}</option>`).join("")}</select>
            <select class="input" id="fSort" aria-label="Sort"><option value="featured">Featured</option><option value="rating" ${st.sort === "rating" ? "selected" : ""}>Top rated</option><option value="low" ${st.sort === "low" ? "selected" : ""}>Price: low to high</option><option value="high" ${st.sort === "high" ? "selected" : ""}>Price: high to low</option></select>
          </div>
        </div>
        <p id="shopCount" style="color:var(--muted);font-size:.9rem"></p>
        <div class="grid" id="shopGrid"></div>
      </section>`,
      mount() {
        draw();
        $$("[data-cat]").forEach((c) => c.addEventListener("click", () => { st.cat = c.dataset.cat; draw(); }));
        $("#fConcern").addEventListener("change", (e) => { st.concern = e.target.value; draw(); });
        $("#fSort").addEventListener("change", (e) => { st.sort = e.target.value; draw(); });
      },
    };
  }

  function ingredientBlock(id, amount, open, idx) {
    const g = ING[id];
    const hid = `hist-${id}-${idx}`;
    return `<div class="ing ${open ? "open" : ""}">
      <button class="ing-head" data-act="toggle-ing" aria-expanded="${open}">
        ${leafBadge(id)}
        <div><h3>${g.name}<span class="deva">${g.sanskrit}</span></h3><small>${g.latin} · ${g.part}</small></div>
        ${amount ? `<span class="ing-amt">${esc(amount)}</span>` : ""}
        <span class="ing-chev">${ICON.chev}</span>
      </button>
      <div class="ing-body">
        ${narratorControls(hid, "Listen to its history")}
        <div class="props">
          <div class="prop"><span>Rasa · Taste</span><b>${g.rasa}</b></div>
          <div class="prop"><span>Virya · Potency</span><b>${g.virya}</b></div>
          <div class="prop"><span>Vipaka</span><b>${g.vipaka}</b></div>
          <div class="prop"><span>Dosha</span><b>${g.dosha}</b></div>
        </div>
        <div class="hist" id="${hid}">${g.history.map((p) => `<p>${spanify(p)}</p>`).join("")}</div>
        <ul class="mini-tl">${g.timeline.map(([e, t]) => `<li><b>${e}</b>${t}</li>`).join("")}</ul>
        <p style="margin-top:14px;font-size:.88rem"><b>Sourced from:</b> ${g.region} · <a class="link" href="#/ingredient/${id}">Full herb profile</a></p>
      </div>
    </div>`;
  }

  function viewProduct(slug) {
    const p = bySlug(slug);
    if (!p) return viewNotFound();
    const o = off(p);
    const related = D.products.filter((x) => x.id !== p.id && x.concerns.some((c) => p.concerns.includes(c))).concat(D.products.filter((x) => x.id !== p.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
    const regions = p.ingredients.slice(0, 2).map(([id]) => ING[id].region).join(" & ");
    return {
      title: p.name,
      html: `<section class="container">
        <div class="pd">
          <div class="pd-art">${mandala()}${productArt(p)}</div>
          <div>
            <div class="crumbs"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / <a href="#/shop?cat=${p.category}">${p.category}</a></div>
            <div class="pd-sk">${esc(p.sanskritName)}</div>
            <h1>${esc(p.name)}</h1>
            <div class="stars">${stars(p.rating)}<small>${p.rating} · ${p.reviews} reviews</small></div>
            <div class="pd-price"><b>${inr(p.price)}</b><s>MRP ${inr(p.mrp)}</s>${o > 0 ? `<span class="save">Save ${o}%</span>` : ""}</div>
            <p style="color:var(--ink-soft);font-size:1.05rem">${esc(p.short)}</p>
            <div class="pd-meta"><span class="pill">${esc(p.size)}</span>${p.concerns.map((c) => `<span class="pill">${c}</span>`).join("")}<span class="pill">Batch ${p.batch}</span></div>
            <div class="pd-buy">
              <div class="qty"><button data-act="pd-dec" aria-label="Decrease">−</button><span id="pdQty">1</span><button data-act="pd-inc" aria-label="Increase">+</button></div>
              <button class="btn btn-primary" data-act="add" data-id="${p.id}" data-pd="1">Add to cart</button>
              <button class="btn btn-gold" data-act="buy" data-id="${p.id}">Buy now</button>
              <button class="icon-btn wish-btn ${Wish.has(p.id) ? "on" : ""}" style="position:static" data-act="wish" data-id="${p.id}" aria-label="Save to wishlist">${ICON.heart}</button>
            </div>
            ${p.stock < 25 ? `<p class="stock-low">Only ${p.stock} left in this batch</p>` : ""}
            <div class="pd-assure">
              <div>${ICON.seal}<span>Lab-certified batch</span></div>
              <div>${ICON.scroll}<span>Classical formula</span></div>
              <div>${ICON.truck}<span>Free shipping over ${inr(S.freeShippingAbove)}</span></div>
              <div>${ICON.ret}<span>Easy 7-day returns</span></div>
            </div>
            <article class="manuscript" data-act="finish-typing">
              <div class="ms-title"><h2>The story</h2>${narratorControls("story", "Listen")}</div>
              <div class="ms-text" id="story" aria-live="off"></div>
            </article>
          </div>
        </div>

        <div class="pd-sections">
          <div>
            <div class="section-head" style="margin-bottom:30px"><span class="eyebrow">Inside this formulation</span><h2>The herbs & their history</h2><p>Open any herb to read its story through the ages, or press play to hear it.</p></div>
            <div class="ing-list">${p.ingredients.map(([id, amt], i) => ingredientBlock(id, amt, i === 0, i)).join("")}</div>
          </div>

          <div class="two-col">
            <div class="panel"><h3>${ICON.scroll} Classical reference</h3><p class="scroll-ref">${esc(p.classical.ref)}</p><p>${esc(p.classical.note)}</p></div>
            <div class="panel"><h3>${ICON.leaf} How to use</h3><p>${esc(p.howToUse)}</p>
              <div class="pd-meta" style="margin:0"><span class="pill">No synthetic colours</span><span class="pill">No artificial preservatives</span><span class="pill">No hidden fillers</span><span class="pill">100% vegetarian</span></div>
            </div>
          </div>

          <div>
            <div class="section-head" style="margin-bottom:30px"><span class="eyebrow">Seed to shelf</span><h2>The journey of this batch</h2></div>
            <div class="journey">
              <div><b>Sourced</b>${esc(regions)}</div>
              <div><b>Hand-cleaned</b>Sorted & shade-dried by hand</div>
              <div><b>Classically prepared</b>${esc(p.classical.ref.split("·")[0])}</div>
              <div><b>Lab-tested</b>Metals, microbes & aflatoxins</div>
              <div><b>Vaidya-sealed</b>Approved & sealed for you</div>
            </div>
            <p style="text-align:center;margin-top:24px"><a class="btn btn-ghost" href="#/verify?code=${p.batch}">${ICON.seal.replace("<svg", '<svg style="width:18px"')} View lab certificate for batch ${p.batch}</a></p>
          </div>

          <div>
            <div class="section-head" style="margin-bottom:30px"><span class="eyebrow">Complete the ritual</span><h2>You may also like</h2></div>
            <div class="grid">${related.map(card).join("")}</div>
          </div>
          <p class="disclaimer">These statements are based on classical Ayurvedic texts and tradition. This product is not intended to diagnose, treat, cure or prevent any disease. Consult a qualified physician before use, especially if you are pregnant, nursing or taking medication.</p>
        </div>
      </section>`,
      mount() { typewrite($("#story"), p.story); },
    };
  }

  function viewIngredients() {
    const ids = Object.keys(ING);
    return {
      title: "Herb library",
      html: `<section class="page-head container"><span class="eyebrow">The Nighantu</span><h1>The herb library</h1><p>In the classical tradition, a Nighantu is a lexicon of medicinal plants. Here is ours: every herb we use, with its Sanskrit name, properties and history.</p></section>
      <section class="container" style="padding-bottom:90px"><div class="ing-grid">${ids.map((k) => `<a class="ing-tile reveal" href="#/ingredient/${k}">${leafBadge(k)}<span class="deva">${ING[k].sanskrit}</span><h3>${ING[k].name}</h3><small>${ING[k].latin}</small></a>`).join("")}</div></section>`,
    };
  }

  function viewIngredient(id) {
    const g = ING[id];
    if (!g) return viewNotFound();
    const found = D.products.filter((p) => p.ingredients.some(([i]) => i === id));
    return {
      title: g.name,
      html: `<section class="page-head container"><div class="crumbs"><a href="#/">Home</a> / <a href="#/ingredients">Herb library</a></div>
        <div style="display:flex;justify-content:center;margin-bottom:12px">${leafBadge(id).replace('class="ing-leaf"', 'class="ing-leaf" style="width:80px;height:80px;background:' + g.hue + ';color:#fbf3df"')}</div>
        <div class="deva" style="font-size:2.4rem;color:var(--gold)">${g.sanskrit}</div><h1>${g.name}</h1><p style="font-family:var(--serif);font-style:italic;font-size:1.3rem">${g.latin} · ${g.part}</p></section>
      <section class="container" style="max-width:860px;padding-bottom:90px">
        <div class="props">
          <div class="prop"><span>Rasa · Taste</span><b>${g.rasa}</b></div><div class="prop"><span>Guna · Quality</span><b>${g.guna}</b></div>
          <div class="prop"><span>Virya · Potency</span><b>${g.virya}</b></div><div class="prop"><span>Vipaka</span><b>${g.vipaka}</b></div>
        </div>
        <article class="manuscript">
          <div class="ms-title"><h2>Through the ages</h2>${narratorControls("ingHist", "Listen")}</div>
          <div class="hist" id="ingHist">${g.history.map((p) => `<p>${spanify(p)}</p>`).join("")}</div>
        </article>
        <div class="two-col" style="margin-top:30px">
          <div class="panel"><h3>${ICON.scroll} Timeline</h3><ul class="mini-tl">${g.timeline.map(([e, t]) => `<li><b>${e}</b>${t}</li>`).join("")}</ul></div>
          <div class="panel"><h3>${ICON.leaf} Traditional uses</h3><div class="pd-meta">${g.uses.map((u) => `<span class="pill">${u}</span>`).join("")}</div><p><b>Dosha:</b> ${g.dosha}<br><b>Our source:</b> ${g.region}</p></div>
        </div>
        ${found.length ? `<div class="section-head" style="margin:60px auto 30px"><span class="eyebrow">Found in</span><h2>Remedies with ${g.name}</h2></div><div class="grid">${found.map(card).join("")}</div>` : ""}
      </section>`,
    };
  }

  function viewHeritage() {
    const branches = [
      ["काय चिकित्सा", "Kaya Chikitsa", "Internal medicine: the healing of the whole body."],
      ["कौमारभृत्य", "Kaumarabhritya", "Care of mothers, infants and children."],
      ["शल्य तन्त्र", "Shalya Tantra", "Surgery, pioneered by Sushruta."],
      ["शालाक्य तन्त्र", "Shalakya Tantra", "Treatment of the eyes, ears, nose and throat."],
      ["भूत विद्या", "Bhuta Vidya", "Healing of the mind and its disturbances."],
      ["अगद तन्त्र", "Agada Tantra", "Toxicology: the science of antidotes."],
      ["रसायन", "Rasayana", "Rejuvenation, longevity and vitality."],
      ["वाजीकरण", "Vajikarana", "Strength, fertility and reproductive health."],
    ];
    return {
      title: "Our heritage",
      html: `<section class="page-head container"><span class="eyebrow">आयुर्वेद · The Science of Life</span><h1>Our heritage</h1><p>Ayurveda, from <i>ayus</i> (life) and <i>veda</i> (knowledge), is one of the world's oldest living systems of medicine. Ayubhakti, "devotion to life", exists to keep its wisdom pure.</p>${ornament()}</section>
      <section class="section" style="padding-top:20px"><div class="container">${timeline()}</div></section>
      <section class="section dark"><div class="container">
        <div class="section-head"><span class="eyebrow">Tridosha</span><h2>The three forces of life</h2><p>Ayurveda teaches that health is the balance of three doshas, formed from the five great elements.</p></div>
        <div class="doshas">
          <div class="dosha reveal"><div class="deva">वात</div><h3>Vata</h3><p>Air & ether. The force of movement: breath, circulation and the nervous system.</p></div>
          <div class="dosha reveal"><div class="deva">पित्त</div><h3>Pitta</h3><p>Fire & water. The force of transformation: digestion, metabolism and intellect.</p></div>
          <div class="dosha reveal"><div class="deva">कफ</div><h3>Kapha</h3><p>Water & earth. The force of structure: strength, immunity and stability.</p></div>
        </div>
      </div></section>
      <section class="section"><div class="container">
        <div class="section-head"><span class="eyebrow">Ashtanga Ayurveda</span><h2>The eight branches</h2>${ornament()}<p>The classical texts divide Ayurveda into eight specialities, a complete medical system long before modern hospitals.</p></div>
        <div class="branches">${branches.map(([d, n, t]) => `<div class="branch reveal"><span class="deva">${d}</span><h4>${n}</h4><p>${t}</p></div>`).join("")}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container">
        <div class="section-head"><span class="eyebrow">The Vaidya Council</span><h2>The physicians behind every batch</h2><p style="font-size:.8rem">(Demo profiles — replace with your real team)</p></div>
        <div class="vaidyas">${D.vaidyas.map((v) => `<div class="vaidya reveal"><div class="avatar">${v.name.replace(/^(Vaidya|Dr\.)\s+/, "").split(" ").map((w) => w[0]).join("")}</div><h3>${esc(v.name)}</h3><b>${esc(v.role)}</b><small>${esc(v.creds)} · ${v.years} years</small></div>`).join("")}</div>
      </div></section>`,
    };
  }

  function viewVerify(q) {
    const code = (q.get("code") || "").toUpperCase();
    return {
      title: "Verify a batch",
      html: `<section class="page-head container"><span class="eyebrow">Authenticity check</span><h1>Verify your batch</h1><p>Counterfeit Ayurvedic products are a real problem. Our answer is complete transparency: every batch we make has a public laboratory certificate.</p></section>
      <section class="container" style="padding-bottom:90px">${verifyBox(code)}</section>`,
      mount() { if (code) $("#coa").innerHTML = coaHtml(code, D.batches[code]); },
    };
  }

  function viewCart() {
    const items = Cart.items();
    const t = totals(items);
    if (!items.length) return { title: "Cart", html: `<section class="container"><div class="empty" style="padding:120px 20px">${ICON.leaf}<h2>Your cart is empty</h2><p>Discover remedies prepared the way the ancient physicians intended.</p><a class="btn btn-primary" href="#/shop">Shop the collection</a></div></section>` };
    return {
      title: "Cart",
      html: `<section class="page-head container"><h1>Your cart</h1></section>
      <section class="container cols">
        <div class="panel">${items.map(lineItem).join("")}</div>
        <aside class="panel summary"><h3>Order summary</h3>
          ${freeShipBar(t.sub - t.disc)}
          <form class="coupon" data-form="coupon"><input class="input" name="code" placeholder="Coupon code" value="${esc(t.coupon)}" aria-label="Coupon code"><button class="btn btn-ghost btn-sm">Apply</button></form>
          <p class="hint">Try <b>AYU10</b> for 10% off your first order.</p>
          ${summaryRows(t)}
          <a class="btn btn-primary btn-block" style="margin-top:16px" href="#/checkout">Proceed to checkout</a>
          <div class="secure-note">${ICON.lock}<span>Secure checkout · Cash on delivery available</span></div>
        </aside>
      </section>`,
    };
  }

  function viewCheckout() {
    const u = Auth.user();
    if (!u) return { redirect: "#/login?next=" + encodeURIComponent("/checkout") };
    const items = Cart.items();
    if (!items.length) return { redirect: "#/cart" };
    const last = Orders.mine()[0]?.address || {};
    const v = (k, d = "") => esc(last[k] ?? d);
    const sumHtml = (opts) => {
      const t = totals(items, opts);
      return `${items.map((i) => { const p = byId(i.id); return `<div class="sum-row"><span>${esc(p.name)} × ${i.qty}</span><span>${inr(p.price * i.qty)}</span></div>`; }).join("")}<hr style="border:0;border-top:1px solid var(--line)">${summaryRows(t)}`;
    };
    return {
      title: "Checkout",
      html: `<section class="page-head container" style="padding-bottom:10px"><h1>Checkout</h1></section>
      <div class="steps container"><div data-n="1" class="on">Cart</div><div data-n="2" class="on">Details</div><div data-n="3">Confirmed</div></div>
      <form class="container cols" data-form="checkout" novalidate>
        <div>
          <div class="panel">
            <h3>Delivery address</h3>
            <div class="form-row"><div class="field"><label for="c-name">Full name</label><input id="c-name" name="name" required value="${v("name", u.name)}" autocomplete="name"></div>
            <div class="field"><label for="c-phone">Mobile number</label><input id="c-phone" name="phone" required inputmode="tel" pattern="[0-9+ ]{10,14}" value="${v("phone")}" autocomplete="tel"></div></div>
            <div class="field"><label for="c-line">House no., street, area</label><input id="c-line" name="line" required value="${v("line")}" autocomplete="street-address"></div>
            <div class="form-row"><div class="field"><label for="c-city">City</label><input id="c-city" name="city" required value="${v("city")}" autocomplete="address-level2"></div>
            <div class="field"><label for="c-state">State</label><input id="c-state" name="state" required value="${v("state")}" autocomplete="address-level1"></div></div>
            <div class="form-row"><div class="field"><label for="c-pin">PIN code</label><input id="c-pin" name="pin" required inputmode="numeric" pattern="[0-9]{6}" maxlength="6" value="${v("pin")}" autocomplete="postal-code"></div>
            <div class="field"><label>Email</label><input value="${esc(u.email)}" disabled></div></div>
          </div>
          <div class="panel" style="margin-top:20px">
            <h3>Delivery speed</h3>
            <label class="radio-card"><input type="radio" name="ship" value="standard" checked><span><b>Standard delivery</b><small>4–6 working days</small></span><span class="rc-price">${S.shipping.standard} / Free over ${inr(S.freeShippingAbove)}</span></label>
            <label class="radio-card"><input type="radio" name="ship" value="express"><span><b>Express delivery</b><small>1–2 working days</small></span><span class="rc-price">${inr(S.shipping.express)}</span></label>
          </div>
          <div class="panel" style="margin-top:20px">
            <h3>Payment</h3>
            <label class="radio-card"><input type="radio" name="payment" value="upi" checked><span><b>UPI</b><small>Google Pay, PhonePe, Paytm, BHIM</small></span></label>
            <label class="radio-card"><input type="radio" name="payment" value="card"><span><b>Card / Net banking</b><small>Visa, Mastercard, RuPay & all major banks</small></span></label>
            <label class="radio-card"><input type="radio" name="payment" value="cod"><span><b>Cash on delivery</b><small>Pay when your order arrives</small></span><span class="rc-price">+${inr(S.codFee)}</span></label>
            <div class="secure-note">${ICON.lock}<span>Demo mode: no payment is taken. At launch, payments are handled securely by your payment gateway (e.g. Razorpay); card details never touch this site.</span></div>
          </div>
        </div>
        <aside class="panel summary"><h3>Your order</h3><div id="ckSum">${sumHtml({})}</div>
          <p class="form-error" id="ckErr"></p>
          <button class="btn btn-primary btn-block">Place order</button>
          <div class="secure-note">${ICON.shield}<span>Every item ships with its batch certificate code.</span></div>
        </aside>
      </form>`,
      mount() {
        const f = $('[data-form="checkout"]');
        f.addEventListener("change", () => { $("#ckSum").innerHTML = sumHtml({ ship: f.ship.value, payment: f.payment.value }); });
      },
    };
  }

  function authView(mode, q) {
    const next = q.get("next") || "/account";
    if (Auth.user()) return { redirect: "#" + next };
    const reg = mode === "register";
    return {
      title: reg ? "Create account" : "Sign in",
      html: `<section class="container auth-wrap"><div class="auth-card">
        ${ornament()}
        <h1>${reg ? "Join the family" : "Welcome back"}</h1>
        <p class="auth-sub">${reg ? "Create your Ayubhakti account to track orders and save favourites." : "Sign in to continue your journey."}</p>
        <form data-form="${mode}" data-next="${esc(next)}" novalidate>
          ${reg ? '<div class="field"><label for="a-name">Full name</label><input id="a-name" name="name" required autocomplete="name"></div>' : ""}
          <div class="field"><label for="a-email">Email</label><input id="a-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field"><label for="a-pw">Password</label><input id="a-pw" name="pw" type="password" required minlength="6" autocomplete="${reg ? "new-password" : "current-password"}"></div>
          ${reg ? '<div class="field"><label for="a-pw2">Confirm password</label><input id="a-pw2" name="pw2" type="password" required autocomplete="new-password"></div>' : ""}
          <p class="form-error" id="authErr"></p>
          <button class="btn btn-primary btn-block">${reg ? "Create account" : "Sign in"}</button>
        </form>
        <p class="auth-alt">${reg ? `Already have an account? <a class="link" href="#/login?next=${encodeURIComponent(next)}">Sign in</a>` : `New to Ayubhakti? <a class="link" href="#/register?next=${encodeURIComponent(next)}">Create an account</a>`}</p>
      </div></section>`,
    };
  }

  function viewAccount() {
    const u = Auth.user();
    if (!u) return { redirect: "#/login?next=/account" };
    const orders = Orders.mine();
    return {
      title: "My account",
      html: `<section class="page-head container"><span class="eyebrow">My account</span><h1>Namaste, ${esc(u.name.split(" ")[0])}</h1><p>${esc(u.email)}</p></section>
      <section class="container cols">
        <div><h3>Your orders</h3>${orders.length ? orders.map((o) => `<div class="order-card"><div class="oc-head"><div><b>Order ${o.id}</b><br><small style="color:var(--muted)">${new Date(o.date).toLocaleDateString("en-IN", { dateStyle: "medium" })} · ${o.items.reduce((n, i) => n + i.qty, 0)} items</small></div><div style="text-align:right"><span class="status">${o.status}</span><br><b>${inr(o.totals.total)}</b></div></div><p style="margin:0;font-size:.9rem">${o.items.map((i) => esc(i.name)).join(", ")}</p><p style="margin:10px 0 0"><a class="link" href="#/order/${o.id}">View details</a></p></div>`).join("") : `<div class="panel empty"><p>No orders yet.</p><a class="btn btn-primary btn-sm" href="#/shop">Start shopping</a></div>`}</div>
        <aside class="panel summary"><h3>Quick links</h3><p><a class="link" href="#/wishlist">My wishlist (${Wish.all().length})</a></p><p><a class="link" href="#/verify">Verify a batch</a></p><button class="btn btn-ghost btn-block" data-act="logout">Sign out</button></aside>
      </section>`,
    };
  }

  function viewOrder(id) {
    const o = Orders.get(id);
    const u = Auth.user();
    if (!o || !u || o.email !== u.email) return viewNotFound();
    const eta = new Date(new Date(o.date).getTime() + (o.ship === "express" ? 2 : 6) * 864e5).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    const pay = { upi: "UPI", card: "Card / Net banking", cod: "Cash on delivery" }[o.payment];
    return {
      title: "Order confirmed",
      html: `<div class="steps container" style="margin-top:40px"><div data-n="1" class="on">Cart</div><div data-n="2" class="on">Details</div><div data-n="3" class="on">Confirmed</div></div>
      <section class="container" style="max-width:760px;padding-bottom:90px;text-align:center">
        <div class="success-seal">${ICON.seal}</div>
        <h1>Dhanyavad, ${esc(o.address.name.split(" ")[0])}!</h1>
        <p style="color:var(--ink-soft)">Your order <b>${o.id}</b> is confirmed. Expected delivery by <b>${eta}</b>.</p>
        <div class="panel" style="text-align:left;margin-top:30px">
          <h3>Items & batch certificates</h3>
          ${o.items.map((i) => `<div class="sum-row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span>${esc(i.name)} × ${i.qty}<br><a class="link" style="font-size:.8rem" href="#/verify?code=${i.batch}">Batch ${i.batch} · view certificate</a></span><b>${inr(i.price * i.qty)}</b></div>`).join("")}
          <div style="margin-top:14px">${summaryRows(o.totals)}</div>
          <div class="two-col" style="margin-top:20px;gap:16px"><div><b>Deliver to</b><br><small>${esc(o.address.name)}, ${esc(o.address.line)}, ${esc(o.address.city)}, ${esc(o.address.state)} – ${esc(o.address.pin)}<br>${esc(o.address.phone)}</small></div><div><b>Payment</b><br><small>${pay}${o.payment === "cod" ? "" : " (demo, not charged)"}</small></div></div>
        </div>
        <p style="margin-top:30px"><a class="btn btn-primary" href="#/shop">Continue shopping</a> <a class="btn btn-ghost" href="#/account">My orders</a></p>
      </section>`,
    };
  }

  function viewWishlist() {
    const ps = Wish.all().map(byId).filter(Boolean);
    return {
      title: "Wishlist",
      html: `<section class="page-head container"><span class="eyebrow">Saved for later</span><h1>Your wishlist</h1></section>
      <section class="container" style="padding-bottom:90px">${ps.length ? `<div class="grid">${ps.map(card).join("")}</div>` : `<div class="empty">${ICON.heart}<p>Tap the heart on any remedy to save it here.</p><a class="btn btn-primary" href="#/shop">Browse remedies</a></div>`}</section>`,
    };
  }

  function viewNotFound() {
    return { title: "Not found", html: `<section class="container"><div class="empty" style="padding:120px 20px">${ICON.scroll}<h2>This page has been lost to time</h2><p>Even ancient manuscripts have missing pages.</p><a class="btn btn-primary" href="#/">Return home</a></div></section>` };
  }

  /* ---------------- router ---------------- */
  const routes = [
    [/^\/$/, viewHome],
    [/^\/shop$/, viewShop],
    [/^\/product\/([\w-]+)$/, viewProduct],
    [/^\/ingredients$/, viewIngredients],
    [/^\/ingredient\/(\w+)$/, viewIngredient],
    [/^\/heritage$/, viewHeritage],
    [/^\/verify$/, viewVerify],
    [/^\/cart$/, viewCart],
    [/^\/checkout$/, viewCheckout],
    [/^\/login$/, (q) => authView("login", q)],
    [/^\/register$/, (q) => authView("register", q)],
    [/^\/account$/, viewAccount],
    [/^\/order\/([\w-]+)$/, viewOrder],
    [/^\/wishlist$/, viewWishlist],
  ];

  function render() {
    Narrator.stop();
    typer?.finish();
    typer = null;
    closeCart();
    $("#nav").classList.remove("open");
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    const q = new URLSearchParams(qs || "");
    let out = null;
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) { out = m.length > 1 ? fn(...m.slice(1), q) : fn(q); break; }
    }
    out = out || viewNotFound();
    if (out.redirect) { location.replace(out.redirect); return; }
    app.innerHTML = out.html;
    document.title = `${out.title} · ${S.name}`;
    window.scrollTo(0, 0);
    $$("#nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + path));
    out.mount?.();
    observeReveal();
  }

  let io;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    $$(".reveal:not(.in)").forEach((e) => io.observe(e));
  }

  /* ---------------- search ---------------- */
  function drawSearch(term) {
    const t = term.trim().toLowerCase();
    const res = $("#searchRes");
    if (!t) { res.innerHTML = '<p>Search remedies, herbs or concerns: try “sleep”, “Triphala” or “joints”.</p>'; return; }
    const ps = D.products.filter((p) => [p.name, p.sanskritName, p.short, ...p.concerns, ...p.ingredients.map(([id]) => ING[id].name)].join(" ").toLowerCase().includes(t));
    const gs = Object.entries(ING).filter(([, g]) => (g.name + " " + g.latin + " " + g.sanskrit).toLowerCase().includes(t));
    res.innerHTML = ps.map((p) => `<a href="#/product/${p.slug}"><span class="li-art">${productArt(p, "")}</span><span><b>${esc(p.name)}</b><br><small>${inr(p.price)} · ${esc(p.category)}</small></span></a>`).join("") +
      gs.map(([k, g]) => `<a href="#/ingredient/${k}">${leafBadge(k)}<span><b>${g.name}</b> <span class="deva" style="color:var(--gold)">${g.sanskrit}</span><br><small>Herb · ${g.latin}</small></span></a>`).join("") ||
      `<p>Nothing found for “${esc(term)}”.</p>`;
  }
  const closeSearch = () => $("#searchPop").classList.remove("show");

  /* ---------------- actions (event delegation) ---------------- */
  const actions = {
    add(el) {
      const qty = el.dataset.pd ? +$("#pdQty").textContent : 1;
      Cart.add(el.dataset.id, qty);
      toast(`${byId(el.dataset.id).name} added to cart`);
      openCart();
    },
    buy(el) { Cart.add(el.dataset.id, +($("#pdQty")?.textContent || 1)); location.hash = "#/checkout"; },
    wish(el) {
      const on = Wish.toggle(el.dataset.id);
      $$(`[data-act="wish"][data-id="${el.dataset.id}"]`).forEach((b) => b.classList.toggle("on", on));
      toast(on ? "Saved to your wishlist" : "Removed from wishlist");
    },
    inc(el) { const i = Cart.items().find((x) => x.id === el.dataset.id); Cart.set(el.dataset.id, Math.min((i?.qty || 0) + 1, 20)); rerenderCartPage(); },
    dec(el) { const i = Cart.items().find((x) => x.id === el.dataset.id); Cart.set(el.dataset.id, (i?.qty || 1) - 1); rerenderCartPage(); },
    remove(el) { Cart.remove(el.dataset.id); rerenderCartPage(); },
    "pd-inc"() { const q = $("#pdQty"); q.textContent = Math.min(+q.textContent + 1, 20); },
    "pd-dec"() { const q = $("#pdQty"); q.textContent = Math.max(+q.textContent - 1, 1); },
    "open-cart": openCart,
    "close-cart": closeCart,
    search() { $("#searchPop").classList.add("show"); const i = $("#searchInput"); i.value = ""; drawSearch(""); setTimeout(() => i.focus(), 50); },
    "close-search"(el, e) { if (e.target === el) closeSearch(); },
    menu() { $("#nav").classList.toggle("open"); },
    account() { location.hash = Auth.user() ? "#/account" : "#/login"; },
    logout() { Auth.logout(); toast("You have been signed out"); location.hash = "#/"; },
    narrate(el) { Narrator.toggle(el); },
    "narr-stop"() { Narrator.stop(); },
    "finish-typing"(el, e) { if (!e.target.closest("button, select") && typer) typer.finish(); },
    "toggle-ing"(el) { const box = el.closest(".ing"); const open = box.classList.toggle("open"); el.setAttribute("aria-expanded", open); if (!open && Narrator.btn && box.contains(Narrator.btn)) Narrator.stop(); },
    "fill-batch"(el) { const f = el.closest(".verify-box").querySelector("form"); f.code.value = el.dataset.code; forms.verify(f); },
    enter() { hideIntro(); },
  };

  function rerenderCartPage() {
    if (/^#\/cart/.test(location.hash)) render();
  }

  const forms = {
    verify(f) {
      const code = f.code.value.trim().toUpperCase();
      f.closest(".verify-box").querySelector("#coa").innerHTML = coaHtml(code, D.batches[code]);
    },
    coupon(f) {
      const code = f.code.value.trim().toUpperCase();
      if (!code) { store.set("ayu_coupon", ""); render(); return; }
      if (!D.coupons[code]) { toast("That coupon code isn't valid", "err"); return; }
      store.set("ayu_coupon", code);
      toast(`Coupon ${code} applied`);
      refreshChrome();
      render();
    },
    async login(f) {
      const err = $("#authErr");
      const email = f.email.value.trim().toLowerCase();
      if (!email || !f.pw.value) { err.textContent = "Please enter your email and password."; return; }
      try { await Auth.login(email, f.pw.value); toast("Welcome back!"); location.hash = "#" + f.dataset.next; } catch (e) { err.textContent = e.message; }
    },
    async register(f) {
      const err = $("#authErr");
      const name = f.name.value.trim(), email = f.email.value.trim().toLowerCase();
      if (name.length < 2) return (err.textContent = "Please enter your full name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (err.textContent = "Please enter a valid email address.");
      if (f.pw.value.length < 6) return (err.textContent = "Password must be at least 6 characters.");
      if (f.pw.value !== f.pw2.value) return (err.textContent = "Passwords do not match.");
      try { await Auth.register(name, email, f.pw.value); toast(`Welcome to Ayubhakti, ${name.split(" ")[0]}!`); location.hash = "#" + f.dataset.next; } catch (e) { err.textContent = e.message; }
    },
    checkout(f) {
      const bad = $$("input[required]", f).filter((i) => !i.value.trim() || !i.checkValidity());
      $$("input", f).forEach((i) => (i.style.borderColor = ""));
      if (bad.length) {
        bad.forEach((i) => (i.style.borderColor = "var(--danger)"));
        $("#ckErr").textContent = "Please complete the highlighted fields (PIN must be 6 digits, mobile 10 digits).";
        bad[0].focus();
        return;
      }
      const u = Auth.user();
      const items = Cart.items();
      const opts = { ship: f.ship.value, payment: f.payment.value };
      const address = Object.fromEntries(["name", "phone", "line", "city", "state", "pin"].map((k) => [k, f[k].value.trim()]));
      const order = {
        id: "AYB" + Date.now().toString(36).toUpperCase(),
        email: u.email,
        date: new Date().toISOString(),
        items: items.map((i) => { const p = byId(i.id); return { id: p.id, name: p.name, price: p.price, qty: i.qty, batch: p.batch }; }),
        address, ...opts,
        totals: totals(items, opts),
        status: "Confirmed",
      };
      Orders.add(order);
      Cart.clear();
      store.set("ayu_coupon", "");
      location.hash = "#/order/" + order.id;
    },
    newsletter(f) { toast("Thank you! Seasonal wisdom will arrive in your inbox."); f.reset(); },
    search(f) { const t = $("#searchInput").value.trim(); closeSearch(); location.hash = "#/shop" + (t ? "?q=" + encodeURIComponent(t) : ""); },
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const fn = actions[el.dataset.act];
    if (!fn) return;
    if (el.tagName === "BUTTON" || el.dataset.act === "fill-batch") e.preventDefault();
    fn(el, e);
  });
  document.addEventListener("submit", (e) => {
    const fn = forms[e.target.dataset.form];
    if (fn) { e.preventDefault(); fn(e.target); }
  });
  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("narr-rate")) {
      Narrator.rate = +e.target.value;
      $$(".narr-rate").forEach((s) => (s.value = e.target.value));
      Narrator.restartSentence();
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); closeSearch(); } });
  $("#searchInput").addEventListener("input", (e) => drawSearch(e.target.value));
  $("#searchRes").addEventListener("click", (e) => { if (e.target.closest("a")) closeSearch(); });

  /* ---------------- intro ceremony ---------------- */
  function hideIntro() {
    const el = $("#intro");
    if (!el) return;
    el.classList.add("hide");
    try { sessionStorage.setItem("ayu_intro", "1"); } catch { /* ignore */ }
    setTimeout(() => el.remove(), 1000);
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (S.demoMode) $("#demoRibbon").hidden = false;
    $("#footLicence").innerHTML = [S.licence, S.gmp, S.fssai].map(esc).join("<br>");
    $("#footContact").innerHTML = `${esc(S.address)}<br>${esc(S.phone)}<br>${esc(S.email)}`;
    $("#year").textContent = new Date().getFullYear();
    refreshChrome();
    render();
    if ($("#intro")) setTimeout(hideIntro, 6500);
  }
  window.addEventListener("hashchange", render);
  window.addEventListener("storage", refreshChrome);
  boot();
})();
