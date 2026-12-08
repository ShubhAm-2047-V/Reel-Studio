window.registerScorpionSc5 = function (container) {
  container.innerHTML = `
  <div id="sq5_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Mint-Ice Species Reveal -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #D1FAE5 0%, #A7F3D0 55%, #CCFBF1 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sq5_title" style="position:absolute;left:70px;right:70px;top:290px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#059669;letter-spacing:1.5px;">NEW SPECIES DISCOVERED!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-style:italic;font-size:46px;color:#0F172A;margin-top:6px;">Brachistosternus ascotan</div>
    </div>

    <!-- Real UV-Glowing Scorpion Photo -->
    <img id="sq5_scorp" src="assets/images/uv_scorpion.jpg" style="position:absolute;left:290px;top:440px;width:500px;height:280px;object-fit:cover;border-radius:28px;border:5px solid #22D3EE;box-shadow:0 0 36px rgba(34,211,238,0.55);" />

    <div style="position:absolute;left:140px;top:730px;width:320px;height:620px;transform:scale(0.95);">${ChessLib.characterSVG("c2", "sq5_c2_svg")}</div>
    <div style="position:absolute;left:580px;top:730px;width:320px;height:620px;transform:scale(0.95);">${ChessLib.characterSVG("c1", "sq5_c1_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sq5_c1_svg");
  const c2 = container.querySelector("#sq5_c2_svg");
  tl.fromTo("#sq5_cam", { scale: 1.0 }, { scale: 1.08, duration: 11.2, ease: "sine.inOut" }, 0);
  tl.fromTo("#sq5_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.2);
  tl.fromTo("#sq5_scorp", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 0.4);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 7.52, "v07_d1_name");
  ChessLib.addTalkGestures(tl, c1, 0.15, 7.4);
  ChessLib.addTalkAndBlink(tl, c2, 7.85, 3.36, "v08_d2_glow");
  ChessLib.addTalkGestures(tl, c2, 7.85, 3.3);

  window.__timelines["sc5_name"] = tl;
};
