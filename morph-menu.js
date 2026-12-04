/* Recipy morphing menu (see morph-menu.css for the idea).
   Mounted by app-shell.js; the Menu button in the nav opens it. */
(function () {
  if (window.RecipyMenu) return;

  const UNS = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;
  const ARROW = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const BACK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const CHEV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  const LINKS = [
    { label: "Recipes", page: "home", tiles: [
      { img: UNS("photo-1565299585323-38d6b0865b47"), title: "Quick dinners, under 30 minutes", href: "index.html?tag=Quick" },
      { solid: true, img: UNS("photo-1708649360696-ce780660a9c2"), title: "Limited editions", tag: "Dutch and Spanish", desc: "Recipes in Dutch and Spanish, with a learn-the-language mode.", links: [
        ["Dutch blueberry muffins", "recipe.html?slug=berried-treasure-blueberry-muffins-nl"],
        ["How limited editions work", "help.html#editions"] ] },
      { img: UNS("photo-1631452180519-c014fe946bc7"), title: "Comfort food", href: "index.html?tag=Comfort" } ] },
    { label: "Your week", page: "week", tiles: [
      { img: UNS("photo-1512621776951-a57141f2eefd"), title: "Plan your week", href: "week.html" },
      { solid: true, img: UNS("photo-1546069901-ba9599a7e63c"), title: "Shopping list", tag: "Shared lists", desc: "Everything for your week in one list, scaled to how many you're feeding.", links: [
        ["Open your list", "index.html#shopping"],
        ["How shared lists work", "help.html#list"] ] },
      { img: UNS("photo-1585937421612-70a008356fbe"), title: "Cook from what's in your fridge", href: "index.html#fridge" } ] },
    { label: "Cookery school", page: "learn", tiles: [
      { img: UNS("photo-1517686469429-8bdb88b9f907"), title: "Technique guides", href: "learn.html" },
      { solid: true, img: UNS("photo-1623428187425-873f16e10554"), title: "The basics", tag: "Step by step", desc: "Step-by-step guides with times, seasoning and fixes.", links: [
        ["How to cook tofu", "technique.html?slug=how-to-cook-tofu"],
        ["How to cook chickpeas", "technique.html?slug=how-to-cook-chickpeas"] ] },
      { img: UNS("photo-1607958996333-41aef7caefaa"), title: "Learn Dutch while you bake", href: "recipe.html?slug=berried-treasure-blueberry-muffins-nl" } ] },
    { label: "Feed", page: "feed", href: "feed.html" },
    { label: "How Recipy works", page: "help", href: "help.html" },
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = () => matchMedia("(max-width: 760px)").matches;

  let root, inner, shapeR, subp, shapeL, arrowEl, trigger, opts = {};
  let open = false, active = -1, firstHover = true, leaveTimer = null;
  let prog = 0, raf = 0, origin = null, lastFocus = null;

  function tilesHtml(l, i) {
    return `<div class="mm-tiles" data-for="${i}">${l.tiles.map(t => t.solid
      ? `<div class="mm-tile mm-solid">${t.img ? `<span class="mm-media"><img data-src="${t.img}" alt=""></span>` : ""}<div class="mm-solid-text">${t.tag ? `<span class="mm-tag">${esc(t.tag)}</span>` : ""}<span class="mm-t">${esc(t.title)}</span>${t.desc ? `<p class="mm-desc">${esc(t.desc)}</p>` : ""}</div><ul>${t.links.map(([x, h]) => `<li><a href="${h}"><span>${esc(x)}</span>${ARROW}</a></li>`).join("")}</ul></div>`
      : `<a class="mm-tile" href="${t.href}"><span class="mm-media"><img data-src="${t.img}" alt=""></span><span class="mm-t">${esc(t.title)}</span><span class="mm-go">${ARROW}</span></a>`).join("")}</div>`;
  }

  function build() {
    root = document.createElement("div");
    root.className = "mm";
    root.id = "mm";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", "Menu");
    root.setAttribute("aria-hidden", "true");
    const page = opts.page || "";
    root.innerHTML = `
      <div class="mm-bg" data-mm-close></div>
      <div class="mm-mark" aria-hidden="true">
        <svg><defs><mask id="mmCut"><rect width="100%" height="100%" rx="8" fill="#fff"/>
          <text x="46%" y="70%" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="500" style="font-size:min(11vw,22vh)" fill="#000">R</text>
          <circle cx="76%" cy="27%" r="10" style="r:min(1.15vw,2.3vh)" fill="#000"/></mask></defs>
          <rect width="100%" height="100%" rx="8" fill="#F2ECE2" mask="url(#mmCut)"/></svg>
      </div>
      <div class="mm-subp">
        <div class="mm-subp-shape"></div>
        <div class="mm-arrow" aria-hidden="true">${BACK}</div>
        <button class="mm-back" type="button">${BACK}Back</button>
        ${LINKS.map((l, i) => l.tiles ? tilesHtml(l, i) : "").join("")}
      </div>
      <div class="mm-inner">
        <div class="mm-shape"></div>
        <ul class="mm-links">${LINKS.map((l, i) => `<li${!l.tiles && LINKS[i - 1]?.tiles ? ' class="mm-split"' : ""}>${l.tiles
          ? `<button class="mm-link mm-has-sub${l.page === page ? " is-current" : ""}" type="button" style="--i:${i}" data-i="${i}" aria-expanded="false"><span>${esc(l.label)}</span><i class="mm-kind mm-kind-sub" aria-hidden="true">${CHEV}</i></button>`
          : `<a class="mm-link mm-direct${l.page === page ? " is-current" : ""}" href="${l.href}" style="--i:${i}" data-i="${i}"${l.page === page ? ' aria-current="page"' : ""}><span>${esc(l.label)}</span><i class="mm-kind mm-kind-go" aria-hidden="true">${ARROW}</i></a>`}</li>`).join("")}</ul>
        <div class="mm-foot">
          <div class="mm-foot-row">
            <ul class="mm-sub" id="mmSub"></ul>
            <div class="mm-circles">
              <button class="mm-circle" type="button" data-mm-search aria-label="Search recipes"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
              <button class="mm-circle" type="button" data-mm-theme aria-label="Switch light or dark"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
            </div>
          </div>
          <a class="mm-tile mm-card" href="feed.html">
            <span class="mm-media"><img data-src="${UNS("photo-1455619452474-d2be8b1e70cd", 1000)}" alt=""></span>
            <span class="mm-t">This week's cook along</span>
            <span class="mm-go">${ARROW}</span>
          </a>
        </div>
      </div>
        <span class="mm-close-l" aria-hidden="true">Close</span>
        <button class="mm-close" type="button" aria-label="Close menu" data-mm-close>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
`;
    document.body.appendChild(root);
    inner = $(".mm-inner", root);
    shapeR = $(".mm-shape", root);
    subp = $(".mm-subp", root);
    shapeL = $(".mm-subp-shape", root);
    arrowEl = $(".mm-arrow", root);
    renderSub(opts.user || null);
    bind();
  }

  function renderSub(user) {
    const el = $("#mmSub", root);
    if (!el) return;
    el.innerHTML = user
      ? `<li style="--row:0"><a href="upload.html">Submit a recipe</a></li>
         <li style="--row:0"><a href="profile.html">Your profile</a></li>
         <li style="--row:1"><a href="index.html#shopping">Shopping list</a></li>
         <li style="--row:1"><button type="button" data-mm-signout>Sign out</button></li>`
      : `<li style="--row:0"><a href="upload.html">Submit a recipe</a></li>
         <li style="--row:0"><button type="button" data-mm-auth="signin">Sign in</button></li>
         <li style="--row:1"><a href="index.html#shopping">Shopping list</a></li>
         <li style="--row:1"><button type="button" data-mm-auth="signup">Sign up free</button></li>`;
  }

  function loadImages() {
    $$("img[data-src]", root).forEach(img => { img.src = img.dataset.src; img.removeAttribute("data-src"); });
  }

  /* ---------- the open morph: power4 in-out, height 40ms behind width ---------- */
  const ease = (t) => t < .5 ? 16 * t ** 5 : 1 - ((-2 * t + 2) ** 5) / 2;
  const clamp01 = (x) => Math.max(0, Math.min(1, x));

  function measure() {
    const W = innerWidth, H = innerHeight;
    const ib = inner.getBoundingClientRect();
    const tb = trigger.getBoundingClientRect();
    const u = parseFloat(getComputedStyle(root).getPropertyValue("--u")) || 16;
    const gm = u * .625;
    origin = {
      W, H, ibL: ib.left, ibW: ib.width,
      t: tb.top, r: ib.right - tb.right, b: H - tb.bottom, l: tb.left - ib.left,
      rad: tb.height / 2, gm, endL: narrow() ? gm : 0, endR: u * 1.25,
    };
  }

  function paint(p) {
    if (!origin) measure();
    const o = origin;
    const ms = p * 640;                     // timeline: 600ms + 40ms height delay
    const px = ease(clamp01(ms / 600));
    const py = ease(clamp01((ms - 40) / 600));
    const top = o.t + (o.gm - o.t) * py;
    const bot = o.b + (o.gm - o.b) * py;
    const right = o.r + (o.gm - o.r) * px;
    const left = o.l + (o.endL - o.l) * px;
    const rad = o.rad + (o.endR - o.rad) * px;
    shapeR.style.clipPath = `inset(${top}px ${right}px ${bot}px ${left}px round ${rad}px)`;
  }

  function run(to) {
    cancelAnimationFrame(raf);
    if (reduce()) { prog = to; paint(prog); done(to); return; }
    const total = 640, from = prog, start = performance.now() - 0;
    const span = Math.abs(to - from) * total;
    const step = (now) => {
      const k = span ? clamp01((now - start) / span) : 1;
      prog = from + (to - from) * k;
      paint(prog);
      if (k < 1) raf = requestAnimationFrame(step);
      else done(to);
    };
    raf = requestAnimationFrame(step);
  }

  function done(to) {
    if (to === 0) {
      root.classList.remove("is-live");
      root.setAttribute("aria-hidden", "true");
      shapeR.style.clipPath = "inset(0 0 100% 100%)";
    }
  }

  function openMenu() {
    if (open) return;
    if (!root) build();
    open = true;
    lastFocus = document.activeElement;
    loadImages();
    measure();
    paint(0);
    root.classList.add("is-live", "is-open");
    root.setAttribute("aria-hidden", "false");
    trigger?.setAttribute("aria-expanded", "true");
    lockScroll(true);
    run(1);
    setTimeout(() => $(".mm-link", root)?.focus({ preventScroll: true, focusVisible: false }), reduce() ? 0 : 420);
  }

  function closeMenu() {
    if (!open) return;
    open = false;
    root.classList.remove("is-open");
    if (active > -1) closeSub(true);
    hideHover(true);
    trigger?.setAttribute("aria-expanded", "false");
    lockScroll(false);
    measure();
    run(0);
    (trigger || lastFocus)?.focus?.({ preventScroll: true });
  }

  function lockScroll(on) {
    document.documentElement.style.overflow = on ? "hidden" : "";
    document.body.style.overflow = on ? "hidden" : "";
  }

  /* Back/forward cache (iOS swipe back, browser Back): never come back to an open menu. */
  function resetClosed() {
    cancelAnimationFrame(raf);
    open = false; prog = 0; active = -1;
    lockScroll(false);
    trigger?.setAttribute("aria-expanded", "false");
    if (!root) return;
    root.classList.remove("is-open", "is-live", "has-sub");
    root.setAttribute("aria-hidden", "true");
    shapeR.style.clipPath = "inset(0 0 100% 100%)";
    subp.className = "mm-subp";
    markActive(-1);
    $$(".mm-tiles", root).forEach(g => g.classList.remove("is-on"));
    $$(".mm-tiles .mm-tile", root).forEach(t => t.classList.remove("is-in"));
  }
  addEventListener("pageshow", (e) => { if (e.persisted) resetClosed(); });
  addEventListener("pagehide", () => { if (open) resetClosed(); });

  /* ---------- hover circle ---------- */
  function showHover(i) {
    if (active > -1) return;
    clearTimeout(leaveTimer);
    const ty = `translateY(calc(var(--step) * ${i}))`;
    if (firstHover) {
      subp.classList.add("is-first");
      shapeL.style.transform = arrowEl.style.transform = ty;
      void shapeL.offsetWidth;
      subp.classList.add("is-hover");
      firstHover = false;
      setTimeout(() => subp.classList.remove("is-first"), 300);
    } else {
      shapeL.style.transform = arrowEl.style.transform = ty;
      subp.classList.add("is-hover");
    }
  }
  function hideHover(now) {
    clearTimeout(leaveTimer);
    const go = () => { if (active < 0) subp.classList.remove("is-hover"); firstHover = true; };
    if (now) go(); else leaveTimer = setTimeout(go, 300);
  }

  /* ---------- section panel ---------- */
  const tilesFor = (i) => $(`.mm-tiles[data-for="${i}"]`, root);
  function revealTiles(i, wait) {
    const g = tilesFor(i);
    g.classList.add("is-on");
    $$(".mm-tile", g).forEach((t, j) => { t.style.setProperty("--w", `${wait + j * .04}s`); t.classList.add("is-in"); });
  }
  function hideTiles(i) {
    const g = tilesFor(i);
    if (!g) return;
    g.classList.remove("is-on");
    $$(".mm-tile", g).forEach(t => t.classList.remove("is-in"));
  }
  function markActive(i) {
    $$(".mm-link", root).forEach(b => {
      const on = +b.dataset.i === i;
      b.classList.toggle("is-active", on);
      if (b.hasAttribute("aria-expanded")) b.setAttribute("aria-expanded", String(on));
    });
  }
  function openSub(i) {
    if (active === i) { closeSub(); return; }
    markActive(i);
    if (active > -1) { hideTiles(active); active = i; revealTiles(i, .12); return; }
    active = i;
    subp.classList.remove("is-closing");
    shapeL.style.transition = "none";
    shapeL.style.transform = arrowEl.style.transform = "none";
    subp.style.setProperty("--ci", i);
    subp.classList.add("is-hover", "is-live");
    void shapeL.offsetWidth;
    shapeL.style.transition = "";
    subp.classList.add("is-panel");
    root.classList.add("has-sub");
    revealTiles(i, .38);
    if (narrow()) setTimeout(() => $(".mm-back", root)?.focus({ preventScroll: true }), 500);
  }
  function closeSub() {
    if (active < 0) return;
    const i = active;
    active = -1;
    markActive(-1);
    hideTiles(i);
    subp.classList.remove("is-live");
    root.classList.remove("has-sub");
    subp.classList.add("is-closing");
    subp.classList.remove("is-panel");
    setTimeout(() => { subp.classList.remove("is-closing"); if (active < 0) subp.classList.remove("is-hover"); }, 400);
  }

  function bind() {
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-mm-close]")) { closeMenu(); return; }
      if (e.target.closest(".mm-back")) { closeSub(); return; }
      const auth = e.target.closest("[data-mm-auth]");
      if (auth) { closeMenu(); opts.openAuth?.(auth.dataset.mmAuth); return; }
      if (e.target.closest("[data-mm-signout]")) { closeMenu(); opts.signOut?.(); return; }
      if (e.target.closest("[data-mm-theme]")) { opts.toggleTheme?.(); return; }
      if (e.target.closest("[data-mm-search]")) { closeMenu(); setTimeout(() => opts.search?.(), 350); return; }
      const link = e.target.closest(".mm-link");
      if (link && link.tagName === "BUTTON") { openSub(+link.dataset.i); return; }
      const a = e.target.closest("a[href]");
      if (a) {
        /* same-page hash links (e.g. #shopping on the home page) just close the menu */
        const url = new URL(a.href, location.href);
        if (url.pathname === location.pathname && url.hash && url.search === location.search) {
          closeMenu();
          setTimeout(() => window.dispatchEvent(new HashChangeEvent("hashchange")), 50);
        }
      }
    });
    const fine = matchMedia("(hover: hover) and (min-width: 761px)");
    $$(".mm-link", root).forEach(b => {
      const i = +b.dataset.i, has = !!LINKS[i].tiles;
      b.addEventListener("mouseenter", () => { if (!fine.matches) return; has ? showHover(i) : hideHover(true); });
    });
    $(".mm-links", root).addEventListener("mouseleave", () => { if (active < 0) hideHover(false); });
    document.addEventListener("keydown", (e) => {
      if (!open) return;
      if (e.key === "Escape") { e.preventDefault(); if (active > -1) closeSub(); else closeMenu(); return; }
      if (e.key === "Tab") {
        const f = $$('a[href], button:not([disabled])', root).filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden" && getComputedStyle(el).pointerEvents !== "none" && !el.closest(".mm-tiles:not(.is-on)"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    addEventListener("resize", () => { if (open) { measure(); paint(prog); } });
  }

  window.RecipyMenu = {
    init(o) {
      opts = o || {};
      trigger = opts.trigger;
      if (trigger) {
        trigger.addEventListener("click", () => (open ? closeMenu() : openMenu()));
        /* Build the menu ahead of time, never during a tap: iOS Safari swallows the
           first tap if the page changes on touch, which made the menu need two taps. */
        const prebuild = () => { if (!root) build(); };
        if (document.readyState === "complete") setTimeout(prebuild, 0);
        else addEventListener("load", () => setTimeout(prebuild, 0), { once: true });
        trigger.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { prebuild(); loadImages(); } });
      }
    },
    setUser(user) { opts.user = user; if (root) renderSub(user); },
    open: openMenu,
    close: closeMenu,
  };
})();
