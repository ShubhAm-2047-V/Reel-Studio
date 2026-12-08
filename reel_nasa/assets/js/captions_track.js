window.registerNasaCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 8.12, "Wait! NASA just revealed space photos that look like a <span style='color:#FACC15'>sci-fi movie!</span>"],
    [8.35, 11.68, "Really? What makes these photos <span style='color:#FACC15'>so special?</span>"],
    [11.85, 15.89, "They were captured by NASA's new <span style='color:#38BDF8'>Roman Space Telescope!</span>"],
    [16.15, 21.64, "A single image shows nearly <span style='color:#FACC15'>300 MILLION STARS!</span>"],
    [21.80, 24.04, "That many stars... <span style='color:#EF4444'>in ONE photo?!</span>"],
    [24.35, 34.31, "It captured the <span style='color:#FACC15'>Orion Nebula in just 10 hours</span>—older telescopes took weeks!"],
    [34.55, 38.79, "Bro, how do you know all these <span style='color:#FACC15'>space secrets?</span>"],
    [38.95, 46.04, "Because I discover the stories behind the sky on <span style='color:#FACC15'>Story oFF Secret!</span>"],
    [46.20, 50.29, "Then I'm <span style='color:#FACC15'>following today</span>—so I never miss the next secret!"],
  ];

  const tl = gsap.timeline({ paused: true });
  tl.set(box, { opacity: 0 }, 0);
  CUES.forEach(([s, e, html], idx) => {
    tl.call(() => { box.innerHTML = html; }, null, s);
    tl.fromTo(box, { scale: 0.9, y: 8, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: idx === 0 }, s);
    tl.set(box, { opacity: 0 }, e);
    tl.call(() => { box.innerHTML = ""; }, null, e);
  });

  window.__timelines["captions_track"] = tl;
};

