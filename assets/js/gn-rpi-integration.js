/* =====================================================================
   GRADE NEXT — Raspberry Pi Foundation Project & Exercise Integrator
   Merges 28+ ready-made Raspberry Pi Foundation Scratch projects and 
   multi-stage exercises into all 100 curriculum sessions.
   ===================================================================== */
(function () {
  "use strict";

  function initIntegration() {
    var P = window.GN_PLATFORM;
    var R = window.GN_RPI;
    if (!P || !P.sessions) return;

    var RPI_MAP = {
      // Level 1 mappings (50 sessions)
      "L1S1":  "silly-eyes",
      "L1S2":  "silly-eyes",
      "L1S3":  "space-talk",
      "L1S4":  "space-talk",
      "L1S5":  "surprise-animation",
      "L1S6":  "surprise-animation",
      "L1S7":  "lost-in-space",
      "L1S8":  "lost-in-space",
      "L1S9":  "catch-the-bus",
      "L1S10": "catch-the-bus",
      "L1S11": "find-the-bug",
      "L1S12": "find-the-bug",
      "L1S13": "beat-the-goalie",
      "L1S14": "beat-the-goalie",
      "L1S15": "catch-the-dots",
      "L1S16": "catch-the-dots",
      "L1S17": "balloons",
      "L1S18": "balloons",
      "L1S19": "archery",
      "L1S20": "archery",
      "L1S21": "boat-race",
      "L1S22": "boat-race",
      "L1S23": "ghostbusters",
      "L1S24": "ghostbusters",
      "L1S25": "dodgeball",
      "L1S26": "dodgeball",
      "L1S27": "brain-game",
      "L1S28": "brain-game",
      "L1S29": "guess-the-flag",
      "L1S30": "guess-the-flag",
      "L1S31": "memory",
      "L1S32": "memory",
      "L1S33": "chatbot",
      "L1S34": "chatbot",
      "L1S35": "broadcasting-spells",
      "L1S36": "broadcasting-spells",
      "L1S37": "flappy-parrot",
      "L1S38": "flappy-parrot",
      "L1S39": "clone-wars",
      "L1S40": "clone-wars",
      "L1S41": "space-junk",
      "L1S42": "space-junk",
      "L1S43": "binary-hero",
      "L1S44": "binary-hero",
      "L1S45": "synchronised-swimming",
      "L1S46": "synchronised-swimming",
      "L1S47": "rock-band",
      "L1S48": "music-maker",
      "L1S49": "paint-box",
      "L1S50": "create-your-own-world",

      // Level 2 mappings (50 sessions)
      "L2S1":  "boat-race",
      "L2S2":  "boat-race",
      "L2S3":  "dodgeball",
      "L2S4":  "dodgeball",
      "L2S5":  "flappy-parrot",
      "L2S6":  "flappy-parrot",
      "L2S7":  "clone-wars",
      "L2S8":  "clone-wars",
      "L2S9":  "space-junk",
      "L2S10": "space-junk",
      "L2S11": "guess-the-flag",
      "L2S12": "guess-the-flag",
      "L2S13": "memory",
      "L2S14": "memory",
      "L2S15": "synchronised-swimming",
      "L2S16": "synchronised-swimming",
      "L2S17": "chatbot",
      "L2S18": "chatbot",
      "L2S19": "binary-hero",
      "L2S20": "binary-hero",
      "L2S21": "rock-band",
      "L2S22": "music-maker",
      "L2S23": "paint-box",
      "L2S24": "butterfly-garden",
      "L2S25": "create-your-own-world",
      "L2S26": "create-your-own-world",
      "L2S27": "ghostbusters",
      "L2S28": "archery",
      "L2S29": "catch-the-dots",
      "L2S30": "find-the-bug",
      "L2S31": "beat-the-goalie",
      "L2S32": "balloons",
      "L2S33": "broadcasting-spells",
      "L2S34": "lost-in-space",
      "L2S35": "silly-eyes",
      "L2S36": "space-talk",
      "L2S37": "surprise-animation",
      "L2S38": "catch-the-bus",
      "L2S39": "clone-wars",
      "L2S40": "space-junk",
      "L2S41": "binary-hero",
      "L2S42": "rock-band",
      "L2S43": "music-maker",
      "L2S44": "paint-box",
      "L2S45": "butterfly-garden",
      "L2S46": "create-your-own-world",
      "L2S47": "create-your-own-world",
      "L2S48": "create-your-own-world",
      "L2S49": "create-your-own-world",
      "L2S50": "create-your-own-world"
    };

    Object.keys(P.sessions).forEach(function (sid) {
      var s = P.sessions[sid];
      var rpiSlug = RPI_MAP[sid] || "silly-eyes";
      var projData = (R && R.projects) ? R.projects[rpiSlug] : null;

      if (projData) {
        s.rpiData = projData;
        if (!s.content) {
          s.content = {
            kind: "project",
            ref: rpiSlug,
            title: projData.title,
            emoji: projData.emoji || "🚀",
            steps: projData.stepCount || 8,
            href: "projects.html#/p/" + rpiSlug,
            studentOpen: projData.studentOpen || ("https://scratch.mit.edu/projects/" + (projData.starterId || "582221984") + "/editor/"),
            tutorOpen: projData.tutorOpen || ("https://scratch.mit.edu/projects/" + (projData.embedId || "495141114") + "/editor/"),
            difficulty: projData.difficultyLabel || "Beginner",
            source: "Raspberry Pi Foundation / Code Club"
          };
        }
      }

      // Populate expanded multi-exercise list (5 exercises per session)
      var pTitle = projData ? projData.title : s.title;
      s.exercisesList = [
        {
          num: 1,
          title: "Setup & Scene Initialization",
          type: "Warm-up Exercise",
          desc: "Choose and position your main sprite and backdrop. Add a 'when green flag clicked' hat block that resets the sprite's position, size (100%), and visibility.",
          goal: "Ensure the project starts consistently every time the green flag is pressed."
        },
        {
          num: 2,
          title: "Core Concept & Block Assembly",
          type: "Guided Practice",
          desc: "Build the key blocks for this lesson: " + (s.blocks ? s.blocks.slice(0, 3).join(", ") : s.concept) + ". Test each block individually in the code area.",
          goal: "Master the fundamental mechanics and block syntax for today's concept."
        },
        {
          num: 3,
          title: "Raspberry Pi Guided Project Build — " + pTitle,
          type: "Raspberry Pi Project",
          desc: "Follow the Raspberry Pi Foundation step-by-step guide for " + pTitle + ". Connect movement, event triggers, and costume/sound reactions.",
          goal: "Construct a complete, playable game or animation following real open curriculum standards.",
          rpiUrl: "projects.html#/p/" + rpiSlug
        },
        {
          num: 4,
          title: "Interactive Debugging & Logic Verification",
          type: "Debugging Challenge",
          desc: "Identify and resolve common gotchas: check rotation styles, verify collision boundaries, and ensure timing/waits prevent overlapping execution.",
          goal: "Develop strong debugging skills by fixing intentional edge-case bugs."
        },
        {
          num: 5,
          title: "Creative Extension & Game Polish",
          type: "Creative Challenge",
          desc: "Add your own creative touches: incorporate sound effects, score multipliers, animated particle effects, or an extra game level.",
          goal: "Personalize your project with custom logic and high-quality game feel."
        }
      ];
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIntegration);
  } else {
    initIntegration();
  }
})();
