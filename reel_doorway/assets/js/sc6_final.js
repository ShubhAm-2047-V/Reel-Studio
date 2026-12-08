window.registerDoorwaySc6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
    ${DoorwayLib.subtleStudioHTML()}
    <div id="d6_wrap" style="position:relative;z-index:20;width:880px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:38px;color:#FFFFFF;text-shadow:0 5px 0 #1A1A1A;">ऐसे ही दिमाग घुमा देने वाले फैक्ट्स के लिए Follow करो:</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:74px;color:#FACC15;text-shadow:0 8px 0 #1A1A1A;margin-top:22px;">Story oFF Secret</div>
      <div id="d6_btn" style="margin-top:30px;display:inline-block;background:#EF4444;color:#FFFFFF;border:5px solid #1A1A1A;border-radius:999px;padding:16px 56px;font-family:Poppins,sans-serif;font-weight:900;font-size:38px;box-shadow:0 10px 0 #1A1A1A;">FOLLOW NOW ♥</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#d6_wrap", { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.05);
  tl.fromTo("#d6_btn", { scale: 1 }, { scale: 1.08, duration: 0.4, yoyo: true, repeat: 6, ease: "sine.inOut" }, 0.5);

  window.__timelines["sc6_final"] = tl;
};
