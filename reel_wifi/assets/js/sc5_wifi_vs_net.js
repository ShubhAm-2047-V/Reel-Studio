(function () {
  window.registerWifiSc5 = function (container) {
    container.innerHTML =
      '<div id="w5_cam" style="position:absolute;inset:0;">' +
      TouchLib.techLabSVG() +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;">' +
      // Flow: ISP -> Modem/ONT -> Router -> Phone
      '<g transform="translate(150, 420)"><rect x="-80" y="-50" width="160" height="100" rx="16" fill="#0f172a" stroke="#a855f7" stroke-width="4"/><text x="0" y="8" text-anchor="middle" fill="#f3e8ff" font-size="22" font-weight="900">ISP</text></g>' +
      '<line x1="230" y1="420" x2="320" y2="420" stroke="#f59e0b" stroke-width="7"/>' +
      '<g transform="translate(410, 420)"><rect x="-90" y="-50" width="180" height="100" rx="16" fill="#0f172a" stroke="#f59e0b" stroke-width="4"/><text x="0" y="8" text-anchor="middle" fill="#fef3c7" font-size="20" font-weight="900">MODEM / ONT</text></g>' +
      '<line x1="500" y1="420" x2="590" y2="420" stroke="#38bdf8" stroke-width="7"/>' +
      '<g transform="translate(680, 420)"><rect x="-90" y="-50" width="180" height="100" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/><text x="0" y="8" text-anchor="middle" fill="#e0f2fe" font-size="22" font-weight="900">ROUTER</text></g>' +
      '<line x1="770" y1="420" x2="850" y2="420" stroke="#10b981" stroke-width="6" stroke-dasharray="10 8"/>' +
      '<g transform="translate(930, 420)"><rect x="-75" y="-50" width="150" height="100" rx="16" fill="#0f172a" stroke="#10b981" stroke-width="4"/><text x="0" y="8" text-anchor="middle" fill="#d1fae5" font-size="22" font-weight="900">PHONE</text></g>' +
      // Pulse travelling along the flow
      '<circle id="w5_pulse" cx="150" cy="420" r="14" fill="#22d3ee"/>' +
      // Technician + Questioner + Explainer
      '<g transform="translate(170, 1080) scale(0.88)">' + TouchLib.characterSVG("engineer", "w5_tech") + '</g>' +
      '<g transform="translate(540, 1080) scale(0.88)">' + TouchLib.characterSVG("questioner", "w5_q") + '</g>' +
      '<g transform="translate(900, 1080) scale(0.88)">' + TouchLib.characterSVG("explainer", "w5_e") + '</g>' +
      '</svg></div>';

    var tl = gsap.timeline({ paused: true });
    var q = container.querySelector("#w5_q");
    var e = container.querySelector("#w5_e");

    tl.to("#w5_pulse", { cx: 930, duration: 2.2, repeat: 6, ease: "power1.inOut" }, 0.4);

    TouchLib.addTalkAndBlink(tl, q, 0.08, 3.19, "v09_q_s5");
    TouchLib.addTalkGestures(tl, q, 0.08, 3.19);
    TouchLib.addTalkAndBlink(tl, e, 3.35, 9.94, "v10_e_s5");
    TouchLib.addTalkGestures(tl, e, 3.35, 9.94);
    return tl;
  };
})();

