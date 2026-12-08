window.registerTrolleySc2 = function (container) {
  container.innerHTML = `
  <div id="t2_cam" style="position:absolute;inset:0;">
    ${TrolleyLib.tracksBgSVG()}

    <!-- Brake Fail Alert -->
    <div id="t2_alert" style="position:absolute;left:150px;right:150px;top:295px;background:#DC2626;border:5px solid #FFFFFF;border-radius:20px;padding:16px 26px;text-align:center;box-shadow:0 12px 28px rgba(220,38,38,0.5);">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#FFFFFF;">⚠️ TRAIN BRAKE FAIL!</div>
    </div>

    <!-- Speeding Train -->
    <div id="t2_train" style="position:absolute;left:420px;top:290px;width:240px;height:280px;z-index:25;">
      ${TrolleyLib.trainSVG()}
    </div>

    <!-- Track 1: Best Friend -->
    <div id="t2_tr1" style="position:absolute;left:85px;top:935px;width:270px;text-align:center;opacity:0;">
      <div style="width:320px;height:620px;transform:scale(0.55);transform-origin:top left;margin-left:45px;margin-bottom:-270px;">${TrolleyLib.characterSVG("friend", "t2_c1")}</div>
      <div style="background:#2563EB;border:4px solid #1A1A1A;border-radius:14px;padding:8px 12px;font-family:Poppins,sans-serif;font-weight:900;font-size:22px;color:#FFFFFF;">1. सबसे अच्छा दोस्त</div>
    </div>

    <!-- Track 2: Little Child -->
    <div id="t2_tr2" style="position:absolute;left:405px;top:965px;width:270px;text-align:center;opacity:0;">
      <div style="width:320px;height:620px;transform:scale(0.45);transform-origin:top left;margin-left:60px;margin-bottom:-310px;">${TrolleyLib.characterSVG("child", "t2_c2")}</div>
      <div style="background:#FACC15;border:4px solid #1A1A1A;border-radius:14px;padding:8px 12px;font-family:Poppins,sans-serif;font-weight:900;font-size:22px;color:#1A1A1A;">2. छोटा बच्चा</div>
    </div>

    <!-- Track 3: 3 Strangers -->
    <div id="t2_tr3" style="position:absolute;left:715px;top:935px;width:290px;text-align:center;opacity:0;">
      <div style="display:flex;justify-content:center;margin-bottom:-285px;">
        <div style="width:100px;height:330px;transform:scale(0.46);transform-origin:top left;">${TrolleyLib.characterSVG("stranger", "t2_c3a")}</div>
        <div style="width:100px;height:330px;transform:scale(0.46);transform-origin:top left;">${TrolleyLib.characterSVG("stranger", "t2_c3b")}</div>
        <div style="width:100px;height:330px;transform:scale(0.46);transform-origin:top left;">${TrolleyLib.characterSVG("stranger", "t2_c3c")}</div>
      </div>
      <div style="background:#EF4444;border:4px solid #1A1A1A;border-radius:14px;padding:8px 12px;font-family:Poppins,sans-serif;font-weight:900;font-size:22px;color:#FFFFFF;">3. तीन अनजान लोग</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#t2_train", { y: -120, scale: 0.78 }, { y: 170, scale: 1.05, duration: 12.2, ease: "power1.in" }, 0);
  tl.fromTo("#t2_alert", { opacity: 1 }, { opacity: 0.35, duration: 0.35, yoyo: true, repeat: 15, ease: "sine.inOut" }, 0.2);

  tl.fromTo("#t2_tr1", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 4.6);
  tl.fromTo("#t2_tr2", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 7.2);
  tl.fromTo("#t2_tr3", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 9.6);

  window.__timelines["sc2_tracks"] = tl;
};

