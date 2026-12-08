window.registerTouchSc4 = function (container) {
  container.innerHTML = `
  <div id="ts4_cam" style="position:absolute;inset:0;transform-origin:540px 560px;">
    ${TouchLib.techLabSVG()}

    <!-- Sensor Grid -> Signal -> Processor Chip -->
    <div style="position:absolute;left:150px;right:150px;top:300px;display:flex;align-items:center;justify-content:space-between;">
      <div id="ts4_grid" style="width:220px;height:150px;background:#0F172A;border:5px solid #38BDF8;border-radius:18px;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:22px;color:#38BDF8;">SENSOR GRID</div>
      <div id="ts4_sig" style="width:36px;height:36px;border-radius:50%;background:#FACC15;box-shadow:0 0 24px #FACC15;"></div>
      <div id="ts4_chip" style="width:220px;height:150px;background:#0F172A;border:5px solid #4ADE80;border-radius:18px;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:22px;color:#4ADE80;">TOUCH CHIP 🧠</div>
    </div>

    <!-- All 3 Characters: Explainer (Left), Electronics Engineer (Center), Questioner (Right) -->
    <div style="position:absolute;left:40px;top:695px;width:320px;height:620px;transform:scale(0.86);">${TouchLib.characterSVG("explainer", "ts4_e_svg")}</div>
    <div style="position:absolute;left:380px;top:675px;width:320px;height:620px;transform:scale(0.92);">${TouchLib.characterSVG("engineer", "ts4_eng_svg")}</div>
    <div style="position:absolute;left:720px;top:695px;width:320px;height:620px;transform:scale(0.86);">${TouchLib.characterSVG("questioner", "ts4_q_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#ts4_q_svg");
  const e = container.querySelector("#ts4_e_svg");
  const eng = container.querySelector("#ts4_eng_svg");

  tl.fromTo("#ts4_sig", { x: -120, opacity: 0 }, { x: 120, opacity: 1, duration: 1.2, repeat: 4, ease: "power1.inOut" }, 4.8);
  tl.fromTo("#ts4_cam", { scale: 1.0 }, { scale: 1.18, duration: 3.5, ease: "power2.inOut" }, 8.0);
  TouchLib.addTalkAndBlink(tl, q, 0.15, 4.50, "v07_q_s4");
  TouchLib.addTalkGestures(tl, q, 0.15, 4.4);
  TouchLib.addTalkAndBlink(tl, e, 4.85, 7.33, "v08_e_s4");
  TouchLib.addTalkGestures(tl, e, 4.85, 7.2);
  TouchLib.addTalkGestures(tl, eng, 5.2, 6.5);

  window.__timelines["sc4_engineer"] = tl;
};

