(function () {
  window.registerWifiSc3 = function (container) {
    container.innerHTML =
      '<div id="w3_cam" style="position:absolute;inset:0;">' +
      TouchLib.techLabSVG() +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;">' +
      // Central Router
      '<g transform="translate(540, 340)">' +
      '<rect x="-75" y="-24" width="150" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<line x1="-45" y1="-24" x2="-60" y2="-75" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="45" y1="-24" x2="60" y2="-75" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<text x="0" y="50" text-anchor="middle" fill="#38bdf8" font-size="22" font-weight="800" font-family="Inter, sans-serif">RADIO WAVES</text>' +
      '</g>' +
      // 3 Connected Devices: Phone (left), Laptop (center), Smart TV (right)
      '<g transform="translate(200, 620)"><rect x="-45" y="-75" width="90" height="150" rx="14" fill="#0f172a" stroke="#22d3ee" stroke-width="4"/><text x="0" y="105" text-anchor="middle" fill="#e2e8f0" font-size="20" font-weight="800">PHONE</text></g>' +
      '<g transform="translate(540, 620)"><rect x="-85" y="-60" width="170" height="110" rx="10" fill="#0f172a" stroke="#22d3ee" stroke-width="4"/><rect x="-100" y="50" width="200" height="16" rx="6" fill="#334155"/><text x="0" y="105" text-anchor="middle" fill="#e2e8f0" font-size="20" font-weight="800">LAPTOP</text></g>' +
      '<g transform="translate(880, 620)"><rect x="-95" y="-65" width="190" height="120" rx="12" fill="#0f172a" stroke="#22d3ee" stroke-width="4"/><text x="0" y="105" text-anchor="middle" fill="#e2e8f0" font-size="20" font-weight="800">SMART TV</text></g>' +
      // Animated Data Packets
      '<circle id="w3_p1" cx="540" cy="360" r="12" fill="#22d3ee"/>' +
      '<circle id="w3_p2" cx="540" cy="360" r="12" fill="#38bdf8"/>' +
      '<circle id="w3_p3" cx="540" cy="360" r="12" fill="#a855f7"/>' +
      '<g transform="translate(230, 1080) scale(0.95)">' + TouchLib.characterSVG("questioner", "w3_q") + '</g>' +
      '<g transform="translate(830, 1080) scale(0.95)">' + TouchLib.characterSVG("explainer", "w3_e") + '</g>' +
      '</svg></div>';

    var tl = gsap.timeline({ paused: true });
    var q = container.querySelector("#w3_q");
    var e = container.querySelector("#w3_e");

    tl.to("#w3_p1", { cx: 200, cy: 560, duration: 1.1, repeat: 9, ease: "power1.inOut" }, 0.5);
    tl.to("#w3_p2", { cx: 540, cy: 560, duration: 0.9, repeat: 10, ease: "power1.inOut" }, 0.8);
    tl.to("#w3_p3", { cx: 880, cy: 560, duration: 1.2, repeat: 8, ease: "power1.inOut" }, 1.1);

    TouchLib.addTalkAndBlink(tl, q, 0.08, 2.27, "v05_q_s3");
    TouchLib.addTalkGestures(tl, q, 0.08, 2.27);
    TouchLib.addTalkAndBlink(tl, e, 2.43, 9.28, "v06_e_s3");
    TouchLib.addTalkGestures(tl, e, 2.43, 9.28);
    return tl;
  };
})();

