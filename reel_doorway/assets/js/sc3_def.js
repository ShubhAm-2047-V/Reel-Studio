window.registerDoorwaySc3 = function (container) {
  container.innerHTML = `
  <div id="d3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${DoorwayLib.subtleStudioHTML()}
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <div id="d3_title" style="position:absolute;left:70px;right:70px;top:305px;text-align:center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:28px;color:#99F6E4;letter-spacing:2px;">PSYCHOLOGY FACT</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:70px;line-height:1.08;color:#FFFFFF;text-shadow:0 7px 0 #1A1A1A;margin-top:6px;">DOORWAY<br/><span style="color:#FACC15;">EFFECT! 🚪</span></div>
    </div>

    <div id="d3_c1" style="position:absolute;left:380px;top:635px;width:320px;height:620px;transform:scale(1.10);">
      ${DoorwayLib.characterSVG("c1", "d3_c1_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const c1 = container.querySelector("#d3_c1_svg");
  tl.fromTo("#d3_cam", { scale: 1.0 }, { scale: 1.08, duration: 6.5, ease: "sine.inOut" }, 0);
  tl.fromTo("#d3_title", { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.15);
  DoorwayLib.addTalkAndBlink(tl, c1, 0.15, 6.33, "v03_c1_def");
  DoorwayLib.addTalkGestures(tl, c1, 0.15, 6.3);

  window.__timelines["sc3_def"] = tl;
};
