window.registerStroopCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins','Noto Sans Devanagari',sans-serif;font-weight:900;font-size:38px;line-height:1.35;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 5.03, "रुको! क्या तुम अपने <span style='color:#FACC15'>दिमाग से भी हार</span> सकते हो?"],
    [5.20, 9.81, "स्क्रीन पर जो शब्द दिखेगा, <span style='color:#EF4444'>उसे पढ़ना मत...</span> बस उसका <span style='color:#FACC15'>रंग बताना!</span>"],
    [15.80, 18.38, "<span style='color:#FACC15'>जल्दी बताओ!</span> तीनों के सही रंग क्या हैं?"],
    [18.65, 24.00, "परेशान मत होना! तुम्हारा दिमाग <span style='color:#FACC15'>पढ़ने में इतना तेज़</span> है..."],
    [24.00, 29.66, "कि रंग पहचानने में गलती कर सकता है। इसे <span style='color:#EF4444'>Stroop Effect</span> कहते हैं!"],
    [29.95, 32.04, "अरे वाह! तुम्हें ये सब <span style='color:#FACC15'>कैसे पता?</span>"],
    [32.25, 37.09, "क्योंकि मैं <span style='color:#FACC15'>Story oFF Secret</span> फॉलो करता हूँ!"],
    [37.25, 39.76, "अच्छा! तो <span style='color:#FACC15'>मुझे भी फॉलो</span> करना पड़ेगा! 😂"],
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

