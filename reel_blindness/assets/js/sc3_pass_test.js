window.registerBlindSc3 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${BlindLib.courtBgSVG()}

    <div id="b3_hud" style="position:absolute;left:180px;right:180px;top:310px;background:#0F172A;border:5px solid #FACC15;border-radius:22px;padding:16px 26px;text-align:center;box-shadow:0 12px 28px rgba(0,0,0,0.4);">
      <div id="b3_hud_txt" style="font-family:Poppins,sans-serif;font-weight:900;font-size:38px;color:#FACC15;">WATCH CLOSELY...</div>
    </div>

    <!-- Bright RED Shirt Walker in Midground (behind foreground players!) -->
    <div id="b3_red_wrap" style="position:absolute;left:0;top:610px;width:320px;height:620px;transform:scale(0.80) translateX(-280px);z-index:10;">
      ${BlindLib.characterSVG("red_man", "b3_red_svg")}
    </div>

    <!-- 3 Foreground Players Passing -->
    <div style="position:absolute;left:50px;top:695px;width:320px;height:620px;transform:scale(0.88);z-index:20;">${BlindLib.characterSVG("p_white", "b3_p1")}</div>
    <div style="position:absolute;left:380px;top:715px;width:320px;height:620px;transform:scale(0.88);z-index:20;">${BlindLib.characterSVG("p_navy", "b3_p2")}</div>
    <div style="position:absolute;left:710px;top:695px;width:320px;height:620px;transform:scale(0.88);z-index:20;">${BlindLib.characterSVG("p_slate", "b3_p3")}</div>

    ${BlindLib.basketballSVG("b3_ball")}
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const redWrap = container.querySelector("#b3_red_wrap");
  const redSvg = container.querySelector("#b3_red_svg");
  const hudTxt = container.querySelector("#b3_hud_txt");

  tl.call(() => { hudTxt.textContent = "COUNT THE PASSES!"; }, null, 1.5);

  // 6 Crisp Parabolic Ball Passes between P1(170,960), P2(500,980), P3(830,960) from t=1.6s to t=8.8s
  const passes = [
    { x0: 170, y0: 960, x1: 500, y1: 980, t: 1.6, dur: 0.95 },
    { x0: 500, y0: 980, x1: 830, y1: 960, t: 2.7, dur: 0.95 },
    { x0: 830, y0: 960, x1: 170, y1: 960, t: 3.8, dur: 1.15 },
    { x0: 170, y0: 960, x1: 830, y1: 960, t: 5.1, dur: 1.15 },
    { x0: 830, y0: 960, x1: 500, y1: 980, t: 6.4, dur: 0.95 },
    { x0: 500, y0: 980, x1: 170, y1: 960, t: 7.5, dur: 0.95 },
  ];
  passes.forEach(({ x0, y0, x1, y1, t, dur }, idx) => {
    tl.fromTo("#b3_ball", { x: x0, y: y0 }, { x: x1, y: y1, duration: dur, ease: "none", immediateRender: idx === 0 }, t);
    tl.fromTo("#b3_ball", { y: y0 }, { y: Math.min(y0, y1) - 180, duration: dur / 2, yoyo: true, repeat: 1, ease: "sine.out", immediateRender: false }, t);
  });

  // Bright Red Shirt Walker casually crosses from left to right (t=2.2s -> t=8.0s)!
  BlindLib.addWalkCycle(tl, redWrap, redSvg, 2.2, 5.8, -280, 1280);

  window.__timelines["sc3_pass_test"] = tl;
};

