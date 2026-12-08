window.registerStroopSc1 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${StroopLib.vibrantBgHTML("purple_pink")}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.20);border-top:5px solid rgba(255,255,255,0.28);"></div>

    <div id="s1_badge" style="position:absolute;left:120px;right:120px;top:315px;background:#FACC15;border:6px solid #1A1A1A;border-radius:28px;padding:24px 32px;text-align:center;box-shadow:0 14px 0 #1A1A1A;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#1A1A1A;">🧠 BRAIN TEST!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:26px;color:#334155;margin-top:4px;">क्या तुम अपने दिमाग से हारोगे?</div>
    </div>

    <div id="s1_c1" style="position:absolute;left:380px;top:625px;width:320px;height:620px;transform:scale(1.12);">
      ${StroopLib.characterSVG("c1", "s1_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#s1_c1_svg");
  tl.fromTo("#s1_badge", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  StroopLib.animateBgArtifacts(tl, container, 5.1);
  StroopLib.addTalkAndBlink(tl, c1, 0.1, 4.93, "v01_c1_hook");
  StroopLib.addTalkGestures(tl, c1, 0.1, 4.9);

  window.__timelines["sc1_hook"] = tl;
};

