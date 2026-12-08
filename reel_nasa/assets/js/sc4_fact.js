window.registerNasaSc4 = function (container) {
  container.innerHTML = `
  <div id="n4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${ChessLib.softPastelHTML("mint_cyan")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="n4_title" style="position:absolute;left:70px;right:70px;top:295px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:46px;color:#0F172A;">ORION NEBULA 🌠</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:52px;color:#2563EB;margin-top:4px;">ONLY 10 HOURS!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:26px;color:#EF4444;margin-top:2px;">(Old Telescopes = Weeks!)</div>
    </div>

    <!-- Real NASA Orion Nebula Photo Preview -->
    <img id="n4_img" src="assets/images/orion_nebula.jpg" style="position:absolute;left:240px;top:500px;width:600px;height:330px;object-fit:cover;border-radius:24px;border:5px solid #1A1A1A;box-shadow:0 14px 30px rgba(0,0,0,0.28);" />

    <div style="position:absolute;left:380px;top:760px;width:320px;height:620px;transform:scale(0.92);">
      ${ChessLib.characterSVG("c1", "n4_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#n4_c1_svg");
  tl.fromTo("#n4_cam", { scale: 1.0 }, { scale: 1.08, duration: 10.1, ease: "sine.inOut" }, 0);
  tl.fromTo("#n4_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  tl.fromTo("#n4_img", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" }, 0.4);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 9.96, "v06_c1_fact");
  ChessLib.addTalkGestures(tl, c1, 0.15, 9.8);

  window.__timelines["sc4_fact"] = tl;
};
