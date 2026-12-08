window.registerSnakeSc2 = function (container) {
  container.innerHTML = `
  <div id="sn2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("lavender_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sn2_title" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">🎓 A UNIVERSITY STUDENT!</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "sn2_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "sn2_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#sn2_c2_svg");
  const c1 = container.querySelector("#sn2_c1_svg");
  tl.fromTo("#sn2_cam", { scale: 1.0 }, { scale: 1.08, duration: 5.5, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.11, "v02_d2_ask");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.0);
  ChessLib.addTalkAndBlink(tl, c1, 3.45, 2.04, "v03_d1_ans");
  ChessLib.addTalkGestures(tl, c1, 3.45, 2.0);
  tl.fromTo("#sn2_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, 3.5);

  window.__timelines["sc2_student"] = tl;
};

