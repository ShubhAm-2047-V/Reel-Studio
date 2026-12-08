window.registerNasaSc2 = function (container) {
  container.innerHTML = `
  <div id="n2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("lavender_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="n2_title" style="position:absolute;left:70px;right:70px;top:295px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#0F172A;">🛰️ ROMAN SPACE TELESCOPE</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "n2_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "n2_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#n2_c2_svg");
  const c1 = container.querySelector("#n2_c1_svg");
  tl.fromTo("#n2_cam", { scale: 1.0 }, { scale: 1.10, duration: 7.7, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.33, "v02_c2_cur");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.2);
  ChessLib.addTalkAndBlink(tl, c1, 3.65, 4.04, "v03_c1_cur");
  ChessLib.addTalkGestures(tl, c1, 3.65, 3.9);
  tl.fromTo("#n2_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 3.8);

  window.__timelines["sc2_curiosity"] = tl;
};

