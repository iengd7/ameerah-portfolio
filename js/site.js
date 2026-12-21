/* Ameerah Bin Obaid — portfolio behaviour.
   Progressive enhancement: the page reads fully in Arabic without this file.
   Parts: language, theme, navigation, reveals, hero, story card, rosette canvas, marquees, counters,
   timeline, books, motto, pointer effects, CV download. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  var reduce = mq("(prefers-reduced-motion: reduce)");
  var finePointer = mq("(hover: hover) and (pointer: fine)");
  var hasIO = "IntersectionObserver" in window;
  var KEY = "abo-lang";
  var THEME_KEY = "abo-theme";
  var lang = "ar";
  var theme = "dark"; // dark is the default

  /* ------------------------------------------------------------------ */
  /* English copy. Arabic lives in the HTML and is captured on load.     */
  /* ------------------------------------------------------------------ */
  var EN = {
    "skip": "Skip to content",
    "brand": "Ameerah Bin Obaid",
    "nav.aria": "Primary", "nav.menu": "Menu", "nav.mobile": "Mobile menu",
    "nav.about": "About", "nav.journey": "Timeline", "nav.books": "Books", "nav.panther": "Saudi Panther",
    "nav.publishing": "Publishing", "nav.partners": "Partners", "nav.contact": "Contact",
    "cv.nav": "CV", "cv.dl": "Download CV", "cv.title": "CV as a PDF",
    "cv.ar": "Arabic version", "cv.en": "English version",

    "hero.kicker": "Founder, Chief Executive Officer and Head of Publishing at Saudi Panther",
    "hero.n1": "Ameerah", "hero.n2": "Bin Obaid",
    "hero.role": "In 2017, Ameerah launched Saudi Arabia's first local news channel on Snapchat.",
    "hero.lead": "According to Snap's statistics, the channel has more than 5.8 million followers and records 9 billion views every 28 days.",
    "hero.cta1": "View the timeline",

    "story.title": "Three chapters",
    "story.c1.no": "Chapter one", "story.c1.name": "Education",
    "story.c1.desc": "years with the Ministry of Education", "story.c1.link": "See the milestones",
    "story.c2.no": "Chapter two", "story.c2.name": "Writing",
    "story.c2.desc": "published books: Mawaedi and Banbino", "story.c2.link": "Browse the books",
    "story.c3.no": "Chapter three", "story.c3.years": "Since 2017", "story.c3.name": "News media",
    "story.c3.fig": "5.8<small>M+</small>", "story.c3.desc": "Saudi Panther followers on Snapchat",
    "story.c3.link": "Explore Saudi Panther",
    "story.prev": "Previous chapter", "story.next": "Next chapter",

    "about.title": "From one channel to a media company followed by millions",
    "about.at": "Her roles at Saudi Panther",
    "role.1": "Founder", "role.2": "Chief Executive Officer", "role.3": "Head of Publishing",
    "about.p1": "Saudi Panther began as a single Snapchat channel in 2017.",
    "about.p2": "Ameerah Bin Obaid now leads a news media company publishing on Snapchat, TikTok and X. She also serves as Head of Publishing.",
    "about.p3": "Saudi Panther has successful, long-term marketing partnerships with organisations including Al Rajhi Bank, stc and Saudi Aramco. Ameerah also spent 21 years in education and published two books.",
    "fact.1": "Followers on Snapchat", "fact.2": "Views every 28 days",
    "fact.3": "Years with the Ministry of Education", "fact.4": "Published books",
    "u.b": "B", "u.mplus": "M+", "u.kplus": "K+", "u.kfollow": "K+ followers",
    "lg.pnu": "Princess Nourah bint Abdulrahman University", "lg.moe": "Ministry of Education", "lg.sp": "Saudi Panther logo",

    "journey.title": "Career milestones",
    "journey.note": "Ameerah published both books and founded Saudi Panther during her 21 years in education.",
    "ph.edu": "Education", "ph.write": "Writing", "ph.media": "Saudi Panther",
    "tl.1.t": "Graduated in mathematics",
    "tl.1.d": "From the College of Education, now part of Princess Nourah bint Abdulrahman University.",
    "tl.2.t": "Began working in education",
    "tl.2.d": "Ameerah worked under the Ministry of Education for 21 years.", "tl.2.m": "years in education",
    "tl.3.t": "Mawaedi, her first book",
    "tl.3.d": "Published in Riyadh under the name <bdi lang=\"ar\" dir=\"rtl\">أميرة العبيد</bdi>, the book covers cooking and the art of setting the table.",
    "tl.4.t": "Banbino, her second book",
    "tl.4.d": "A guide to children's parties: 18 parties, each with its own theme and details.",
    "tl.4.m1": "parties", "tl.4.m2": "pages",
    "tl.5.t": "Founded Saudi Panther",
    "tl.5.d": "Ameerah launched Saudi Panther, Saudi Arabia's first local news channel on Snapchat.",
    "tl.6.t": "The year of transformation",
    "tl.6.d": "Saudi Panther established its reputation and earned its audience's trust. Follower numbers and views surged. That year, Ameerah resigned after 21 years in education.",
    "tl.7.t": "Expanded to TikTok", "tl.7.d": "Saudi Panther opened its TikTok account, which now has more than 800,000 followers.",
    "tl.8.t": "Expanded to X", "tl.8.d": "Saudi Panther opened its X account, which now has more than 300,000 followers.",
    "tl.9.y": "Today", "tl.9.t": "Chief Executive Officer and Head of Publishing",
    "tl.9.d": "Ameerah leads Saudi Panther and heads its publishing activities. The company publishes on Snapchat, TikTok and X.",
    "tl.9.m1": "M+ followers on Snapchat", "tl.9.m2": "B views every 28 days",

    "books.title": "Two books on cooking and children's parties",
    "books.note": "Both books were published under the name <bdi lang=\"ar\" dir=\"rtl\">أميرة العبيد</bdi>.",
    "book.1.kind": "First book", "book.1.tag": "Cooking and table setting",
    "book.1.desc": "Mawaedi (My Table) presents the table in inventive ways with simple materials, and ties the tables of the countries it features to their details: plates, glasses and napkins.",
    "book.1.m1": "Riyadh, 1430 AH", "book.isbn": "ISBN",
    "book.1.alt": "Cover of the book Mawaedi (My Table)", "book.2.alt": "Cover of the book Banbino",
    "book.2.kind": "Second book", "book.2.tag": "For children's parties",
    "book.2.desc": "Across more than 450 pages, Banbino presents 18 themed parties for children.",

    "panther.title": "Saudi Arabia's first local news channel on Snapchat",
    "panther.p1": "Ameerah Bin Obaid founded Saudi Panther in 2017 and launched its news channel on Snapchat.",
    "panther.p2": "The year 2020 was a turning point for Saudi Panther: the channel's reputation and its audience's trust took hold, and followers and views surged. Today the company publishes on Snapchat, TikTok and X.",
    "dial.unit": "billion views", "dial.cap": "every 28 days, per Snap's statistics",
    "ledger.title": "Followers by platform",
    "pl.snap": "Snapchat", "pl.snap.s": "since 2017", "pl.tiktok": "TikTok", "pl.tiktok.s": "since 2023",
    "pl.x": "X", "pl.x.s": "since 2024", "pl.in": "LinkedIn", "pl.web": "Official website",

    "pub.title": "Publishing and Saudi Panther's charter",
    "motto.q": "We monitor. We analyse. We bring you the truth.",
    "motto.by": "Saudi Panther's motto, translated from Arabic",
    "pub.1.d": "Ameerah Bin Obaid serves as both Chief Executive Officer and Head of Publishing at Saudi Panther, which publishes its news on Snapchat, TikTok and X.",
    "pub.2.l": "From Saudi Panther's charter", "pub.2.t": "The higher national interest",
    "pub.3.t": "Objectivity and neutrality",

    "partners.title": "Successful, long-term marketing partnerships",
    "partners.lead": "Saudi Panther's marketing partners include the organisations below, among others.",
    "partners.fine": "Logos belong to their respective owners.",
    "pt.alrajhi": "Al Rajhi Bank", "pt.aramco": "Saudi Aramco", "pt.albilad": "Bank Albilad", "pt.aljazira": "Bank AlJazira",
    "pt.alinma": "Alinma Bank", "pt.housing": "Ministry of Housing", "pt.habib": "Dr. Sulaiman Al Habib Medical Group",
    "pt.jarir": "Jarir Bookstore", "pt.osus": "OSUS",
    "sec.bank": "Banking", "sec.telecom": "Telecom", "sec.energy": "Energy", "sec.gov": "Government",
    "sec.health": "Healthcare", "sec.retail": "Retail", "sec.estate": "Real estate",

    "contact.t1": "For partnerships and media enquiries,", "contact.t2": "let's talk.",
    "contact.lead": "Contact Saudi Panther through these channels.",
    "footer.copy": "© 2026 Ameerah Bin Obaid. All rights reserved.", "footer.top": "Back to top"
  };

  /* Short messages shown by script, in both languages */
  var MSG = {
    ar: { title: "أميرة بن عبيد | المؤسِّسة والرئيسة التنفيذية ورئيسة النشر في سعودي بانثر", name: "أميرة بن عبيد", toEn: "Switch to English", toLight: "التبديل إلى الوضع الفاتح", toDark: "التبديل إلى الوضع الداكن", light: "الوضع الفاتح", dark: "الوضع الداكن", wait: "جارٍ تجهيز الملف…", saved: "تم حفظ السيرة الذاتية.", fail: "تعذّر التنزيل. حاول مرة أخرى.", none: "التنزيل غير متاح في هذا العرض." },
    en: { title: "Ameerah Bin Obaid | Founder, Chief Executive Officer and Head of Publishing at Saudi Panther", name: "Ameerah Bin Obaid", toAr: "التبديل إلى العربية", toLight: "Switch to light mode", toDark: "Switch to dark mode", light: "Light mode", dark: "Dark mode", wait: "Preparing the file…", saved: "CV saved.", fail: "The download failed. Try again.", none: "Downloads are not available in this view." }
  };

  var WORDS = {
    ar: ["القيادة التنفيذية", "رئاسة النشر", "الإعلام الإخباري", "الأخبار المحلية", "الإعلام الرقمي", "سناب شات", "تيك توك", "إكس", "بناء الجمهور", "الشراكات التسويقية", "التأليف", "التعليم"],
    en: ["Executive leadership", "Publishing", "News media", "Local news", "Digital media", "Snapchat", "TikTok", "X", "Audience building", "Marketing partnerships", "Writing", "Education"]
  };

  /* ------------------------------------------------------------------ */
  /* Language                                                            */
  /* ------------------------------------------------------------------ */
  var i18nNodes = $$("[data-i18n]");
  i18nNodes.forEach(function (n) { n.__ar = n.innerHTML; });
  var attrNodes = $$("[data-i18n-attr]").map(function (n) {
    return {
      node: n,
      pairs: n.getAttribute("data-i18n-attr").split(";").map(function (pair) {
        var bits = pair.split(":");
        var attr = bits[0].trim();
        return { attr: attr, key: bits[1].trim(), ar: n.getAttribute(attr) };
      })
    };
  });

  function applyLang(next) {
    lang = next === "en" ? "en" : "ar";
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    doc.title = MSG[lang].title;
    i18nNodes.forEach(function (n) {
      var key = n.getAttribute("data-i18n");
      n.innerHTML = lang === "en" && EN[key] != null ? EN[key] : n.__ar;
    });
    attrNodes.forEach(function (item) {
      item.pairs.forEach(function (p) {
        item.node.setAttribute(p.attr, lang === "en" && EN[p.key] != null ? EN[p.key] : p.ar);
      });
    });
    $$("[data-lang-label]").forEach(function (el) {
      el.textContent = lang === "ar" ? "English" : "العربية";
      el.lang = lang === "ar" ? "en" : "ar";
    });
    $$("[data-lang-toggle]").forEach(function (el) {
      el.setAttribute("aria-label", lang === "ar" ? MSG.ar.toEn : MSG.en.toAr);
    });
    $$('[data-cv="auto"]').forEach(function (a) { a.setAttribute("href", CV[lang]); });
    labelTheme();
    buildWords();
    splitHero();
    splitMotto();
    if (timeline) timeline.update();
  }

  var curtain = $(".curtain");
  var switching = false;
  function switchLang() {
    if (switching) return;
    var next = lang === "ar" ? "en" : "ar";
    try { window.localStorage.setItem(KEY, next); } catch (e) { /* storage is optional */ }
    if (reduce || !curtain) { applyLang(next); return; }
    switching = true;
    curtain.classList.remove("is-out");
    curtain.classList.add("is-in");
    window.setTimeout(function () {
      applyLang(next);
      replayHero();
      curtain.classList.remove("is-in");
      curtain.classList.add("is-out");
      window.setTimeout(function () { curtain.classList.remove("is-out"); switching = false; }, 620);
    }, 520);
  }
  $$("[data-lang-toggle]").forEach(function (btn) { btn.addEventListener("click", switchLang); });

  /* ------------------------------------------------------------------ */
  /* Theme: dark by default, light on request; the choice is remembered. */
  /* ------------------------------------------------------------------ */
  var painters = []; // the rosette canvases, repainted when the theme changes
  function labelTheme() {
    var toLight = theme === "dark";
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", MSG[lang][toLight ? "toLight" : "toDark"]);
      var use = $("use", btn);
      if (use) use.setAttribute("href", toLight ? "#i-sun" : "#i-moon");
    });
    $$("[data-theme-label]").forEach(function (el) { el.textContent = MSG[lang][toLight ? "light" : "dark"]; });
  }
  function applyTheme(next) {
    theme = next === "light" ? "light" : "dark";
    if (theme === "light") root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
    var tc = $('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", theme === "light" ? "#F4F5EF" : "#0B120F");
    var cs = $('meta[name="color-scheme"]');
    if (cs) cs.setAttribute("content", theme);
    labelTheme();
    painters.forEach(function (paint) { paint(); });
  }
  $$("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = theme === "dark" ? "light" : "dark";
      try { window.localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage is optional */ }
      applyTheme(next);
    });
  });

  /* ------------------------------------------------------------------ */
  /* Hero name: letter by letter in English, word by word in Arabic      */
  /* (Arabic letters join, so they are never split).                     */
  /* ------------------------------------------------------------------ */
  var hero = $(".hero");
  function splitHero() {
    var count = 0;
    $$(".hero__name .line__in").forEach(function (el) {
      var text = el.textContent;
      if (lang === "en" && !reduce) {
        el.textContent = "";
        el.classList.add("is-split");
        el.setAttribute("aria-hidden", "true");
        text.split("").forEach(function (ch) {
          var s = doc.createElement("span");
          s.className = ch === " " ? "ch ch--sp" : "ch";
          s.textContent = ch === " " ? "\u00a0" : ch;
          s.style.setProperty("--c", count++);
          el.appendChild(s);
        });
      } else {
        el.classList.remove("is-split");
        el.removeAttribute("aria-hidden");
        el.textContent = text;
      }
    });
    var h1 = $(".hero__name");
    if (h1) h1.setAttribute("aria-label", MSG[lang].name);
  }
  function replayHero() {
    if (!hero) return;
    hero.classList.add("no-anim");
    void hero.offsetWidth;
    hero.classList.remove("no-anim");
  }

  /* ------------------------------------------------------------------ */
  /* Marquees                                                            */
  /* ------------------------------------------------------------------ */
  function buildWords() {
    var track = $("[data-words]");
    if (!track) return;
    track.textContent = "";
    for (var r = 0; r < 4; r++) {
      WORDS[lang].forEach(function (word) {
        var item = doc.createElement("span");
        item.className = "mq";
        item.innerHTML = '<svg aria-hidden="true"><use href="#i-rosette"/></svg>';
        item.appendChild(doc.createTextNode(word));
        track.appendChild(item);
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Navigation, scroll progress, smooth in-page links                   */
  /* ------------------------------------------------------------------ */
  function initNav() {
    var nav = $(".nav");
    var bar = $(".progress span");
    var burger = $(".nav__burger");
    var menu = $("#mobile-menu");
    var lastY = 0;
    var ticking = false;

    function onScroll() {
      ticking = false;
      var y = window.scrollY || root.scrollTop || 0;
      var max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : "0");
      nav.classList.toggle("is-scrolled", y > 24);
      if (y > 700 && y > lastY + 6) nav.classList.add("is-hidden");
      else if (y < lastY - 6 || y <= 700) nav.classList.remove("is-hidden");
      lastY = y;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) menu.removeAttribute("hidden"); else menu.setAttribute("hidden", "");
      doc.body.style.overflow = open ? "hidden" : "";
    }
    burger.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

    // In-page links scroll smoothly and close the mobile menu.
    doc.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute("href").slice(1);
      var target = id === "top" ? doc.body : doc.getElementById(id);
      if (!target) return;
      e.preventDefault();
      setMenu(false);
      nav.classList.remove("is-hidden");
      if (id === "top") window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });

    // Highlight the section being read.
    if (hasIO) {
      var links = $$(".nav__item");
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { spy.observe(s); });
      var heroSpy = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) links.forEach(function (l) { l.classList.remove("is-active"); });
      }, { rootMargin: "-45% 0px -50% 0px" });
      if (hero) heroSpy.observe(hero);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Scroll reveals                                                      */
  /* ------------------------------------------------------------------ */
  var mottoLit = false;
  function initReveal() {
    if (reduce || !hasIO) { mottoLit = true; lightMotto(true); return; }
    root.classList.add("anim");
    $$("[data-rv-group]").forEach(function (group) {
      $$("[data-rv]", group).forEach(function (el, i) { el.style.setProperty("--i", Math.min(i, 8)); });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add("in");
        if (el.hasAttribute("data-rv")) {
          // Once shown, hand the element back to its own hover transitions.
          var wait = 1300 + (parseInt(el.style.getPropertyValue("--i"), 10) || 0) * 85;
          window.setTimeout(function () { el.removeAttribute("data-rv"); el.style.removeProperty("--i"); }, wait);
        }
        if (el.classList.contains("motto")) { mottoLit = true; lightMotto(false); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $$("[data-rv], .shead, .contact__title, .motto").forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Counters                                                            */
  /* ------------------------------------------------------------------ */
  function initCounters() {
    if (reduce || !hasIO) return;
    function run(el) {
      var to = parseFloat(el.getAttribute("data-count"));
      var dec = parseInt(el.getAttribute("data-dec"), 10) || 0;
      var start = window.performance.now();
      var dur = 1800;
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        el.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(dec);
        if (p < 1) window.requestAnimationFrame(tick); else el.textContent = to.toFixed(dec);
      }
      window.requestAnimationFrame(tick);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        run(entry.target);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Story card: three chapters that play like a Snapchat story          */
  /* ------------------------------------------------------------------ */
  function initStory() {
    var el = $("[data-story]");
    if (!el) return;
    var slides = $$(".story__slide", el);
    var bars = $$(".story__bars span", el);
    var now = $("[data-story-now]", el);
    var index = 0;
    var auto = !reduce; // plays by itself until the visitor steps through by hand

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("is-on", k === index); });
      bars.forEach(function (b, k) {
        b.classList.remove("is-on");
        b.classList.toggle("is-done", k < index || (!auto && k === index));
      });
      if (now) now.textContent = index + 1;
      if (auto) {
        void bars[index].offsetWidth; // restart the fill
        bars[index].classList.add("is-on");
      }
    }
    bars.forEach(function (b) {
      b.addEventListener("animationend", function () { if (auto) show(index + 1); });
    });
    function step(by) { auto = false; show(index + by); }
    $(".story__tap--next", el).addEventListener("click", function () { step(1); });
    $(".story__tap--prev", el).addEventListener("click", function () { step(-1); });

    // Pause while someone is reading, and while the card is off screen.
    var held = false, offscreen = false;
    function sync() { el.classList.toggle("is-paused", held || offscreen); }
    el.addEventListener("pointerenter", function () { held = true; sync(); });
    el.addEventListener("pointerleave", function () { held = false; sync(); });
    el.addEventListener("focusin", function () { held = true; sync(); });
    el.addEventListener("focusout", function () { held = false; sync(); });
    if (hasIO) {
      new IntersectionObserver(function (entries) { offscreen = !entries[0].isIntersecting; sync(); }).observe(el);
    }
    show(0);
  }

  /* ------------------------------------------------------------------ */
  /* Rosette canvas: a panther's ghost spots, shown where the light falls */
  /* ------------------------------------------------------------------ */
  function mulberry(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function rosettes(canvas, seed) {
    var host = canvas.parentElement;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var dpr = 1, W = 0, H = 0, pattern = null, lit = null, lctx = null;
    var light = { x: 0, y: 0, tx: 0, ty: 0, r: 300 };
    var visible = false, raf = 0, lastMove = -1e9, born = window.performance.now();

    function drawRosette(p, cx, cy, r, rnd) {
      var n = 4 + Math.floor(rnd() * 3);
      var a0 = rnd() * Math.PI * 2;
      for (var i = 0; i < n; i++) {
        if (rnd() < 0.14) continue; // a gap in the ring
        var a = a0 + (i / n) * Math.PI * 2 + (rnd() - 0.5) * 0.35;
        var rr = r * (0.85 + rnd() * 0.3);
        p.beginPath();
        p.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r * (0.34 + rnd() * 0.16), r * (0.17 + rnd() * 0.1), a + Math.PI / 2 + (rnd() - 0.5) * 0.5, 0, Math.PI * 2);
        p.fill();
      }
      if (rnd() < 0.32) {
        p.beginPath();
        p.ellipse(cx, cy, r * 0.17, r * 0.12, rnd() * 3, 0, Math.PI * 2);
        p.fill();
      }
    }

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      W = host.clientWidth; H = host.clientHeight;
      if (!W || !H) return;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      pattern = doc.createElement("canvas");
      pattern.width = canvas.width; pattern.height = canvas.height;
      var p = pattern.getContext("2d");
      p.scale(dpr, dpr);
      p.fillStyle = "#7C967A";
      var rnd = mulberry(seed);
      var step = W < 700 ? 76 : 98;
      var row = 0;
      for (var y = -step; y < H + step; y += step * 0.86, row++) {
        for (var x = -step + (row % 2 ? step / 2 : 0); x < W + step; x += step) {
          drawRosette(p, x + (rnd() - 0.5) * step * 0.5, y + (rnd() - 0.5) * step * 0.5, step * (0.2 + rnd() * 0.14), rnd);
        }
      }
      lit = doc.createElement("canvas");
      lit.width = canvas.width; lit.height = canvas.height;
      lctx = lit.getContext("2d");
      light.r = Math.max(280, Math.min(W, H) * 0.66);
    }

    function paint() {
      if (!pattern) return;
      var cw = canvas.width, ch = canvas.height;
      var lx = light.x * dpr, ly = light.y * dpr, lr = light.r * dpr;
      ctx.clearRect(0, 0, cw, ch);
      var onPaper = theme === "light";
      ctx.globalAlpha = onPaper ? 0.12 : 0.07;
      ctx.drawImage(pattern, 0, 0);
      ctx.globalAlpha = 1;
      lctx.globalCompositeOperation = "source-over";
      lctx.clearRect(0, 0, cw, ch);
      var g = lctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
      g.addColorStop(0, "rgba(255,255,255,0.6)");
      g.addColorStop(0.45, "rgba(255,255,255,0.2)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      lctx.fillStyle = g;
      lctx.fillRect(0, 0, cw, ch);
      lctx.globalCompositeOperation = "source-in";
      lctx.drawImage(pattern, 0, 0);
      lctx.globalCompositeOperation = "source-atop"; // warm the centre of the light with gold
      var g2 = lctx.createRadialGradient(lx, ly, 0, lx, ly, lr * 0.42);
      var warm = onPaper ? "176,128,40" : "240,206,140";
      g2.addColorStop(0, "rgba(" + warm + ",0.9)");
      g2.addColorStop(1, "rgba(" + warm + ",0)");
      lctx.fillStyle = g2;
      lctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(lit, 0, 0);
    }

    function frame(now) {
      raf = 0;
      if (!visible) return;
      var t = (now - born) / 1000;
      if (now - lastMove > 2600) { // no pointer lately: let the light wander
        light.tx = W * (0.5 + 0.34 * Math.sin(t * 0.23 + seed));
        light.ty = H * (0.46 + 0.26 * Math.sin(t * 0.31 + 1.3));
      }
      var ease = t < 3 ? 0.028 : 0.075;
      light.x += (light.tx - light.x) * ease;
      light.y += (light.ty - light.y) * ease;
      paint();
      raf = window.requestAnimationFrame(frame);
    }
    function start() { if (!raf && visible && !reduce) raf = window.requestAnimationFrame(frame); }

    build();
    painters.push(paint);
    // The light sweeps in from the reading edge.
    light.x = root.dir === "rtl" ? W + 260 : -260; light.y = H * 0.3;
    light.tx = W * 0.5; light.ty = H * 0.45;
    if (reduce) { light.x = W * (root.dir === "rtl" ? 0.7 : 0.3); light.y = H * 0.4; paint(); }

    host.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var rect = host.getBoundingClientRect();
      light.tx = e.clientX - rect.left; light.ty = e.clientY - rect.top;
      lastMove = window.performance.now();
    });
    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () { build(); if (reduce) paint(); }, 180);
    });
    if (hasIO) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        start();
      }).observe(host);
    } else { visible = true; start(); }
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden) start(); });
  }

  /* ------------------------------------------------------------------ */
  /* Journey: the spine fills and each year lights up as it is reached   */
  /* ------------------------------------------------------------------ */
  var timeline = null;
  function initTimeline() {
    var wrap = $("[data-tl]");
    if (!wrap) return;
    var items = $$(".tl__item", wrap);
    var spine = $(".tl__spine", wrap);
    var fill = $(".tl__spine i", wrap);

    function setFill() {
      var last = null;
      items.forEach(function (it) { if (it.classList.contains("is-past")) last = it; });
      var h = 0;
      if (last) {
        var node = $(".tl__node", last).getBoundingClientRect();
        h = Math.max(0, node.top + node.height / 2 - spine.getBoundingClientRect().top);
      }
      fill.style.setProperty("--fill", h.toFixed(1) + "px");
    }
    if (reduce || !hasIO) {
      items.forEach(function (it) { it.classList.add("is-past"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          // Reached once the item passes the lower third of the screen; it stays reached above the screen.
          var reached = entry.isIntersecting || entry.boundingClientRect.top < 0;
          entry.target.classList.toggle("is-past", reached);
        });
        setFill();
      }, { rootMargin: "0px 0px -30% 0px" });
      items.forEach(function (it) { io.observe(it); });
    }
    window.addEventListener("resize", setFill);
    setFill();
    timeline = { update: setFill };
  }

  /* ------------------------------------------------------------------ */
  /* Books: tilt toward the pointer                                      */
  /* ------------------------------------------------------------------ */
  function initBooks() {
    if (!finePointer || reduce) return;
    $$("[data-tilt]").forEach(function (book) {
      var stage = book.closest(".book__stage") || book;
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        stage.classList.add("is-live");
        book.style.setProperty("--ry", (px * 38).toFixed(2) + "deg");
        book.style.setProperty("--rx", (-py * 18).toFixed(2) + "deg");
      });
      stage.addEventListener("pointerleave", function () {
        book.style.removeProperty("--ry");
        book.style.removeProperty("--rx");
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Motto: words light up one after another                             */
  /* ------------------------------------------------------------------ */
  function splitMotto() {
    var q = $("[data-lit]");
    if (!q) return;
    var words = q.textContent.trim().split(/\s+/);
    q.textContent = "";
    words.forEach(function (word, i) {
      var s = doc.createElement("span");
      s.className = "w" + (mottoLit ? " lit" : "");
      s.textContent = word;
      q.appendChild(s);
      if (i < words.length - 1) q.appendChild(doc.createTextNode(" "));
    });
  }
  function lightMotto(instant) {
    $$("[data-lit] .w").forEach(function (w, i) {
      if (instant) w.classList.add("lit");
      else window.setTimeout(function () { w.classList.add("lit"); }, 220 + i * 190);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Pointer effects: magnetic buttons                                   */
  /* ------------------------------------------------------------------ */
  function initPointer() {
    if (!finePointer || reduce) return;
    $$("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + "px");
        btn.style.setProperty("--my", ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.removeProperty("--mx");
        btn.style.removeProperty("--my");
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* CV download                                                         */
  /* On an ordinary website the links download by themselves.            */
  /* Inside Claude's viewer a page cannot start a download, so the file  */
  /* is handed to the viewer through the "downloads" capability.         */
  /* ------------------------------------------------------------------ */
  var CV = { ar: "cv/Ameerah-Bin-Obaid-CV-AR.pdf", en: "cv/Ameerah-Bin-Obaid-CV-EN.pdf" };
  var toastEl = null, toastTimer = 0;
  function toast(text) {
    if (!toastEl) {
      toastEl = doc.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      doc.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    toastEl.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove("is-on"); }, 3600);
  }
  function initCv() {
    // On an ordinary web host the links are plain <a download> and need no script.
    // Inside Claude's viewer a page saves a file through the "downloads" capability instead.
    var tries = 0;
    (function attach() {
      if (window.claude && typeof window.claude.use === "function") { wireCv(); return; }
      if (tries++ < 16) window.setTimeout(attach, 250); // the viewer may add `claude` a moment after load
    })();
  }
  function wireCv() {
    var files = {};      // PDFs fetched ahead of time, so a click can save at once
    var saver = null;    // the capability, once the viewer grants it
    var settled = false;

    function openInstead() {
      // No capability in this view (for example a public link): open the file instead.
      $$("[data-cv]").forEach(function (a) { a.removeAttribute("download"); a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); });
    }
    var ready = window.claude.use("downloads").then(function (ns) {
      saver = ns; settled = true;
      if (!ns) openInstead();
      return ns;
    }, function () { settled = true; openInstead(); return null; });
    ["ar", "en"].forEach(function (k) {
      window.fetch(CV[k]).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { if (b) files[k] = b; }).catch(function () { /* fetched again on click */ });
    });

    function save(which) {
      var name = CV[which].split("/").pop();
      var file = files[which] ? Promise.resolve(files[which]) : window.fetch(CV[which]).then(function (r) { return r.blob(); });
      return file.then(function (blob) { return saver.save({ filename: name, data: blob }); }).then(function () {
        toast(MSG[lang].saved);
      }, function (err) {
        if (err && err.code === "declined") return;
        toast(MSG[lang].fail);
      });
    }
    doc.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("[data-cv]") : null;
      if (!a) return;
      if (settled && !saver) return; // the link now opens the file in a new tab
      e.preventDefault();
      var which = a.getAttribute("data-cv");
      if (which === "auto") which = lang;
      if (saver) { save(which); return; }
      // The viewer has not answered yet: wait a few seconds, then say so plainly.
      toast(MSG[lang].wait);
      var waited = new Promise(function (resolve) { window.setTimeout(function () { resolve(undefined); }, 6000); });
      Promise.race([ready, waited]).then(function (ns) { if (ns) save(which); else toast(MSG[lang].none); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                               */
  /* ------------------------------------------------------------------ */
  var stored = null;
  try { stored = window.localStorage.getItem(KEY); } catch (e) { stored = null; }
  var asked = /[?&]lang=(ar|en)\b/.exec(window.location.search || "");
  var storedTheme = null;
  try { storedTheme = window.localStorage.getItem(THEME_KEY); } catch (e) { storedTheme = null; }
  var askedTheme = /[?&]theme=(light|dark)\b/.exec(window.location.search || "");
  theme = askedTheme ? askedTheme[1] : (storedTheme === "light" ? "light" : "dark");
  applyLang(asked ? asked[1] : (stored === "en" ? "en" : "ar"));
  root.classList.remove("pre-en");
  initNav();
  initReveal();
  initCounters();
  initStory();
  $$("[data-rosettes]").forEach(function (c, i) { rosettes(c, 7 + i * 11); });
  initTimeline();
  initBooks();
  initPointer();
  initCv();
  applyTheme(theme);
})();
