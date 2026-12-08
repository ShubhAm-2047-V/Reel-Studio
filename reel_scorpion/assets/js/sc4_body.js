window.registerScorpionSc4 = function (container) {
  container.innerHTML = `
  <div id="sq4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Sky-Cyan UV Glow Science -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #E0F2FE 0%, #BAE6FD 55%, #A5F3FC 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sq4_title" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0284C7;">UV LIGHT ➔ GLOWING BODY ✨</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:32px;color:#EF4444;margin-top:6px;">BRAND NEW SPECIES!</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "sq4_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "sq4_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#sq4_c2_svg");
  const c1 = container.querySelector("#sq4_c1_svg");
  tl.fromTo("#sq4_cam", { scale: 1.0 }, { scale: 1.08, duration: 11.9, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.77, "v05_d2_how");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.7);
  ChessLib.addTalkAndBlink(tl, c1, 4.10, 7.78, "v06_d1_body");
  ChessLib.addTalkGestures(tl, c1, 4.10, 7.7);
  tl.fromTo("#sq4_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 4.4);

  window.__timelines["sc4_body"] = tl;
};

