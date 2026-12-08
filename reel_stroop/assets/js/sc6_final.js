window.registerStroopSc6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
    ${StroopLib.vibrantBgHTML("party")}
    <div id="s6_card" style="position:relative;z-index:20;width:860px;background:#FFFFFF;border:8px solid #1A1A1A;border-radius:36px;padding:48px 44px;text-align:center;box-shadow:0 20px 0 #1A1A1A;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#334155;">ऐसे ही मज़ेदार रहस्यों के लिए Follow करो:</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:66px;color:#7C3AED;margin-top:20px;">Story oFF Secret</div>
      <div id="s6_btn" style="margin-top:28px;display:inline-block;background:#EF4444;color:#FFFFFF;border:5px solid #1A1A1A;border-radius:999px;padding:16px 52px;font-family:Poppins,sans-serif;font-weight:900;font-size:36px;">FOLLOW NOW ♥</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  StroopLib.animateBgArtifacts(tl, container, 4.5);
  tl.fromTo("#s6_card", { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.05);
  tl.fromTo("#s6_btn", { scale: 1 }, { scale: 1.08, duration: 0.4, yoyo: true, repeat: 7, ease: "sine.inOut" }, 0.5);

  window.__timelines["sc6_final"] = tl;
};

