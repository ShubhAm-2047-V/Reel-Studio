window.registerQrSc1 = function (container) {
  container.innerHTML = `
  <div id="q1_cam" style="position:absolute;inset:0;transform-origin:340px 880px;">
    ${TouchLib.bedroomSVG()}
    <div id="q1_q" style="position:absolute;left:130px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("questioner", "q1_q_svg")}</div>
    <div id="q1_e" style="position:absolute;left:600px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("explainer", "q1_e_svg")}</div>

    <!-- Menu Card with QR Code -->
    <div id="q1_qr" style="position:absolute;left:260px;top:830px;width:150px;height:150px;background:#FFFFFF;border:5px solid #1A1A1A;border-radius:14px;padding:12px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;">
      <div style="background:#1A1A1A;"></div><div style="background:#1A1A1A;"></div><div></div><div style="background:#1A1A1A;"></div><div style="background:#1A1A1A;"></div>
      <div style="background:#1A1A1A;"></div><div></div><div style="background:#1A1A1A;"></div><div></div><div style="background:#1A1A1A;"></div>
      <div></div><div style="background:#1A1A1A;"></div><div style="background:#1A1A1A;"></div><div style="background:#1A1A1A;"></div><div></div>
      <div style="background:#1A1A1A;"></div><div></div><div style="background:#1A1A1A;"></div><div></div><div style="background:#1A1A1A;"></div>
      <div style="background:#1A1A1A;"></div><div style="background:#1A1A1A;"></div><div></div><div style="background:#1A1A1A;"></div><div></div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#q1_q_svg");
  const e = container.querySelector("#q1_e_svg");

  // Extreme close-up of QR code -> quick zoom out to reveal both characters!
  tl.fromTo("#q1_cam", { scale: 2.4 }, { scale: 1.0, duration: 1.1, ease: "power2.out" }, 0);
  TouchLib.addTalkAndBlink(tl, q, 0.1, 5.37, "v01_q_s1");
  TouchLib.addTalkGestures(tl, q, 0.1, 5.2);
  TouchLib.addTalkAndBlink(tl, e, 5.65, 5.06, "v02_e_s1");
  TouchLib.addTalkGestures(tl, e, 5.65, 5.0);

  window.__timelines["sc1_hook"] = tl;
};

