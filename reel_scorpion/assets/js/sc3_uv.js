window.registerScorpionSc3 = function (container) {
  container.innerHTML = `
  <div id="sq3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <!-- Soft Indigo-Lavender UV Night Search -->
    <div style="position:absolute;inset:0;background:linear-gradient(160deg, #E0E7FF 0%, #C7D2FE 55%, #DDD6FE 100%);"></div>
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(15,23,42,0.08);border-top:4px solid rgba(15,23,42,0.12);"></div>

    <div id="sq3_title" style="position:absolute;left:70px;right:70px;top:300px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:52px;color:#4338CA;">🔦 NIGHT UV SEARCH</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:32px;color:#0F172A;margin-top:6px;">रेत में कुछ चमक रहा था! ✨</div>
    </div>

    <div style="position:absolute;left:380px;top:630px;width:320px;height:620px;transform:scale(1.10);">
      ${ChessLib.characterSVG("c1", "sq3_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#sq3_c1_svg");
  tl.fromTo("#sq3_cam", { scale: 1.0 }, { scale: 1.12, duration: 8.2, ease: "sine.inOut" }, 0);
  tl.fromTo("#sq3_title", { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  ChessLib.addTalkAndBlink(tl, c1, 0.15, 8.02, "v04_d1_uv");
  ChessLib.addTalkGestures(tl, c1, 0.15, 7.9);

  window.__timelines["sc3_uv"] = tl;
};

