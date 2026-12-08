window.registerChessSc1 = function (container) {
  container.innerHTML = `
  <div id="c1_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("sky_cyan")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="c1_title" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:58px;color:#0F172A;">♟️ IMPOSSIBLE COMEBACK?</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#2563EB;margin-top:6px;">0–2 से हारने के बाद भी जीत!</div>
    </div>

    <div id="c1_char" style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.12);">
      ${ChessLib.characterSVG("c1", "c1_char_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#c1_char_svg");
  tl.fromTo("#c1_cam", { scale: 1.0 }, { scale: 1.09, duration: 7.2, ease: "sine.inOut" }, 0);
  tl.fromTo("#c1_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  ChessLib.addTalkAndBlink(tl, c1, 0.1, 7.09, "v01_c1_hook");
  ChessLib.addTalkGestures(tl, c1, 0.1, 7.0);

  window.__timelines["sc1_hook"] = tl;
};

