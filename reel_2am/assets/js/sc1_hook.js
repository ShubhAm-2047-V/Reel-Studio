window.register2amSc1 = function (container) {
  container.innerHTML = `
  <div id="h1_cam" style="position:absolute;inset:0;transform-origin:540px 920px;">
    ${HorrorLib.livingRoomSVG()}
    <div id="h1_rahul" style="position:absolute;left:370px;top:695px;width:320px;height:620px;transform:scale(1.04);">
      ${HorrorLib.rahulSVG("h1_rahul_svg")}
    </div>

    <!-- Incoming Call Banner -->
    <div id="h1_call_pill" style="position:absolute;left:180px;right:180px;top:465px;background:rgba(15,23,42,0.92);border:4px solid #EF4444;border-radius:26px;padding:18px 28px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 18px 40px rgba(239,68,68,0.35);">
      <div>
        <div style="font-family:Inter,sans-serif;font-weight:700;font-size:20px;color:#FCA5A5;">INCOMING CALL • 02:00 AM</div>
        <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#FFFFFF;">HOME</div>
      </div>
      <div id="h1_ring_dot" style="width:54px;height:54px;border-radius:50%;background:#22C55E;border:4px solid #FFFFFF;display:flex;align-items:center;justify-content:center;font-size:26px;">📞</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const rahul = container.querySelector("#h1_rahul_svg");
  const armR = rahul.querySelector(".arm-r");
  const foreR = rahul.querySelector(".forearm-r");

  tl.fromTo("#h1_cam", { scale: 1.0 }, { scale: 1.12, duration: 5.4, ease: "sine.inOut" }, 0);
  // Hold phone up slightly in hand + vibrate
  tl.fromTo(armR, { rotation: 0 }, { rotation: -22, svgOrigin: "226 264", duration: 0.4 }, 0.1);
  tl.fromTo(foreR, { rotation: 0 }, { rotation: -58, svgOrigin: "226 326", duration: 0.4 }, 0.1);
  tl.fromTo("#h1_ring_dot", { scale: 1 }, { scale: 1.18, duration: 0.35, yoyo: true, repeat: 9, ease: "sine.inOut" }, 0.2);
  tl.fromTo("#h1_call_pill", { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
  HorrorLib.addIdleBlink(tl, rahul, 0.2, 5.2);

  window.__timelines["sc1_hook"] = tl;
};

