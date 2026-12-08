window.registerTouchCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 6.09, "Bro, I tap my phone screen and it <span style='color:#FACC15'>instantly knows where!</span>"],
    [6.25, 11.66, "But do you know how your screen <span style='color:#38BDF8'>feels your finger?</span>"],
    [11.95, 16.37, "Wait—is there a <span style='color:#FACC15'>tiny camera</span> watching my finger?!"],
    [16.55, 23.19, "No! Most phones use a <span style='color:#38BDF8'>Capacitive Touchscreen!</span>"],
    [23.45, 27.78, "How does it know when I just <span style='color:#FACC15'>touch glass?</span>"],
    [27.95, 35.14, "Your finger carries tiny charge—changing the screen's <span style='color:#FACC15'>electric field!</span>"],
    [35.45, 39.95, "How does it know <span style='color:#FACC15'>which part</span> I touched?"],
    [40.15, 47.48, "Sensors detect the change and tell a <span style='color:#4ADE80'>controller chip</span> the exact spot!"],
    [47.75, 55.09, "The chip tells the phone where your finger is—so it <span style='color:#FACC15'>responds instantly!</span>"],
    [55.25, 60.36, "All that tech behind <span style='color:#FACC15'>one tiny tap?!</span>"],
    [60.65, 64.11, "Now even my phone screen feels like <span style='color:#FACC15'>magic!</span>"],
    [64.30, 69.25, "Just one secret unlocked—stay tuned to <span style='color:#FACC15'>Story oFF Secret!</span>"],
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

