window.registerBtCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 6.66, "Your phone has <span style='color:#38BDF8'>Bluetooth</span>—but did you know it's named after a <span style='color:#FACC15'>KING?</span>"],
    [6.95, 9.81, "What?! What does Bluetooth have to do with a <span style='color:#FACC15'>king?</span>"],
    [10.00, 16.11, "1,000 years ago in Denmark, there was a king named <span style='color:#FACC15'>Harald Bluetooth!</span>"],
    [16.35, 19.76, "Okay, but how did his name reach <span style='color:#FACC15'>our phones?</span>"],
    [19.95, 28.96, "He united different regions—just like Bluetooth <span style='color:#38BDF8'>unites different devices!</span>"],
    [29.25, 32.16, "And that weird symbol? What is <span style='color:#FACC15'>that?!</span>"],
    [32.35, 37.22, "It's a mix of King Harald's <span style='color:#FACC15'>ancient Nordic runes!</span>"],
    [37.55, 45.52, "Bluetooth uses <span style='color:#38BDF8'>radio waves</span>—sending sound wirelessly to your headphones!"],
    [45.70, 49.84, "So my headphones carry the history of a <span style='color:#FACC15'>king?!</span>"],
    [50.05, 55.02, "Just one secret unlocked—stay tuned to <span style='color:#FACC15'>Story oFF Secret!</span>"],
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

