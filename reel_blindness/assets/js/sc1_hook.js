window.registerBlindSc1 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 55%, #073332 100%);">
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <div id="b1_badge" style="position:absolute;left:130px;right:130px;top:330px;background:#FACC15;border:6px solid #1A1A1A;border-radius:26px;padding:24px 32px;text-align:center;box-shadow:0 14px 0 #1A1A1A;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#1A1A1A;">DON'T BLINK! 👁️</div>
      <div style="font-family:Inter,sans-serif;font-weight:800;font-size:24px;color:#334155;margin-top:4px;">VISUAL ATTENTION TEST</div>
    </div>

    <div id="b1_host" style="position:absolute;left:380px;top:625px;width:320px;height:620px;transform:scale(1.12);">
      ${BlindLib.characterSVG("host", "b1_host_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const host = container.querySelector("#b1_host_svg");
  tl.fromTo("#b1_badge", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  BlindLib.addTalkAndBlink(tl, host, 0.1, 3.48, "v01_hook");
  BlindLib.addTalkGestures(tl, host, 0.1, 3.48);

  window.__timelines["sc1_hook"] = tl;
};

