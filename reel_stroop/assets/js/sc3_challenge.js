window.registerStroopSc3 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:#F8FAFC;">
    <div style="position:absolute;left:120px;right:120px;top:300px;background:#0F172A;border:5px solid #FACC15;border-radius:22px;padding:18px 26px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#FACC15;">रंग बताओ! (DON'T READ!)</div>
    </div>

    <!-- 3 Stroop Words Appearing One by One -->
    <div id="s3_w1" style="position:absolute;left:140px;right:140px;top:520px;text-align:center;font-family:'Poppins','Noto Sans Devanagari',sans-serif;font-weight:900;font-size:165px;color:#2563EB;opacity:0;">लाल</div>
    <div id="s3_w2" style="position:absolute;left:140px;right:140px;top:520px;text-align:center;font-family:'Poppins','Noto Sans Devanagari',sans-serif;font-weight:900;font-size:165px;color:#16A34A;opacity:0;">नीला</div>
    <div id="s3_w3" style="position:absolute;left:140px;right:140px;top:520px;text-align:center;font-family:'Poppins','Noto Sans Devanagari',sans-serif;font-weight:900;font-size:165px;color:#EF4444;opacity:0;">हरा</div>

    <!-- Character 1 asks quickly after -->
    <div id="s3_c1" style="position:absolute;left:380px;top:730px;width:320px;height:620px;transform:scale(1.0);opacity:0;">
      ${StroopLib.characterSVG("c1", "s3_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#s3_c1_svg");

  // Word 1: लाल in BLUE (0.3s - 2.1s)
  tl.fromTo("#s3_w1", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.7)" }, 0.3);
  tl.fromTo("#s3_w1", { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 2.0);

  // Word 2: नीला in GREEN (2.2s - 4.0s)
  tl.fromTo("#s3_w2", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.7)" }, 2.2);
  tl.fromTo("#s3_w2", { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 3.9);

  // Word 3: हरा in RED (4.1s - 5.9s)
  tl.fromTo("#s3_w3", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.7)" }, 4.1);
  tl.fromTo("#s3_w3", { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 5.8);

  // Character 1 pops in to ask: "जल्दी बताओ!" (6.0s - 8.7s)
  tl.fromTo("#s3_c1", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "back.out(1.5)" }, 6.0);
  StroopLib.addTalkAndBlink(tl, c1, 6.1, 2.58, "v03_c1_chal");
  StroopLib.addTalkGestures(tl, c1, 6.1, 2.5);

  window.__timelines["sc3_challenge"] = tl;
};

