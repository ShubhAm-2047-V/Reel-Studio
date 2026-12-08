window.registerBtSc3 = function (container) {
  container.innerHTML = `
  <div id="bt3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("mint_cyan")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="bt3_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#059669;">UNITING REGIONS = UNITING DEVICES!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:42px;color:#0F172A;margin-top:8px;">📱 ➔ 🎧 ➔ 💻</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "bt3_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "bt3_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#bt3_c2_svg");
  const c1 = container.querySelector("#bt3_c1_svg");
  tl.fromTo("#bt3_cam", { scale: 1.0 }, { scale: 1.08, duration: 12.6, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.41, "v04_d2_how");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.3);
  ChessLib.addTalkAndBlink(tl, c1, 3.75, 9.01, "v05_d1_link");
  ChessLib.addTalkGestures(tl, c1, 3.75, 8.9);
  tl.fromTo("#bt3_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 4.0);

  window.__timelines["sc3_link"] = tl;
};

