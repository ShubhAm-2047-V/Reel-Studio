window.registerScene1 = function (container) {
  container.innerHTML = `
  <div id="sc1_camera" style="position:absolute;inset:0;transform-origin:540px 960px;">
    <div id="sc1_bg" style="position:absolute;inset:0;">${CartoonLib.cafeBgSVG(false)}</div>

    <!-- Manager standing behind counter (chest & arms visible above counter) -->
    <div id="sc1_mgr" style="position:absolute;left:605px;top:470px;width:320px;height:620px;transform:scale(0.95);">
      ${CartoonLib.characterSVG("manager", "sc1_mgr_svg", true)}
    </div>

    <!-- Counter Foreground Overlay (keeps sign 100% readable in front of Manager) -->
    <div style="position:absolute;inset:0;">${CartoonLib.cafeCounterOverlaySVG()}</div>

    <!-- Aarav seated/standing at Foreground Cafe Table -->
    <div id="sc1_aarav" style="position:absolute;left:110px;top:690px;width:320px;height:620px;transform:scale(1.05);">
      ${CartoonLib.characterSVG("aarav", "sc1_aarav_svg", true)}
    </div>

    <!-- Foreground Cafe Table -->
    <div id="sc1_table" style="position:absolute;left:40px;top:1145px;width:480px;height:260px;">
      <svg viewBox="0 0 480 260" width="480" height="260">
        <rect x="20" y="20" width="440" height="44" rx="14" fill="#B87A4B" stroke="#1A1A1A" stroke-width="5"/>
        <rect x="215" y="64" width="50" height="175" fill="#78350F" stroke="#1A1A1A" stroke-width="5"/>
        <ellipse cx="240" cy="240" rx="115" ry="16" fill="#451A03" stroke="#1A1A1A" stroke-width="4"/>
        <rect x="82" y="-38" width="46" height="58" rx="8" fill="#D6A87C" stroke="#1A1A1A" stroke-width="4"/>
        <rect x="86" y="-50" width="38" height="16" rx="6" fill="#FFFBEB" stroke="#1A1A1A" stroke-width="3"/>
        <line x1="114" y1="-72" x2="104" y2="-30" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Hero Paper Bill Prop (Zoom Target #1) -->
    <div id="sc1_bill" style="position:absolute;left:285px;top:945px;width:270px;background:#FFFFFF;border:5px solid #1A1A1A;border-radius:14px;padding:18px 20px;box-shadow:0 16px 32px rgba(0,0,0,0.3);transform-origin:center center;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:21px;color:#1A1A1A;text-align:center;border-bottom:3px dashed #94A3B8;padding-bottom:8px;">SPICE HUB CAFE</div>
      <div style="font-family:Inter,sans-serif;font-weight:700;font-size:18px;color:#334155;margin-top:10px;display:flex;justify-content:space-between;"><span>Food + Tax</span><span>₹900</span></div>
      <div id="sc1_bill_sc_row" style="font-family:Inter,sans-serif;font-weight:900;font-size:19px;color:#DC2626;background:#FEE2E2;border-radius:6px;padding:5px 8px;margin-top:8px;display:flex;justify-content:space-between;border:2px solid #EF4444;"><span>Service Chg 20%</span><span>+₹180</span></div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:23px;color:#1A1A1A;border-top:3px solid #1A1A1A;margin-top:10px;padding-top:8px;display:flex;justify-content:space-between;"><span>TOTAL</span><span>₹1,080</span></div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const cam = container.querySelector("#sc1_camera");
  const bg = container.querySelector("#sc1_bg");
  const aarav = container.querySelector("#sc1_aarav_svg");
  const mgr = container.querySelector("#sc1_mgr_svg");
  const bill = container.querySelector("#sc1_bill");
  const scRow = container.querySelector("#sc1_bill_sc_row");

  tl.fromTo(cam, { scale: 1.06, x: 0, y: 0 }, { scale: 1.0, x: 0, y: 0, duration: 0.7, ease: "power2.out" }, 0);
  tl.fromTo(bill, { y: 18, rotation: -6 }, { y: 0, rotation: -2, duration: 0.55, ease: "back.out(1.7)" }, 0.1);
  CartoonLib.addTalkAndBlink(tl, aarav, 0.1, 5.89, "v01_aarav_bill");
  CartoonLib.addTalkGestures(tl, aarav, 0.1, 2.0, "explain");
  CartoonLib.addIdleBlink(tl, mgr, 0.1, 6.0);

  // Camera zoom-in onto Paper Bill (2.1s -> 5.8s) with background blur!
  tl.fromTo(cam, { scale: 1.0, x: 0, y: 0 }, { scale: 2.15, x: 165, y: -185, duration: 0.9, ease: "power2.inOut", immediateRender: false }, 2.1);
  tl.fromTo(bg, { filter: "blur(0px)" }, { filter: "blur(5px)", duration: 0.7, ease: "power1.out" }, 2.2);
  tl.fromTo(scRow, { scale: 1 }, { scale: 1.08, duration: 0.35, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3.4);

  // Pull back + shift focus to Manager Sethi (6.0s -> 8.6s)
  tl.fromTo(bg, { filter: "blur(5px)" }, { filter: "blur(0px)", duration: 0.5, immediateRender: false }, 5.95);
  tl.fromTo(cam, { scale: 2.15, x: 165, y: -185 }, { scale: 1.25, x: -165, y: 70, duration: 0.75, ease: "power2.inOut", immediateRender: false }, 5.95);
  CartoonLib.addTalkAndBlink(tl, mgr, 6.15, 5.32, "v02_mgr_excuse");
  CartoonLib.addTalkGestures(tl, mgr, 6.15, 5.2, "explain");
  CartoonLib.addIdleBlink(tl, aarav, 6.15, 5.3);

  // Quick zoom onto Counter Sign ("SERVICE CHARGE 20% COMPULSORY") at 8.7s -> 11.6s
  tl.fromTo(cam, { scale: 1.25, x: -165, y: 70 }, { scale: 2.25, x: -410, y: -60, duration: 0.85, ease: "power2.inOut", immediateRender: false }, 8.7);

  window.__timelines["sc1_cafe_hook"] = tl;
};
