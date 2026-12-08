window.registerScorpionCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 5.31, "Scientists found a scorpion that <span style='color:#38BDF8'>GLOWS blue-green</span> in the dark!"],
    [5.55, 7.07, "What?! Is it some kind of <span style='color:#FACC15'>alien?!</span>"],
    [7.25, 10.44, "No! It was found in Chile's <span style='color:#FACC15'>Atacama Desert!</span>"],
    [10.75, 18.77, "Scientists were searching at night with <span style='color:#38BDF8'>UV light</span>—when something glowed in the sand!"],
    [19.05, 22.82, "But scorpions are dangerous! How does it <span style='color:#FACC15'>glow?</span>"],
    [23.00, 30.78, "Its body glows under UV light—and it was a <span style='color:#EF4444'>completely unknown species!</span>"],
    [31.05, 38.57, "They named this new species <span style='color:#FACC15'>Brachistosternus ascotan!</span>"],
    [38.75, 42.11, "One tiny glow revealed a <span style='color:#FACC15'>brand new species!</span>"],
    [42.35, 45.08, "Are more secrets hiding in the <span style='color:#FACC15'>desert?</span>"],
    [45.25, 50.22, "Just one secret unlocked—stay tuned to <span style='color:#FACC15'>Story oFF Secret!</span>"],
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

