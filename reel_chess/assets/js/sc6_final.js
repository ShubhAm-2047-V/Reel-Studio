window.registerChessSc6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
    ${ChessLib.softPastelHTML("pink_sky")}
    <div id="c6_wrap" style="position:relative;z-index:20;width:880px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:46px;color:#0F172A;">FOLLOW FOR MORE UNBELIEVABLE STORIES!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:74px;color:#2563EB;text-shadow:0 6px 0 #1A1A1A;margin-top:22px;">Story oFF Secret</div>
      <div id="c6_btn" style="margin-top:30px;display:inline-block;background:#EF4444;color:#FFFFFF;border:5px solid #1A1A1A;border-radius:999px;padding:16px 56px;font-family:Poppins,sans-serif;font-weight:900;font-size:38px;box-shadow:0 10px 0 #1A1A1A;">FOLLOW NOW ♥</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#c6_wrap", { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.05);
  tl.fromTo("#c6_btn", { scale: 1 }, { scale: 1.08, duration: 0.4, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0.5);

  window.__timelines["sc6_final"] = tl;
};

