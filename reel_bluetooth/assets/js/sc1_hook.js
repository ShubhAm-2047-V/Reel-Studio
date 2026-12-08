window.registerBtSc1 = function (container) {
  container.innerHTML = `
  <div id="bt1_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("sky_cyan")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="bt1_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:60px;color:#2563EB;">BLUETOOTH = A KING?! 👑</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#0F172A;margin-top:6px;">एक राजा के नाम पर रखा गया!</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.12);">
      ${ChessLib.characterSVG("c1", "bt1_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#bt1_c1_svg");
  tl.fromTo("#bt1_cam", { scale: 1.0 }, { scale: 1.10, duration: 6.7, ease: "sine.inOut" }, 0);
  tl.fromTo("#bt1_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  ChessLib.addTalkAndBlink(tl, c1, 0.1, 6.56, "v01_d1_hook");
  ChessLib.addTalkGestures(tl, c1, 0.1, 6.5);

  window.__timelines["sc1_hook"] = tl;
};

