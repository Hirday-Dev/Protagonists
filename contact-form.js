/* Contact form -> Gmail via FormSubmit AJAX. No database, nothing stored on this site.
   First ever submission sends an activation email to somansh12@gmail.com (click "Activate Form" in it). */
(function () {
  var ENDPOINT = "https://formsubmit.co/ajax/somansh12@gmail.com";
  var NAME_KEY = "visitorName";
  var done = false;

  var style = document.createElement("style");
  style.textContent =
    ".vp-contact-form{margin-top:44px;padding-top:34px;border-top:1px solid #363636;font-family:Geist,system-ui,sans-serif;animation:vpNoteIn .8s cubic-bezier(.22,1,.36,1) both}" +
    ".vp-cf-title{font-size:22px;font-weight:500;margin:0 0 6px;color:#eae5ec;text-transform:none;letter-spacing:0}" +
    ".vp-cf-sub{color:#adacac;font-size:14px;line-height:1.6;margin:0 0 18px}" +
    ".vp-cf-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}" +
    ".vp-contact-form input,.vp-contact-form textarea{width:100%;box-sizing:border-box;background:#ffffff08;border:1px solid #4a3a63;border-radius:12px;color:#eae5ec;padding:13px 15px;font:400 15px Geist,system-ui,sans-serif;outline:none;transition:border-color .25s,background .25s}" +
    ".vp-contact-form input:focus,.vp-contact-form textarea:focus{border-color:#c2a4ff;background:#c2a4ff12}" +
    ".vp-contact-form textarea{resize:vertical;min-height:110px;margin-top:14px}" +
    ".vp-cf-btn{margin-top:16px;background:#c2a4ff;color:#0b080c;border:1px solid #c2a4ff;border-radius:999px;padding:13px 30px;font:700 15px Geist,system-ui,sans-serif;cursor:pointer;transition:transform .25s,background .25s,color .25s}" +
    ".vp-cf-btn:hover{background:#fff;border-color:#fff;transform:translateY(-2px)}" +
    ".vp-cf-btn:disabled{opacity:.6;cursor:wait;transform:none}" +
    ".vp-cf-status{margin:14px 0 0;font-size:14px;line-height:1.6;color:#c2a4ff;min-height:20px}" +
    ".vp-cf-status.vp-err{color:#ff8f8f}" +
    "@media(max-width:640px){.vp-cf-row{grid-template-columns:1fr}}";
  document.head.appendChild(style);

  function storedName() {
    try { return localStorage.getItem(NAME_KEY) || ""; } catch (e) { return ""; }
  }

  function ensure() {
    var container = document.querySelector(".contact-container");
    if (!container) return;
    var form = container.querySelector(".vp-contact-form");
    if (form) { done = true; syncName(form); return; }
    if (done) return;

    var wrap = document.createElement("div");
    wrap.className = "vp-contact-form";
    wrap.innerHTML =
      '<h4 class="vp-cf-title">Send me a message</h4>' +
      '<p class="vp-cf-sub">Fill this in and it lands straight in my Gmail inbox. I usually reply by email.</p>' +
      '<form id="vpContactForm" action="https://formsubmit.co/somansh12@gmail.com" method="POST">' +
      '<input type="text" name="_honey" tabindex="-1" autocomplete="off" style="display:none">' +
      '<input type="hidden" name="_subject" id="vpCfSubject" value="New website message">' +
      '<input type="hidden" name="_template" value="table">' +
      '<input type="hidden" name="_captcha" value="false">' +
      '<input type="hidden" name="_next" id="vpCfNext" value="">' +
      '<div class="vp-cf-row">' +
      '<input type="text" name="name" placeholder="Your name" required maxlength="60">' +
      '<input type="email" name="email" placeholder="Your email" required maxlength="100">' +
      '</div>' +
      '<textarea name="message" placeholder="Hi Somansh, I need a Discord bot / website for..." required maxlength="2000"></textarea>' +
      '<button class="vp-cf-btn" type="submit">Send message</button>' +
      '<p class="vp-cf-status" role="status"></p>' +
      '</form>';

    var flex = container.querySelector(".contact-flex");
    if (flex && flex.nextSibling) container.insertBefore(wrap, flex.nextSibling);
    else container.appendChild(wrap);
    done = true;
    syncName(wrap);

    var f = wrap.querySelector("#vpContactForm");
    var status = wrap.querySelector(".vp-cf-status");
    var btn = wrap.querySelector(".vp-cf-btn");

    f.addEventListener("submit", function (e) {
      var field = function (n) { var el = f.elements.namedItem(n); return el ? el.value.trim() : ""; };
      var name = field("name");
      var email = field("email");
      var message = field("message");
      status.className = "vp-cf-status";
      if (!name || !email || !message) {
        e.preventDefault();
        status.textContent = "Please fill in your name, email and message.";
        status.classList.add("vp-err"); return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        e.preventDefault();
        status.textContent = "That email looks off — please check it so I can reply to you.";
        status.classList.add("vp-err"); return;
      }
      /* classic FormSubmit flow: send, then come straight back to the contact section */
      var subj = f.elements.namedItem("_subject");
      if (subj) subj.value = "New website message from " + name;
      var next = f.elements.namedItem("_next");
      if (next) next.value = location.origin + location.pathname + "#contact";
      btn.disabled = true;
      status.textContent = "Sending... you'll be brought back here in a moment.";
      /* allow the default POST */
    });
  }

  function syncName(scope) {
    var input = scope && scope.querySelector('input[name="name"]');
    if (!input) return;
    var n = storedName();
    if (n && !input.value && document.activeElement !== input) input.value = n;
  }

  syncTimer();
  function syncTimer() { setInterval(function () { ensure(); }, 800); }

  var deb;
  var obs = new MutationObserver(function () { clearTimeout(deb); deb = setTimeout(ensure, 250); });
  obs.observe(document.body, { childList: true, subtree: true });
  ensure();
})();
