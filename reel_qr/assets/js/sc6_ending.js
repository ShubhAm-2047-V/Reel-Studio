(function () {
  window.registerQrSc6 = function registerQrSc6(master, tlLib, startTime) {
    var root = document.getElementById("sc6_ending");
    root.innerHTML =
      TouchLib.bedroomSVG() +
      '<g id="sc6_stage" transform="translate(0, 0)">' +
      // Glowing QR Code badge at top
      '<g id="sc6_qr_badge" transform="translate(540, 390)">' +
      '<rect x="-130" y="-130" width="260" height="260" rx="24" fill="#ffffff" stroke="#38bdf8" stroke-width="5"/>' +
      '<g fill="#0f172a">' +
      '<rect x="-105" y="-105" width="60" height="60" rx="6"/><rect x="-93" y="-93" width="36" height="36" fill="#ffffff"/><rect x="-82" y="-82" width="14" height="14"/>' +
      '<rect x="45" y="-105" width="60" height="60" rx="6"/><rect x="57" y="-93" width="36" height="36" fill="#ffffff"/><rect x="68" y="-82" width="14" height="14"/>' +
      '<rect x="-105" y="45" width="60" height="60" rx="6"/><rect x="-93" y="57" width="36" height="36" fill="#ffffff"/><rect x="-82" y="68" width="14" height="14"/>' +
      '<rect x="-20" y="-95" width="22" height="22"/><rect x="10" y="-60" width="22" height="22"/><rect x="-25" y="-20" width="22" height="22"/>' +
      '<rect x="15" y="-15" width="22" height="22"/><rect x="55" y="0" width="22" height="22"/><rect x="-15" y="40" width="22" height="22"/>' +
      '<rect x="35" y="55" width="22" height="22"/><rect x="75" y="75" width="22" height="22"/>' +
      "</g>" +
      "</g>" +
      // Story oFF Secret Outro Banner
      '<g id="sc6_outro" transform="translate(540, 620)" opacity="0">' +
      '<rect x="-280" y="-46" width="560" height="92" rx="24" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>' +
      '<text x="0" y="10" text-anchor="middle" fill="#ffffff" font-size="38" font-weight="900" font-family="Inter, sans-serif">Story oFF Secret</text>' +
      "</g>" +
      // Questioner left, Explainer right
      '<g transform="translate(250, 1285) scale(1.06)">' +
      TouchLib.characterSVG("questioner", "sc6_q") +
      "</g>" +
      '<g transform="translate(810, 1285) scale(1.06)">' +
      TouchLib.characterSVG("explainer", "sc6_e") +
      "</g>" +
      "</g>";

    var tl = gsap.timeline();
    var dur = 9.0;
    tl.set(root, { autoAlpha: 1 }, 0);
    tl.to("#sc6_outro", { opacity: 1, y: 600, duration: 0.7, ease: "back.out(1.7)" }, 4.2);

    var qEl = root.querySelector("#sc6_q");
    var eEl = root.querySelector("#sc6_e");
    // Voiceover 11 (q) at 53.35 (offset 0.15, dur 3.56)
    TouchLib.addTalkAndBlink(tl, qEl, 0.15, 3.56, "v11_q_s6");
    TouchLib.addTalkGestures(tl, qEl, 0.15, 3.56);

    // Voiceover 12 (e) at 57.10 (offset 3.90, dur 4.95)
    TouchLib.addTalkAndBlink(tl, eEl, 3.90, 4.95, "v12_e_s6");
    TouchLib.addTalkGestures(tl, eEl, 3.90, 4.95);

    tl.set(root, { autoAlpha: 0 }, dur);
    master.add(tl, startTime);
  };
})();

