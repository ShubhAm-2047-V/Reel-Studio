window.registerBtSc2 = function (container) {
  container.innerHTML = `
  <div id="bt2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("peach_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="bt2_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">👑 KING HARALD BLUETOOTH</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:28px;color:#B45309;margin-top:4px;">DENMARK • 1000 YEARS AGO</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "bt2_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "bt2_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#bt2_c2_svg");
  const c1 = container.querySelector("#bt2_c1_svg");
  tl.fromTo("#bt2_cam", { scale: 1.0 }, { scale: 1.08, duration: 9.2, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 2.86, "v02_d2_ask");
  ChessLib.addTalkGestures(tl, c2, 0.15, 2.8);
  ChessLib.addTalkAndBlink(tl, c1, 3.20, 6.11, "v03_d1_king");
  ChessLib.addTalkGestures(tl, c1, 3.20, 6.0);
  tl.fromTo("#bt2_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 3.4);

  window.__timelines["sc2_king"] = tl;
};

