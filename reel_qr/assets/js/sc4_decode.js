(function () {
  window.registerQrSc4 = function registerQrSc4(master, tlLib, startTime) {
    var root = document.getElementById("sc4_decode");
    root.innerHTML =
      TouchLib.techLabSVG() +
      '<g id="sc4_stage" transform="translate(0, 0)">' +
      // Camera lens + laser scan on left
      '<g id="sc4_cam_grp" transform="translate(155, 430)">' +
      '<rect x="-90" y="-115" width="180" height="230" rx="28" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<circle cx="0" cy="-15" r="56" fill="#020617" stroke="#22d3ee" stroke-width="5"/>' +
      '<circle cx="0" cy="-15" r="34" fill="#0ea5e9" opacity="0.35"/>' +
      '<circle cx="0" cy="-15" r="16" fill="#38bdf8"/>' +
      '<circle cx="-12" cy="-27" r="6" fill="#ffffff" opacity="0.8"/>' +
      '<text x="0" y="82" text-anchor="middle" fill="#e0f2fe" font-size="22" font-weight="800" font-family="Inter, sans-serif">CAMERA</text>' +
      "</g>" +
      // Central Processor Chip
      '<g id="sc4_cpu_grp" transform="translate(540, 430)">' +
      '<rect x="-110" y="-110" width="220" height="220" rx="24" fill="#0f172a" stroke="#a855f7" stroke-width="5"/>' +
      '<rect x="-72" y="-72" width="144" height="144" rx="14" fill="#1e1b4b" stroke="#c084fc" stroke-width="3"/>' +
      '<text x="0" y="-8" text-anchor="middle" fill="#f3e8ff" font-size="26" font-weight="900" font-family="Inter, sans-serif">DECODER</text>' +
      '<text id="sc4_bin_txt" x="0" y="28" text-anchor="middle" fill="#22d3ee" font-size="20" font-weight="700" font-family="monospace">10110101</text>' +
      // Pins
      '<g stroke="#a855f7" stroke-width="6">' +
      '<line x1="-130" y1="-55" x2="-110" y2="-55"/><line x1="-130" y1="0" x2="-110" y2="0"/><line x1="-130" y1="55" x2="-110" y2="55"/>' +
      '<line x1="110" y1="-55" x2="130" y2="-55"/><line x1="110" y1="0" x2="130" y2="0"/><line x1="110" y1="55" x2="130" y2="55"/>' +
      "</g>" +
      "</g>" +
      // Website Card on right
      '<g id="sc4_web_grp" transform="translate(915, 430)">' +
      '<rect x="-105" y="-115" width="210" height="230" rx="24" fill="#0f172a" stroke="#10b981" stroke-width="4"/>' +
      '<rect x="-85" y="-92" width="170" height="32" rx="8" fill="#1e293b"/>' +
      '<circle cx="-65" cy="-76" r="5" fill="#ef4444"/><circle cx="-48" cy="-76" r="5" fill="#f59e0b"/><circle cx="-31" cy="-76" r="5" fill="#10b981"/>' +
      '<rect x="-75" y="-42" width="150" height="82" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2"/>' +
      '<text x="0" y="4" text-anchor="middle" fill="#6ee7b7" font-size="22" font-weight="800" font-family="Inter, sans-serif">HTTPS://</text>' +
      '<text x="0" y="75" text-anchor="middle" fill="#d1fae5" font-size="20" font-weight="800" font-family="Inter, sans-serif">OPEN LINK</text>' +
      "</g>" +
      // Data flow lines + pulses
      '<line x1="255" y1="430" x2="405" y2="430" stroke="#38bdf8" stroke-width="5" stroke-dasharray="10 8"/>' +
      '<line x1="675" y1="430" x2="805" y2="430" stroke="#10b981" stroke-width="5" stroke-dasharray="10 8"/>' +
      '<circle id="sc4_pulse1" cx="255" cy="430" r="11" fill="#22d3ee" opacity="0"/>' +
      '<circle id="sc4_pulse2" cx="675" cy="430" r="11" fill="#34d399" opacity="0"/>' +
      // Characters: Questioner left, Explainer right
      '<g transform="translate(230, 1285) scale(1.06)">' +
      TouchLib.characterSVG("questioner", "sc4_q") +
      "</g>" +
      '<g transform="translate(830, 1285) scale(1.06)">' +
      TouchLib.characterSVG("explainer", "sc4_e") +
      "</g>" +
      "</g>";

    var tl = gsap.timeline();
    var dur = 10.5;
    tl.set(root, { autoAlpha: 1 }, 0);
    tl.set("#sc4_web_grp", { scale: 0.9, opacity: 0.45, transformOrigin: "50% 50%" }, 0);

    // Subtle binary pulse
    tl.to("#sc4_pulse1", { opacity: 1, cx: 405, duration: 0.9, repeat: 3, ease: "power1.inOut" }, 2.6);
    tl.to("#sc4_cpu_grp", { scale: 1.06, duration: 0.35, yoyo: true, repeat: 3, transformOrigin: "50% 50%" }, 3.4);
    tl.to("#sc4_pulse2", { opacity: 1, cx: 805, duration: 0.9, repeat: 3, ease: "power1.inOut" }, 5.0);
    tl.to("#sc4_web_grp", { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }, 6.0);

    // Voiceover 7 (q) at 30.45 (offset 0.15, dur 2.26)
    var qEl = root.querySelector("#sc4_q");
    var eEl = root.querySelector("#sc4_e");
    TouchLib.addTalkAndBlink(tl, qEl, 0.15, 2.26, "v07_q_s4");
    TouchLib.addTalkGestures(tl, qEl, 0.15, 2.26);

    // Voiceover 8 (e) at 32.90 (offset 2.60, dur 7.88)
    TouchLib.addTalkAndBlink(tl, eEl, 2.60, 7.88, "v08_e_s4");
    TouchLib.addTalkGestures(tl, eEl, 2.60, 7.88);

    tl.set(root, { autoAlpha: 0 }, dur);
    master.add(tl, startTime);
  };
})();

