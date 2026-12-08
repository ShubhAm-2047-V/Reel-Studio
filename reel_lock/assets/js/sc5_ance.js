window.registerLockSc5 = function (container) {
  container.innerHTML = `
  <div id="l5_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Warm Gold Mystery -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #FEF3C7 0%, #FDE68A 60%, #FCD34D 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="l5_code" style="position:absolute;left:80px;right:80px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#78350F;letter-spacing:2px;">4-LETTER SECRET CODE</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:96px;letter-spacing:14px;color:#EF4444;text-shadow:0 6px 0 #1A1A1A;margin-top:4px;">ANCE</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "l5_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "l5_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#l5_c1_svg");
  const c2 = container.querySelector("#l5_c2_svg");
  tl.fromTo("#l5_cam", { scale: 1.0 }, { scale: 1.10, duration: 12.2, ease: "sine.inOut" }, 0);
  tl.fromTo("#l5_code", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.3);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 4.09, "v07_d1_ance");
  ChessLib.addTalkGestures(tl, c1, 0.15, 4.0);
  ChessLib.addTalkAndBlink(tl, c2, 4.40, 1.87, "v08_d2_what");
  ChessLib.addTalkGestures(tl, c2, 4.40, 1.8);
  ChessLib.addTalkAndBlink(tl, c1, 6.45, 5.94, "v09_d1_sec");
  ChessLib.addTalkGestures(tl, c1, 6.45, 5.8);

  window.__timelines["sc5_ance"] = tl;
};

