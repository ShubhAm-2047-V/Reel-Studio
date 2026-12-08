window.registerTouchSc2 = function (container) {
  container.innerHTML = `
  <div id="ts2_cam" style="position:absolute;inset:0;transform-origin:540px 560px;">
    ${TouchLib.techLabSVG()}

    <!-- Giant Transparent Smartphone Showing Internal Layers -->
    <div id="ts2_phone" style="position:absolute;left:320px;top:290px;width:440px;height:460px;background:rgba(15,23,42,0.85);border:8px solid #1E293B;border-radius:36px;padding:24px;display:flex;flex-direction:column;gap:18px;box-shadow:0 20px 44px rgba(0,0,0,0.3);">
      <div style="background:rgba(186,230,253,0.45);border:4px solid #38BDF8;border-radius:14px;padding:18px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#FFFFFF;">1. GLASS SURFACE</div>
      <div style="background:rgba(56,189,248,0.35);border:4px solid #22D3EE;border-radius:14px;padding:18px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#FEF08A;">2. CAPACITIVE LAYER</div>
      <div id="ts2_grid" style="background:repeating-linear-gradient(90deg, rgba(34,211,238,0.3) 0 4px, transparent 4px 28px), repeating-linear-gradient(0deg, rgba(34,211,238,0.3) 0 4px, transparent 4px 28px);border:4px solid #4ADE80;border-radius:14px;padding:22px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#4ADE80;">3. SENSOR GRID ⚡</div>
    </div>

    <div style="position:absolute;left:140px;top:690px;width:320px;height:620px;transform:scale(0.95);">${TouchLib.characterSVG("questioner", "ts2_q_svg")}</div>
    <div style="position:absolute;left:580px;top:690px;width:320px;height:620px;transform:scale(0.95);">${TouchLib.characterSVG("explainer", "ts2_e_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#ts2_q_svg");
  const e = container.querySelector("#ts2_e_svg");
  tl.fromTo("#ts2_cam", { scale: 1.0 }, { scale: 1.15, duration: 11.2, ease: "sine.inOut" }, 0);
  TouchLib.addTalkAndBlink(tl, q, 0.15, 4.42, "v03_q_s2");
  TouchLib.addTalkGestures(tl, q, 0.15, 4.3);
  TouchLib.addTalkAndBlink(tl, e, 4.75, 6.64, "v04_e_s2");
  TouchLib.addTalkGestures(tl, e, 4.75, 6.5);

  window.__timelines["sc2_smartphone"] = tl;
};

