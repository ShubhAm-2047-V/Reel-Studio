(function () {
  window.registerWifiSc6 = function (container) {
    container.innerHTML =
      '<div id="w6_cam" style="position:absolute;inset:0;">' +
      TouchLib.bedroomSVG() +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;">' +
      // Floating Hologram Router + Connected Devices
      '<g id="w6_holo" transform="translate(540, 380)">' +
      '<circle cx="0" cy="0" r="145" fill="#0ea5e9" opacity="0.16" stroke="#38bdf8" stroke-width="4" stroke-dasharray="12 10"/>' +
      '<rect x="-70" y="-22" width="140" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<line x1="-45" y1="-22" x2="-60" y2="-75" stroke="#38bdf8" stroke-width="5"/><line x1="45" y1="-22" x2="60" y2="-75" stroke="#38bdf8" stroke-width="5"/>' +
      '</g>' +
      // Story oFF Secret Outro Banner
      '<g id="w6_outro" transform="translate(540, 620)" opacity="0">' +
      '<rect x="-290" y="-48" width="580" height="96" rx="24" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<text x="0" y="12" text-anchor="middle" fill="#ffffff" font-size="40" font-weight="900" font-family="Inter, sans-serif">Story oFF Secret</text>' +
      '</g>' +
      '<g transform="translate(230, 1080) scale(0.95)">' + TouchLib.characterSVG("questioner", "w6_q") + '</g>' +
      '<g transform="translate(830, 1080) scale(0.95)">' + TouchLib.characterSVG("explainer", "w6_e") + '</g>' +
      '</svg></div>';

    var tl = gsap.timeline({ paused: true });
    var q = container.querySelector("#w6_q");
    var e = container.querySelector("#w6_e");

    tl.to("#w6_holo", { rotation: 360, transformOrigin: "50% 50%", duration: 18.0, ease: "none" }, 0);
    tl.to("#w6_outro", { opacity: 1, duration: 0.7, ease: "back.out(1.7)" }, 7.0);

    TouchLib.addTalkAndBlink(tl, q, 0.08, 4.85, "v11_q_s6");
    TouchLib.addTalkGestures(tl, q, 0.08, 4.85);
    TouchLib.addTalkAndBlink(tl, e, 5.01, 6.71, "v12_e_s6");
    TouchLib.addTalkGestures(tl, e, 5.01, 6.71);
    TouchLib.addTalkAndBlink(tl, q, 11.80, 2.54, "v13_q_s6");
    TouchLib.addTalkGestures(tl, q, 11.80, 2.54);
    return tl;
  };
})();

