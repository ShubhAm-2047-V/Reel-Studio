window.registerStroopSc2 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${StroopLib.vibrantBgHTML("sunset")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.20);border-top:5px solid rgba(255,255,255,0.28);"></div>

    <div id="s2_rule" style="position:absolute;left:100px;right:100px;top:310px;background:#FFFFFF;border:6px solid #1A1A1A;border-radius:28px;padding:24px 30px;text-align:center;box-shadow:0 14px 0 #1A1A1A;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:38px;color:#EF4444;">❌ शब्द पढ़ना मत!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:38px;color:#16A34A;margin-top:8px;">🎨 सिर्फ रंग बताना!</div>
    </div>

    <div id="s2_c1" style="position:absolute;left:380px;top:625px;width:320px;height:620px;transform:scale(1.12);">
      ${StroopLib.characterSVG("c1", "s2_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#s2_c1_svg");
  tl.fromTo("#s2_rule", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 0.1);
  StroopLib.animateBgArtifacts(tl, container, 4.8);
  StroopLib.addTalkAndBlink(tl, c1, 0.1, 4.61, "v02_c1_rule");
  StroopLib.addTalkGestures(tl, c1, 0.1, 4.6);

  window.__timelines["sc2_rule"] = tl;
};

