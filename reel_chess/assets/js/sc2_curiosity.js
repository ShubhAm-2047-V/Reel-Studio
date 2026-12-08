window.registerChessSc2 = function (container) {
  container.innerHTML = `
  <div id="c2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("lavender_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div style="position:absolute;left:80px;right:80px;top:295px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#0F172A;">GUKESH <span style="color:#EF4444;">VS</span> SINDAROV</div>
    </div>

    <!-- Gukesh (Left) & Sindarov (Right) at Chessboard -->
    <div style="position:absolute;left:95px;top:520px;width:320px;height:620px;transform:scale(0.84);">${ChessLib.characterSVG("gukesh", "c2_guk")}</div>
    <div style="position:absolute;left:665px;top:520px;width:320px;height:620px;transform:scale(0.84);">${ChessLib.characterSVG("sindarov", "c2_sin")}</div>

    <div id="c2_board" style="position:absolute;left:270px;top:850px;">${ChessLib.chessboardSVG()}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const guk = container.querySelector("#c2_guk");
  const sin = container.querySelector("#c2_sin");
  tl.fromTo("#c2_cam", { scale: 1.0 }, { scale: 1.14, duration: 8.4, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, sin, 0.15, 3.44, "v02_c2_cur");
  ChessLib.addTalkGestures(tl, sin, 0.15, 3.4);
  ChessLib.addTalkAndBlink(tl, guk, 3.80, 4.76, "v03_c1_cur");
  ChessLib.addTalkGestures(tl, guk, 3.80, 4.7);

  window.__timelines["sc2_curiosity"] = tl;
};

