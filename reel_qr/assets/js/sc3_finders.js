window.registerQrSc3 = function (container) {
  container.innerHTML = `
  <div id="q3_cam" style="position:absolute;inset:0;transform-origin:540px 500px;">
    ${TouchLib.techLabSVG()}

    <!-- Giant QR with 3 Glowing Corner Finder Patterns -->
    <div id="q3_qr" style="position:absolute;left:360px;top:290px;width:360px;height:360px;background:#FFFFFF;border:8px solid #1A1A1A;border-radius:24px;padding:22px;box-shadow:0 20px 44px rgba(0,0,0,0.28);">
      <div id="f_tl" style="position:absolute;left:22px;top:22px;width:96px;height:96px;border:12px solid #EF4444;border-radius:10px;background:#FEE2E2;"></div>
      <div id="f_tr" style="position:absolute;right:22px;top:22px;width:96px;height:96px;border:12px solid #EF4444;border-radius:10px;background:#FEE2E2;"></div>
      <div id="f_bl" style="position:absolute;left:22px;bottom:22px;width:96px;height:96px;border:12px solid #EF4444;border-radius:10px;background:#FEE2E2;"></div>
      <div style="position:absolute;left:150px;top:150px;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#0F172A;">FINDER<br/>PATTERNS</div>
    </div>

    <!-- All 3 Characters: Explainer (Left), Engineer (Center), Questioner (Right) -->
    <div style="position:absolute;left:40px;top:695px;width:320px;height:620px;transform:scale(0.86);">${TouchLib.characterSVG("explainer", "q3_e_svg")}</div>
    <div style="position:absolute;left:380px;top:675px;width:320px;height:620px;transform:scale(0.92);">${TouchLib.characterSVG("engineer", "q3_eng_svg")}</div>
    <div style="position:absolute;left:720px;top:695px;width:320px;height:620px;transform:scale(0.86);">${TouchLib.characterSVG("questioner", "q3_q_svg")}</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const q = container.querySelector("#q3_q_svg");
  const e = container.querySelector("#q3_e_svg");
  const eng = container.querySelector("#q3_eng_svg");

  tl.fromTo("#q3_qr", { rotation: -6 }, { rotation: 6, duration: 3.0, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.5);
  tl.fromTo("#f_tl", { scale: 1 }, { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1 }, 4.5);
  tl.fromTo("#f_tr", { scale: 1 }, { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1 }, 5.3);
  tl.fromTo("#f_bl", { scale: 1 }, { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1 }, 6.1);

  TouchLib.addTalkAndBlink(tl, q, 0.15, 4.04, "v05_q_s3");
  TouchLib.addTalkGestures(tl, q, 0.15, 4.0);
  TouchLib.addTalkAndBlink(tl, e, 4.35, 5.72, "v06_e_s3");
  TouchLib.addTalkGestures(tl, e, 4.35, 5.6);
  TouchLib.addTalkGestures(tl, eng, 4.5, 5.4);

  window.__timelines["sc3_finders"] = tl;
};

