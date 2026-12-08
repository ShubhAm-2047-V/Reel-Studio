window.registerSnakeSc6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${ChessLib.softPastelHTML("pink_sky")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sn6_brand" style="position:absolute;left:80px;right:80px;top:310px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:70px;color:#2563EB;text-shadow:0 5px 0 #1A1A1A;">Story oFF Secret</div>
      <div style="margin-top:14px;display:inline-block;background:#EF4444;color:#FFFFFF;border:5px solid #1A1A1A;border-radius:999px;padding:12px 38px;font-family:Poppins,sans-serif;font-weight:900;font-size:32px;box-shadow:0 8px 0 #1A1A1A;">FOLLOW ♥</div>
    </div>

    <div style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c2", "sn6_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">${ChessLib.characterSVG("c1", "sn6_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sn6_c1_svg");
  const c2 = container.querySelector("#sn6_c2_svg");
  tl.fromTo("#sn6_brand", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.15);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 4.97, "v09_d1_cta");
  ChessLib.addTalkGestures(tl, c1, 0.15, 4.9);
  ChessLib.addTalkAndBlink(tl, c2, 5.30, 3.36, "v10_d2_end");
  ChessLib.addTalkGestures(tl, c2, 5.30, 3.3);

  window.__timelines["sc6_ending"] = tl;
};

