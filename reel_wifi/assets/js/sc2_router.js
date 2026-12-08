(function () {
  window.registerWifiSc2 = function (container) {
    container.innerHTML =
      '<div id="w2_cam" style="position:absolute;inset:0;transform-origin:540px 480px;">' +
      TouchLib.techLabSVG() +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;">' +
      // Glowing 3D Holographic Router Model
      '<g id="w2_holo_router" transform="translate(540, 450)">' +
      '<ellipse cx="0" cy="145" rx="220" ry="34" fill="#0ea5e9" opacity="0.22"/>' +
      '<rect x="-150" y="-35" width="300" height="82" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="6"/>' +
      // 3 Antennas
      '<line x1="-100" y1="-35" x2="-125" y2="-165" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"/>' +
      '<line x1="0" y1="-35" x2="0" y2="-180" stroke="#22d3ee" stroke-width="10" stroke-linecap="round"/>' +
      '<line x1="100" y1="-35" x2="125" y2="-165" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"/>' +
      // Indicator LEDs
      '<circle cx="-80" cy="6" r="9" fill="#22c55e"/><circle cx="-40" cy="6" r="9" fill="#38bdf8"/>' +
      '<circle cx="0" cy="6" r="9" fill="#38bdf8"/><circle cx="40" cy="6" r="9" fill="#f59e0b"/>' +
      // LAN/WAN Ports label
      '<rect x="-95" y="65" width="190" height="36" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="0" y="90" text-anchor="middle" fill="#e0f2fe" font-size="20" font-weight="800" font-family="Inter, sans-serif">ROUTER + ANTENNAS</text>' +
      '</g>' +
      '<g transform="translate(230, 1080) scale(0.95)">' + TouchLib.characterSVG("questioner", "w2_q") + '</g>' +
      '<g transform="translate(830, 1080) scale(0.95)">' + TouchLib.characterSVG("explainer", "w2_e") + '</g>' +
      '</svg></div>';

    var tl = gsap.timeline({ paused: true });
    var q = container.querySelector("#w2_q");
    var e = container.querySelector("#w2_e");

    tl.fromTo("#w2_cam", { scale: 1.0 }, { scale: 1.12, duration: 14.0, ease: "sine.inOut" }, 0);
    tl.to("#w2_holo_router", { y: 425, duration: 1.8, yoyo: true, repeat: 6, ease: "sine.inOut" }, 0.5);

    TouchLib.addTalkAndBlink(tl, q, 0.08, 2.83, "v03_q_s2");
    TouchLib.addTalkGestures(tl, q, 0.08, 2.83);
    TouchLib.addTalkAndBlink(tl, e, 2.99, 8.37, "v04_e_s2");
    TouchLib.addTalkGestures(tl, e, 2.99, 8.37);
    return tl;
  };
})();

