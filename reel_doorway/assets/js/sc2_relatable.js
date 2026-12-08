window.registerDoorwaySc2 = function (container) {
  container.innerHTML = `
  <div id="d2_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    <div style="position:absolute;left:0;top:0;width:1800px;height:1920px;">${DoorwayLib.twoRoomHouseSVG()}</div>
    <div id="d2_c2_wrap" style="position:absolute;left:0;top:675px;width:320px;height:620px;transform:translateX(180px) scale(1.04);">
      ${DoorwayLib.characterSVG("c2", "d2_c2_svg")}
    </div>
    <!-- Floating Thought Bubble (🔑) that vanishes when crossing the doorway! -->
    <div id="d2_thought" style="position:absolute;left:0;top:560px;background:#FFFFFF;border:4px solid #1A1A1A;border-radius:999px;padding:10px 22px;font-size:44px;box-shadow:0 8px 0 #1A1A1A;">🔑</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c2 = container.querySelector("#d2_c2_svg");

  // Character 2 walks from Room 1 (x=180) through Doorway (x=860) into Room 2 (x=1140) while camera pans & follows!
  DoorwayLib.addWalkCycle(tl, "#d2_c2_wrap", c2, 0.1, 3.6, 180, 1140);
  tl.fromTo("#d2_cam", { x: 0 }, { x: -680, duration: 3.6, ease: "none" }, 0.1);
  tl.fromTo("#d2_thought", { x: 280, opacity: 1, scale: 1 }, { x: 900, opacity: 1, scale: 1, duration: 2.2, ease: "none" }, 0.1);
  tl.fromTo("#d2_thought", { scale: 1, opacity: 1 }, { scale: 1.5, opacity: 0, duration: 0.25, ease: "power2.out", immediateRender: false }, 2.3);

  DoorwayLib.addTalkAndBlink(tl, c2, 0.1, 4.13, "v02_c2_rel");

  window.__timelines["sc2_relatable"] = tl;
};
