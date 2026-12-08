window.registerTrolleyCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.85);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:'Poppins','Noto Sans Devanagari',sans-serif;font-weight:900;font-size:38px;line-height:1.35;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.5);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 5.61, "सोचिए... आपके पास सिर्फ <span style='color:#FACC15'>10 सेकंड</span> हैं और एक <span style='color:#EF4444'>मुश्किल फैसला!</span>"],
    [5.90, 9.80, "एक तेज़ रफ्तार ट्रेन के <span style='color:#EF4444'>ब्रेक फेल</span> हो चुके हैं!"],
    [9.80, 13.00, "पहली पटरी पर <span style='color:#FACC15'>सबसे अच्छा दोस्त</span>,"],
    [13.00, 15.60, "दूसरी पर एक <span style='color:#FACC15'>छोटा बच्चा</span>,"],
    [15.60, 18.19, "और तीसरी पर <span style='color:#EF4444'>तीन अनजान लोग!</span>"],
    [18.45, 22.20, "आपके पास सिर्फ <span style='color:#FACC15'>एक लीवर</span> है—सिर्फ एक पटरी बदल सकते हैं।"],
    [22.20, 25.19, "और आपके पास हैं सिर्फ <span style='color:#EF4444'>10 सेकंड!</span>"],
    [25.45, 28.80, "बताइए... <span style='color:#FACC15'>आप किसे बचाएंगे?</span>"],
    [28.80, 32.42, "दोस्त, मासूम बच्चा, या <span style='color:#EF4444'>तीन अनजान लोग?</span>"],
    [32.70, 37.80, "अगर किसी को <span style='color:#EF4444'>कभी पता नहीं चलेगा...</span>"],
    [37.80, 42.39, "तो क्या आप फिर भी <span style='color:#FACC15'>वही फैसला</span> लेंगे?"],
    [42.70, 44.83, "अपना जवाब <span style='color:#FACC15'>कमेंट में बताइए!</span>"],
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

