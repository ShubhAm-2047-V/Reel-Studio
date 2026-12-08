window.registerDoorwaySc5 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;">
    ${DoorwayLib.subtleStudioHTML()}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <div id="d5_brand" style="position:absolute;left:80px;right:80px;top:325px;text-align:center;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:64px;color:#FACC15;text-shadow:0 7px 0 #1A1A1A;">Story oFF Secret</div>
      <div style="margin-top:12px;display:inline-block;background:#EF4444;color:#FFFFFF;border:5px solid #1A1A1A;border-radius:999px;padding:10px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:30px;box-shadow:0 8px 0 #1A1A1A;">FOLLOW ♥</div>
    </div>

    <div id="d5_c2" style="position:absolute;left:140px;top:635px;width:320px;height:620px;transform:scale(1.04);">
      ${DoorwayLib.characterSVG("c2", "d5_c2_svg")}
    </div>
    <div id="d5_c1" style="position:absolute;left:580px;top:635px;width:320px;height:620px;transform:scale(1.04);">
      ${DoorwayLib.characterSVG("c1", "d5_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#d5_c1_svg");
  const c2 = container.querySelector("#d5_c2_svg");

  DoorwayLib.addTalkAndBlink(tl, c2, 0.15, 1.98, "v05_c2_ask");
  DoorwayLib.addTalkGestures(tl, c2, 0.15, 1.9);

  DoorwayLib.addTalkAndBlink(tl, c1, 2.30, 5.71, "v06_c1_cta");
  DoorwayLib.addTalkGestures(tl, c1, 2.30, 5.6);
  tl.fromTo("#d5_brand", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 4.2);

  DoorwayLib.addTalkAndBlink(tl, c2, 8.15, 2.54, "v07_c2_lol");
  DoorwayLib.addTalkGestures(tl, c2, 8.15, 2.4);

  window.__timelines["sc5_ending"] = tl;
};
