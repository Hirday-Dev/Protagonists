/* Extra sections: Pricing (currency switcher), YouTube facade, Invoice generator,
   Contact card (vCard + QR), and per-route SEO titles.
   Everything runs locally in the visitor's browser — no database. */
(function () {
  var SITE = (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin !== "null" ? window.location.origin + "/" : "https://officialhirdayportfolio.vercel.app/");
  var CHANNEL = "https://www.youtube.com/@HirdayEdits2013";

  /* ---------------- shared currency ---------------- */
  var CURR = {
    INR: { rate: 1, loc: "en-IN", code: "INR" },
    USD: { rate: 83, loc: "en-US", code: "USD" },
    EUR: { rate: 90, loc: "en-IE", code: "EUR" },
    GBP: { rate: 105, loc: "en-GB", code: "GBP" },
    AED: { rate: 22.6, loc: "en-AE", code: "AED" }
  };
  function getCur() {
    try { var c = localStorage.getItem("vpCurrency"); if (c && CURR[c]) return c; } catch (e) {}
    return "INR";
  }
  function setCur(c) { try { localStorage.setItem("vpCurrency", c); } catch (e) {} }
  function fmtINR(inr) {
    var code = getCur(), c = CURR[code];
    try {
      return new Intl.NumberFormat(c.loc, { style: "currency", currency: c.code, maximumFractionDigits: 0 }).format(inr / c.rate);
    } catch (e) { return code + " " + Math.round(inr / c.rate); }
  }
  function fmtRaw(amount) {
    var code = getCur(), c = CURR[code];
    try {
      return new Intl.NumberFormat(c.loc, { style: "currency", currency: c.code, maximumFractionDigits: 2 }).format(amount || 0);
    } catch (e) { return code + " " + (amount || 0).toFixed(2); }
  }

  /* ---------------- styles ---------------- */
  var style = document.createElement("style");
  style.id = "vp2Style";
  style.textContent =
    "@keyframes exIn{from{opacity:0;transform:translateY(26px);filter:blur(6px)}to{opacity:1;transform:none;filter:blur(0)}}" +
    ".vp2-section{padding:90px 0;margin:0 auto;opacity:0;transition:opacity .9s cubic-bezier(.22,1,.36,1)}" +
    ".vp2-section.vp2-in{opacity:1}" +
    ".vp2-section .vp2-h2,.vp2-section .vp2-sub{opacity:0;transform:translateY(24px);filter:blur(5px);transition:opacity .85s cubic-bezier(.22,1,.36,1),transform .85s cubic-bezier(.22,1,.36,1),filter .85s cubic-bezier(.22,1,.36,1)}" +
    ".vp2-section .vp2-sub{transition-delay:.08s}" +
    ".vp2-section.vp2-in .vp2-h2,.vp2-section.vp2-in .vp2-sub{opacity:1;transform:none;filter:none}" +
    ".vp2-status{display:inline-flex;align-items:center;gap:8px;background:rgba(23,16,34,.78);backdrop-filter:blur(10px);border:1px solid #ffffff2a;color:#eae5ec;border-radius:999px;padding:7px 15px;font:600 13px Geist,system-ui,sans-serif;margin-bottom:16px}" +
    ".vp2-dot{width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 10px #3ddc84;animation:vp2Pulse 1.8s ease-in-out infinite}" +
    "@keyframes vp2Pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.65}}" +
    "#vp2Progress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#a87cff,#c2a4ff,#fb8dff);z-index:2147483001;border-radius:0 3px 3px 0}" +
    ".vp2-card,.vp2-video,.vp2-inv-grid{opacity:0;transform:translateY(26px);filter:blur(5px);transition:opacity .85s cubic-bezier(.22,1,.36,1),transform .85s cubic-bezier(.22,1,.36,1),filter .85s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s}" +
    ".vp2-in .vp2-card,.vp2-in .vp2-video,.vp2-in .vp2-inv-grid{opacity:1;transform:none;filter:none}" +
    ".vp2-cards .vp2-card:nth-child(2){transition-delay:.12s}.vp2-cards .vp2-card:nth-child(3){transition-delay:.24s}" +
    ".vp2-videos .vp2-video:nth-child(2){transition-delay:.1s}.vp2-videos .vp2-video:nth-child(3){transition-delay:.2s}.vp2-videos .vp2-video:nth-child(4){transition-delay:.3s}" +
    ".vp2-card:hover{transform:translateY(-5px)!important}" +
    ".vp2-h2{font-size:clamp(38px,5vw,64px);line-height:1.05;font-weight:500;margin:0 0 14px}" +
    ".vp2-h2>span{color:var(--accentColor,#c2a4ff)}" +
    ".vp2-sub{color:#adacac;max-width:640px;line-height:1.7;margin:0 0 30px;font-size:15px}" +
    /* currency switcher */
    ".vp2-curr{display:inline-flex;gap:4px;background:#ffffff0d;border:1px solid #ffffff2a;border-radius:999px;padding:4px;margin-bottom:30px;flex-wrap:wrap}" +
    ".vp2-curr button{background:transparent;border:none;color:#eae5ec;font:600 13px Geist,system-ui,sans-serif;padding:8px 16px;border-radius:999px;cursor:pointer;transition:all .25s}" +
    ".vp2-curr button:hover{color:#c2a4ff}" +
    ".vp2-curr button.vp2-on{background:#c2a4ff;color:#0b080c}" +
    /* pricing cards */
    ".vp2-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}" +
    ".vp2-card{border:1px solid #363636;background:linear-gradient(165deg,#c2a4ff10,#00000045 60%);border-radius:18px;padding:30px 28px;display:flex;flex-direction:column;position:relative;transition:transform .3s,border-color .3s}" +
    ".vp2-card:hover{transform:translateY(-5px);border-color:#c2a4ff}" +
    ".vp2-card.vp2-pop{border-color:#c2a4ff;box-shadow:0 18px 44px rgba(194,164,255,.16)}" +
    ".vp2-badge{position:absolute;top:-13px;left:24px;background:#c2a4ff;color:#0b080c;font-size:12px;font-weight:700;padding:5px 13px;border-radius:999px;letter-spacing:.4px}" +
    ".vp2-card h3{font-size:24px;margin:4px 0 4px}" +
    ".vp2-plan-sub{color:#adacac;font-size:14px;margin:0 0 18px}" +
    ".vp2-from{color:#c2a4ff;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0}" +
    ".vp2-price{font-size:40px;font-weight:700;margin:2px 0 16px}" +
    ".vp2-card ul{list-style:none;margin:0 0 24px;padding:0;flex:1}" +
    ".vp2-card li{color:#ddd6e6;font-size:14px;line-height:1.55;padding:7px 0 7px 24px;position:relative;border-top:1px solid #ffffff10}" +
    ".vp2-card li:before{content:'\\2713';position:absolute;left:2px;color:#c2a4ff;font-weight:700}" +
    ".vp2-cta{display:block;text-align:center;background:#c2a4ff;color:#0b080c;border-radius:999px;padding:13px 20px;font-weight:700;font-size:15px;text-decoration:none;transition:all .25s}" +
    ".vp2-cta:hover{background:#fff;color:#0b080c;transform:translateY(-2px)}" +
    ".vp2-card:not(.vp2-pop) .vp2-cta{background:transparent;color:#eae5ec;border:1px solid #c2a4ff}" +
    ".vp2-card:not(.vp2-pop) .vp2-cta:hover{background:#c2a4ff;color:#0b080c}" +
    ".vp2-note{color:#8f8a96;font-size:13px;margin:16px 0 0}" +
    /* FAQ */
    ".vp2-faq{margin-top:44px;max-width:780px}" +
    ".vp2-faq h3{font-size:22px;margin:0 0 14px}" +
    ".vp2-faq details{border:1px solid #363636;border-radius:12px;padding:14px 18px;margin-bottom:10px;background:#00000035}" +
    ".vp2-faq summary{cursor:pointer;font-weight:600;font-size:15px}" +
    ".vp2-faq p{color:#adacac;line-height:1.7;font-size:14px;margin:10px 0 2px}" +
    /* videos */
    ".vp2-videos{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}" +
    ".vp2-video{background:transparent;border:none;padding:0;text-align:left;cursor:pointer;font-family:inherit;color:inherit}" +
    ".vp2-thumbwrap{display:block;position:relative;border-radius:16px;overflow:hidden;aspect-ratio:4/5;background:#171022;border:1px solid #363636}" +
    ".vp2-thumbwrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}" +
    ".vp2-video:hover .vp2-thumbwrap img{transform:scale(1.05)}" +
    ".vp2-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}" +
    ".vp2-play span{width:58px;height:58px;border-radius:50%;background:rgba(11,8,12,.72);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;border:1px solid #c2a4ff66;transition:transform .25s,background .25s}" +
    ".vp2-play span:after{content:'';border-left:18px solid #c2a4ff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:5px}" +
    ".vp2-video:hover .vp2-play span{transform:scale(1.12);background:#c2a4ff}" +
    ".vp2-video:hover .vp2-play span:after{border-left-color:#0b080c}" +
    ".vp2-vtitle{display:block;font-size:15px;font-weight:600;line-height:1.45;margin:12px 2px 4px;color:#eae5ec}" +
    ".vp2-vmeta{display:block;font-size:13px;color:#8f8a96;margin:0 2px}" +
    ".vp2-frame{width:100%;height:100%;border:0;display:block}" +
    ".vp2-subrow{display:flex;align-items:center;gap:14px;margin-top:26px;flex-wrap:wrap}" +
    ".vp2-subbtn{background:#ff0033;color:#fff;border-radius:999px;padding:11px 24px;font-weight:700;font-size:14px;text-decoration:none;transition:transform .25s}" +
    ".vp2-subbtn:hover{transform:translateY(-2px);color:#fff}" +
    /* invoice */
    ".vp2-inv-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start}" +
    ".vp2-inv-form label{display:block;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#adacac;margin:14px 0 6px}" +
    ".vp2-inv-form input,.vp2-inv-form textarea{width:100%;box-sizing:border-box;background:#ffffff08;border:1px solid #4a3a63;border-radius:12px;color:#eae5ec;padding:11px 13px;font:400 15px Geist,system-ui,sans-serif;outline:none;transition:border-color .25s}" +
    ".vp2-inv-form input:focus,.vp2-inv-form textarea:focus{border-color:#c2a4ff}" +
    ".vp2-inv-items-head,.vp2-inv-row{display:grid;grid-template-columns:1fr 64px 96px 84px 30px;gap:8px;align-items:center;margin-top:8px}" +
    ".vp2-inv-items-head{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#8f8a96;margin-top:16px}" +
    ".vp2-inv-row input{padding:10px}" +
    ".vp2-inv-amt{text-align:right;font-weight:600;font-size:14px}" +
    ".vp2-inv-del{background:transparent;border:1px solid #4a3a63;color:#adacac;border-radius:8px;width:28px;height:36px;cursor:pointer;font-size:15px}" +
    ".vp2-inv-del:hover{color:#ff8f8f;border-color:#ff8f8f}" +
    ".vp2-minirow{display:grid;grid-template-columns:1fr 1fr;gap:14px}" +
    ".vp2-savebtn{margin-top:18px;background:#c2a4ff;color:#0b080c;border:1px solid #c2a4ff;border-radius:999px;padding:12px 26px;font:700 14px Geist,system-ui,sans-serif;cursor:pointer;transition:all .25s}" +
    ".vp2-savebtn:hover{background:#fff;border-color:#fff;transform:translateY(-2px)}" +
    ".vp2-ghostbtn{margin-top:18px;margin-left:10px;background:transparent;color:#eae5ec;border:1px solid #4a3a63;border-radius:999px;padding:12px 22px;font:600 14px Geist,system-ui,sans-serif;cursor:pointer;transition:all .25s}" +
    ".vp2-ghostbtn:hover{border-color:#c2a4ff;color:#c2a4ff}" +
    ".vp2-savedlist{list-style:none;margin:16px 0 0;padding:0}" +
    ".vp2-savedlist li{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #363636;border-radius:10px;padding:9px 12px;margin-bottom:8px;font-size:13px;background:#00000030}" +
    ".vp2-savedlist button{background:none;border:none;color:#c2a4ff;cursor:pointer;font:600 13px Geist,system-ui,sans-serif;padding:2px 4px}" +
    ".vp2-paper{background:#fdfbf7;color:#171022;border-radius:10px;padding:30px 28px;box-shadow:0 24px 50px rgba(0,0,0,.5);position:sticky;top:90px}" +
    ".vp2-paper h3{margin:0;font-size:24px}" +
    ".vp2-paper .vp2-p-meta{color:#6b6478;font-size:13px;margin:4px 0 0}" +
    ".vp2-paper table{width:100%;border-collapse:collapse;margin:20px 0 6px;font-size:14px}" +
    ".vp2-paper th{text-align:left;border-bottom:2px solid #171022;padding:8px 6px}" +
    ".vp2-paper td{border-bottom:1px solid #e3ddda;padding:8px 6px}" +
    ".vp2-paper .r{text-align:right}" +
    ".vp2-paper .vp2-tots{margin-left:auto;width:230px;font-size:14px}" +
    ".vp2-paper .vp2-tots div{display:flex;justify-content:space-between;padding:3px 0}" +
    ".vp2-paper .vp2-grand{border-top:2px solid #171022;font-weight:700;font-size:17px;margin-top:6px;padding-top:8px!important}" +
    ".vp2-paper .vp2-thanks{margin:22px 0 0;color:#6b6478;font-size:13px}" +
    /* contact card row */
    ".vp2-contact-row{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;align-items:flex-start}" +
    ".vp2-qrbox{background:#fff;border-radius:14px;padding:14px;text-align:center;width:190px}" +
    ".vp2-qrbox p{color:#171022;font-size:12px;margin:8px 0 0;word-break:break-all}" +
    "@media(max-width:900px){.vp2-cards{grid-template-columns:1fr}.vp2-videos{grid-template-columns:repeat(2,1fr)}.vp2-inv-grid{grid-template-columns:1fr}.vp2-paper{position:static}}" +
    "@media(max-width:520px){.vp2-videos{grid-template-columns:1fr 1fr}.vp2-inv-items-head{display:none}.vp2-inv-row{grid-template-columns:1fr 58px 72px 28px;gap:6px}.vp2-inv-row .inv-amt{grid-column:1/-1;text-align:left;font-size:12px;color:#c2a4ff}}" +
    "html.is-mobile-device .vp2-section,html.is-mobile-device .vp2-section .vp2-h2,html.is-mobile-device .vp2-section .vp2-sub,html.is-mobile-device .vp2-card,html.is-mobile-device .vp2-video,html.is-mobile-device .vp2-inv-grid{opacity:1!important;transform:none!important;filter:none!important;transition:border-color .25s,box-shadow .25s!important}" +
    "html.is-mobile-device .vp2-section{padding:52px 0!important}" +
    "@media print{body>*{display:none!important}#vp2InvPreview{display:block!important;position:static!important;box-shadow:none!important}}" +
    "@media (prefers-reduced-motion:reduce){.vp2-section,.vp2-card,.vp2-video,.vp2-inv-grid,.vp2-cta{animation:none!important;transition:none!important;opacity:1!important;transform:none!important;filter:none!important}}";
  document.head.appendChild(style);

  /* ---------------- helpers ---------------- */
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
  function insertAfter(newEl, refEl) { if (refEl && refEl.nextSibling) refEl.parentNode.insertBefore(newEl, refEl.nextSibling); else if (refEl && refEl.parentNode) refEl.parentNode.appendChild(newEl); }
  function insertBefore(newEl, refEl) { if (refEl && refEl.parentNode) refEl.parentNode.insertBefore(newEl, refEl); }
  function refreshTriggers() {
    setTimeout(function () { try { window.dispatchEvent(new Event("resize")); } catch (e) {} }, 350);
    try { if (window.ScrollTrigger && window.ScrollTrigger.refresh) window.ScrollTrigger.refresh(); } catch (e) {}
  }
  window.__vp2Refresh = refreshTriggers;

  /* ---------------- pricing ---------------- */
  var PLANS = [
    { name: "Bot Starter", sub: "For Discord servers", inr: 200, pop: false, feats: ["Custom bot for 1 Discord server", "Up to 5 commands — moderation, tickets or welcome", "Embeds & basic role setup help", "Deployed and tested for you", "7 days bug-fix support"] },
    { name: "Business Website", sub: "For businesses & mini businesses", inr: 600, pop: true, feats: ["3–5 page mobile-friendly website", "Contact form straight to your email", "WhatsApp button + call button", "Google Maps & social links", "Basic SEO setup so people find you"] },
    { name: "SaaS Website", sub: "For software products", inr: 1500, pop: false, feats: ["Landing page + dashboard screens", "Sign-up / login setup", "Database & API integration", "Basic admin panel", "Deployment + handover help"] }
  ];

  function buildPricing() {
    var work = document.querySelector(".work-section");
    if (!work || document.querySelector('[data-vp2="pricing"]')) return;
    var cards = PLANS.map(function (p) {
      var feats = p.feats.map(function (f) { return "<li>" + f + "</li>"; }).join("");
      return "<article class='vp2-card" + (p.pop ? " vp2-pop" : "") + "'>" +
        (p.pop ? "<span class='vp2-badge'>Most popular</span>" : "") +
        "<h3>" + p.name + "</h3><p class='vp2-plan-sub'>" + p.sub + "</p>" +
        "<p class='vp2-from'>Starting at</p><p class='vp2-price' data-inr='" + p.inr + "'>" + fmtINR(p.inr) + "</p>" +
        "<ul>" + feats + "</ul>" +
        "<a class='vp2-cta' href='#contact' data-plan='" + p.name + "' data-plan-inr='" + p.inr + "'>Get exact quote</a></article>";
    }).join("");
    var sec = el(
      "<section id='pricing' class='section-container vp2-section' data-vp2='pricing'>" +
      "<h2 class='vp2-h2'>Simple <span>pricing</span></h2>" +
      "<p class='vp2-sub'>Honest starting prices, no hidden charges. Your final quote depends on the features you need — message me and I'll confirm the exact price before any work starts.</p>" +
      "<div class='vp2-curr' role='group' aria-label='Currency'>" +
      ["INR", "USD", "EUR", "GBP", "AED"].map(function (c) { return "<button type='button' data-cur='" + c + "'>" + c + "</button>"; }).join("") +
      "</div>" +
      "<div class='vp2-cards'>" + cards + "</div>" +
      "<p class='vp2-note'>Prices convert at approximate rates for display — your final quote is always confirmed in ₹ first.</p>" +
      "<div class='vp2-faq'><h3>Questions, answered</h3>" +
      "<details><summary>How much will my project actually cost?</summary><p>The starting price covers the basic version. I'll give you one exact quote on email after hearing your requirements — no surprises later, and nothing starts until you agree.</p></details>" +
      "<details><summary>How long does it take?</summary><p>A simple bot or business website is usually a few days. Bigger SaaS work takes longer — I'll tell you a realistic timeline with your quote.</p></details>" +
      "<details><summary>How do we start?</summary><p>Send a message in the contact form below with what you need. I'll reply with price and timeline, we agree, then I build and show you a preview before it goes live.</p></details>" +
      "<details><summary>What if something breaks after delivery?</summary><p>Every plan includes bug-fix support after delivery (7 days for Bot Starter, longer for the others). Small changes after launch can be added anytime — just ask.</p></details>" +
      "</div></section>"
    );
    var pinAnchor = work.closest ? (work.closest(".pin-spacer") || work) : work;
    insertBefore(sec, pinAnchor);
    refreshTriggers();
    sec.querySelectorAll(".vp2-curr button").forEach(function (b) {
      b.addEventListener("click", function () { setCur(b.getAttribute("data-cur")); refreshCurrency(); });
    });
    sec.querySelectorAll(".vp2-cta").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        try { localStorage.setItem("vpPlan", a.getAttribute("data-plan")); } catch (e) {}
        var msg = document.querySelector('textarea[name="message"]');
        if (msg) {
          msg.value = "Hi Hirday, I'm interested in the " + a.getAttribute("data-plan") + " plan (starting " + fmtINR(parseInt(a.getAttribute("data-plan-inr"), 10)) + "). My requirement is: ";
          msg.dispatchEvent(new Event("input", { bubbles: true }));
        }
        var target = document.querySelector(".vp-contact-form") || document.getElementById("contact");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
    refreshCurrency();
  }

  function refreshCurrency() {
    var cur = getCur();
    document.querySelectorAll(".vp2-curr button").forEach(function (b) {
      b.classList.toggle("vp2-on", false);
      b.classList.toggle("vp2-on", b.getAttribute("data-cur") === cur);
      if (b.getAttribute("data-cur") === cur) b.classList.add("vp2-on");
    });
    document.querySelectorAll(".vp2-price[data-inr]").forEach(function (p) {
      var v = fmtINR(parseInt(p.getAttribute("data-inr"), 10));
      if (p.textContent !== v) {
        p.textContent = v;
        if (p.animate) p.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "cubic-bezier(.22,1,.36,1)" });
      }
    });
    var lbl = document.querySelector(".vp2-inv-curlabel");
    if (lbl) lbl.textContent = "Amounts in " + cur;
    if (window.__vp2Recalc) window.__vp2Recalc();
  }

  function addPricingNav() {
    var ul = document.querySelector(".header ul");
    if (!ul || ul.querySelector('[data-vp2="pricing-link"]')) return;
    var first = ul.querySelector("li");
    var li = document.createElement("li");
    li.innerHTML = first ? first.innerHTML : '<a href="#pricing">PRICING</a>';
    var a = li.querySelector("a");
    if (a) {
      a.textContent = "PRICING";
      a.setAttribute("href", "#pricing");
      if (a.hasAttribute("data-href")) a.setAttribute("data-href", "#pricing");
      a.setAttribute("data-vp2", "pricing-link");
      a.addEventListener("click", function (ev) { var t = document.getElementById("pricing"); if (t) { ev.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); } });
    }
    ul.appendChild(li);
  }

  /* ---------------- YouTube facade ---------------- */
  var VIDEOS = [
    { id: "JVyIKfwzOG8", title: "Boys' Favourite Games — Pt 1", meta: "6.6K views" },
    { id: "ND0zYucYn_g", title: "Boys' Favourite Games — Pt 2", meta: "4.1K views" },
    { id: "W2j9YZ6gnp0", title: "Girls vs Boys: Favourite Games", meta: "798 views" },
    { id: "DSCSOXdFHqQ", title: "Things Gamers Hate", meta: "1.8K views" }
  ];
  function buildVideos() {
    var anchor = document.querySelector(".techstack-new") || document.querySelector(".techstack");
    if (!anchor || document.querySelector('[data-vp2="videos"]')) return;
    var cards = VIDEOS.map(function (v) {
      return "<button type='button' class='vp2-video' data-vid='" + v.id + "' aria-label='Play video: " + v.title + "'>" +
        "<span class='vp2-thumbwrap'><img loading='lazy' src='https://i.ytimg.com/vi/" + v.id + "/oardefault.jpg' onerror=\"this.onerror=null;this.src='https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg'\" alt='" + v.title + "'><span class='vp2-play'><span></span></span></span>" +
        "<span class='vp2-vtitle'>" + v.title + "</span><span class='vp2-vmeta'>" + v.meta + " • Shorts</span></button>";
    }).join("");
    var sec = el(
      "<section id='videos' class='section-container vp2-section' data-vp2='videos'>" +
      "<h2 class='vp2-h2'>Watch my <span>videos</span></h2>" +
      "<p class='vp2-sub'>Shorts from my channel <strong style='color:#eae5ec'>@HirdayEdits2013</strong> — tap any thumbnail to play it right here.</p>" +
      "<div class='vp2-videos'>" + cards + "</div>" +
      "<div class='vp2-subrow'><span style='width:44px;height:44px;border-radius:50%;background:#c2a4ff;color:#0b080c;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:19px'>H</span>" +
      "<span><strong>Hirday Edits</strong><br><span style='color:#8f8a96;font-size:13px'>@HirdayEdits2013</span></span>" +
      "<a class='vp2-subbtn' href='" + CHANNEL + "?sub_confirmation=1' target='_blank' rel='noopener noreferrer'>Subscribe</a></div>" +
      "</section>"
    );
    insertBefore(sec, anchor);
    refreshTriggers();
    sec.querySelectorAll(".vp2-video").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-vid");
        var wrap = btn.querySelector(".vp2-thumbwrap");
        if (wrap) wrap.innerHTML = "<iframe class='vp2-frame' src='https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0' title='YouTube video' allow='accelerometer; autoplay; encrypted-media; picture-in-picture' allowfullscreen></iframe>";
        btn.style.cursor = "default";
      });
    });
  }

  /* ---------------- Invoice generator ---------------- */
  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function buildInvoice() {
    var contact = document.querySelector(".contact-section");
    if (!contact || document.querySelector('[data-vp2="invoice"]')) return;
    var sec = el(
      "<section id='invoice' class='section-container vp2-section' data-vp2='invoice'>" +
      "<h2 class='vp2-h2'>Free invoice <span>generator</span></h2>" +
      "<p class='vp2-sub'>For mini businesses — make a bill in seconds, then print or save it. Everything stays in your browser on this device; nothing is uploaded anywhere.</p>" +
      "<div class='vp2-inv-grid'>" +
      "<form class='vp2-inv-form' id='vp2InvForm' autocomplete='off'>" +
      "<label>Your business name</label><input id='invFrom' placeholder='e.g. Sharma Store'>" +
      "<label>Your phone / email (shown on bill)</label><input id='invFromMeta' placeholder='Optional'>" +
      "<div class='vp2-minirow'><div><label>Bill to</label><input id='invTo' placeholder='Customer name'></div>" +
      "<div><label>Date</label><input id='invDate' type='date'></div></div>" +
      "<div class='vp2-inv-items-head'><span>Item</span><span>Qty</span><span>Rate</span><span style='text-align:right'>Amount</span><span></span></div>" +
      "<div id='invItems'></div>" +
      "<button type='button' class='vp2-ghostbtn' id='invAdd' style='margin-left:0'>+ Add item</button>" +
      "<div class='vp2-minirow'><div><label>GST %</label><input id='invGst' type='number' min='0' step='0.1' value='0'></div>" +
      "<div><label>Discount</label><input id='invDisc' type='number' min='0' step='0.01' value='0'></div></div>" +
      "<p class='vp2-note vp2-inv-curlabel' style='margin-top:10px'>Amounts in INR</p>" +
      "<button type='button' class='vp2-savebtn' id='invSave'>Save invoice</button>" +
      "<button type='button' class='vp2-ghostbtn' id='invPrint'>Print / Save PDF</button>" +
      "<ul class='vp2-savedlist' id='invSavedList'></ul>" +
      "</form>" +
      "<div class='vp2-paper' id='vp2InvPreview'>" +
      "<h3 id='pvFrom'>Your Business</h3><p class='vp2-p-meta' id='pvFromMeta'></p>" +
      "<p class='vp2-p-meta' id='pvNoDate' style='margin-top:10px'></p>" +
      "<p style='margin:14px 0 0;font-size:14px'>Bill to: <strong id='pvTo'>—</strong></p>" +
      "<table><thead><tr><th>Item</th><th class='r'>Qty</th><th class='r'>Rate</th><th class='r'>Amount</th></tr></thead><tbody id='pvRows'></tbody></table>" +
      "<div class='vp2-tots'><div><span>Subtotal</span><span id='pvSub'>0</span></div>" +
      "<div><span id='pvGstLabel'>GST</span><span id='pvGst'>0</span></div>" +
      "<div><span>Discount</span><span id='pvDisc'>0</span></div>" +
      "<div class='vp2-grand'><span>Total</span><span id='pvTotal'>0</span></div></div>" +
      "<p class='vp2-thanks'>Thank you for your business!</p>" +
      "</div></div></section>"
    );
    insertBefore(sec, contact);
    refreshTriggers();

    var form = sec.querySelector("#vp2InvForm");
    var itemsBox = sec.querySelector("#invItems");
    var seq = lsGet("vpInvoiceSeq", 1);
    var draft = lsGet("vpInvoiceDraft", null);

    function today() { var d = new Date(); return d.toISOString().slice(0, 10); }
    function money(n) { return fmtRaw(Math.round((n || 0) * 100) / 100); }

    function addRow(item) {
      var row = document.createElement("div");
      row.className = "vp2-inv-row";
      row.innerHTML = "<input class='inv-desc' placeholder='Item name'>" +
        "<input class='inv-qty' type='number' min='0' step='1' value='1'>" +
        "<input class='inv-rate' type='number' min='0' step='0.01' placeholder='0'>" +
        "<span class='inv-amt'>0</span>" +
        "<button type='button' class='vp2-inv-del' aria-label='Remove item'>×</button>";
      if (item) {
        row.querySelector(".inv-desc").value = item.desc || "";
        row.querySelector(".inv-qty").value = item.qty != null ? item.qty : 1;
        row.querySelector(".inv-rate").value = item.rate != null ? item.rate : "";
      }
      row.querySelector(".vp2-inv-del").addEventListener("click", function () {
        if (itemsBox.children.length > 1) row.remove();
        recalc();
      });
      itemsBox.appendChild(row);
      return row;
    }

    function readState() {
      var items = [];
      itemsBox.querySelectorAll(".vp2-inv-row").forEach(function (r) {
        items.push({
          desc: r.querySelector(".inv-desc").value,
          qty: parseFloat(r.querySelector(".inv-qty").value) || 0,
          rate: parseFloat(r.querySelector(".inv-rate").value) || 0
        });
      });
      return {
        from: sec.querySelector("#invFrom").value, fromMeta: sec.querySelector("#invFromMeta").value,
        to: sec.querySelector("#invTo").value, date: sec.querySelector("#invDate").value,
        no: sec.querySelector("#invNoVal") ? sec.querySelector("#invNoVal").textContent : "",
        items: items,
        gst: parseFloat(sec.querySelector("#invGst").value) || 0,
        disc: parseFloat(sec.querySelector("#invDisc").value) || 0
      };
    }

    function recalc() {
      var st = readState();
      var rowsHtml = "", sub = 0;
      st.items.forEach(function (it) {
        var amt = (it.qty || 0) * (it.rate || 0);
        sub += amt;
        rowsHtml += "<tr><td>" + (it.desc.replace(/</g, "&lt;") || "—") + "</td><td class='r'>" + (it.qty || 0) + "</td><td class='r'>" + money(it.rate) + "</td><td class='r'>" + money(amt) + "</td></tr>";
      });
      var gstAmt = sub * (st.gst || 0) / 100;
      var total = Math.max(0, sub + gstAmt - (st.disc || 0));
      itemsBox.querySelectorAll(".vp2-inv-row").forEach(function (r, i) {
        r.querySelector(".inv-amt").textContent = money((st.items[i].qty || 0) * (st.items[i].rate || 0));
      });
      sec.querySelector("#pvFrom").textContent = st.from || "Your Business";
      sec.querySelector("#pvFromMeta").textContent = st.fromMeta || "";
      sec.querySelector("#pvTo").textContent = st.to || "—";
      var noTxt = "Invoice #" + (st.no || ("INV-" + String(seq).padStart(4, "0")));
      sec.querySelector("#pvNoDate").textContent = noTxt + (st.date ? "  •  " + st.date : "");
      sec.querySelector("#pvRows").innerHTML = rowsHtml || "<tr><td colspan='4'>No items yet</td></tr>";
      sec.querySelector("#pvSub").textContent = money(sub);
      sec.querySelector("#pvGstLabel").textContent = "GST" + (st.gst ? " (" + st.gst + "%)" : "");
      sec.querySelector("#pvGst").textContent = money(gstAmt);
      sec.querySelector("#pvDisc").textContent = "− " + money(st.disc || 0);
      sec.querySelector("#pvTotal").textContent = money(total);
      lsSet("vpInvoiceDraft", st);
      return { state: st, total: total };
    }
    window.__vp2Recalc = recalc;

    /* saved invoices */
    function renderSaved() {
      var list = lsGet("vpInvoices", []);
      var ul = sec.querySelector("#invSavedList");
      ul.innerHTML = "";
      list.slice().reverse().forEach(function (inv, ri) {
        var idx = list.length - 1 - ri;
        var li = document.createElement("li");
        li.innerHTML = "<span><strong>" + (inv.no || "Invoice") + "</strong> · " + (inv.to || "—") + " · " + inv.totalLabel + "</span>";
        var loadBtn = document.createElement("button"); loadBtn.type = "button"; loadBtn.textContent = "Open";
        loadBtn.addEventListener("click", function () { loadInvoice(inv); });
        var delBtn = document.createElement("button"); delBtn.type = "button"; delBtn.textContent = "Delete";
        delBtn.addEventListener("click", function () {
          var arr = lsGet("vpInvoices", []); arr.splice(idx, 1); lsSet("vpInvoices", arr); renderSaved();
        });
        li.appendChild(loadBtn); li.appendChild(delBtn);
        ul.appendChild(li);
      });
    }
    function loadInvoice(inv) {
      sec.querySelector("#invFrom").value = inv.from || "";
      sec.querySelector("#invFromMeta").value = inv.fromMeta || "";
      sec.querySelector("#invTo").value = inv.to || "";
      sec.querySelector("#invDate").value = inv.date || today();
      sec.querySelector("#invGst").value = inv.gst || 0;
      sec.querySelector("#invDisc").value = inv.disc || 0;
      var nov = sec.querySelector("#invNoVal");
      if (nov) nov.textContent = inv.no || "";
      itemsBox.innerHTML = "";
      (inv.items && inv.items.length ? inv.items : [{}]).forEach(addRow);
      recalc();
    }

    /* init */
    var noSpan = document.createElement("span");
    noSpan.id = "invNoVal"; noSpan.style.display = "none";
    form.appendChild(noSpan);
    if (draft && (draft.from || draft.to || (draft.items && draft.items.length))) {
      loadInvoice(draft);
      if (draft.no) noSpan.textContent = draft.no;
    } else {
      sec.querySelector("#invDate").value = today();
      addRow();
    }
    noSpan.textContent = noSpan.textContent || ("INV-" + String(seq).padStart(4, "0"));
    recalc(); renderSaved();

    sec.querySelector("#invAdd").addEventListener("click", function () { addRow(); recalc(); });
    form.addEventListener("input", function () { recalc(); });
    sec.querySelector("#invSave").addEventListener("click", function () {
      var r = recalc();
      var arr = lsGet("vpInvoices", []);
      r.state.no = noSpan.textContent;
      r.state.totalLabel = money(r.total);
      r.state.savedAt = Date.now();
      arr.push(r.state);
      if (arr.length > 20) arr = arr.slice(arr.length - 20);
      lsSet("vpInvoices", arr);
      seq++; lsSet("vpInvoiceSeq", seq);
      noSpan.textContent = "INV-" + String(seq).padStart(4, "0");
      renderSaved(); recalc();
    });
    sec.querySelector("#invPrint").addEventListener("click", function () { recalc(); window.print(); });
  }

  /* ---------------- contact card (vCard + QR) ---------------- */
  function downloadVCard() {
    var v = ["BEGIN:VCARD", "VERSION:3.0", "FN:Hirday", "TITLE:Coder - Discord Bots, SaaS & Business Websites",
      "EMAIL;TYPE=INTERNET:hirdayfl@gmail.com", "URL:" + SITE, "URL:" + CHANNEL,
      "NOTE:I build Discord bots, SaaS websites and business websites for businesses and mini businesses.",
      "END:VCARD"].join("\r\n");
    var blob = new Blob([v], { type: "text/vcard" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "hirday.vcf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
  }
  function buildContactCard() {
    /* CTA row button */
    var cta = document.querySelector(".cta-buttons");
    if (cta && !cta.querySelector(".vp2-save-contact")) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "cta-btn cta-btn-play vp2-save-contact";
      b.textContent = "Save my contact";
      b.setAttribute("data-cursor", "disable");
      b.addEventListener("click", downloadVCard);
      cta.appendChild(b);
    }
    /* buttons + QR under the contact form */
    var form = document.querySelector(".vp-contact-form");
    if (!form || form.querySelector(".vp2-contact-row")) return;
    var row = el(
      "<div class='vp2-contact-row'>" +
      "<button type='button' class='vp2-savebtn' id='vp2VcfBtn' style='margin-top:0'>Save my contact (vCard)</button>" +
      "<button type='button' class='vp2-ghostbtn' id='vp2QrBtn' style='margin-top:0'>Show QR code</button>" +
      "<div class='vp2-qrbox' id='vp2QrBox' hidden><div id='vp2QrCode'></div><p>" + SITE + "</p></div>" +
      "</div>"
    );
    form.appendChild(row);
    row.querySelector("#vp2VcfBtn").addEventListener("click", downloadVCard);
    row.querySelector("#vp2QrBtn").addEventListener("click", function () {
      var box = row.querySelector("#vp2QrBox");
      var open = box.hidden;
      box.hidden = !open;
      this.textContent = open ? "Hide QR code" : "Show QR code";
      if (open && !box.querySelector("canvas,img")) {
        loadQR(function () {
          var target = row.querySelector("#vp2QrCode");
          if (window.QRCode) {
            new window.QRCode(target, { text: SITE, width: 160, height: 160, colorDark: "#0b080c", colorLight: "#ffffff" });
          } else {
            var img = document.createElement("img");
            img.width = 160; img.height = 160; img.alt = "QR code for Hirday website";
            img.src = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" + encodeURIComponent(SITE);
            target.appendChild(img);
          }
        });
      }
    });
  }
  var qrLoading = false;
  function loadQR(cb) {
    if (window.QRCode) { cb(); return; }
    if (qrLoading) { setTimeout(function () { loadQR(cb); }, 300); return; }
    qrLoading = true;
    var s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    s.onload = function () { cb(); };
    s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  /* ---------------- per-route SEO titles ---------------- */
  var ROUTES = {
    "/": { t: "Hirday - Coder | Discord Bots, SaaS & Business Websites", d: "Hirday builds Discord bots, SaaS websites and business websites for businesses and mini businesses. Starting at ₹200. Email hirdayfl@gmail.com." },
    "/myworks": { t: "My Work - Discord Bots, SaaS & Business Websites | Hirday", d: "See Hirday's work: custom Discord bots, SaaS websites and business websites for businesses and mini businesses." },
    "/play": { t: "Play Chess & Chat with Hirday's Assistant | Hirday", d: "Play chess against the engine on this page and chat with Hirday's website assistant about Discord bots and websites." }
  };
  var lastPath = "";
  function routeMeta() {
    var path = location.pathname;
    if (path === lastPath) return;
    lastPath = path;
    var r = ROUTES[path] || ROUTES["/"];
    document.title = r.t;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", r.d);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", r.t);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", r.d);
  }

  /* ---------------- boot / keep-alive ---------------- */
  function buildStatus() {
    var intro = document.querySelector(".landing-intro");
    if (!intro || intro.querySelector('[data-vp2="status"]')) return;
    var pill = el("<div class='vp2-status' data-vp2='status'><span class='vp2-dot'></span>Available for new projects</div>");
    var h2 = intro.querySelector("h2");
    if (h2) intro.insertBefore(pill, h2); else intro.appendChild(pill);
  }
  function updateProgress() {
    var bar = document.getElementById("vp2Progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "vp2Progress";
      document.body.appendChild(bar);
    }
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }

  function ensureAll() {
    buildStatus();
    updateProgress();
    document.querySelectorAll(".vp2-section:not(.vp2-in)").forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.88) s.classList.add("vp2-in");
    });
    routeMeta();
    buildPricing();
    addPricingNav();
    buildVideos();
    buildInvoice();
    buildContactCard();
  }
  ensureAll();
  window.addEventListener("scroll", updateProgress, { passive: true });
  setInterval(ensureAll, 1200);
  var deb2;
  new MutationObserver(function () { clearTimeout(deb2); deb2 = setTimeout(ensureAll, 300); }).observe(document.body, { childList: true, subtree: true });
  window.__vp2RefreshCurrency = refreshCurrency;
})();
