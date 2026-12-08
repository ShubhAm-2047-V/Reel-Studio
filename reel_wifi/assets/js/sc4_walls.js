(function () {
  window.registerWifiSc4 = function (container) {
    container.innerHTML =
      '<div id="w4_cam" style="position:absolute;inset:0;">' +
      TouchLib.bedroomSVG() +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;">' +
      // Router on left
      '<g transform="translate(180, 500)">' +
      '<rect x="-65" y="-22" width="130" height="40" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<line x1="-40" y1="-22" x2="-50" y2="-70" stroke="#38bdf8" stroke-width="5"/><line x1="40" y1="-22" x2="50" y2="-70" stroke="#38bdf8" stroke-width="5"/>' +
      '<text x="0" y="45" text-anchor="middle" fill="#38bdf8" font-size="20" font-weight="800">ROUTER</text>' +
      '</g>' +
      // Thick Concrete Wall in center
      '<g transform="translate(540, 480)">' +
      '<rect x="-35" y="-170" width="70" height="340" rx="8" fill="#475569" stroke="#94a3b8" stroke-width="4"/>' +
      '<text x="0" y="205" text-anchor="middle" fill="#fca5a5" font-size="22" font-weight="900">CONCRETE WALL</text>' +
      '</g>' +
      // Strong wave before wall, weak wave after wall
      '<path d="M 270 430 Q 340 480 270 530" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M 340 410 Q 420 480 340 550" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>' +
      '<path id="w4_weak1" d="M 650 445 Q 695 480 650 515" fill="none" stroke="#f59e0b" stroke-width="4" stroke-dasharray="8 8" opacity="0.55"/>' +
      '<path id="w4_weak2" d="M 720 455 Q 755 480 720 505" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 8" opacity="0.35"/>' +
      // Phone on right with low signal
      '<g transform="translate(880, 480)">' +
      '<rect x="-50" y="-85" width="100" height="170" rx="16" fill="#0f172a" stroke="#ef4444" stroke-width="4"/>' +
      '<text x="0" y="5" text-anchor="middle" fill="#fca5a5" font-size="20" font-weight="900">WEAK</text>' +
      '</g>' +
      '<g transform="translate(230, 1080) scale(0.95)">' + TouchLib.characterSVG("questioner", "w4_q") + '</g>' +
      '<g transform="translate(830, 1080) scale(0.95)">' + TouchLib.characterSVG("explainer", "w4_e") + '</g>' +
      '</svg></div>';

    var tl = gsap.timeline({ paused: true });
    var q = container.querySelector("#w4_q");
    var e = container.querySelector("#w4_e");

    tl.to(["#w4_weak1", "#w4_weak2"], { opacity: 0.15, duration: 0.8, yoyo: true, repeat: 10 }, 0.5);

    TouchLib.addTalkAndBlink(tl, q, 0.08, 2.15, "v07_q_s4");
    TouchLib.addTalkGestures(tl, q, 0.08, 2.15);
    TouchLib.addTalkAndBlink(tl, e, 2.31, 6.34, "v08_e_s4");
    TouchLib.addTalkGestures(tl, e, 2.31, 6.34);
    return tl;
  };
})();

