window.registerSnakeSc3 = function (container) {
  container.innerHTML = `
  <div id="sn3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("sky_cyan")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sn3_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">2022 • NATHAN KUTOK 🔍</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#2563EB;margin-top:6px;">SPOTTED SOMETHING DIFFERENT!</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.10);">
      ${ChessLib.characterSVG("c1", "sn3_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sn3_c1_svg");
  tl.fromTo("#sn3_cam", { scale: 1.0 }, { scale: 1.12, duration: 11.8, ease: "sine.inOut" }, 0);
  tl.fromTo("#sn3_title", { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 11.67, "v04_d1_2022");
  ChessLib.addTalkGestures(tl, c1, 0.15, 11.5);

  window.__timelines["sc3_2022"] = tl;
};

