window.registerTouchSc1 = function (container) {
  container.innerHTML = `
  <div id="ts1_cam" style="position:absolute;inset:0;transform-origin:280px 920px;">
    ${TouchLib.bedroomSVG()}
    <div id="ts1_q" style="position:absolute;left:130px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("questioner", "ts1_q_svg")}</div>
    <div id="ts1_e" style="position:absolute;left:620px;top:635px;width:320px;height:620px;transform:translateX(260px) scale(1.04);opacity:0;">${TouchLib.characterSVG("explainer", "ts1_e_svg")}</div>

    <!-- Smartphone in Questioner's Hand -->
    <div id="ts1_phone" style="position:absolute;left:220px;top:850px;width:130px;height:210px;background:#0F172A;border:6px solid #1A1A1A;border-radius:22px;padding:12px;">
      <div style="width:100%;height:100%;background:#38BDF8;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:36px;">📱</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#ts1_q_svg");
  const e = container.querySelector("#ts1_e_svg");

  // Start with extreme close-up on finger/phone, then quickly zoom out!
  tl.fromTo("#ts1_cam", { scale: 2.3 }, { scale: 1.0, duration: 1.1, ease: "power2.out" }, 0);
  tl.fromTo("#ts1_e", { x: 260, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "back.out(1.4)" }, 5.6);

  TouchLib.addTalkAndBlink(tl, q, 0.1, 5.99, "v01_q_s1");
  TouchLib.addTalkGestures(tl, q, 0.1, 5.9);
  TouchLib.addTalkAndBlink(tl, e, 6.25, 5.41, "v02_e_s1");
  TouchLib.addTalkGestures(tl, e, 6.25, 5.3);

  window.__timelines["sc1_hook"] = tl;
};

