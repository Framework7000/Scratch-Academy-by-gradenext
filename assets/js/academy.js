/* =====================================================================
   GRADE NEXT — Curriculum browser
   The full 2-level, 100-session scope & sequence with live progress.
   ===================================================================== */
(function () {
  "use strict";
  var P = window.GN_PLATFORM, GN = window.GN, U = window.GNUI, h = U.h;
  var app, filter = { level: 0, strand: "", q: "", show: "all" };

  function getIco(name) {
    return window.GNIcons ? window.GNIcons.get(name) : "";
  }

  function statusOf(sid) {
    var r = GN.sessionRecord(sid);
    return r ? (r.status || "started") : "none";
  }

  function sessionRow(s) {
    var st = statusOf(s.id);
    var mark = st === "done" ? "✓" : (st === "started" ? "•" : s.n);
    var c = s.content;
    var stg = GN.stages(s.id);

    return h("div", { class: "sess-row " + st }, [
      h("div", { class: "sess-left" }, [
        h("span", { class: "sess-n " + st, style: "background:" + (st === "done" ? "var(--good)" : st === "started" ? "var(--warn)" : "var(--gn-soft-purple)") +
                   (st === "none" ? ";color:var(--gn-purple)" : ";color:#fff") }, [String(mark)]),
        h("div", { class: "sess-main" }, [
          h("div", { class: "sess-title-row" }, [
            h("a", { class: "sess-title", href: "learn.html?s=" + s.id }, [s.title]),
            s.strand ? h("span", { class: "strand-chip", style: "background:" + s.strandColor + "22;color:" + U.shade(s.strandColor, -40) }, [
              h("span", { class: "strand-dot", style: "background:" + s.strandColor }),
              h("span", {}, [s.strand])
            ]) : null
          ]),
          h("div", { class: "sess-meta" }, [
            h("span", { class: "sess-concept" }, [s.concept]),
            c ? h("span", { class: "sess-content", style: "display:inline-flex;align-items:center;gap:4px" }, [
              h("span", { html: getIco(c.kind === "project" ? "rocket" : "code") }),
              h("span", {}, [c.title])
            ]) : h("span", { class: "sess-content build" }, ["Build session"])
          ])
        ])
      ]),
      h("div", { class: "sess-side" }, [
        h("div", { class: "sess-stage-btns" }, [
          h("a", { class: "stage-btn learn" + (stg.learn ? " done" : ""), href: "learn.html?s=" + s.id, title: "Stage 1: Learn the concepts" }, [
            h("span", { html: getIco("book") }),
            h("span", {}, ["Learn"]),
            stg.learn ? h("span", { class: "sbadge" }, ["✓"]) : null
          ]),
          h("a", { class: "stage-btn test" + (stg.quiz ? " done" : ""), href: "quiz.html?s=" + s.id, title: "Stage 2: Recall Test" }, [
            h("span", { html: getIco("brain") }),
            h("span", {}, ["Test"]),
            stg.quiz ? h("span", { class: "sbadge" }, [stg.quizBest != null ? (stg.quizBest + "/" + stg.quizTotal) : "✓"]) : null
          ]),
          c ? h("a", { class: "stage-btn build" + (stg.apply ? " done" : ""), href: c.href, title: "Stage 3: Build the project" }, [
            h("span", { html: getIco("code") }),
            h("span", {}, ["Build"]),
            stg.apply ? h("span", { class: "sbadge" }, ["✓"]) : null
          ]) : null
        ]),
        h("a", { class: "sess-plan-btn", href: "lesson.html?s=" + s.id, title: "Tutor lesson plan" }, [
          h("span", { html: getIco("tutor") }),
          h("span", {}, ["Plan"])
        ])
      ])
    ]);
  }

  function levelSection(lv) {
    var ls = GN.levelStats(P, lv.level);
    var ids = lv.sessions.filter(function (id) {
      var s = P.sessions[id];
      if (filter.strand && s.strand !== filter.strand) return false;
      if (filter.show === "done" && statusOf(id) !== "done") return false;
      if (filter.show === "todo" && statusOf(id) === "done") return false;
      if (filter.q) {
        var hay = (s.title + " " + s.concept + " " + (s.module || "") + " " + (s.content ? s.content.title : "")).toLowerCase();
        if (hay.indexOf(filter.q) < 0) return false;
      }
      return true;
    });
    if (!ids.length) return null;

    // Group sessions by module if level modules are defined
    var modulesMap = {};
    ids.forEach(function (id) {
      var s = P.sessions[id];
      var modName = s.module || "General";
      if (!modulesMap[modName]) modulesMap[modName] = [];
      modulesMap[modName].push(s);
    });

    var sec = h("section", { class: "lv-sec" }, [
      h("div", { class: "lv-head", style: "--lvc:" + lv.color }, [
        h("span", { class: "lv-emoji", html: getIco(lv.level === 1 ? "book" : "layers") }),
        h("div", { class: "lv-txt" }, [
          h("h2", {}, [lv.title]),
          h("p", {}, [lv.blurb])
        ]),
        h("div", { class: "lv-prog" }, [
          h("div", { class: "lv-pct" }, [ls.done + " / " + ls.total]),
          U.bar(ls.pct, lv.color),
          h("div", { class: "lv-sub" }, [ls.pct + "% complete"])
        ])
      ])
    ]);

    var modKeys = Object.keys(modulesMap);
    modKeys.forEach(function (modName) {
      var modSessions = modulesMap[modName];
      var doneCount = modSessions.filter(function (s) { return statusOf(s.id) === "done"; }).length;
      
      var modGroup = h("div", { class: "mod-group" }, [
        h("div", { class: "mod-head" }, [
          h("div", { class: "mod-title-wrap" }, [
            h("span", { class: "mod-badge" }, ["Module: " + modName]),
            h("span", { class: "mod-count" }, [modSessions.length + " sessions"])
          ]),
          h("span", { class: "mod-prog-pill" }, [doneCount + " / " + modSessions.length + " completed"])
        ])
      ]);

      var list = h("div", { class: "sess-list" });
      modSessions.forEach(function (s) { list.appendChild(sessionRow(s)); });
      modGroup.appendChild(list);
      sec.appendChild(modGroup);
    });

    return sec;
  }

  function strandQuickChips() {
    var strands = Object.keys(P.strands || {});
    if (!strands.length) return null;

    var chips = [
      h("button", {
        class: "strand-chip-btn" + (filter.strand === "" ? " active" : ""),
        onclick: function () { filter.strand = ""; render(true); }
      }, ["All Strands"])
    ];

    strands.forEach(function (st) {
      var color = (P.strands[st] || {}).color || "var(--gn-purple)";
      chips.push(h("button", {
        class: "strand-chip-btn" + (filter.strand === st ? " active" : ""),
        style: filter.strand === st ? ("background:" + color + ";color:#fff;border-color:" + color) : "",
        onclick: function () { filter.strand = (filter.strand === st ? "" : st); render(true); }
      }, [
        h("span", { class: "strand-dot", style: "background:" + (filter.strand === st ? "#fff" : color) }),
        h("span", {}, [st])
      ]));
    });

    return h("div", { class: "gn-strand-chips" }, chips);
  }

  function toolbar() {
    var q = h("input", { class: "c-search", type: "search", placeholder: "Search sessions, concepts or projects..." });
    q.value = filter.q;
    q.addEventListener("input", function () { filter.q = q.value.toLowerCase(); render(true); });

    var strandSel = h("select", { class: "gn-select", onchange: function () { filter.strand = strandSel.value; render(true); } },
      [h("option", { value: "" }, ["All strands"])].concat(
        Object.keys(P.strands || {}).map(function (s) {
          var o = h("option", { value: s }, [s]);
          if (filter.strand === s) o.selected = true;
          return o;
        })));

    var showSel = h("select", { class: "gn-select", onchange: function () { filter.show = showSel.value; render(true); } },
      [["all", "All sessions"], ["todo", "Not finished"], ["done", "Completed"]].map(function (p) {
        var o = h("option", { value: p[0] }, [p[1]]);
        if (filter.show === p[0]) o.selected = true;
        return o;
      }));

    return h("div", { class: "gn-toolbar-wrap" }, [
      h("div", { class: "gn-toolbar" }, [q, strandSel, showSel]),
      strandQuickChips()
    ]);
  }

  function render(keepScroll) {
    var y = window.scrollY;
    app.innerHTML = "";
    app.appendChild(U.header("curriculum"));
    var main = h("main", { class: "c-main" });

    var st = GN.stats(P);
    main.appendChild(h("section", { class: "c-hero gn-curriculum-hero" }, [
      h("div", { class: "gn-hero-badge" }, ["Complete Scratch Scope & Sequence"]),
      h("h1", {}, ["The GradeNext Scratch Curriculum"]),
      h("p", {}, [P.meta.sessionCount + " sessions · " + P.meta.levelCount + " levels · " +
                  P.meta.conceptCount + " concepts · every session is a full " + P.meta.minutes +
                  "-minute lesson plan with objectives, teaching script, assessment and homework."]),
      GN.active() ? h("p", { class: "gn-hero-prog" }, [
        h("b", {}, [GN.active().name]), " has completed ", h("b", {}, [String(st.done)]),
        " of " + st.total + " sessions."
      ]) : null
    ]));

    main.appendChild(toolbar());

    var countTotal = 0;
    var any = false;
    P.levels.forEach(function (lv) {
      var sec = levelSection(lv);
      if (sec) { main.appendChild(sec); any = true; }
    });

    if (!any) {
      main.appendChild(U.emptyState("No sessions match those search filters.", "Clear filters", function () {
        filter = { level: 0, strand: "", q: "", show: "all" };
        render();
      }));
    }

    app.appendChild(main);
    app.appendChild(U.footer());
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  function boot() {
    app = document.getElementById("app");
    if (!P || !P.order) { app.innerHTML = '<div style="padding:40px;text-align:center">Curriculum data failed to load.</div>'; return; }
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
