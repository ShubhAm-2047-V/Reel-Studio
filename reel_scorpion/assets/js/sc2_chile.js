window.registerScorpionSc2 = function (container) {
  container.innerHTML = `
  <div id="sq2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Pastel Atacama Desert (Peach Sky + Warm Sand Dunes) -->
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, #FFEDD5 0%, #FED7AA 58%, #FDBA74 66%, #FDE68A 66%, #FCD34D 100%);"></div>

    <div id="sq2_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">🏜️ ATACAMA DESERT, CHILE</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "sq2_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "sq2_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#sq2_c2_svg");
  const c1 = container.querySelector("#sq2_c1_svg");
  tl.fromTo("#sq2_cam", { scale: 1.0 }, { scale: 1.08, duration: 5.1, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 1.52, "v02_d2_ask");
  ChessLib.addTalkGestures(tl, c2, 0.15, 1.5);
  ChessLib.addTalkAndBlink(tl, c1, 1.85, 3.19, "v03_d1_chile");
  ChessLib.addTalkGestures(tl, c1, 1.85, 3.1);
  tl.fromTo("#sq2_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 2.0);

  window.__timelines["sc2_chile"] = tl;
};

