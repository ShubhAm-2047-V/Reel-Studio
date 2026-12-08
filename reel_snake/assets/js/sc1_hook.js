window.registerSnakeSc1 = function (container) {
  container.innerHTML = `
  <div id="sn1_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("mint_cyan")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sn1_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:60px;color:#0F172A;">🐍 HIDDEN FOR 60 YEARS!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#0284C7;margin-top:6px;">वैज्ञानिकों के सामने ही छिपा रहा!</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.12);">
      ${ChessLib.characterSVG("c1", "sn1_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sn1_c1_svg");
  tl.fromTo("#sn1_cam", { scale: 1.0 }, { scale: 1.09, duration: 8.3, ease: "sine.inOut" }, 0);
  tl.fromTo("#sn1_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  ChessLib.addTalkAndBlink(tl, c1, 0.1, 8.18, "v01_d1_hook");
  ChessLib.addTalkGestures(tl, c1, 0.1, 8.1);

  window.__timelines["sc1_hook"] = tl;
};

