/* =====================================================================
   GRADE NEXT — shared UI helpers & Official Brand System
   Matching gradenextusa.vercel.app aesthetics
   ===================================================================== */
(function (w) {
  "use strict";

  /* ---------------- Premium Vector Icon System (GNIcons) ---------------- */
  var SVG_ICONS = {
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    rocket: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.26-1.5 1.63-2.32L5.8 13.86c-.82.37-1.61.92-2.3 1.64z"></path><path d="M12 15l-3-3 7.5-7.5 3 3L12 15z"></path><path d="M15 4.5l3 3"></path></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path></svg>',
    user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    tutor: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>',
    star: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    target: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
    lightbulb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M15.09 14A6 6 0 0 0 18 9a6 6 0 0 0-12 0 6 6 0 0 0 2.91 5z"></path></svg>',
    edit: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>',
    download: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',
    brain: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-5.04z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-5.04z"></path></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    award: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    gem: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 18 3 22 9 12 22 2 9 6 3"></polygon></svg>',
    zap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
    arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    beaker: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 3h15M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3M6 14h12"></path></svg>',
    grad: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>'
  };

  function getIcon(name) {
    return SVG_ICONS[name] || SVG_ICONS.sparkles;
  }

  function clean(str) {
    if (!str) return "";
    return String(str)
      .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "")
      .trim();
  }

  /* ---------------- Hyperscript DOM Helper ---------------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on" && typeof attrs[k] === "function") e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) {
      if (c == null || c === false) return;
      if (typeof c === "string" || typeof c === "number") {
        e.appendChild(document.createTextNode(String(c)));
      } else {
        e.appendChild(c);
      }
    });
    return e;
  }

  function shade(hex, amt) {
    if (!hex || hex[0] !== "#") return hex || "#6F3F87";
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return "#" + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
  }

  function bar(pct, color) {
    return h("div", { class: "bar" }, [
      h("div", { class: "bar-fill", style: "width:" + Math.max(0, Math.min(100, pct)) + "%" +
        (color ? ";background:" + color : "") })
    ]);
  }

  function ring(pct, color, label) {
    var size = 92, r = 38, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + size + " " + size);
    svg.setAttribute("class", "gn-ring");
    function circ(stroke, dash, dashoff, cls) {
      var el = document.createElementNS(ns, "circle");
      el.setAttribute("cx", size / 2); el.setAttribute("cy", size / 2); el.setAttribute("r", r);
      el.setAttribute("fill", "none"); el.setAttribute("stroke", stroke);
      el.setAttribute("stroke-width", "9"); el.setAttribute("stroke-linecap", "round");
      if (dash) { el.setAttribute("stroke-dasharray", dash); el.setAttribute("stroke-dashoffset", dashoff); }
      if (cls) el.setAttribute("class", cls);
      return el;
    }
    svg.appendChild(circ("var(--gn-border)"));
    svg.appendChild(circ(color || "var(--gn-purple)", c, off, "gn-ring-fg"));
    return h("div", { class: "gn-ringwrap" }, [svg,
      h("div", { class: "gn-ringtxt" }, [h("b", {}, [pct + "%"]), label ? h("span", {}, [label]) : null])]);
  }

  /* ---- Header shared by every page (Official GradeNext Brand Logo) ---- */
  function header(activeKey) {
    var nav = [
      ["index.html", "Dashboard", "home", "home"],
      ["curriculum.html", "Curriculum", "curriculum", "book"],
      ["blocklab.html", "Block Lab", "blocklab", "code"],
      ["projects.html", "Projects", "projects", "rocket"],
      ["report.html", "Reports", "report", "chart"]
    ];

    // Ensure mobile bottom nav is injected into the DOM
    setTimeout(function() {
      renderMobileBottomNav(activeKey);
    }, 0);

    return h("header", { class: "c-head" }, [
      /* Official Block Next Brand Logo (bold purple Block + gold Next brand mark + Scratch Academy pill) */
      h("a", { class: "c-brand", href: "index.html" }, [
        h("div", { class: "gn-logo-box" }, [
          h("span", { class: "gn-logo-grade" }, ["Block"]),
          h("span", { class: "gn-logo-next" }, ["Next"])
        ]),
        h("span", { class: "gn-logo-tag" }, ["Scratch Academy"])
      ]),
      h("nav", { class: "c-nav" }, nav.map(function (n) {
        return h("a", {
          class: "c-navbtn" + (n[2] === activeKey ? " active" : ""),
          href: n[0]
        }, [
          h("span", { html: getIcon(n[3]) }),
          h("span", {}, [n[1]])
        ]);
      })),
      h("div", { class: "head-right" }, [roleSwitch(), studentSwitcher()])
    ]);
  }

  /* ---- PC & Mobile Compatible Bottom Navigation ---- */
  function renderMobileBottomNav(activeKey) {
    var existing = document.querySelector(".gn-mobile-bottom-nav");
    if (existing) existing.remove();

    var navItems = [
      ["index.html", "Dashboard", "home", "home"],
      ["curriculum.html", "Curriculum", "curriculum", "book"],
      ["blocklab.html", "Block Lab", "blocklab", "code"],
      ["projects.html", "Projects", "projects", "rocket"],
      ["report.html", "Reports", "report", "chart"]
    ];

    var bottomNav = h("nav", { class: "gn-mobile-bottom-nav" }, navItems.map(function(item) {
      var isActive = item[2] === activeKey;
      return h("a", {
        class: "gn-mobile-nav-item" + (isActive ? " active" : ""),
        href: item[0]
      }, [
        h("span", { html: getIcon(item[3]) }),
        h("span", {}, [item[1]])
      ]);
    }));

    document.body.appendChild(bottomNav);
  }

  /* ---- Global Tutor / Student role switch ---- */
  function roleSwitch() {
    var GN = w.GN, role = GN.role();
    function btn(r, label, iconName) {
      return h("button", {
        class: "role-btn" + (role === r ? " on " + r : ""),
        title: r === "tutor" ? "Tutor Mode — solutions, answers and teaching notes visible"
                             : "Student Mode — solutions hidden",
        onclick: function () { if (role !== r) { GN.setRole(r); location.reload(); } }
      }, [
        h("span", { style: "display:inline-flex;align-items:center;gap:4px" }, [
          h("span", { html: getIcon(iconName) }),
          h("span", {}, [label])
        ])
      ]);
    }
    return h("div", { class: "role-switch", role: "group", "aria-label": "Mode" }, [
      btn("student", "Student", "user"),
      btn("tutor", "Tutor", "shield")
    ]);
  }

  /* Mode Banner */
  function modeBanner() {
    var GN = w.GN;
    if (GN.isTutor()) {
      return h("div", { class: "mode-banner tutor" }, [
        h("span", { html: getIcon("shield") }),
        h("b", {}, ["Tutor Mode"]),
        " — solutions, answers and teaching notes are visible. Switch to Student Mode before sharing screen.",
        h("button", { class: "linkish", onclick: function () { GN.setRole("student"); location.reload(); } }, ["Switch to Student"])
      ]);
    }
    return h("div", { class: "mode-banner student" }, [
      h("span", { html: getIcon("user") }),
      h("b", {}, ["Student Mode"]), " — solutions are hidden so you can work it out yourself."
    ]);
  }

  /* Student switcher — works in both Student & Tutor modes */
  function studentSwitcher() {
    var GN = w.GN;
    var list = GN.students(), active = GN.active();
    var wrap = h("div", { class: "gn-switch", style: "display:inline-flex;align-items:center;gap:6px;" });

    if (!list.length) {
      if (GN.isTutor()) {
        wrap.appendChild(h("button", {
          class: "btn primary sm",
          onclick: function () { addStudentFlow(); }
        }, [
          h("span", { html: getIcon("plus") }),
          h("span", {}, ["Add student"])
        ]));
      }
      return wrap;
    }

    if (!GN.isTutor()) {
      /* STUDENT MODE: display active student profile badge ONLY (no Add student button for students) */
      if (active) {
        wrap.appendChild(h("span", {
          class: "gn-whoami",
          title: "Active Student: " + active.name,
          style: "display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:13px;color:var(--gn-purple-dark);background:var(--gn-soft-purple);padding:5px 12px;border-radius:999px;border:1px solid var(--gn-border-strong);"
        }, [
          h("span", { html: getIcon("user") }),
          h("span", {}, [active.name])
        ]));
      }
      return wrap;
    }

    /* TUTOR MODE: display student dropdown AND Add student button */
    var sel = h("select", {
      class: "gn-select",
      title: "Active student profile",
      onchange: function () {
        if (sel.value === "__add") {
          sel.value = active ? active.id : list[0].id;
          addStudentFlow();
          return;
        }
        GN.setActive(sel.value);
        location.reload();
      }
    });

    list.forEach(function (s) {
      var o = h("option", { value: s.id }, [s.name + " · L" + s.level]);
      if (active && s.id === active.id) o.selected = true;
      sel.appendChild(o);
    });

    sel.appendChild(h("option", { value: "__add" }, ["+ Add student…"]));
    wrap.appendChild(sel);

    wrap.appendChild(h("button", {
      class: "btn primary sm",
      title: "Add New Student",
      onclick: function () { addStudentFlow(); }
    }, [
      h("span", { html: getIcon("plus") }),
      h("span", {}, ["Add student"])
    ]));

    return wrap;
  }

  /* Modern Modal Add Student Flow */
  function addStudentFlow() {
    var existing = document.getElementById("gn-student-modal");
    if (existing) existing.remove();

    var selectedLevel = 1;

    var nameInput = h("input", {
      type: "text",
      class: "gn-form-input",
      placeholder: "e.g. Alex",
      id: "gn-student-name-input",
      autocomplete: "off"
    });

    var opt1 = h("div", {
      class: "gn-level-opt selected",
      onclick: function() {
        selectedLevel = 1;
        opt1.className = "gn-level-opt selected";
        opt2.className = "gn-level-opt";
      }
    }, [
      h("span", { class: "gn-level-opt-title" }, ["Level 1 — Foundations"]),
      h("span", { class: "gn-level-opt-desc" }, ["Ages 7–9 · First blocks to complete game projects"])
    ]);

    var opt2 = h("div", {
      class: "gn-level-opt",
      onclick: function() {
        selectedLevel = 2;
        opt2.className = "gn-level-opt selected";
        opt1.className = "gn-level-opt";
      }
    }, [
      h("span", { class: "gn-level-opt-title" }, ["Level 2 — Engineering"]),
      h("span", { class: "gn-level-opt-desc" }, ["Ages 10–12 · Clones, broadcasts, variables & physics"])
    ]);

    function submit() {
      var val = (nameInput.value || "").trim();
      var name = val || "New Student";
      var st = w.GN.addStudent(name, selectedLevel);
      w.GN.setActive(st.id);
      modal.remove();
      location.reload();
    }

    nameInput.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      }
    });

    var modal = h("div", { id: "gn-student-modal", class: "gn-modal-backdrop" }, [
      h("div", { class: "gn-modal", role: "dialog", "aria-modal": "true" }, [
        h("div", { class: "gn-modal-header" }, [
          h("div", { class: "gn-modal-title" }, [
            h("span", { html: getIcon("user") }),
            "Add New Student"
          ]),
          h("button", { class: "gn-modal-close", onclick: function() { modal.remove(); } }, ["×"])
        ]),
        h("div", { class: "gn-modal-body" }, [
          h("div", { class: "gn-form-group" }, [
            h("label", { class: "gn-form-label", for: "gn-student-name-input" }, ["Student's Name"]),
            nameInput
          ]),
          h("div", { class: "gn-form-group" }, [
            h("label", { class: "gn-form-label" }, ["Select Starting Level"]),
            h("div", { class: "gn-level-options" }, [opt1, opt2])
          ])
        ]),
        h("div", { class: "gn-modal-footer" }, [
          h("button", { class: "btn ghost", onclick: function() { modal.remove(); } }, ["Cancel"]),
          h("button", { class: "btn primary", onclick: submit }, ["Create Profile"])
        ])
      ])
    ]);

    document.body.appendChild(modal);
    setTimeout(function() { nameInput.focus(); }, 100);
  }

  function footer() {
    return h("footer", { class: "c-foot" }, [
      h("p", {}, ["GradeNext Scratch Academy · 100 sessions across 2 levels · ",
        h("a", { href: "ATTRIBUTION.md", target: "_blank", rel: "noopener" }, ["Attribution & licences"])])
    ]);
  }

  function emptyState(msg, ctaLabel, ctaFn) {
    return h("div", { class: "gn-empty" }, [
      h("div", { class: "gn-empty-emoji", html: getIcon("sparkles") }),
      h("p", {}, [msg]),
      ctaLabel ? h("button", { class: "btn primary", onclick: ctaFn }, [ctaLabel]) : null
    ]);
  }

  w.GNIcons = { get: getIcon, clean: clean, icons: SVG_ICONS };

  w.GNUI = {
    h: h, shade: shade, bar: bar, ring: ring, header: header, footer: footer,
    studentSwitcher: studentSwitcher, addStudentFlow: addStudentFlow, emptyState: emptyState,
    roleSwitch: roleSwitch, modeBanner: modeBanner, icon: getIcon, clean: clean
  };
})(window);
