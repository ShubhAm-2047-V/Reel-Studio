window.registerTouchSc3 = function (container) {
  container.innerHTML = `
  <div id="ts3_cam" style="position:absolute;inset:0;transform-origin:540px 580px;">
    ${TouchLib.techLabSVG()}

    <!-- Giant Animated Finger + Electric Field Lines -->
    <div id="ts3_field" style="position:absolute;left:220px;top:310px;width:640px;height:380px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;">
      <div id="ts3_finger" style="width:110px;height:180px;background:#F5C6A5;border:6px solid #1A1A1A;border-radius:55px 55px 20px 20px;margin-bottom:14px;box-shadow:0 0 36px rgba(250,204,21,0.75);"></div>
      <div id="ts3_efield" style="width:580px;height:18px;background:#FACC15;border-radius:999px;box-shadow:0 0 24px #38BDF8;"></div>
      <div style="margin-top:12px;width:580px;height:90px;background:rgba(15,23,42,0.85);border:4px solid #38BDF8;border-radius:16px;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:26px;color:#38BDF8;">ELECTRIC FIELD CHANGES ON TOUCH! ⚡</div>
    </div>

    <div style="position:absolute;left:140px;top:700px;width:320px;height:620px;transform:scale(0.95);">${TouchLib.characterSVG("questioner", "ts3_q_svg")}</div>
    <div style="position:absolute;left:580px;top:700px;width:320px;height:620px;transform:scale(0.95);">${TouchLib.characterSVG("explainer", "ts3_e_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#ts3_q_svg");
  const e = container.querySelector("#ts3_e_svg");

  tl.fromTo("#ts3_finger", { y: -60 }, { y: 8, duration: 1.8, yoyo: true, repeat: 4, ease: "sine.inOut" }, 1.0);
  tl.fromTo("#ts3_efield", { scaleX: 1, backgroundColor: "#FACC15" }, { scaleX: 1.08, backgroundColor: "#EF4444", duration: 1.8, yoyo: true, repeat: 4, ease: "sine.inOut" }, 1.0);
  TouchLib.addTalkAndBlink(tl, q, 0.15, 4.33, "v05_q_s3");
  TouchLib.addTalkGestures(tl, q, 0.15, 4.2);
  TouchLib.addTalkAndBlink(tl, e, 4.65, 7.19, "v06_e_s3");
  TouchLib.addTalkGestures(tl, e, 4.65, 7.1);

  window.__timelines["sc3_electricity"] = tl;
};

