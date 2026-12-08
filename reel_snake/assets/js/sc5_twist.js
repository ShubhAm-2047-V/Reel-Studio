window.registerSnakeSc5 = function (container) {
  container.innerHTML = `
  <div id="sn5_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("sky_lavender")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sn5_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#2563EB;letter-spacing:1.5px;">NEW SPECIES CONFIRMED!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-style:italic;font-size:48px;color:#0F172A;margin-top:8px;">Thamnophis citlaltepetl 🐍</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "sn5_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "sn5_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sn5_c1_svg");
  const c2 = container.querySelector("#sn5_c2_svg");
  tl.fromTo("#sn5_cam", { scale: 1.0 }, { scale: 1.10, duration: 11.8, ease: "sine.inOut" }, 0);
  tl.fromTo("#sn5_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.2);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 7.19, "v07_d1_twist");
  ChessLib.addTalkGestures(tl, c1, 0.15, 7.1);
  ChessLib.addTalkAndBlink(tl, c2, 7.50, 4.36, "v08_d2_twist");
  ChessLib.addTalkGestures(tl, c2, 7.50, 4.2);

  window.__timelines["sc5_twist"] = tl;
};

