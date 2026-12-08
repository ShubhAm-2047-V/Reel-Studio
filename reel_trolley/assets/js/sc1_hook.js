window.registerTrolleySc1 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 55%, #073332 100%);">
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <div id="t1_badge" style="position:absolute;left:120px;right:120px;top:315px;background:#EF4444;border:6px solid #1A1A1A;border-radius:28px;padding:24px 32px;text-align:center;box-shadow:0 14px 0 #1A1A1A;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:50px;color:#FFFFFF;">⏳ 10 SECONDS!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:28px;color:#FEF08A;margin-top:4px;">एक बहुत मुश्किल फैसला</div>
    </div>

    <div id="t1_host" style="position:absolute;left:380px;top:625px;width:320px;height:620px;transform:scale(1.12);">
      ${TrolleyLib.characterSVG("host", "t1_host_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const host = container.querySelector("#t1_host_svg");
  tl.fromTo("#t1_badge", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.7)" }, 0.05);
  TrolleyLib.addTalkAndBlink(tl, host, 0.1, 5.51, "v01_hook");
  TrolleyLib.addTalkGestures(tl, host, 0.1, 5.5);

  window.__timelines["sc1_hook"] = tl;
};

