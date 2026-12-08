window.register2amSc5 = function (container) {
  container.innerHTML = `
  <div id="h5_cam" style="position:absolute;inset:0;transform-origin:540px 800px;">
    ${HorrorLib.livingRoomSVG()}
    <div id="h5_rahul" style="position:absolute;left:290px;top:690px;width:320px;height:620px;transform:scale(1.06);">
      ${HorrorLib.rahulSVG("h5_rahul_svg")}
    </div>

    <!-- Red Flash Overlay on Knocks -->
    <div id="h5_flash" style="position:absolute;inset:0;background:#EF4444;opacity:0;pointer-events:none;"></div>
  </div>

  <!-- Screen-Space HUD Overlays (always centered, never clipped by camera pan/zoom) -->
  <div id="h5_knock_txt" style="position:absolute;left:90px;right:90px;top:430px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:84px;color:#EF4444;text-shadow:0 8px 0 #090D16, 0 18px 36px rgba(0,0,0,0.8);opacity:0;z-index:20;">KNOCK!</div>

  <div id="h5_phone_msg" style="position:absolute;left:110px;right:110px;top:370px;background:#090D16;border:8px solid #334155;border-radius:46px;padding:34px 30px;box-shadow:0 28px 70px rgba(0,0,0,0.85);opacity:0;z-index:30;">
    <div style="width:120px;height:16px;background:#1E293B;border-radius:999px;margin:0 auto 22px auto;"></div>
    <div style="background:#1E293B;border:3px solid #EF4444;border-radius:24px;padding:24px;text-align:center;">
      <div style="font-family:Inter,sans-serif;font-weight:800;font-size:22px;color:#FCA5A5;letter-spacing:1px;">NEW MESSAGE • HOME</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:42px;line-height:1.22;color:#FFFFFF;margin-top:14px;">"Don't let yourself come <span style='color:#EF4444'>downstairs.</span>"</div>
    </div>
  </div>

  <div id="h5_blackout" style="position:absolute;inset:0;background:#000000;opacity:0;pointer-events:none;z-index:90;"></div>`;

  const tl = gsap.timeline({ paused: true });
  const cam = container.querySelector("#h5_cam");
  const rahul = container.querySelector("#h5_rahul_svg");
  const knockTxt = container.querySelector("#h5_knock_txt");

  tl.set(rahul.querySelector(".sweat"), { opacity: 1 }, 0);
  tl.set(rahul.querySelector(".m-0"), { opacity: 0 }, 0);
  tl.set(rahul.querySelector(".m-1"), { opacity: 1 }, 0); // Frozen parted mouth

  // Pan slightly up toward upstairs bedroom door (0s - 5s)
  tl.fromTo(cam, { scale: 1.0, x: 0, y: 0 }, { scale: 1.25, x: -120, y: 120, duration: 1.4, ease: "power2.inOut" }, 2.2);

  // KNOCK! KNOCK! KNOCK! at 5.30s, 5.70s, 6.10s (scene-local)
  [5.30, 5.70, 6.10].forEach((kt, idx) => {
    tl.fromTo("#h5_flash", { opacity: 0.45 }, { opacity: 0, duration: 0.25, immediateRender: idx === 0 }, kt);
    tl.fromTo(cam, { x: -120, y: 120 }, { x: idx % 2 === 0 ? -104 : -136, y: 134, duration: 0.08, yoyo: true, repeat: 1, immediateRender: false }, kt);
    tl.fromTo(knockTxt, { scale: 0.6, opacity: 1 }, { scale: 1.15, opacity: 0, duration: 0.36, ease: "power2.out", immediateRender: idx === 0 }, kt);
  });

  // Phone Screen Notification zooms in at 7.30s ("His phone screen suddenly displayed...")
  tl.fromTo("#h5_phone_msg", { scale: 0.7, opacity: 0, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 7.3);

  // Cold cut to black at 12.6s -> 13.7s
  tl.fromTo("#h5_blackout", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 12.6);

  window.__timelines["sc5_cliffhanger"] = tl;
};

