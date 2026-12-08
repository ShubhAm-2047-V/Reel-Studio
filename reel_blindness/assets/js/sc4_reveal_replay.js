window.registerBlindSc4 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${BlindLib.courtBgSVG()}

    <!-- Dimmed Players in Replay -->
    <div style="position:absolute;inset:0;opacity:0.45;">
      <div style="position:absolute;left:50px;top:695px;width:320px;height:620px;transform:scale(0.88);">${BlindLib.characterSVG("p_white", "b4_p1")}</div>
      <div style="position:absolute;left:380px;top:715px;width:320px;height:620px;transform:scale(0.88);">${BlindLib.characterSVG("p_navy", "b4_p2")}</div>
      <div style="position:absolute;left:710px;top:695px;width:320px;height:620px;transform:scale(0.88);">${BlindLib.characterSVG("p_slate", "b4_p3")}</div>
    </div>

    <!-- Dark Vignette Overlay -->
    <div style="position:absolute;inset:0;background:rgba(2,6,23,0.52);pointer-events:none;"></div>

    <!-- Bright RED Shirt Walker Highlighted in Spotlight! -->
    <div id="b4_red_wrap" style="position:absolute;left:0;top:610px;width:320px;height:620px;transform:scale(0.86) translateX(220px);z-index:25;">
      ${BlindLib.characterSVG("red_man", "b4_red_svg")}
    </div>

    <!-- Glowing Yellow Spotlight Ring + Arrow Tracking Walker -->
    <div id="b4_spot" style="position:absolute;left:0;top:585px;width:330px;height:560px;border:10px solid #FACC15;border-radius:40px;box-shadow:0 0 40px rgba(250,204,21,0.75);z-index:30;pointer-events:none;opacity:0;">
      <div style="position:absolute;top:-74px;left:50%;transform:translateX(-50%);background:#EF4444;color:#FFFFFF;font-family:Poppins,sans-serif;font-weight:900;font-size:28px;padding:8px 22px;border-radius:14px;border:4px solid #FFFFFF;white-space:nowrap;">RIGHT HERE! ↓</div>
    </div>

    <!-- Question Banner -->
    <div id="b4_q" style="position:absolute;left:95px;right:95px;top:295px;background:#0F172A;border:5px solid #EF4444;border-radius:24px;padding:20px 28px;text-align:center;box-shadow:0 16px 36px rgba(0,0,0,0.55);z-index:40;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:38px;color:#FACC15;">INSTANT REPLAY!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:28px;color:#FFFFFF;margin-top:4px;">Did you see the <span style='color:#EF4444'>BRIGHT RED SHIRT?</span></div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const redWrap = container.querySelector("#b4_red_wrap");
  const redSvg = container.querySelector("#b4_red_svg");

  tl.fromTo("#b4_q", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 0.1);
  // Replay walk across center screen (t=1.6s -> 7.0s) with spotlight tracking!
  BlindLib.addWalkCycle(tl, redWrap, redSvg, 1.6, 5.4, -120, 860);
  tl.fromTo("#b4_spot", { x: -125, opacity: 0 }, { x: 855, opacity: 1, duration: 5.4, ease: "none" }, 1.6);

  window.__timelines["sc4_reveal_replay"] = tl;
};

