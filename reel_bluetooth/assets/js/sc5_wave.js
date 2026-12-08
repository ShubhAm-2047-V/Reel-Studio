window.registerBtSc5 = function (container) {
  container.innerHTML = `
  <div id="bt5_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("sky_lavender")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="bt5_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:52px;color:#2563EB;">📡 RADIO WAVES!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:32px;color:#0F172A;margin-top:6px;">बिना तार के हेडफोन तक आवाज़! 🎧</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "bt5_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "bt5_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#bt5_c1_svg");
  const c2 = container.querySelector("#bt5_c2_svg");
  tl.fromTo("#bt5_cam", { scale: 1.0 }, { scale: 1.10, duration: 12.3, ease: "sine.inOut" }, 0);
  tl.fromTo("#bt5_title", { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.2);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 7.97, "v08_d1_wave");
  ChessLib.addTalkGestures(tl, c1, 0.15, 7.8);
  ChessLib.addTalkAndBlink(tl, c2, 8.30, 4.14, "v09_d2_wow");
  ChessLib.addTalkGestures(tl, c2, 8.30, 4.0);

  window.__timelines["sc5_wave"] = tl;
};

