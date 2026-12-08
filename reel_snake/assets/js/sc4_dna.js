window.registerSnakeSc4 = function (container) {
  container.innerHTML = `
  <div id="sn4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("peach_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sn4_title" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#0F172A;">🇲🇽 MEXICO • 6 MORE SNAKES</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:40px;color:#EF4444;margin-top:6px;">🧬 DNA & BODY VERIFIED!</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "sn4_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "sn4_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#sn4_c2_svg");
  const c1 = container.querySelector("#sn4_c1_svg");
  tl.fromTo("#sn4_cam", { scale: 1.0 }, { scale: 1.08, duration: 11.2, ease: "sine.inOut" }, 0);
  ChessLib.addTalkAndBlink(tl, c2, 0.15, 3.20, "v05_d2_dna");
  ChessLib.addTalkGestures(tl, c2, 0.15, 3.1);
  ChessLib.addTalkAndBlink(tl, c1, 3.55, 7.76, "v06_d1_dna");
  ChessLib.addTalkGestures(tl, c1, 3.55, 7.6);
  tl.fromTo("#sn4_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 3.8);

  window.__timelines["sc4_dna"] = tl;
};

