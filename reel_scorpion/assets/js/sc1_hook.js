window.registerScorpionSc1 = function (container) {
  container.innerHTML = `
  <div id="sq1_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Cyan-Mint Glowing Night -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #ECFEFF 0%, #CFFAFE 55%, #A7F3D0 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sq1_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:60px;color:#0F172A;">🦂 GLOWING SCORPION!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:32px;color:#059669;margin-top:6px;">अंधेरे में नीली-हरी रोशनी! ✨</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.12);">
      ${ChessLib.characterSVG("c1", "sq1_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sq1_c1_svg");
  tl.fromTo("#sq1_cam", { scale: 1.0 }, { scale: 1.10, duration: 5.4, ease: "sine.inOut" }, 0);
  tl.fromTo("#sq1_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  ChessLib.addTalkAndBlink(tl, c1, 0.1, 5.21, "v01_d1_hook");
  ChessLib.addTalkGestures(tl, c1, 0.1, 5.1);

  window.__timelines["sc1_hook"] = tl;
};

