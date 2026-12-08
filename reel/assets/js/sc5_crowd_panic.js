window.registerScene5 = function (container) {
  container.innerHTML = `
  <div id="sc5_cam" style="position:absolute;inset:0;transform-origin:540px 880px;">
    <div>${CartoonLib.cafeBgSVG(false)}</div>

    <!-- Manager standing behind counter (chest & arms visible above counter) -->
    <div id="sc5_mgr_wrap" style="position:absolute;left:605px;top:470px;width:320px;height:620px;transform:scale(0.95);">
      ${CartoonLib.characterSVG("manager", "sc5_mgr_svg", true)}
    </div>

    <!-- Counter Foreground Overlay -->
    <div style="position:absolute;inset:0;">${CartoonLib.cafeCounterOverlaySVG()}</div>

    <!-- Two Angry Diners in Foreground (Full Body with Legs standing on Cafe Floor) -->
    <div id="sc5_crowd" style="position:absolute;inset:0;">
      <div id="sc5_d1" style="position:absolute;left:50px;top:670px;width:320px;height:620px;transform:scale(1.02);">
        ${CartoonLib.characterSVG("diner", "sc5_d1_svg", true)}
      </div>
      <div id="sc5_d2" style="position:absolute;left:285px;top:695px;width:320px;height:620px;transform:scale(0.94);">
        ${CartoonLib.characterSVG("aarav", "sc5_d2_svg", true)}
      </div>
    </div>

    <!-- Refund Cash Note Prop (appears during panic) -->
    <div id="sc5_cash" style="position:absolute;left:470px;top:790px;background:#DCFCE7;border:5px solid #1A1A1A;border-radius:14px;padding:12px 24px;font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#15803D;box-shadow:0 12px 24px rgba(0,0,0,0.3);opacity:0;">₹180 REFUND!</div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const cam = container.querySelector("#sc5_cam");
  const d1 = container.querySelector("#sc5_d1_svg");
  const d2 = container.querySelector("#sc5_d2_svg");
  const mgr = container.querySelector("#sc5_mgr_svg");

  // Part 1: Diners stand up & protest (0.15s -> 4.81s)
  tl.fromTo("#sc5_crowd", { y: 40, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.4)" }, 0);
  CartoonLib.addTalkAndBlink(tl, d1, 0.15, 4.66, "v10_diner_crowd");
  CartoonLib.addTalkGestures(tl, d1, 0.15, 4.6, "explain");
  CartoonLib.addIdleBlink(tl, d2, 0.15, 4.6);

  // Part 2: Push onto Manager Sethi sweating & waving arms naturally in panic (4.9s -> 12.25s)
  tl.fromTo(cam, { scale: 1.0, x: 0, y: 0 }, { scale: 1.45, x: -250, y: 50, duration: 0.65, ease: "power2.inOut" }, 4.85);
  tl.fromTo("#sc5_crowd", { opacity: 1 }, { opacity: 0, duration: 0.35, immediateRender: false }, 4.85);
  tl.fromTo(mgr.querySelector(".sweat"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 5.0);
  CartoonLib.addTalkGestures(tl, mgr, 5.0, 6.8, "panic");
  CartoonLib.addTalkAndBlink(tl, mgr, 5.0, 7.02, "v11_mgr_panic");

  // Cash refund pops out at 8.2s
  tl.fromTo("#sc5_cash", { scale: 0.4, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.8)" }, 8.2);

  window.__timelines["sc5_crowd_panic"] = tl;
};
