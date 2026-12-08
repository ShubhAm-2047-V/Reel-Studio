window.registerStroopSc4 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${StroopLib.vibrantBgHTML("cyber")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.20);border-top:5px solid rgba(255,255,255,0.28);"></div>

    <div id="s4_card" style="position:absolute;left:95px;right:95px;top:305px;background:#FFFFFF;border:6px solid #1A1A1A;border-radius:28px;padding:24px 30px;text-align:center;box-shadow:0 14px 0 #1A1A1A;">
      <div style="font-family:Inter,sans-serif;font-weight:800;font-size:22px;color:#0E5A58;letter-spacing:1.5px;">PSYCHOLOGY FACT</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#EF4444;margin-top:6px;">STROOP EFFECT</div>
      <div style="margin-top:12px;background:#FACC15;border:4px solid #1A1A1A;border-radius:14px;padding:10px 16px;font-family:Poppins,sans-serif;font-weight:800;font-size:24px;color:#1A1A1A;">पढ़ना तेज़ है, रंग पहचानना धीमा! 🧠</div>
    </div>

    <div id="s4_c1" style="position:absolute;left:380px;top:635px;width:320px;height:620px;transform:scale(1.10);">
      ${StroopLib.characterSVG("c1", "s4_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#s4_c1_svg");
  tl.fromTo("#s4_card", { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.2);
  StroopLib.animateBgArtifacts(tl, container, 11.2);
  StroopLib.addTalkAndBlink(tl, c1, 0.15, 11.01, "v04_c1_rev");
  StroopLib.addTalkGestures(tl, c1, 0.15, 10.9);

  window.__timelines["sc4_reveal"] = tl;
};

