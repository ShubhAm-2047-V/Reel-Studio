window.register2amSc4 = function (container) {
  container.innerHTML = `
  <div id="h4_cam" style="position:absolute;inset:0;transform-origin:520px 830px;">
    ${HorrorLib.livingRoomSVG()}
    <div id="h4_rahul" style="position:absolute;left:350px;top:650px;width:320px;height:620px;transform:scale(1.22);">
      ${HorrorLib.rahulSVG("h4_rahul_svg")}
    </div>

    <!-- Active Call HUD -->
    <div id="h4_hud" style="position:absolute;left:130px;right:130px;top:375px;background:rgba(15,23,42,0.92);border:4px solid #EF4444;border-radius:26px;padding:22px 28px;text-align:center;box-shadow:0 20px 44px rgba(239,68,68,0.32);">
      <div style="font-family:Inter,sans-serif;font-weight:700;font-size:20px;color:#FCA5A5;">CALL ACTIVE • 00:18</div>
      <div id="h4_warn_txt" style="font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#FFFFFF;margin-top:10px;opacity:0;">"Someone will knock on your <span style='color:#EF4444'>bedroom door.</span>"</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const rahul = container.querySelector("#h4_rahul_svg");
  const armR = rahul.querySelector(".arm-r");
  const foreR = rahul.querySelector(".forearm-r");

  tl.set(armR, { rotation: -45, svgOrigin: "226 264" }, 0);
  tl.set(foreR, { rotation: -102, svgOrigin: "226 326" }, 0);
  tl.set(rahul.querySelector(".sweat"), { opacity: 1 }, 0);

  tl.fromTo("#h4_cam", { scale: 1.0 }, { scale: 1.18, duration: 7.8, ease: "sine.inOut" }, 0);
  tl.fromTo("#h4_warn_txt", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 2.7);
  HorrorLib.addIdleBlink(tl, rahul, 0.2, 7.6);

  window.__timelines["sc4_warning"] = tl;
};

