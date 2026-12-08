window.registerQrSc2 = function (container) {
  container.innerHTML = `
  <div id="q2_cam" style="position:absolute;inset:0;transform-origin:540px 500px;">
    ${TouchLib.techLabSVG()}

    <!-- Giant Floating QR Code + Binary Digits -->
    <div style="position:absolute;left:340px;top:290px;width:400px;height:400px;background:#FFFFFF;border:8px solid #1A1A1A;border-radius:24px;padding:24px;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;box-shadow:0 20px 44px rgba(0,0,0,0.28);">
      <div style="background:#0F172A;"></div><div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">01</div><div style="background:#0F172A;"></div><div style="background:#0F172A;"></div>
      <div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">10</div><div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">11</div><div style="background:#0F172A;"></div>
      <div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">00</div><div style="background:#0F172A;"></div><div style="background:#0F172A;"></div><div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">01</div>
      <div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">10</div><div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">01</div><div style="background:#0F172A;"></div>
      <div style="background:#0F172A;"></div><div style="background:#0F172A;"></div><div style="font-size:28px;font-weight:900;color:#2563EB;text-align:center;">11</div><div style="background:#0F172A;"></div><div></div>
    </div>

    <div style="position:absolute;left:140px;top:700px;width:320px;height:620px;transform:scale(0.94);">${TouchLib.characterSVG("questioner", "q2_q_svg")}</div>
    <div style="position:absolute;left:580px;top:700px;width:320px;height:620px;transform:scale(0.94);">${TouchLib.characterSVG("explainer", "q2_e_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#q2_q_svg");
  const e = container.querySelector("#q2_e_svg");
  tl.fromTo("#q2_cam", { scale: 1.0 }, { scale: 1.16, duration: 9.0, ease: "sine.inOut" }, 0);
  TouchLib.addTalkAndBlink(tl, q, 0.15, 3.26, "v03_q_s2");
  TouchLib.addTalkGestures(tl, q, 0.15, 3.2);
  TouchLib.addTalkAndBlink(tl, e, 3.60, 5.43, "v04_e_s2");
  TouchLib.addTalkGestures(tl, e, 3.60, 5.3);

  window.__timelines["sc2_modules"] = tl;
};

