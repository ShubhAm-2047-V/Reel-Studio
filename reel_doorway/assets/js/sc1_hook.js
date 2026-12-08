window.registerDoorwaySc1 = function (container) {
  container.innerHTML = `
  <div id="d1_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <div id="d1_bg" style="position:absolute;left:-420px;top:0;width:1800px;height:1920px;">${DoorwayLib.twoRoomHouseSVG()}</div>
    <div id="d1_c1_wrap" style="position:absolute;left:0;top:675px;width:320px;height:620px;transform:translateX(260px) scale(1.04);">
      ${DoorwayLib.characterSVG("c1", "d1_c1_svg")}
    </div>
    <div id="d1_q" style="position:absolute;left:575px;top:595px;font-family:Poppins,sans-serif;font-weight:900;font-size:88px;color:#EF4444;text-shadow:0 6px 0 #1A1A1A;opacity:0;">?</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#d1_c1_svg");

  // Walk from doorway into Room 2 (0s -> 2.1s), then stop & zoom in onto confused face!
  DoorwayLib.addWalkCycle(tl, "#d1_c1_wrap", c1, 0, 2.1, 260, 560);
  tl.fromTo("#d1_q", { scale: 0.3, opacity: 0 }, { scale: 1.1, opacity: 1, duration: 0.35, ease: "back.out(1.8)" }, 2.2);
  tl.fromTo("#d1_cam", { scale: 1.0, x: 0, y: 0 }, { scale: 1.48, x: -160, y: 120, duration: 0.9, ease: "power2.inOut" }, 2.2);
  tl.fromTo("#d1_bg", { filter: "blur(0px)" }, { filter: "blur(4px)", duration: 0.7 }, 2.3);

  DoorwayLib.addTalkAndBlink(tl, c1, 0.1, 6.04, "v01_c1_hook");
  DoorwayLib.addTalkGestures(tl, c1, 2.2, 3.8);

  window.__timelines["sc1_hook"] = tl;
};
