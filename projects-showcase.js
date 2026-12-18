/* Projects showcase — injects a "Selected projects" section using the same
   vp2 design tokens/classes as extras.js (lavender accent, cards, CTAs).
   Mounts after the invoice section (last extras section) once React/extras
   have rendered; idempotent via data-vp3 guard. Nothing else is modified. */
(function () {
  "use strict";

  var PROJECTS = [
    {
      name: "Northstar Academy",
      sub: "5-page tuition centre website",
      img: "/showcase-assets/northstar.png",
      alt: "Northstar Academy homepage — editorial headline and specimen sheet preview",
      feats: [
        "Editorial ivory & navy design",
        "Home, About, Courses & Teaching Approach pages",
        "Accessible sample enquiry form",
        "Built with React + TypeScript + Tailwind"
      ],
      href: "/projects/northstar/",
      pop: false,
      badge: ""
    },
    {
      name: "Portfolio Builder",
      sub: "Live portfolio preview builder",
      img: "/showcase-assets/portfolio-builder.png",
      alt: "Portfolio Builder — editor panel beside a live portfolio preview sheet",
      feats: [
        "Type your details, preview updates instantly",
        "3 switchable portfolio themes",
        "Copy a clean Markdown summary",
        "No sign-up needed — runs in your browser"
      ],
      href: "/projects/portfolio-builder/",
      pop: true,
      badge: "Interactive app"
    },
    {
      name: "Taskflow",
      sub: "Kanban project workspace",
      img: "/showcase-assets/taskflow.png",
      alt: "Taskflow board — To Do, In Progress and Done columns with task cards",
      feats: [
        "Projects & tasks — create, edit, delete",
        "Move work from To Do to Done",
        "Search, filters & progress tracking",
        "Sample data only — nothing is saved"
      ],
      href: "/projects/taskflow/",
      pop: false,
      badge: ""
    }
  ];

  function ensureStyle() {
    if (document.getElementById("vp3Style")) return;
    var style = document.createElement("style");
    style.id = "vp3Style";
    style.textContent =
      ".vp3-shot{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top center;border:1px solid #363636;border-radius:12px;margin:0 0 18px;display:block;background:#15191c}" +
      ".vp3-note{color:#adacac;font-size:13px;margin-top:18px}" +
      ".vp2-card img.vp3-shot{transition:transform .35s ease}" +
      ".vp2-card:hover img.vp3-shot{transform:scale(1.015)}";
    document.head.appendChild(style);
  }

  function el(html) {
    var d = document.createElement("div");
    d.innerHTML = html.trim();
    return d.firstElementChild;
  }

  function insertAfter(newEl, refEl) {
    if (refEl && refEl.nextSibling) refEl.parentNode.insertBefore(newEl, refEl.nextSibling);
    else if (refEl && refEl.parentNode) refEl.parentNode.appendChild(newEl);
  }

  function build() {
    if (document.querySelector('[data-vp3="projects"]')) return true;
    var anchor = document.querySelector("#invoice") || document.querySelector("#work");
    if (!anchor) return false;

    var cards = PROJECTS.map(function (p) {
      var feats = p.feats.map(function (f) { return "<li>" + f + "</li>"; }).join("");
      return (
        "<article class='vp2-card" + (p.pop ? " vp2-pop" : "") + "'>" +
        (p.badge ? "<span class='vp2-badge'>" + p.badge + "</span>" : "") +
        "<img class='vp3-shot' src='" + p.img + "' alt='" + p.alt + "' loading='lazy' width='960' height='600'>" +
        "<h3>" + p.name + "</h3><p class='vp2-plan-sub'>" + p.sub + "</p>" +
        "<ul>" + feats + "</ul>" +
        "<a class='vp2-cta' href='" + p.href + "' target='_blank' rel='noopener noreferrer'>View live project</a></article>"
      );
    }).join("");

    var sec = el(
      "<section id='projects' class='section-container vp2-section' data-vp3='projects' aria-label='Selected projects'>" +
        "<h2 class='vp2-h2'>Selected <span>projects</span></h2>" +
        "<p class='vp2-sub'>Three websites and apps I designed and built while learning web development — open any of them live, right here in your browser.</p>" +
        "<div class='vp2-cards'>" + cards + "</div>" +
        "<p class='vp3-note vp2-note'>These are learning projects with sample content. The Portfolio Builder and Taskflow run entirely in your browser — nothing you type is sent or saved.</p>" +
        "</section>"
    );

    insertAfter(sec, anchor);
    try {
      if (window.__vp2Refresh) window.__vp2Refresh();
    } catch (e) {}
    return true;
  }

  function init() {
    ensureStyle();
    if (build()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (build() || tries > 60) {
        clearInterval(timer);
        if (!document.querySelector('[data-vp3="projects"]')) {
          // Last-resort anchor: end of React root's last element container.
          var root = document.getElementById("root");
          if (root && root.lastElementChild) {
            ensureStyle();
            build();
          }
        }
      }
    }, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
