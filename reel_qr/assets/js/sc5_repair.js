(function () {
  window.registerQrSc5 = function registerQrSc5(master, tlLib, startTime) {
    var root = document.getElementById("sc5_repair");
    root.innerHTML =
      TouchLib.techLabSVG() +
      '<g id="sc5_stage" transform="translate(0, 0)">' +
      // Large QR Code on holographic pedestal
      '<g id="sc5_qr_grp" transform="translate(540, 460)">' +
      '<rect x="-200" y="-200" width="400" height="400" rx="28" fill="#ffffff" stroke="#38bdf8" stroke-width="6"/>' +
      // 3 Finder patterns
      '<g fill="#0f172a">' +
      '<rect x="-170" y="-170" width="90" height="90" rx="8"/><rect x="-152" y="-152" width="54" height="54" fill="#ffffff"/><rect x="-136" y="-136" width="22" height="22"/>' +
      '<rect x="80" y="-170" width="90" height="90" rx="8"/><rect x="98" y="-152" width="54" height="54" fill="#ffffff"/><rect x="114" y="-136" width="22" height="22"/>' +
      '<rect x="-170" y="80" width="90" height="90" rx="8"/><rect x="-152" y="98" width="54" height="54" fill="#ffffff"/><rect x="-136" y="114" width="22" height="22"/>' +
      // Data modules
      '<rect x="-50" y="-160" width="28" height="28"/><rect x="0" y="-160" width="28" height="28"/>' +
      '<rect x="-50" y="-110" width="28" height="28"/><rect x="30" y="-110" width="28" height="28"/>' +
      '<rect x="-160" y="-40" width="28" height="28"/><rect x="-110" y="-40" width="28" height="28"/>' +
      '<rect x="-40" y="-40" width="28" height="28"/><rect x="10" y="-40" width="28" height="28"/><rect x="80" y="-40" width="28" height="28"/>' +
      '<rect x="-40" y="20" width="28" height="28"/><rect x="40" y="20" width="28" height="28"/><rect x="120" y="20" width="28" height="28"/>' +
      '<rect x="-50" y="100" width="28" height="28"/><rect x="30" y="100" width="28" height="28"/><rect x="100" y="100" width="28" height="28"/>' +
      "</g>" +
      // Scratch / Tear overlay
      '<g id="sc5_scratch" opacity="0">' +
      '<path d="M -90 -70 L 85 95 L 55 120 L -115 -45 Z" fill="#ef4444" opacity="0.88"/>' +
      '<text x="0" y="235" text-anchor="middle" fill="#fca5a5" font-size="26" font-weight="800" font-family="Inter, sans-serif">DAMAGED 25%</text>' +
      "</g>" +
      // Error Correction shield + green check
      '<g id="sc5_shield" opacity="0" transform="translate(0, 0)">' +
      '<rect x="-206" y="-206" width="412" height="412" rx="30" fill="none" stroke="#10b981" stroke-width="8"/>' +
      '<text x="0" y="235" text-anchor="middle" fill="#6ee7b7" font-size="26" font-weight="900" font-family="Inter, sans-serif">ERROR CORRECTION: REPAIRED</text>' +
      "</g>" +
      "</g>" +
      // Engineer left, Questioner right
      '<g transform="translate(240, 1285) scale(1.06)">' +
      TouchLib.characterSVG("engineer", "sc5_eng") +
      "</g>" +
      '<g transform="translate(820, 1285) scale(1.06)">' +
      TouchLib.characterSVG("questioner", "sc5_q") +
      "</g>" +
      "</g>";

    var tl = gsap.timeline();
    var dur = 12.4;
    tl.set(root, { autoAlpha: 1 }, 0);

    // Scratch appears, then Error Correction repairs it
    tl.to("#sc5_scratch", { opacity: 1, duration: 0.5 }, 1.2);
    tl.to("#sc5_scratch", { opacity: 0.15, duration: 0.8 }, 5.0);
    tl.to("#sc5_shield", { opacity: 1, duration: 0.6 }, 5.2);

    var engEl = root.querySelector("#sc5_eng");
    var qEl = root.querySelector("#sc5_q");
    // Voiceover 9 (engineer) at 40.95 (offset 0.15, dur 8.09)
    TouchLib.addTalkAndBlink(tl, engEl, 0.15, 8.09, "v09_e_s5");
    TouchLib.addTalkGestures(tl, engEl, 0.15, 8.09);

    // Voiceover 10 (questioner) at 49.20 (offset 8.40, dur 3.96)
    TouchLib.addTalkAndBlink(tl, qEl, 8.40, 3.96, "v10_q_s5");
    TouchLib.addTalkGestures(tl, qEl, 8.40, 3.96);

    tl.set(root, { autoAlpha: 0 }, dur);
    master.add(tl, startTime);
  };
})();

