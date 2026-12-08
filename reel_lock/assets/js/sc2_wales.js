window.registerLockSc2 = function (container) {
  container.innerHTML = `
  <div id="l2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Pastel Wales Coastline (Sky + Ocean Waves + Sand) -->
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 48%, #7DD3FC 48%, #38BDF8 66%, #FDE68A 66%, #FCD34D 100%);"></div>

    <div id="l2_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">🌊 WALES COAST • 1583</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "l2_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "l2_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#l2_c2_svg");
  const c1 = container.querySelector("#l2_c1_svg");
  tl.fromTo("#l2_cam", { scale: 1.0 }, { scale: 1.08, duration: 8.5, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 2.57, "v02_d2_ask");
  ChessLib.addTalkGestures(tl, c2, 0.15, 2.5);
  ChessLib.addTalkAndBlink(tl, c1, 2.90, 5.56, "v03_d1_wales");
  ChessLib.addTalkGestures(tl, c1, 2.90, 5.5);
  tl.fromTo("#l2_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 3.1);

  window.__timelines["sc2_wales"] = tl;
};

