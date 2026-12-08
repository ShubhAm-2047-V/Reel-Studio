window.registerTrolleySc4 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 55%, #073332 100%);">
    <div style="position:absolute;left:110px;right:110px;top:310px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#FACC15;text-shadow:0 5px 0 #1A1A1A;">आप किसे बचाएंगे?</div>

    <div style="position:absolute;left:100px;right:100px;top:440px;display:flex;flex-direction:column;gap:28px;">
      <div id="t4_c1" style="background:#2563EB;border:5px solid #1A1A1A;border-radius:24px;padding:28px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#FFFFFF;box-shadow:0 10px 0 #1A1A1A;">1. सबसे अच्छा दोस्त</div>
      <div id="t4_c2" style="background:#FACC15;border:5px solid #1A1A1A;border-radius:24px;padding:28px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#1A1A1A;box-shadow:0 10px 0 #1A1A1A;">2. मासूम बच्चा</div>
      <div id="t4_c3" style="background:#EF4444;border:5px solid #1A1A1A;border-radius:24px;padding:28px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#FFFFFF;box-shadow:0 10px 0 #1A1A1A;">3. तीन अनजान लोग</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#t4_c1", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }, 1.6);
  tl.fromTo("#t4_c2", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }, 3.4);
  tl.fromTo("#t4_c3", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }, 5.1);

  window.__timelines["sc4_ask"] = tl;
};

