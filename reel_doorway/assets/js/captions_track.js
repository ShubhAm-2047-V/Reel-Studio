window.registerDoorwayCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins',sans-serif;font-weight:900;font-size:38px;line-height:1.32;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 6.14, "Does this happen to you? You walk into a room and <span style='color:#FACC15'>forget why you came?</span>"],
    [6.35, 10.48, "Yes! I just remembered... crossed the door and <span style='color:#EF4444'>everything vanished!</span>"],
    [10.75, 17.08, "There's a real science behind it—called the <span style='color:#FACC15'>DOORWAY EFFECT!</span>"],
    [17.35, 24.50, "When we move to a new room, our brain shifts focus to the <span style='color:#FACC15'>new environment...</span>"],
    [24.50, 31.28, "leaving the old task behind—so we <span style='color:#EF4444'>forget what we came for!</span>"],
    [31.55, 33.53, "Wait! How do you know <span style='color:#FACC15'>all of this?</span>"],
    [33.75, 39.46, "Because my brain saves <span style='color:#FACC15'>Story oFF Secret</span> facts too!"],
    [39.65, 42.19, "Nice! Then I'm definitely <span style='color:#FACC15'>following too!</span>"],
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
