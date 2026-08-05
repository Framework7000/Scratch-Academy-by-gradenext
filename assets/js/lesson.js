/* =====================================================================
   GRADE NEXT — Lesson view
   Tutor Mode : the full lesson plan (run sheet, teaching script,
                misconceptions, assessment, differentiation, rubric).
   Student Mode: the same session as a friendly "what am I building" page.
   ===================================================================== */
(function () {
  "use strict";
  var P = window.GN_PLATFORM, GN = window.GN, U = window.GNUI, h = U.h;
  var app, S, mode;

  function getIco(name) {
    return window.GNIcons ? window.GNIcons.get(name) : "";
  }

  function qs(k) { return new URLSearchParams(location.search).get(k); }
  /* Mode is now a GLOBAL platform setting (header switch), not per session. */
  function setMode(m) { GN.setRole(m); location.reload(); }

  function card(title, iconName, kids, cls) {
    return h("section", { class: "lp-card " + (cls || "") }, [
      h("h3", { class: "lp-h", style: "display:flex;align-items:center;gap:8px" }, [
        h("span", { class: "lp-ico", html: getIco(iconName) }),
        h("span", {}, [title])
      ])
    ].concat(kids));
  }

  function pair(text) {
    var i = text.indexOf("→");
    if (i < 0) return h("li", {}, [text]);
    return h("li", {}, [h("b", {}, [text.slice(0, i).trim()]),
                        h("span", { class: "lp-arrow" }, [" → "]),
                        text.slice(i + 1).trim()]);
  }

  /* the student's 3-stage journey, shown so the tutor can see where they are */
  function journeyBar() {
    var st = GN.stages(S.id);
    var steps = [
      { n: 1, label: "Learn", iconName: "book", href: "learn.html?s=" + S.id, done: st.learn },
      { n: 2, label: "Recall Test", iconName: "brain", href: "quiz.html?s=" + S.id, done: st.quiz },
      { n: 3, label: "Build it", iconName: "code", href: S.content ? S.content.href : "#", done: st.apply }
    ];
    return h("div", { class: "journey" }, steps.map(function (s, i) {
      return h("a", { class: "jstep" + (s.done ? " done" : ""), href: s.href }, [
        h("span", { class: "jn" }, [s.done ? "✓" : String(s.n)]),
        h("span", { class: "jlabel", style: "display:inline-flex;align-items:center;gap:4px" }, [
          h("span", { html: getIco(s.iconName) }),
          h("span", {}, [s.label])
        ]),
        i < 2 ? h("span", { class: "jarrow" }, ["→"]) : null
      ]);
    }).concat([
      st.quizBest != null ? h("span", { class: "jscore" }, ["Recall Test best: " + st.quizBest + "/" + st.quizTotal]) : null
    ]));
  }

  /* ---------------- header block ---------------- */
  function sessionHead() {
    var lvl = P.levels.filter(function (l) { return l.level === S.level; })[0] || {};
    var idx = P.order.indexOf(S.id);
    var prev = idx > 0 ? P.order[idx - 1] : null, next = idx < P.order.length - 1 ? P.order[idx + 1] : null;
    return h("div", { class: "lp-head", style: "--sc:" + S.strandColor }, [
      h("div", { class: "lp-crumbs" }, [
        h("a", { href: "curriculum.html" }, ["← Curriculum"]),
        h("span", {}, [" / " + (lvl.title || ("Level " + S.level)) + " / Session " + S.n])
      ]),
      h("div", { class: "lp-titlerow" }, [
        h("div", {}, [
          h("h1", {}, [S.title]),
          h("div", { class: "lp-tags" }, [
            h("span", { class: "strand-chip", style: "background:" + S.strandColor + "22;color:" + U.shade(S.strandColor, -50) }, [S.strand]),
            h("span", { class: "tag-chip" }, [S.concept]),
            h("span", { class: "pill" }, [S.minutes + " min"])
          ])
        ]),
        h("div", { class: "lp-modehint" }, [
          h("span", {}, [mode === "tutor" ? "Tutor Mode" : "Student Mode"]),
          h("button", { class: "linkish", onclick: function () { setMode(mode === "tutor" ? "student" : "tutor"); } },
            ["switch to " + (mode === "tutor" ? "Student" : "Tutor")])
        ])
      ]),
      journeyBar(),
      h("div", { class: "lp-nav" }, [
        prev ? h("a", { class: "btn ghost sm", href: "lesson.html?s=" + prev }, ["← " + P.sessions[prev].title]) : h("span", {}),
        next ? h("a", { class: "btn ghost sm", href: "lesson.html?s=" + next }, [P.sessions[next].title + " →"]) : h("span", {})
      ])
    ]);
  }

  /* ---------------- the build (content link) ---------------- */
  function buildCard() {
    var c = S.content;
    if (!c) {
      return card("Today's build", "code", [
        h("p", { class: "lp-note" }, ["This is an open build / consolidation session — the child works on their own project. Use the run sheet and the homework below."])
      ], "lp-build");
    }
    var kids = [
      h("div", { class: "lp-buildrow" }, [
        h("span", { class: "lp-buildemoji", html: getIco("rocket") }),
        h("div", {}, [
          h("div", { class: "lp-buildtitle" }, [c.title]),
          h("div", { class: "lp-buildmeta" }, [
            (c.kind === "project" ? "Guided project" : "Exercise") +
            (c.steps ? " · " + c.steps + (c.kind === "project" ? " steps" : " hints") : "") +
            (c.difficulty ? " · " + c.difficulty : "") + " · " + c.source
          ])
        ])
      ]),
      h("a", { class: "btn primary block big", href: c.href }, ["Open the build →"])
    ];
    if (c.studentOpen) kids.push(h("a", { class: "btn ghost block", href: c.studentOpen, target: "_blank", rel: "noopener" }, ["Open the student's starter"]));
    if (GN.isTutor() && c.tutorOpen) {
      kids.push(h("div", { class: "tutor-only" }, [
        h("div", { class: "tutor-only-h" }, ["Tutor only"]),
        h("a", { class: "btn ghost block", href: c.tutorOpen, target: "_blank", rel: "noopener" }, ["Open the finished code (solution)"]),
        h("p", { class: "lp-note" }, ["Do not share this screen with the student."])
      ]));
    }
    return card("Today's build", "code", kids, "lp-build");
  }

  function mdBold(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  /* WHAT to teach (subject matter), not just how */
  function subjectCards() {
    var d = S.deep, out = [];
    if (!d) return out;
    out.push(card("The content to teach — " + S.concept, "book", [
      h("div", { class: "deep-text" }, d.explain.map(function (p) { return h("p", { html: mdBold(p) }); })),
      h("div", { class: "deep-why" }, [h("b", {}, ["Why it matters: "]), d.why]),
      h("div", { class: "deep-real" }, [h("b", {}, ["Real-world link: "]), d.real])
    ]));
    if (d.examples && d.examples.length) {
      out.push(card("Worked examples to demonstrate", "code", [
        h("div", { class: "wex-list" }, d.examples.map(function (ex) {
          return h("div", { class: "wex" }, [
            h("div", { class: "wex-t" }, [ex.title]),
            window.SB ? SB.render(ex.code) : h("pre", { class: "wex-code" }, [ex.code]),
            h("p", { class: "wex-n" }, ["→ " + ex.note])
          ]);
        }))
      ]));
    }
    if (d.extend && d.extend.length) {
      out.push(card("If there is time — go further", "rocket", [
        h("ul", { class: "lp-obj" }, d.extend.map(function (e) { return h("li", {}, [e]); }))
      ], "lp-hw"));
    }
    return out;
  }

  /* the staged build the student works through */
  function briefCard() {
    var c = S.content;
    if (!c || !c.brief) return null;
    var b = c.brief;
    var kids = [h("p", { class: "lp-note" }, [
      "The student works through these " + b.stages.length + " stages (about " + b.minutes +
      " minutes, " + b.taskCount + " tasks). Use the checkpoints to see whether they are on track."])];
    b.stages.forEach(function (st, i) {
      kids.push(h("details", { class: "stage" }, [
        h("summary", {}, [
          h("span", { class: "stage-n" }, [String(i + 1)]),
          h("span", { class: "stage-t" }, [st.title]),
          h("span", { class: "stage-m" }, [st.minutes + " min"])
        ]),
        h("p", { class: "stage-goal" }, [st.goal]),
        h("ul", { class: "stage-tasks" }, st.tasks.map(function (t) { return h("li", {}, [t]); })),
        h("div", { class: "stage-check" }, [h("b", {}, ["Checkpoint: "]), st.check])
      ]));
    });
    return card("Build brief the student follows", "code", kids, "lp-brief");
  }

  function exercisesCard() {
    var exList = S.exercisesList || [];
    if (!exList.length) return null;

    var items = exList.map(function (ex) {
      return h("div", { class: "ex-item-card", style: "background:#FFFDFB;border:1.5px solid var(--gn-border);border-radius:14px;padding:14px;margin-bottom:12px" }, [
        h("div", { style: "display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;flex-wrap:wrap" }, [
          h("div", { style: "display:flex;align-items:center;gap:8px" }, [
            h("span", { style: "background:var(--gn-purple);color:#fff;font-weight:800;font-size:12px;padding:3px 10px;border-radius:999px" }, ["Exercise " + ex.num]),
            h("strong", { style: "font-size:15px;color:var(--gn-purple-deep)" }, [ex.title])
          ]),
          h("span", { style: "font-size:11.5px;font-weight:800;background:var(--gn-soft-purple);color:var(--gn-purple);padding:3px 10px;border-radius:999px;border:1px solid var(--gn-border-strong)" }, [ex.type])
        ]),
        h("p", { style: "font-size:14px;margin:0 0 8px;color:var(--gn-text)" }, [ex.desc]),
        ex.goal ? h("div", { style: "font-size:12.5px;font-weight:700;color:var(--good)" }, ["✓ Goal: " + ex.goal]) : null,
        ex.rpiUrl ? h("a", { class: "btn primary sm", style: "margin-top:10px;display:inline-flex", href: ex.rpiUrl }, ["Open Raspberry Pi Project Guide →"]) : null
      ]);
    });

    return card("Guided Exercises & Raspberry Pi Builds (" + exList.length + ")", "code", items);
  }

  /* ---------------- tutor mode ---------------- */
  function tutorView() {
    var wrap = h("div", { class: "lp-grid" });
    var main = h("div", { class: "lp-main" });
    var side = h("aside", { class: "lp-side" });

    /* run sheet */
    var rs = h("ol", { class: "runsheet" });
    S.runSheet.forEach(function (r) {
      rs.appendChild(h("li", { class: "rs-item" }, [
        h("div", { class: "rs-min" }, [r.min + "′"]),
        h("div", { class: "rs-body" }, [
          h("div", { class: "rs-phase" }, [r.phase, h("span", { class: "rs-what" }, [" · " + r.what])]),
          h("p", { class: "rs-detail" }, [r.detail]),
          r.note ? h("p", { class: "rs-note" }, [r.note]) : null
        ])
      ]));
    });
    main.appendChild(card("Run sheet — " + S.minutes + " minutes", "target", [rs], "lp-runsheet"));

    /* WHAT to teach */
    subjectCards().forEach(function (c) { main.appendChild(c); });

    /* teaching script */
    main.appendChild(card("Teaching script — what to actually do", "book", [
      h("ol", { class: "lp-steps" }, S.teach.map(function (t) { return h("li", {}, [t]); }))
    ]));

    /* misconceptions */
    main.appendChild(card("Watch for these mistakes", "shield", [
      h("ul", { class: "lp-watch" }, S.watch.map(pair))
    ], "lp-warn"));

    /* assessment */
    main.appendChild(card("Check for understanding", "check", [
      h("ul", { class: "lp-ask" }, S.ask.map(pair)),
      h("div", { class: "lp-diff" }, [
        h("div", { class: "lp-diffbox support" }, [h("b", {}, ["If they're stuck"]), h("p", {}, [S.support])]),
        h("div", { class: "lp-diffbox stretch" }, [h("b", {}, ["If they finish early"]), h("p", {}, [S.stretch])])
      ])
    ]));

    /* the staged build */
    var bc = briefCard();
    if (bc) main.appendChild(bc);

    /* expanded 5-stage exercises list */
    var exc = exercisesCard();
    if (exc) main.appendChild(exc);

    /* rubric + record */
    main.appendChild(assessCard());

    /* ---- sidebar ---- */
    side.appendChild(buildCard());
    side.appendChild(card("Learning objectives", "target", [
      h("ul", { class: "lp-obj" }, S.objectives.map(function (o) { return h("li", {}, [o]); }))
    ]));
    side.appendChild(card("Blocks introduced", "layers", [
      h("div", { class: "blk-list sb-list" }, (S.blockRefs && S.blockRefs.length ? S.blockRefs.map(function (b) { return b.key; }) : S.blocks).map(function (b) {
        return window.SB ? SB.chip(b) : h("code", { class: "blk" }, [b]);
      }))
    ]));
    side.appendChild(card("Key vocabulary", "book", [
      h("dl", { class: "lp-vocab" }, S.vocab.reduce(function (acc, v) {
        var i = v.indexOf("—");
        acc.push(h("dt", {}, [i > 0 ? v.slice(0, i).trim() : v]));
        if (i > 0) acc.push(h("dd", {}, [v.slice(i + 1).trim()]));
        return acc;
      }, []))
    ]));
    side.appendChild(card("Homework", "home", [h("p", {}, [S.homework])], "lp-hw"));
    side.appendChild(card("Warm-up hook", "lightbulb", [h("p", {}, [S.hook])], "lp-hook"));

    wrap.appendChild(main); wrap.appendChild(side);
    return wrap;
  }

  /* ---------------- assessment recording ---------------- */
  function assessCard() {
    var stu = GN.active();
    if (!stu) {
      return card("Record the outcome", "edit", [
        U.emptyState("Add a student to start tracking progress and build report cards.",
          "Add student", function () { U.addStudentFlow(); })
      ]);
    }
    var rec = GN.progress(stu.id)[S.id] || {};
    var status = rec.status || "not_started";
    var rubric = rec.rubric || "";
    var notes = rec.notes || "";

    var box = h("div", { class: "assess-box" }, [
      h("p", { class: "lp-note" }, ["Recording for ", h("b", {}, [stu.name]), " · updates progress instantly."]),
      h("div", { class: "assess-row" }, [
        h("label", {}, ["Status"]),
        h("select", { class: "gn-select", onchange: function (e) {
          GN.saveProgress(stu.id, S.id, { status: e.target.value });
        } }, [
          h("option", { value: "not_started", selected: status === "not_started" ? "selected" : null }, ["Not started"]),
          h("option", { value: "in_progress", selected: status === "in_progress" ? "selected" : null }, ["In progress"]),
          h("option", { value: "done", selected: status === "done" ? "selected" : null }, ["✓ Complete"])
        ])
      ]),
      h("div", { class: "assess-row" }, [
        h("label", {}, ["Rubric level"]),
        h("div", { class: "rubric-btns" }, [
          { k: "emerging", l: "Emerging", d: "Needs help with blocks or logic" },
          { k: "secure",   l: "Secure",   d: "Builds with minimal hints" },
          { k: "mastered", l: "Mastered", d: "Explains code and adds own ideas" }
        ].map(function (r) {
          return h("button", { class: "rub-btn " + r.k + (rubric === r.k ? " on" : ""),
            onclick: function () {
              GN.saveProgress(stu.id, S.id, { rubric: r.k, status: "done" });
              location.reload();
            } }, [
            h("div", { class: "rub-l" }, [r.l]),
            h("div", { class: "rub-d" }, [r.d])
          ]);
        }))
      ]),
      h("div", { class: "assess-row" }, [
        h("label", {}, ["Tutor notes"]),
        h("textarea", { class: "gn-text", placeholder: "What went well? Any gotchas for next session?",
          onchange: function (e) { GN.saveProgress(stu.id, S.id, { notes: e.target.value }); } }, [notes])
      ])
    ]);
    return card("Record outcome for " + stu.name, "edit", [box]);
  }

  /* ---------------- student mode ---------------- */
  function studentView() {
    var wrap = h("div", { class: "lp-grid" });
    var main = h("div", { class: "lp-main" });
    var side = h("aside", { class: "lp-side" });

    main.appendChild(card("What we're building today", "rocket", [
      h("p", { class: "learn-idea" }, [S.hook])
    ], "lp-hook"));

    main.appendChild(card("What you'll be able to do", "target", [
      h("ul", { class: "lp-obj big" }, S.objectives.map(function (o) { return h("li", {}, [o]); }))
    ]));

    var bc = briefCard();
    if (bc) main.appendChild(bc);

    var exc = exercisesCard();
    if (exc) main.appendChild(exc);

    main.appendChild(card("Words to know", "book", [
      h("dl", { class: "lp-vocab" }, S.vocab.reduce(function (acc, v) {
        var i = v.indexOf("—");
        acc.push(h("dt", {}, [i > 0 ? v.slice(0, i).trim() : v]));
        if (i > 0) acc.push(h("dd", {}, [v.slice(i + 1).trim()]));
        return acc;
      }, []))
    ]));

    side.appendChild(buildCard());
    side.appendChild(card("Blocks you'll use", "layers", [
      h("div", { class: "blk-list sb-list" }, (S.blockRefs && S.blockRefs.length ? S.blockRefs.map(function (b) { return b.key; }) : S.blocks).map(function (b) {
        return window.SB ? SB.chip(b) : h("code", { class: "blk" }, [b]);
      }))
    ]));
    side.appendChild(card("Homework", "home", [h("p", {}, [S.homework])], "lp-hw"));

    wrap.appendChild(main); wrap.appendChild(side);
    return wrap;
  }

  function render() {
    app.innerHTML = "";
    app.appendChild(U.header("curriculum"));
    var main = h("main", { class: "c-main" });
    main.appendChild(U.modeBanner());
    main.appendChild(sessionHead());
    main.appendChild(mode === "tutor" ? tutorView() : studentView());
    app.appendChild(main);
    app.appendChild(U.footer());
  }

  function boot() {
    app = document.getElementById("app");
    S = P && P.sessions ? P.sessions[qs("s")] : null;
    if (!S) { app.innerHTML = '<div style="padding:40px;text-align:center">Session not found. <a href="curriculum.html">Back to curriculum</a></div>'; return; }
    mode = GN.role();
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
