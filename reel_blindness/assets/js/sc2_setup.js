window.registerBlindSc2 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${BlindLib.courtBgSVG()}

    <div id="b2_hud" style="position:absolute;left:110px;right:110px;top:310px;background:#0F172A;border:5px solid #FACC15;border-radius:24px;padding:20px 28px;text-align:center;box-shadow:0 14px 32px rgba(0,0,0,0.4);">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#FACC15;">YOUR ONLY JOB:</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:28px;color:#FFFFFF;margin-top:4px;">Count how many times the ball changes hands!</div>
    </div>

    <!-- 3 Players Ready -->
    <div style="position:absolute;left:50px;top:690px;width:320px;height:620px;transform:scale(0.88);">${BlindLib.characterSVG("p_white", "b2_p1")}</div>
    <div style="position:absolute;left:380px;top:690px;width:320px;height:620px;transform:scale(0.88);">${BlindLib.characterSVG("p_navy", "b2_p2")}</div>
    <div style="position:absolute;left:710px;top:690px;width:320px;height:620px;transform:scale(0.88);">${BlindLib.characterSVG("p_slate", "b2_p3")}</div>
    ${BlindLib.basketballSVG("b2_ball")}
  </div>`;

  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#b2_hud", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.1);
  // Ball bounces gently in center player's hands
  tl.fromTo("#b2_ball", { x: 495, y: 970 }, { x: 495, y: 1120, duration: 0.45, yoyo: true, repeat: 14, ease: "sine.inOut" }, 0.2);

  window.__timelines["sc2_setup"] = tl;
};

