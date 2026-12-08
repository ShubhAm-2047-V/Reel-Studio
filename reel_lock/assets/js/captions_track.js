window.registerLockCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 7.14, "A lock stayed sealed for <span style='color:#FACC15'>400 YEARS</span>—cracking its code revealed a bigger mystery!"],
    [7.45, 10.02, "400 years?! Where was this <span style='color:#FACC15'>lock found?</span>"],
    [10.20, 15.76, "In a <span style='color:#38BDF8'>1583 shipwreck</span> off the coast of Wales!"],
    [16.05, 23.51, "The ship <span style='color:#FACC15'>Ann Francis</span>—holding gold coins and a mysterious brass padlock!"],
    [23.85, 26.99, "Didn't anyone try to <span style='color:#FACC15'>open it?</span>"],
    [27.20, 34.79, "They tried and failed—until scientists used a <span style='color:#38BDF8'>CT SCAN</span> to see inside!"],
    [35.05, 39.14, "They uncovered its 4-letter code: <span style='color:#EF4444'>ANCE!</span>"],
    [39.30, 41.17, "Wait... what was <span style='color:#FACC15'>inside it?</span>"],
    [41.35, 47.29, "That's the secret! Nobody knows what the lock was <span style='color:#EF4444'>guarding!</span>"],
    [47.55, 49.52, "So the treasure is <span style='color:#FACC15'>still missing?</span>"],
    [49.70, 54.67, "Just one secret unlocked—stay tuned to <span style='color:#FACC15'>Story oFF Secret!</span>"],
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

