window.registerTrolleySc6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 55%, #073332 100%);">
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <div id="t6_cta" style="position:absolute;left:105px;right:105px;top:315px;background:#FACC15;border:6px solid #1A1A1A;border-radius:28px;padding:28px 32px;text-align:center;box-shadow:0 16px 0 #1A1A1A;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:40px;color:#1A1A1A;">अपना जवाब कमेंट करें! 👇</div>
      <div style="margin-top:14px;display:inline-block;background:#0F172A;color:#FFFFFF;border:4px solid #1A1A1A;border-radius:999px;padding:10px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:28px;">1, 2 या 3?</div>
    </div>

    <div id="t6_host" style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.12);">
      ${TrolleyLib.characterSVG("host", "t6_host_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const host = container.querySelector("#t6_host_svg");
  tl.fromTo("#t6_cta", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.7)" }, 0.05);
  TrolleyLib.addTalkAndBlink(tl, host, 0.1, 2.13, "v06_cta");
  TrolleyLib.addTalkGestures(tl, host, 0.1, 2.1);

  window.__timelines["sc6_cta"] = tl;
};

