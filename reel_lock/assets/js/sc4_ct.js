window.registerLockSc4 = function (container) {
  container.innerHTML = `
  <div id="l4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Lavender CT Scan Lab -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #EDE9FE 0%, #E0E7FF 60%, #C7D2FE 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="l4_title" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">🔬 CT SCAN REVEALS INSIDE!</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "l4_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "l4_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#l4_c2_svg");
  const c1 = container.querySelector("#l4_c1_svg");
  tl.fromTo("#l4_cam", { scale: 1.0 }, { scale: 1.08, duration: 11.0, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.14, "v05_d2_try");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.0);
  ChessLib.addTalkAndBlink(tl, c1, 3.50, 7.59, "v06_d1_ct");
  ChessLib.addTalkGestures(tl, c1, 3.50, 7.5);
  tl.fromTo("#l4_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 6.0);

  window.__timelines["sc4_ct"] = tl;
};

