/* Visitor name personalisation — saved only in the visitor's browser (localStorage).
   No database, nothing is sent to any server. */
(function () {
  var KEY = "visitorName";
  var memoryName = "";

  function getName() {
    try { return localStorage.getItem(KEY) || memoryName || ""; }
    catch (e) { return memoryName || ""; }
  }
  function setName(v) {
    var clean = (v || "").trim().replace(/\s+/g, " ").slice(0, 24);
    memoryName = clean;
    try {
      if (clean) localStorage.setItem(KEY, clean);
      else localStorage.removeItem(KEY);
    } catch (e) {}
    return clean;
  }
  function esc(s) { return s.replace(/[&<>"']/g, ""); }

  /* ---------- styles ---------- */
  var style = document.createElement("style");
  style.textContent =
    "@keyframes vpIn{from{opacity:0;transform:translateY(16px) scale(.96);filter:blur(6px)}to{opacity:1;transform:none;filter:blur(0)}}" +
    "@keyframes vpNoteIn{from{opacity:0;transform:translateY(14px);filter:blur(5px)}to{opacity:1;transform:none;filter:blur(0)}}" +
    ".vp-pill{position:fixed;right:18px;bottom:88px;z-index:2147483000;background:rgba(23,16,34,.82);backdrop-filter:blur(10px);color:#eae5ec;border:1px solid #c2a4ff;border-radius:999px;padding:11px 19px;font:600 14px Geist,system-ui,sans-serif;letter-spacing:.3px;cursor:pointer;box-shadow:0 10px 32px rgba(168,124,255,.28);transition:transform .3s cubic-bezier(.22,1,.36,1),background .25s,color .25s;animation:vpIn .7s .5s cubic-bezier(.22,1,.36,1) both}" +
    ".vp-pill:hover{background:#c2a4ff;color:#0b080c;transform:translateY(-3px)}" +
    ".vp-pill:active{transform:translateY(-1px) scale(.97)}" +
    ".vp-panel{position:fixed;right:18px;bottom:144px;z-index:2147483000;width:282px;max-width:calc(100vw - 36px);background:rgba(23,16,34,.92);backdrop-filter:blur(14px);border:1px solid #c2a4ff;border-radius:18px;padding:20px;color:#eae5ec;font-family:Geist,system-ui,sans-serif;box-shadow:0 22px 50px rgba(0,0,0,.6);transform-origin:bottom right;opacity:0;visibility:hidden;transform:translateY(14px) scale(.95);filter:blur(6px);transition:opacity .38s cubic-bezier(.22,1,.36,1),transform .38s cubic-bezier(.22,1,.36,1),filter .38s cubic-bezier(.22,1,.36,1),visibility .38s}" +
    ".vp-panel.vp-open{opacity:1;visibility:visible;transform:none;filter:blur(0)}" +
    ".vp-panel h4{margin:0 0 6px;font-size:16px}" +
    ".vp-panel p{margin:0 0 12px;font-size:13px;color:#adacac;line-height:1.55}" +
    ".vp-panel input{width:100%;box-sizing:border-box;padding:11px 13px;border-radius:12px;border:1px solid #4a3a63;background:#0b080c;color:#fff;font-size:15px;outline:none;transition:border-color .25s,box-shadow .25s;font-family:inherit}" +
    ".vp-panel input:focus{border-color:#c2a4ff;box-shadow:0 0 0 3px rgba(194,164,255,.22)}" +
    ".vp-row{display:flex;gap:8px;margin-top:12px}" +
    ".vp-save{flex:1;background:#c2a4ff;color:#0b080c;border:1px solid #c2a4ff;border-radius:999px;padding:10px;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit;transition:transform .25s,background .25s}" +
    ".vp-save:hover{background:#fff;border-color:#fff;transform:translateY(-2px)}" +
    ".vp-remove{background:transparent;color:#adacac;border:1px solid #4a3a63;border-radius:999px;padding:10px 14px;font-size:13px;cursor:pointer;font-family:inherit;transition:color .25s,border-color .25s}" +
    ".vp-remove:hover{color:#fff;border-color:#c2a4ff}" +
    ".vp-note{color:var(--accentColor,#c2a4ff);font-weight:600;font-size:15px;margin-top:16px;line-height:1.55;animation:vpNoteIn .8s cubic-bezier(.22,1,.36,1) both}" +
    ".vp-note-sm{font-size:14px;margin:10px 0 0}" +
    "@media only screen and (max-width:768px){.landing-h2-1{transform:none!important;margin:0 auto!important;text-align:center!important}h2.landing-info-h2{margin:0!important;width:auto!important;left:auto!important}.landing-info{align-items:center!important}.landing-info h2{margin:0!important}}";
  document.head.appendChild(style);

  /* ---------- UI: pill + panel ---------- */
  var pill = document.createElement("button");
  pill.className = "vp-pill"; pill.type = "button";
  pill.setAttribute("aria-label", "Enter your name");
  document.body.appendChild(pill);

  var panel = document.createElement("div");
  panel.className = "vp-panel";
  panel.innerHTML =
    "<h4>What should we call you?</h4>" +
    "<p>Type your name and the website will greet you by it. It is saved only in your browser — no database, nothing is uploaded.</p>" +
    "<form id='vpForm'><input id='vpInput' type='text' placeholder='Enter your name' maxlength='24' autocomplete='name'>" +
    "<div class='vp-row'><button class='vp-save' type='submit'>Save my name</button>" +
    "<button class='vp-remove' type='button' id='vpRemove'>Remove</button></div></form>";
  document.body.appendChild(panel);

  var input = panel.querySelector("#vpInput");

  function refreshPill() {
    var n = getName();
    pill.textContent = n ? "Hi, " + n : "Enter your name";
  }
  pill.addEventListener("click", function () {
    var opening = !panel.classList.contains("vp-open");
    panel.classList.toggle("vp-open", opening);
    if (opening) { input.value = getName(); setTimeout(function () { input.focus(); }, 120); }
  });
  panel.querySelector("#vpForm").addEventListener("submit", function (e) {
    e.preventDefault();
    setName(input.value);
    panel.classList.remove("vp-open");
    refreshPill(); apply();
  });
  panel.querySelector("#vpRemove").addEventListener("click", function () {
    setName("");
    input.value = "";
    panel.classList.remove("vp-open");
    refreshPill(); apply();
  });

  /* ---------- apply the name across the page ---------- */
  function ensureNote(key, parent, text, cls, beforeEl) {
    if (!parent) return null;
    var el = parent.querySelector('[data-vp="' + key + '"]');
    if (!el) {
      el = document.createElement("div");
      el.setAttribute("data-vp", key);
      el.className = "vp-note " + (cls || "");
      if (beforeEl && beforeEl.parentNode === parent) parent.insertBefore(el, beforeEl);
      else parent.appendChild(el);
    }
    if (el.textContent !== text) el.textContent = text;
    return el;
  }

  function apply() {
    var name = esc(getName());
    var heroH2 = document.querySelector(".landing-intro h2");
    var chatEls = document.querySelectorAll("div");

    if (!name) {
      document.querySelectorAll("[data-vp]").forEach(function (el) { el.remove(); });
      if (heroH2 && heroH2.dataset.vpOrig) heroH2.textContent = heroH2.dataset.vpOrig;
      chatEls.forEach(function (el) {
        if (el.dataset && el.dataset.vpOrig && el.textContent.indexOf("website assistant") > -1) {
          el.textContent = el.dataset.vpOrig; delete el.dataset.vpOrig;
        }
      });
      return;
    }

    /* Hero greeting */
    if (heroH2) {
      if (!heroH2.dataset.vpOrig) heroH2.dataset.vpOrig = heroH2.textContent;
      heroH2.textContent = "Hello, " + name + "! I'm";
      ensureNote("hero", heroH2.parentNode, "Welcome, " + name + "! Looking for a Discord bot or a website?");
    }

    /* About section */
    var about = document.querySelector(".about-me");
    ensureNote("about", about, name + ", thanks for stopping by. If you need a bot or a website, Somansh replies at somansh12@gmail.com.");

    /* Work section (home) */
    var workH2 = document.querySelector(".work-section h2");
    ensureNote("work", workH2 && workH2.parentNode, "Picked for you, " + name + " — tap any card to start your project.", "vp-note-sm", workH2 ? workH2.nextSibling : null);

    /* All Works page */
    var myworksP = document.querySelector(".myworks-header p");
    ensureNote("myworks", myworksP && myworksP.parentNode, "Showing these for you, " + name + ".", "vp-note-sm");

    /* Contact section */
    var contactBox = document.querySelector(".contact-container");
    var contactFlex = contactBox && contactBox.querySelector(".contact-flex");
    ensureNote("contact", contactBox, name + ", let's build something — email Somansh at somansh12@gmail.com.", "", contactFlex || null);

    /* Play page chat greeting */
    chatEls.forEach(function (el) {
      if (el.children.length === 0 && el.textContent.indexOf("website assistant") > -1) {
        if (!el.dataset.vpOrig) el.dataset.vpOrig = el.textContent;
        el.textContent = "Hi " + name + "! I'm Somansh's website assistant. Ask me about Discord bots, SaaS websites or business websites, or email Somansh directly at somansh12@gmail.com.";
      }
    });
  }

  refreshPill();
  apply();

  /* React re-renders / route changes: keep checking (cheap, idempotent) */
  var timer = setInterval(apply, 800);
  var deb;
  var obs = new MutationObserver(function () {
    clearTimeout(deb);
    deb = setTimeout(apply, 250);
  });
  obs.observe(document.body, { childList: true, subtree: true });


  /* Loader failsafe for slow or no-WebGL devices: enter the site anyway */
  (function () {
    var loaderClicked = false;
    var loaderIv = setInterval(function () {
      var scr = document.querySelector(".loading-screen");
      if (!scr) { clearInterval(loaderIv); return; }
      var btn = document.querySelector(".loading-button");
      if (btn && !loaderClicked) {
        var m = btn.textContent.match(/(\d+)\s*%/);
        if (m && parseInt(m[1], 10) >= 100) { loaderClicked = true; btn.click(); }
      }
    }, 800);
    setTimeout(function () {
      var btn = document.querySelector(".loading-button");
      if (btn && !loaderClicked) { loaderClicked = true; btn.click(); }
    }, 9000);
    setTimeout(function () {
      var scr = document.querySelector(".loading-screen");
      if (scr) scr.remove();
      var hd = document.querySelector(".loading-header");
      if (hd) hd.remove();
    }, 16000);
  })();

  window.SomanshPersonalize = {
    apply: apply,
    getName: getName,
    setName: function (v) { var c = setName(v); refreshPill(); apply(); return c; },
    clear: function () { setName(""); refreshPill(); apply(); }
  };
})();
