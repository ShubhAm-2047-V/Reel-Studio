window.registerScene3 = function (container) {
  container.innerHTML = `
  <div id="sc3_cam" style="position:absolute;inset:0;transform-origin:540px 860px;">
    <div>${CartoonLib.cafeBgSVG(false)}</div>
    <div id="sc3_mgr" style="position:absolute;left:375px;top:495px;width:320px;height:620px;transform:scale(1.42);">
      ${CartoonLib.characterSVG("manager", "sc3_mgr_svg", true)}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const cam = container.querySelector("#sc3_cam");
  const mgr = container.querySelector("#sc3_mgr_svg");
  const brows = mgr.querySelector(".brows");

  tl.fromTo(cam, { scale: 1.0 }, { scale: 1.12, duration: 3.1, ease: "sine.inOut" }, 0);
  tl.fromTo(brows, { y: 0 }, { y: -8, duration: 0.35, ease: "power2.out" }, 0.2);
  CartoonLib.addTalkAndBlink(tl, mgr, 0.15, 2.91, "v06_mgr_smug");
  CartoonLib.addTalkGestures(tl, mgr, 0.15, 2.9, "explain");

  window.__timelines["sc3_challenge"] = tl;
};
