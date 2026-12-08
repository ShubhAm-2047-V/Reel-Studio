window.registerTrolleySc5 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #450A0A 0%, #1E1B4B 58%, #020617 100%);">
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.25);border-top:4px solid rgba(255,255,255,0.12);"></div>

    <div id="t5_badge" style="position:absolute;left:105px;right:105px;top:305px;background:#0F172A;border:5px solid #EF4444;border-radius:26px;padding:22px 28px;text-align:center;box-shadow:0 18px 42px rgba(239,68,68,0.35);">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:38px;color:#EF4444;">👁️‍🗨️ THE TWIST</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:28px;color:#FFFFFF;margin-top:6px;">किसी को कभी पता नहीं चलेगा...</div>
    </div>

    <div id="t5_host" style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.14);">
      ${TrolleyLib.characterSVG("host", "t5_host_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const host = container.querySelector("#t5_host_svg");
  tl.fromTo("#t5_badge", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  TrolleyLib.addTalkAndBlink(tl, host, 0.15, 9.69, "v05_twist");
  TrolleyLib.addTalkGestures(tl, host, 0.15, 9.6);

  window.__timelines["sc5_twist"] = tl;
};

