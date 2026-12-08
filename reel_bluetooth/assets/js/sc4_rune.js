window.registerBtSc4 = function (container) {
  container.innerHTML = `
  <div id="bt4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("lavender_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="bt4_rune" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#4338CA;letter-spacing:1.5px;">OLD NORDIC RUNES</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:76px;color:#0F172A;margin-top:6px;">ᚼ + ᛒ = <span style="color:#2563EB;">ᛒ</span></div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "bt4_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "bt4_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#bt4_c2_svg");
  const c1 = container.querySelector("#bt4_c1_svg");
  tl.fromTo("#bt4_cam", { scale: 1.0 }, { scale: 1.08, duration: 8.0, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 2.91, "v06_d2_logo");
  ChessLib.addTalkGestures(tl, c2, 0.15, 2.8);
  ChessLib.addTalkAndBlink(tl, c1, 3.25, 4.87, "v07_d1_rune");
  ChessLib.addTalkGestures(tl, c1, 3.25, 4.8);
  tl.fromTo("#bt4_rune", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 3.4);

  window.__timelines["sc4_rune"] = tl;
};

