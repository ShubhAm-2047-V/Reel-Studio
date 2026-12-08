window.registerChessCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 7.19, "Can a World Champion bounce back after <span style='color:#FACC15'>losing 2 games in a row?</span>"],
    [7.45, 10.89, "But his opponent was <span style='color:#EF4444'>already leading the match!</span>"],
    [11.10, 15.86, "Exactly! One mistake could have <span style='color:#EF4444'>ended everything!</span>"],
    [16.15, 23.00, "On <span style='color:#FACC15'>Dec 7</span>, Game 11: India's <span style='color:#FACC15'>D. Gukesh</span> defeated <span style='color:#38BDF8'>Javokhir Sindarov!</span>"],
    [23.00, 29.03, "He won an intense <span style='color:#FACC15'>68-move</span> battle!"],
    [29.35, 32.56, "Even after losing, he <span style='color:#FACC15'>never gave up?</span>"],
    [32.75, 38.96, "Yes! The score became <span style='color:#EF4444'>6–5</span>—the match was wide open again!"],
    [39.25, 42.83, "How do you know all this <span style='color:#FACC15'>so fast?</span>"],
    [43.00, 49.47, "Because I watch the story behind the moves on <span style='color:#FACC15'>Story oFF Secret!</span>"],
    [49.65, 52.37, "Nice! Show me the <span style='color:#FACC15'>next story</span> too!"],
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

