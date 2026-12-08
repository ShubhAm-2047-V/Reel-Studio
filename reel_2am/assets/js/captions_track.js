window.register2amCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(9,13,22,0.84);border:3px solid rgba(255,255,255,0.25);border-radius:24px;padding:14px 30px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:40px;line-height:1.3;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.9);box-shadow:0 14px 32px rgba(0,0,0,0.55);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.15, 2.85, "At <span style='color:#FACC15'>2 AM</span>, a man got a call from his own house."],
    [2.85, 5.35, "But he was already <span style='color:#EF4444'>standing inside it.</span>"],
    [5.65, 9.68, "Confused, Rahul answered. A voice <span style='color:#FACC15'>just like his</span> whispered..."],
    [10.05, 11.45, "\"<span style='color:#EF4444'>Don't go upstairs.</span>\""],
    [11.95, 13.90, "Rahul laughed nervously."],
    [13.90, 17.33, "Then—<span style='color:#FACC15'>three loud knocks</span> above. <span style='color:#EF4444'>He lived alone.</span>"],
    [18.95, 21.10, "Suddenly, the voice on the phone spoke again..."],
    [21.45, 26.03, "\"Listen carefully. Someone will knock on your <span style='color:#EF4444'>bedroom door.</span>\""],
    [26.95, 29.50, "Rahul <span style='color:#FACC15'>froze.</span> He was in the living room..."],
    [29.50, 31.83, "and his bedroom was <span style='color:#EF4444'>upstairs.</span>"],
    [32.10, 33.50, "<span style='color:#EF4444'>KNOCK! KNOCK! KNOCK!</span>"],
    [33.85, 36.32, "His phone flashed a <span style='color:#FACC15'>new message...</span>"],
    [36.75, 39.10, "\"<span style='color:#EF4444'>Don't let yourself come downstairs.</span>\""],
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

