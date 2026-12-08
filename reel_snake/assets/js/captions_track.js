window.registerSnakeCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 8.28, "A snake sat in front of scientists for <span style='color:#FACC15'>60 YEARS</span>—and nobody knew it was a new species!"],
    [8.55, 11.66, "What? <span style='color:#EF4444'>60 years?!</span> Who solved the mystery?"],
    [11.85, 13.89, "A <span style='color:#FACC15'>university student!</span>"],
    [14.15, 25.82, "In <span style='color:#FACC15'>2022</span>, student <span style='color:#38BDF8'>Nathan Kutok</span> spotted one snake specimen that looked different."],
    [26.15, 29.35, "He declared a new species just by <span style='color:#FACC15'>looking at it?</span>"],
    [29.55, 37.31, "No! He went to <span style='color:#FACC15'>Mexico</span>, found 6 more, and scientists tested their <span style='color:#EF4444'>DNA!</span>"],
    [37.55, 44.74, "Confirmed! A brand new species: <span style='color:#FACC15'>Thamnophis citlaltepetl!</span>"],
    [44.90, 49.26, "One sharp look solved a <span style='color:#FACC15'>60-year-old secret!</span>"],
    [49.55, 54.52, "Stay tuned for more—only on <span style='color:#FACC15'>Story oFF Secret!</span>"],
    [54.70, 58.06, "Guess I should check <span style='color:#FACC15'>old boxes</span> carefully too!"],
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

