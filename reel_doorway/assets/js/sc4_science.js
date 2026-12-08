window.registerDoorwaySc4 = function (container) {
  container.innerHTML = `
  <div id="d4_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${DoorwayLib.subtleStudioHTML()}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <div id="d4_flow" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#FFFFFF;text-shadow:0 5px 0 #1A1A1A;">🧠 OLD TASK <span style="color:#FACC15;">➔ 🚪 ➔</span> NEW ROOM</div>
      <div id="d4_sub" style="font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#FACC15;text-shadow:0 4px 0 #1A1A1A;margin-top:12px;opacity:0;">दिमाग नए माहौल पर फोकस करता है!</div>
    </div>

    <div id="d4_c1" style="position:absolute;left:380px;top:635px;width:320px;height:620px;transform:scale(1.10);">
      ${DoorwayLib.characterSVG("c1", "d4_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#d4_c1_svg");
  tl.fromTo("#d4_cam", { scale: 1.0 }, { scale: 1.10, duration: 14.0, ease: "sine.inOut" }, 0);
  tl.fromTo("#d4_flow", { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  tl.fromTo("#d4_sub", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }, 4.5);
  DoorwayLib.addTalkAndBlink(tl, c1, 0.15, 13.93, "v04_c1_sci");
  DoorwayLib.addTalkGestures(tl, c1, 0.15, 13.8);

  window.__timelines["sc4_science"] = tl;
};
