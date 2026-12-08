window.registerBlindCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.84);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:40px;line-height:1.3;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 3.58, "I bet I can make you <span style='color:#FACC15'>miss something</span> right in front of your eyes."],
    [3.90, 7.30, "Look carefully. <span style='color:#EF4444'>Don't blink.</span> Don't look away."],
    [7.30, 11.92, "Your only job: count how many times the <span style='color:#FACC15'>ball changes hands.</span>"],
    [12.15, 13.55, "<span style='color:#FACC15'>Ready?</span> Watch closely..."],
    [21.55, 24.40, "Got your answer? Now let me ask you..."],
    [24.40, 28.71, "Did you notice the <span style='color:#EF4444'>BRIGHT RED SHIRT</span> walking across?"],
    [28.95, 34.40, "You just experienced <span style='color:#FACC15'>INATTENTIONAL BLINDNESS!</span>"],
    [34.40, 39.86, "Your brain misses the obvious when <span style='color:#FACC15'>focused on another task.</span>"],
    [40.00, 42.79, "So... did you notice it? <span style='color:#FACC15'>Be honest in the comments!</span>"],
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

