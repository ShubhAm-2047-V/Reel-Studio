window.registerStroopSc5 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${StroopLib.vibrantBgHTML("emerald")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.20);border-top:5px solid rgba(255,255,255,0.28);"></div>

    <div id="s5_badge" style="position:absolute;left:120px;right:120px;top:330px;background:#FFFFFF;border:6px solid #1A1A1A;border-radius:28px;padding:24px 30px;text-align:center;box-shadow:0 14px 0 #1A1A1A;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#7C3AED;">Story oFF Secret</div>
      <div style="margin-top:10px;display:inline-block;background:#EF4444;color:#FFFFFF;border:4px solid #1A1A1A;border-radius:999px;padding:8px 28px;font-family:Poppins,sans-serif;font-weight:900;font-size:26px;">FOLLOW ♥</div>
    </div>

    <!-- Character 2 (Left) & Character 1 (Right) -->
    <div id="s5_c2" style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">
      ${StroopLib.characterSVG("c2", "s5_c2_svg")}
    </div>
    <div id="s5_c1" style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">
      ${StroopLib.characterSVG("c1", "s5_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#s5_c1_svg");
  const c2 = container.querySelector("#s5_c2_svg");

  StroopLib.animateBgArtifacts(tl, container, 10.2);
  // 0.15s -> 2.24s: Character 2 asks
  StroopLib.addTalkAndBlink(tl, c2, 0.15, 2.09, "v05_c2_ask");
  StroopLib.addTalkGestures(tl, c2, 0.15, 2.0);

  // 2.45s -> 7.29s: Character 1 answers + Story of a Secret badge pops
  StroopLib.addTalkAndBlink(tl, c1, 2.45, 4.84, "v06_c1_cta");
  StroopLib.addTalkGestures(tl, c1, 2.45, 4.8);
  tl.fromTo("#s5_badge", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 4.2);

  // 7.45s -> 9.96s: Character 2 laughs & agrees
  StroopLib.addTalkAndBlink(tl, c2, 7.45, 2.51, "v07_c2_lol");
  StroopLib.addTalkGestures(tl, c2, 7.45, 2.4);

  window.__timelines["sc5_ending"] = tl;
};

