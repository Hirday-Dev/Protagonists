/* Extra sections: Pricing (currency switcher), YouTube facade, Invoice generator,
   Contact card (vCard + QR), Spiral scroll reveals, Discord links, and per-route SEO titles.
   Everything runs locally in the visitor's browser — no database. */
(function () {
  var SITE = (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin !== "null" ? window.location.origin + "/" : "https://officialhirdayportfolio.vercel.app/");
  var CHANNEL = "https://www.youtube.com/@HRDX_EDITX";
  var DISCORD = "https://discord.gg/UzhDuAbs74";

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
      return new Intl.NumberFormat(c.loc, { style: "currency", currency: c.code, maximumFractionDigits: code === "INR" ? 0 : 2 }).format(inr / c.rate);
    } catch (e) { return code + " " + Math.round(inr / c.rate); }
  }
  function fmtPlanPrice(p, curOverride) {
    var code = curOverride || getCur();
    if (code === "INR") return p.inrLabel;
    if (code === "USD") return p.usdLabel;
    var c = CURR[code] || CURR.INR;
    try {
      var nf = new Intl.NumberFormat(c.loc, { style: "currency", currency: c.code, maximumFractionDigits: 2 });
      return nf.format(p.inrMin / c.rate) + " – " + nf.format(p.inrMax / c.rate);
    } catch (e) {
      return code + " " + (p.inrMin / c.rate).toFixed(2) + " – " + (p.inrMax / c.rate).toFixed(2);
    }
  }
  function fmtPlanAlt(p) {
    var code = getCur();
    return code === "USD" ? p.inrLabel : p.usdLabel;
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
    "@keyframes exIn{from{opacity:0;transform:translate3d(-20px,36px,0) rotate(-4deg) scale(.94)}to{opacity:1;transform:none}}" +
    ".vp2-section{padding:90px 0;margin:0 auto;opacity:0;transform:translate3d(-18px,32px,0) rotate(-2deg) scale(.97);transition:opacity .75s cubic-bezier(.22,1,.36,1),transform .75s cubic-bezier(.22,1,.36,1)}" +
    ".vp2-section.vp2-in{opacity:1;transform:none}" +
    ".vp2-section .vp2-h2,.vp2-section .vp2-sub{opacity:0;transform:translate3d(0,22px,0);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}" +
    ".vp2-section .vp2-sub{transition-delay:.07s}" +
    ".vp2-section.vp2-in .vp2-h2,.vp2-section.vp2-in .vp2-sub{opacity:1;transform:none}" +
    ".vp2-status{display:inline-flex;align-items:center;gap:8px;background:rgba(23,16,34,.78);backdrop-filter:blur(10px);border:1px solid #ffffff2a;color:#eae5ec;border-radius:999px;padding:7px 15px;font:600 13px Geist,system-ui,sans-serif;margin-bottom:16px}" +
    ".vp2-dot{width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 10px #3ddc84;animation:vp2Pulse 1.8s ease-in-out infinite}" +
    "@keyframes vp2Pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.65}}" +
    "#vp2Progress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#a87cff,#c2a4ff,#fb8dff);z-index:2147483001;border-radius:0 3px 3px 0}" +
    ".vp2-card,.vp2-video,.vp2-inv-grid{opacity:0;transform:translate3d(-22px,38px,0) rotate(-5deg) scale(.93);transition:opacity .75s cubic-bezier(.22,1,.36,1),transform .75s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s}" +
    ".vp2-cards .vp2-card:nth-child(2n),.vp2-videos .vp2-video:nth-child(2n){transform:translate3d(22px,38px,0) rotate(5deg) scale(.93)}" +
    ".vp2-in .vp2-card,.vp2-in .vp2-video,.vp2-in .vp2-inv-grid{opacity:1;transform:none}" +
    ".vp2-cards .vp2-card:nth-child(2){transition-delay:.1s}.vp2-cards .vp2-card:nth-child(3){transition-delay:.2s}" +
    ".vp2-videos .vp2-video:nth-child(2){transition-delay:.08s}.vp2-videos .vp2-video:nth-child(3){transition-delay:.16s}.vp2-videos .vp2-video:nth-child(4){transition-delay:.24s}" +
    "@media(hover:hover){.vp2-card:hover{transform:translateY(-5px)!important;border-color:#c2a4ff}}" +
    ".vp2-h2{font-size:clamp(34px,5vw,64px);line-height:1.05;font-weight:500;margin:0 0 14px;font-style:normal}" +
    ".vp2-h2>span{color:var(--accentColor,#c2a4ff)}" +
    ".vp2-sub{color:#adacac;max-width:660px;line-height:1.7;margin:0 0 30px;font-size:15px;font-style:normal}" +
    /* currency switcher */
    ".vp2-curr{display:inline-flex;gap:4px;background:#ffffff0d;border:1px solid #ffffff2a;border-radius:999px;padding:4px;margin-bottom:30px;flex-wrap:wrap}" +
    ".vp2-curr button{background:transparent;border:none;color:#eae5ec;font:600 13px Geist,system-ui,sans-serif;padding:8px 16px;border-radius:999px;cursor:pointer;transition:all .25s;font-style:normal}" +
    ".vp2-curr button:hover{color:#c2a4ff}" +
    ".vp2-curr button.vp2-on{background:#c2a4ff;color:#0b080c}" +
    /* pricing cards — clean, unsloped, decorative dividers */
    ".vp2-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:stretch}" +
    ".vp2-card,.vp2-card *{font-style:normal!important}" +
    ".vp2-card{border:1px solid #363636;border-top:3px solid #6b4fa3;background:linear-gradient(170deg,#c2a4ff12,#0b080ce8 62%);border-radius:18px;padding:28px 24px 26px;display:flex;flex-direction:column;position:relative;transition:transform .3s,border-color .3s,box-shadow .3s}" +
    ".vp2-card.vp2-pop{border-color:#c2a4ff;border-top-color:#c2a4ff;box-shadow:0 18px 44px rgba(194,164,255,.16)}" +
    ".vp2-badge{position:absolute;top:-13px;right:20px;background:#c2a4ff;color:#0b080c;font-size:11px;font-weight:700;padding:5px 13px;border-radius:999px;letter-spacing:.6px;text-transform:uppercase}" +
    ".vp2-tier-head{display:flex;align-items:center;gap:10px;margin:0 0 8px}" +
    ".vp2-tier-tag{font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#c2a4ff;background:#c2a4ff18;border:1px solid #c2a4ff40;padding:3px 10px;border-radius:6px}" +
    ".vp2-tier-rule{flex:1;height:1px;background:linear-gradient(90deg,#c2a4ff55,transparent)}" +
    ".vp2-card h3{font-size:25px;font-weight:700;margin:2px 0 12px;color:#fff;letter-spacing:.2px}" +
    ".vp2-pricebox{background:#ffffff07;border:1px solid #ffffff16;border-radius:12px;padding:13px 14px;margin:0 0 10px}" +
    ".vp2-from{color:#adacac;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 4px}" +
    ".vp2-price{font-size:26px;font-weight:700;color:#fff;margin:0;line-height:1.25}" +
    ".vp2-or-row{display:flex;align-items:center;gap:8px;margin:7px 0 3px}" +
    ".vp2-or-line{flex:1;height:1px;background:#ffffff1a}" +
    ".vp2-or-txt{font-size:10px;font-weight:700;letter-spacing:1.8px;color:#8f8a96;text-transform:uppercase}" +
    ".vp2-altprice{font-size:15px;font-weight:600;color:#c2a4ff;margin:0}" +
    ".vp2-vary{font-size:12px;color:#9d97a6;margin:0 0 14px;line-height:1.45}" +
    ".vp2-core{background:#c2a4ff0c;border-left:2px solid #c2a4ff;border-radius:0 8px 8px 0;padding:10px 12px;margin:0 0 16px;font-size:13px;line-height:1.55;color:#ddd6e6}" +
    ".vp2-core strong{color:#fff;font-weight:600}" +
    ".vp2-sec-label{font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#c2a4ff;margin:0 0 8px;display:flex;align-items:center;gap:8px}" +
    ".vp2-sec-label:after{content:'';flex:1;height:1px;background:#ffffff14}" +
    ".vp2-card ul{list-style:none;margin:0 0 16px;padding:0;flex:1}" +
    ".vp2-card li{color:#ddd6e6;font-size:13.5px;line-height:1.5;padding:6px 0 6px 20px;position:relative;border-top:1px solid #ffffff0d}" +
    ".vp2-card li:first-child{border-top:none}" +
    ".vp2-card li:before{content:'\\203A';position:absolute;left:3px;top:4px;color:#c2a4ff;font-weight:700;font-size:17px;line-height:1.3}" +
    ".vp2-meta-grid{border-top:1px solid #ffffff16;padding-top:12px;margin-bottom:16px;display:flex;flex-direction:column;gap:7px;font-size:12.5px;line-height:1.5;color:#bdb7c7}" +
    ".vp2-meta-grid div strong{color:#fff;font-weight:600}" +
    ".vp2-extras{background:#ffffff06;border:1px dashed #c2a4ff4d;border-radius:10px;padding:11px 12px;margin-bottom:18px}" +
    ".vp2-extras-head{font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#c2a4ff;margin:0 0 6px;display:flex;justify-content:space-between;align-items:center}" +
    ".vp2-extras-head span{font-size:11px;font-weight:500;color:#9d97a6;text-transform:none;letter-spacing:0}" +
    ".vp2-extras p{margin:4px 0;font-size:12.5px;line-height:1.45;color:#ddd6e6}" +
    ".vp2-cta{display:block;text-align:center;background:#c2a4ff;color:#0b080c;border-radius:999px;padding:13px 20px;font-weight:700;font-size:14.5px;text-decoration:none;transition:all .25s;margin-top:auto}" +
    ".vp2-cta:hover{background:#fff;color:#0b080c;transform:translateY(-2px)}" +
    ".vp2-card:not(.vp2-pop) .vp2-cta{background:transparent;color:#eae5ec;border:1px solid #c2a4ff}" +
    ".vp2-card:not(.vp2-pop) .vp2-cta:hover{background:#c2a4ff;color:#0b080c}" +
    ".vp2-note{color:#8f8a96;font-size:13px;margin:16px 0 0}" +
    /* Discord invite banner under pricing */
    ".vp2-discord-bar{margin-top:26px;padding:20px 24px;border-radius:16px;border:1px solid rgba(88,101,242,.45);background:linear-gradient(135deg,rgba(88,101,242,.16),rgba(194,164,255,.08));display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}" +
    ".vp2-discord-bar h4{margin:0 0 4px;font-size:18px;font-weight:600;color:#fff}" +
    ".vp2-discord-bar p{margin:0;font-size:13.5px;color:#c8c2d2;line-height:1.5}" +
    ".vp2-discord-btn{display:inline-flex;align-items:center;gap:8px;background:#5865F2;color:#fff!important;border-radius:999px;padding:12px 24px;font-weight:700;font-size:14px;text-decoration:none;transition:transform .25s,box-shadow .25s,background .25s;white-space:nowrap}" +
    ".vp2-discord-btn:hover{background:#6d78ff;transform:translateY(-2px);box-shadow:0 10px 28px rgba(88,101,242,.4)}" +
    ".vp2-cta-discord{background:rgba(88,101,242,.22)!important;color:#fff!important;border:1px solid rgba(114,137,218,.65)!important}" +
    ".vp2-cta-discord:hover{background:#5865F2!important;border-color:#5865F2!important;box-shadow:0 8px 30px rgba(88,101,242,.45)!important}" +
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
    "@media(max-width:1080px){.vp2-cards{grid-template-columns:1fr}.vp2-videos{grid-template-columns:repeat(2,1fr)}.vp2-inv-grid{grid-template-columns:1fr}.vp2-paper{position:static}}" +
    "@media(max-width:520px){.vp2-videos{grid-template-columns:1fr 1fr}.vp2-inv-items-head{display:none}.vp2-inv-row{grid-template-columns:1fr 58px 72px 28px;gap:6px}.vp2-inv-row .inv-amt{grid-column:1/-1;text-align:left;font-size:12px;color:#c2a4ff}.vp2-discord-bar{padding:18px 16px}}" +
    "html.is-mobile-device .vp2-section{padding:54px 0!important}" +
    "@media print{body>*{display:none!important}#vp2InvPreview{display:block!important;position:static!important;box-shadow:none!important}}" +
    "@media (prefers-reduced-motion:reduce){.vp2-section,.vp2-card,.vp2-video,.vp2-inv-grid,.vp2-cta{animation:none!important;transition:none!important;opacity:1!important;transform:none!important}}";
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

  /* ---------------- Spiral scroll reveal engine (Android/mobile) ---------------- */
  var spiralObserver = null;
  var spiralIndex = 0;

  function revealSpiralEl(node) {
    if (!node || node.classList.contains("vp-spiral-in")) return;
    node.classList.add("vp-spiral-in");
    if (spiralObserver) spiralObserver.unobserve(node);
  }

  function scanSpiralViewport() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    document.querySelectorAll(".vp-spiral-ready:not(.vp-spiral-in)").forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > -40) revealSpiralEl(node);
    });
    document.querySelectorAll(".vp2-section:not(.vp2-in)").forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top < vh * 0.94) s.classList.add("vp2-in");
    });
  }

  function initSpiralScroll() {
    var isMob = Boolean(window.__IS_MOBILE_DEVICE || document.documentElement.classList.contains("is-mobile-device"));
    if (!isMob) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!spiralObserver && "IntersectionObserver" in window) {
      spiralObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) revealSpiralEl(entry.target);
        });
      }, { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });
    }

    var targets = document.querySelectorAll(
      ".about-me, .what-box h2, .what-content, .career-section h2, .career-info-box, " +
      ".work-section h2, .work-box, .techstack-content h2, .techstack-row, " +
      ".cta-buttons, .contact-section h3, .contact-box, .vp-contact-form, .vp2-discord-bar"
    );

    var vh = window.innerHeight || 800;
    targets.forEach(function (node) {
      if (node.dataset.vpSpiralBound) return;
      node.dataset.vpSpiralBound = "1";
      var dir = (spiralIndex++ % 2 === 0) ? "vp-spiral-left" : "vp-spiral-right";
      node.classList.add("vp-spiral-ready", dir);
      var rect = node.getBoundingClientRect();
      if (rect.top < vh * 0.95) {
        revealSpiralEl(node);
      } else if (spiralObserver) {
        spiralObserver.observe(node);
      } else {
        revealSpiralEl(node);
      }
    });
  }

  /* ---------------- pricing (Plan 1 -> Plan 2 -> Plan 3, cheaper to expensive) ---------------- */
  var PLANS = [
    {
      tier: "Plan 01",
      name: "Standard Plan",
      badge: "",
      pop: false,
      inrMin: 100,
      inrMax: 200,
      inrLabel: "₹100 – ₹200",
      usdLabel: "$1.10 – $2.10",
      core: "Clean channel hierarchy, standard roles/permissions, basic welcome bot, and standard moderation.",
      includes: [
        "Up to 50 Channels / VCs",
        "Up to 25 Roles + Permission Setup",
        "Channel permission setup",
        "Basic Bots (Up to 2–3 Bots) + Basic Setup"
      ],
      turnaround: "Can take up to 1–3 Days depending on your slot and needs.",
      postDelivery: "Up to 24 hours",
      bestFor: "Small Gaming Clans & Social Communities",
      extras: []
    },
    {
      tier: "Plan 02",
      name: "Pro Plan",
      badge: "Most Popular",
      pop: true,
      inrMin: 500,
      inrMax: 1000,
      inrLabel: "₹500 – ₹1,000",
      usdLabel: "$5.10 – $10.10",
      core: "Advanced aesthetic layout, automod, level/XP system, ticket support system, and custom rules embeds.",
      includes: [
        "Up to 80 Channels / VCs",
        "Up to 50 Roles + Permission Setup",
        "Channel permission setup",
        "Basic Bots (Up to 5–8 Bots) + Setup",
        "Up to 20 Emojis + 5 Stickers"
      ],
      turnaround: "Can take up to 5–7 Days depending on your slot and needs.",
      postDelivery: "Up to 72 hours",
      bestFor: "Small/Medium YouTubers & Creators, Medium Social Communities",
      extras: []
    },
    {
      tier: "Plan 03",
      name: "Enterprise Plan",
      badge: "Full Suite",
      pop: false,
      inrMin: 2000,
      inrMax: 5000,
      inrLabel: "₹2,000 – ₹5,000",
      usdLabel: "$20.10 – $50.10",
      core: "Advanced Security/Moderation, strict anti-raid systems, comprehensive staff logs, and complex bot configurations.",
      includes: [
        "Up to 150 Channels / VCs",
        "Up to 100 Roles + Permission Setup",
        "Channel permission setup",
        "Basic Bots (Up to 10+ Bots) + Setup",
        "Up to 80 Emojis + 20 Stickers (Server Boost required by client)",
        "Advanced security system",
        "Advanced ticket panels",
        "Custom Logo / Banner Designing"
      ],
      turnaround: "Can take up to 7–14 Days depending on your slot and needs.",
      postDelivery: "Up to 1 Week",
      bestFor: "Large YouTubers & Creators, Pro Communities, Marketers & Brand Servers",
      extras: [
        "Server Admin Service available at $0.70 – $2.50 / Week",
        "Custom Bot Subscription at $1.25 – $2.50 / Week"
      ]
    }
  ];

  function buildPricing() {
    var work = document.querySelector(".work-section");
    if (!work || document.querySelector('[data-vp2="pricing"]')) return;
    var cards = PLANS.map(function (p, idx) {
      var includes = p.includes.map(function (f) { return "<li>" + f + "</li>"; }).join("");
      var extrasHtml = p.extras && p.extras.length
        ? "<div class='vp2-extras'><div class='vp2-extras-head'>Extras <span>May vary</span></div>" +
          p.extras.map(function (ex) { return "<p>&diams; " + ex + "</p>"; }).join("") +
          "</div>"
        : "";
      return "<article class='vp2-card" + (p.pop ? " vp2-pop" : "") + "'>" +
        (p.badge ? "<span class='vp2-badge'>" + p.badge + "</span>" : "") +
        "<div class='vp2-tier-head'><span class='vp2-tier-tag'>" + p.tier + "</span><span class='vp2-tier-rule'></span></div>" +
        "<h3>" + p.name + "</h3>" +
        "<div class='vp2-pricebox'>" +
          "<p class='vp2-from'>Base Price</p>" +
          "<p class='vp2-price' data-plan-idx='" + idx + "'>" + fmtPlanPrice(p) + "</p>" +
          "<div class='vp2-or-row'><span class='vp2-or-line'></span><span class='vp2-or-txt'>OR</span><span class='vp2-or-line'></span></div>" +
          "<p class='vp2-altprice' data-plan-alt='" + idx + "'>" + fmtPlanAlt(p) + "</p>" +
        "</div>" +
        "<p class='vp2-vary'>Prices can vary according to client needs for Channels / Roles etc.</p>" +
        "<div class='vp2-core'><strong>Core Features:</strong> " + p.core + "</div>" +
        "<div class='vp2-sec-label'>Includes</div>" +
        "<ul>" + includes + "</ul>" +
        "<div class='vp2-meta-grid'>" +
          "<div><strong>Turnaround:</strong> " + p.turnaround + "</div>" +
          "<div><strong>Post Delivery:</strong> " + p.postDelivery + "</div>" +
          "<div><strong>Best For:</strong> " + p.bestFor + "</div>" +
        "</div>" +
        extrasHtml +
        "<a class='vp2-cta' href='#contact' data-plan='" + p.name + "' data-plan-idx='" + idx + "'>Choose " + p.name + "</a></article>";
    }).join("");

    var sec = el(
      "<section id='pricing' class='section-container vp2-section' data-vp2='pricing'>" +
      "<h2 class='vp2-h2'>Server <span>Plans</span></h2>" +
      "<p class='vp2-sub'>Clear plans arranged from Standard to Enterprise. Prices can vary based on your channels, roles, and custom requirements — reach out by email or Discord to confirm your exact quote before work starts.</p>" +
      "<div class='vp2-curr' role='group' aria-label='Currency'>" +
      ["INR", "USD", "EUR", "GBP", "AED"].map(function (c) { return "<button type='button' data-cur='" + c + "'>" + c + "</button>"; }).join("") +
      "</div>" +
      "<div class='vp2-cards'>" + cards + "</div>" +
      "<p class='vp2-note'>INR &amp; USD show the exact base ranges; other currencies convert at approximate display rates.</p>" +
      "<div class='vp2-discord-bar'>" +
        "<div><h4>Want to discuss your server setup live?</h4><p>Join my Discord server to check open slots, view server layouts, or request a custom quote directly.</p></div>" +
        "<a class='vp2-discord-btn' href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'>Join Discord Server &rarr;</a>" +
      "</div>" +
      "<div class='vp2-faq'><h3>Questions, answered</h3>" +
      "<details><summary>How much will my server setup actually cost?</summary><p>Base prices vary depending on how many channels, roles, bots, and custom permissions you need. Message me via the form or on Discord and I'll confirm one exact price before starting.</p></details>" +
      "<details><summary>How long does delivery take?</summary><p>Standard takes 1–3 days, Pro takes 5–7 days, and Enterprise takes 7–14 days depending on your slot and requirements.</p></details>" +
      "<details><summary>How do we start?</summary><p>Pick a plan above, send your requirements in the contact form below or join my Discord server, and once we confirm the quote I start building.</p></details>" +
      "<details><summary>What support is included after delivery?</summary><p>Post-delivery support is included with every plan: up to 24 hours for Standard, up to 72 hours for Pro, and up to 1 week for Enterprise.</p></details>" +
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
        var idx = parseInt(a.getAttribute("data-plan-idx"), 10);
        var plan = PLANS[idx] || PLANS[0];
        try { localStorage.setItem("vpPlan", plan.name); } catch (e) {}
        var msg = document.querySelector('textarea[name="message"]');
        if (msg) {
          msg.value = "Hi Hirday, I'm interested in the " + plan.name + " (" + fmtPlanPrice(plan) + "). My requirement is: ";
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
      b.classList.toggle("vp2-on", b.getAttribute("data-cur") === cur);
    });
    document.querySelectorAll(".vp2-price[data-plan-idx]").forEach(function (p) {
      var idx = parseInt(p.getAttribute("data-plan-idx"), 10);
      var plan = PLANS[idx];
      if (!plan) return;
      var v = fmtPlanPrice(plan);
      if (p.textContent !== v) {
        p.textContent = v;
        if (p.animate) p.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: "cubic-bezier(.22,1,.36,1)" });
      }
    });
    document.querySelectorAll(".vp2-altprice[data-plan-alt]").forEach(function (p) {
      var idx = parseInt(p.getAttribute("data-plan-alt"), 10);
      var plan = PLANS[idx];
      if (!plan) return;
      var v = fmtPlanAlt(plan);
      if (p.textContent !== v) p.textContent = v;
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
      a.addEventListener("click", function (ev) {
        var t = document.getElementById("pricing");
        if (t) { ev.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
      });
    }
    ul.appendChild(li);
  }

  /* ---------------- YouTube facade (@HRDX_EDITX) ---------------- */
  var VIDEOS = [
    { id: "nUbn3y-T03c", title: "Nissan R35 GT-R | Edit", meta: "150 views" },
    { id: "eF4jR4-4MqY", title: "Koenigsegg Jesko Car Edit", meta: "1.3K views" },
    { id: "GBw7FG_OvJA", title: "Jaguar F Type | Edit", meta: "1.9K views" },
    { id: "6T6lE6FMVM8", title: "McLaren P1 | Edit", meta: "833 views" }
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
      "<p class='vp2-sub'>Shorts from my channel <strong style='color:#eae5ec'>@HRDX_EDITX</strong> — tap any thumbnail to play it right here.</p>" +
      "<div class='vp2-videos'>" + cards + "</div>" +
      "<div class='vp2-subrow'><span style='width:44px;height:44px;border-radius:50%;background:#c2a4ff;color:#0b080c;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:19px'>H</span>" +
      "<span><strong>HRDX EDITX</strong><br><span style='color:#8f8a96;font-size:13px'>@HRDX_EDITX</span></span>" +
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

  /* ---------------- contact card (vCard + QR + Discord CTA) ---------------- */
  function downloadVCard() {
    var v = ["BEGIN:VCARD", "VERSION:3.0", "FN:Hirday", "TITLE:Coder - Discord Bots, Server Setup, SaaS & Business Websites",
      "EMAIL;TYPE=INTERNET:hirdayfl@gmail.com", "URL:" + SITE, "URL:" + CHANNEL, "URL:" + DISCORD,
      "NOTE:Discord servers, Discord bots, SaaS websites and business websites.",
      "END:VCARD"].join("\r\n");
    var blob = new Blob([v], { type: "text/vcard" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "hirday.vcf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  function buildContactCard() {
    /* CTA buttons: Join Discord + Save my contact */
    var cta = document.querySelector(".cta-buttons");
    if (cta) {
      if (!cta.querySelector(".vp2-join-discord")) {
        var dBtn = document.createElement("a");
        dBtn.href = DISCORD;
        dBtn.target = "_blank";
        dBtn.rel = "noopener noreferrer";
        dBtn.className = "cta-btn vp2-cta-discord vp2-join-discord";
        dBtn.textContent = "Join Discord →";
        dBtn.setAttribute("data-cursor", "disable");
        cta.appendChild(dBtn);
      }
      if (!cta.querySelector(".vp2-save-contact")) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "cta-btn cta-btn-play vp2-save-contact";
        b.textContent = "Save my contact";
        b.setAttribute("data-cursor", "disable");
        b.addEventListener("click", downloadVCard);
        cta.appendChild(b);
      }
    }
    /* buttons + QR under the contact form */
    var form = document.querySelector(".vp-contact-form");
    if (!form || form.querySelector(".vp2-contact-row")) return;
    var row = el(
      "<div class='vp2-contact-row'>" +
      "<a class='vp2-discord-btn' href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'>Join Discord Server</a>" +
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
    "/": { t: "Hirday - Coder | Discord Bots, Server Setup, SaaS & Business Websites", d: "Hirday builds Discord servers, Discord bots, SaaS websites and business websites. Plans starting at ₹100. Email hirdayfl@gmail.com." },
    "/myworks": { t: "My Work - Discord Bots, SaaS & Business Websites | Hirday", d: "See Hirday's work: custom Discord bots, server setups, SaaS websites and business websites." },
    "/play": { t: "Play Chess & Chat with Hirday's Assistant | Hirday", d: "Play chess against the engine on this page and chat with Hirday's website assistant about Discord servers, bots and websites." }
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
    routeMeta();
    buildPricing();
    addPricingNav();
    buildVideos();
    buildInvoice();
    buildContactCard();
    initSpiralScroll();
    scanSpiralViewport();
  }
  ensureAll();
  window.addEventListener("scroll", function () {
    updateProgress();
    scanSpiralViewport();
  }, { passive: true });
  setInterval(ensureAll, 1200);
  var deb2;
  new MutationObserver(function () { clearTimeout(deb2); deb2 = setTimeout(ensureAll, 300); }).observe(document.body, { childList: true, subtree: true });
  window.__vp2RefreshCurrency = refreshCurrency;
})();
