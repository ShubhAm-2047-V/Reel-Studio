window.registerTouchSc6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #1E293B 0%, #0F172A 65%, #020617 100%);">
    <div id="ts6_brand" style="position:absolute;left:80px;right:80px;top:310px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:70px;color:#FACC15;text-shadow:0 5px 0 #1A1A1A;">Story oFF Secret</div>
      <div style="margin-top:14px;display:inline-block;background:#EF4444;color:#FFFFFF;border:5px solid #1A1A1A;border-radius:999px;padding:12px 38px;font-family:Poppins,sans-serif;font-weight:900;font-size:32px;">FOLLOW ♥</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("questioner", "ts6_q_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${TouchLib.characterSVG("explainer", "ts6_e_svg")}</div>
    <div id="ts6_fade" style="position:absolute;inset:0;background:#000000;opacity:0;pointer-events:none;"></div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#ts6_q_svg");
  const e = container.querySelector("#ts6_e_svg");

  TouchLib.addTalkAndBlink(tl, q, 0.15, 3.46, "v11_q_s6");
  TouchLib.addTalkGestures(tl, q, 0.15, 3.4);
  TouchLib.addTalkAndBlink(tl, e, 3.80, 4.95, "v12_e_s6");
  TouchLib.addTalkGestures(tl, e, 3.80, 4.9);
  tl.fromTo("#ts6_brand", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 3.9);
  tl.fromTo("#ts6_fade", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 8.6);

  window.__timelines["sc6_ending"] = tl;
};

