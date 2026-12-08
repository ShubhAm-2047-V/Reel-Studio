window.registerChessSc3 = function (container) {
  container.innerHTML = `
  <div id="c3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("mint_cyan")}

    <div style="position:absolute;left:70px;right:70px;top:295px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:46px;color:#0F172A;">7 DEC • GAME 11</div>
      <div id="c3_moves" style="font-family:Poppins,sans-serif;font-weight:900;font-size:60px;color:#EF4444;margin-top:6px;">68 MOVES! ⏱️</div>
    </div>

    <!-- Chessboard + Moving Pieces -->
    <div style="position:absolute;left:270px;top:620px;width:540px;height:292px;">
      ${ChessLib.chessboardSVG()}
      <div id="p_knight" style="position:absolute;left:95px;top:140px;font-size:66px;">♘</div>
      <div id="p_queen"  style="position:absolute;left:340px;top:35px;font-size:66px;">♛</div>
      <div id="p_king"   style="position:absolute;left:220px;top:15px;font-size:66px;">♚</div>
    </div>

    <div id="c3_c1" style="position:absolute;left:380px;top:790px;width:320px;height:620px;transform:scale(0.92);">
      ${ChessLib.characterSVG("c1", "c3_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#c3_c1_svg");

  tl.fromTo("#c3_cam", { scale: 1.0 }, { scale: 1.12, duration: 13.0, ease: "sine.inOut" }, 0);
  // Animated chess pieces sliding rapidly!
  tl.fromTo("#p_knight", { x: 0, y: 0 }, { x: 180, y: -90, duration: 0.7, yoyo: true, repeat: 7, ease: "power2.inOut" }, 0.4);
  tl.fromTo("#p_queen",  { x: 0, y: 0 }, { x: -160, y: 120, duration: 0.85, yoyo: true, repeat: 6, ease: "power2.inOut" }, 0.8);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 12.88, "v04_c1_story");
  ChessLib.addTalkGestures(tl, c1, 0.15, 12.8);

  window.__timelines["sc3_story"] = tl;
};

