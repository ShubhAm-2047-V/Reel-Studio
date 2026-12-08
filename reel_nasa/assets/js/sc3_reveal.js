window.registerNasaSc3 = function (container) {
  container.innerHTML = `
  <div id="n3_cam" style="position:absolute;inset:0;transform-origin:540px 760px;">
    <!-- Real NASA Space Photo Background with Dramatic Zoom -->
    <img src="assets/images/orion_nebula.jpg" style="position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover;filter:brightness(0.88) contrast(1.12);" />
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.12) 50%, rgba(15,23,42,0.72) 100%);"></div>

    <div id="n3_num" style="position:absolute;left:70px;right:70px;top:310px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:84px;color:#FACC15;text-shadow:0 7px 0 #1A1A1A;">30 CRORE</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#FFFFFF;text-shadow:0 5px 0 #1A1A1A;">STARS IN ONE PHOTO! ✨</div>
    </div>

    <div style="position:absolute;left:140px;top:730px;width:320px;height:620px;transform:scale(0.92);">${ChessLib.characterSVG("c2", "n3_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:730px;width:320px;height:620px;transform:scale(0.92);">${ChessLib.characterSVG("c1", "n3_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#n3_c1_svg");
  const c2 = container.querySelector("#n3_c2_svg");

  tl.fromTo("#n3_cam", { scale: 1.0 }, { scale: 1.24, duration: 8.0, ease: "power1.inOut" }, 0);
  tl.fromTo("#n3_num", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.3);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 5.49, "v04_c1_rev");
  ChessLib.addTalkGestures(tl, c1, 0.15, 5.4);
  ChessLib.addTalkAndBlink(tl, c2, 5.80, 2.24, "v05_c2_rev");
  ChessLib.addTalkGestures(tl, c2, 5.80, 2.2);

  window.__timelines["sc3_reveal"] = tl;
};
