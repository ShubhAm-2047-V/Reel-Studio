window.registerTouchSc5 = function (container) {
  container.innerHTML = `
  <div id="ts5_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${TouchLib.bedroomSVG()}

    <!-- 5-Step Quick Process Sequence -->
    <div id="ts5_step" style="position:absolute;left:120px;right:120px;top:300px;background:#0F172A;border:5px solid #38BDF8;border-radius:24px;padding:20px 28px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#FACC15;">1. FINGER TOUCHES SCREEN 👆</div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("questioner", "ts5_q_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("explainer", "ts5_e_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const e = container.querySelector("#ts5_e_svg");
  const q = container.querySelector("#ts5_q_svg");
  const stepEl = container.querySelector("#ts5_step");

  const steps = [
    [0.5, "1. FINGER TOUCHES SCREEN 👆"],
    [2.0, "2. ELECTRIC FIELD CHANGES ⚡"],
    [3.5, "3. SENSORS DETECT CHANGE 📡"],
    [5.0, "4. CHIP FINDS LOCATION 🧠"],
    [6.5, "5. SCREEN RESPONDS! 📱✨"],
  ];
  steps.forEach(([t, txt]) => tl.call(() => { stepEl.textContent = txt; }, null, t));

  TouchLib.addTalkAndBlink(tl, e, 0.15, 7.34, "v09_e_s5");
  TouchLib.addTalkGestures(tl, e, 0.15, 7.2);
  TouchLib.addTalkAndBlink(tl, q, 7.65, 5.11, "v10_q_s5");
  TouchLib.addTalkGestures(tl, q, 7.65, 5.0);

  window.__timelines["sc5_reveal"] = tl;
};

