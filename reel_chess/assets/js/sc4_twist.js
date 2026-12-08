window.registerChessSc4 = function (container) {
  container.innerHTML = `
  <div id="c4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("peach_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="c4_score" style="position:absolute;left:100px;right:100px;top:305px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#334155;">MATCH SCORE</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:105px;line-height:1.05;color:#EF4444;text-shadow:0 6px 0 #1A1A1A;">6 – 5</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "c4_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "c4_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#c4_c2_svg");
  const c1 = container.querySelector("#c4_c1_svg");
  tl.fromTo("#c4_cam", { scale: 1.0 }, { scale: 1.08, duration: 9.6, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.21, "v05_c2_twist");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.1);
  ChessLib.addTalkAndBlink(tl, c1, 3.55, 6.21, "v06_c1_twist");
  ChessLib.addTalkGestures(tl, c1, 3.55, 6.1);
  tl.fromTo("#c4_score", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 4.5);

  window.__timelines["sc4_twist"] = tl;
};

