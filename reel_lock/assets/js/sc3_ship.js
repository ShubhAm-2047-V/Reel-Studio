window.registerLockSc3 = function (container) {
  container.innerHTML = `
  <div id="l3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Underwater Shipwreck (Cyan Ocean + Sandy Seabed) -->
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, #CFFAFE 0%, #A5F3FC 55%, #67E8F9 66%, #E2E8F0 66%, #CBD5E1 100%);"></div>

    <div id="l3_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#0F172A;">⛵ SHIP: ANN FRANCIS</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#B45309;margin-top:6px;">🪙 GOLD COINS + BRASS LOCK 🔒</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.10);">
      ${ChessLib.characterSVG("c1", "l3_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#l3_c1_svg");
  tl.fromTo("#l3_cam", { scale: 1.0 }, { scale: 1.12, duration: 7.6, ease: "sine.inOut" }, 0);
  tl.fromTo("#l3_title", { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 7.46, "v04_d1_ship");
  ChessLib.addTalkGestures(tl, c1, 0.15, 7.4);

  window.__timelines["sc3_ship"] = tl;
};

