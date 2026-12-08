(function () {
  window.registerWifiSc1 = function (container) {
    container.innerHTML =
      '<div id="w1_cam" style="position:absolute;inset:0;transform-origin:540px 520px;">' +
      TouchLib.bedroomSVG() +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;">' +
      // Table + Glowing Wi-Fi Router
      '<rect x="340" y="640" width="400" height="24" rx="10" fill="#475569"/>' +
      '<g id="w1_router" transform="translate(540, 610)">' +
      '<rect x="-85" y="-26" width="170" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<line x1="-55" y1="-26" x2="-70" y2="-90" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="55" y1="-26" x2="70" y2="-90" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="-40" cy="-4" r="5" fill="#22c55e"/><circle cx="-15" cy="-4" r="5" fill="#38bdf8"/><circle cx="10" cy="-4" r="5" fill="#38bdf8"/>' +
      '</g>' +
      // Mysterious blue radio waves spreading from router
      '<g id="w1_waves" transform="translate(540, 560)" opacity="0">' +
      '<path d="M -60 -30 A 70 70 0 0 1 60 -30" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M -110 -65 A 130 130 0 0 1 110 -65" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round" opacity="0.75"/>' +
      '<path d="M -165 -105 A 195 195 0 0 1 165 -105" fill="none" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round" opacity="0.5"/>' +
      '</g>' +
      // Smartphone with buffering spinner
      '<g id="w1_phone" transform="translate(270, 440)">' +
      '<rect x="-65" y="-110" width="130" height="220" rx="20" fill="#0f172a" stroke="#94a3b8" stroke-width="5"/>' +
      '<rect x="-52" y="-88" width="104" height="176" rx="10" fill="#1e293b"/>' +
      '<circle id="w1_spin" cx="0" cy="0" r="24" fill="none" stroke="#38bdf8" stroke-width="6" stroke-dasharray="40 25"/>' +
      '<text x="0" y="55" text-anchor="middle" fill="#cbd5e1" font-size="16" font-weight="800" font-family="Inter, sans-serif">BUFFERING</text>' +
      '</g>' +
      // Characters positioned above caption bar
      '<g transform="translate(230, 1080) scale(0.95)">' + TouchLib.characterSVG("questioner", "w1_q") + '</g>' +
      '<g transform="translate(830, 1080) scale(0.95)">' + TouchLib.characterSVG("explainer", "w1_e") + '</g>' +
      '</svg></div>';

    var tl = gsap.timeline({ paused: true });
    var q = container.querySelector("#w1_q");
    var e = container.querySelector("#w1_e");

    tl.fromTo("#w1_cam", { scale: 2.1 }, { scale: 1.0, duration: 1.4, ease: "power2.out" }, 0);
    tl.to("#w1_spin", { rotation: 720, transformOrigin: "50% 50%", duration: 4.5, ease: "none" }, 0.2);
    tl.to("#w1_waves", { opacity: 1, scale: 1.15, transformOrigin: "50% 100%", duration: 1.2, yoyo: true, repeat: 4 }, 6.0);

    TouchLib.addTalkAndBlink(tl, q, 0.05, 4.49, "v01_q_s1");
    TouchLib.addTalkGestures(tl, q, 0.05, 4.49);
    TouchLib.addTalkAndBlink(tl, e, 4.62, 7.27, "v02_e_s1");
    TouchLib.addTalkGestures(tl, e, 4.62, 7.27);
    return tl;
  };
})();

