window.registerLockSc1 = function (container) {
  container.innerHTML = `
  <div id="l1_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Museum Display Room (Soft Slate/Ice Pastel) -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #F1F5F9 0%, #E2E8F0 60%, #CBD5E1 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:#CBD5E1;border-top:5px solid #94A3B8;"></div>

    <div id="l1_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:60px;color:#0F172A;">🔒 LOCKED FOR 400 YEARS!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#B45309;margin-top:6px;">कोड मिलते ही नया रहस्य!</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.12);">
      ${ChessLib.characterSVG("c1", "l1_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#l1_c1_svg");
  tl.fromTo("#l1_cam", { scale: 1.0 }, { scale: 1.10, duration: 7.2, ease: "sine.inOut" }, 0);
  tl.fromTo("#l1_title", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 0.05);
  ChessLib.addTalkAndBlink(tl, c1, 0.1, 7.04, "v01_d1_hook");
  ChessLib.addTalkGestures(tl, c1, 0.1, 7.0);

  window.__timelines["sc1_hook"] = tl;
};

