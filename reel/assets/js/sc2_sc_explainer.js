window.registerScene2 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 52%, #073332 100%);">
    <!-- Subtle Grid Lines -->
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0;opacity:0.09;">
      <defs><pattern id="g2" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M90 0 L0 0 0 90" fill="none" stroke="#FFFFFF" stroke-width="2"/></pattern></defs>
      <rect width="1080" height="1920" fill="url(#g2)"/>
    </svg>

    ${CartoonLib.pipAvatarHTML("sc2_pip")}

    <!-- Part A: Kinetic Typography S -> SC -> SERVICE CHARGE vs GST (0s - 6.7s) -->
    <div id="sc2_part_a" style="position:absolute;left:90px;right:90px;top:370px;">
      <div style="display:flex;align-items:center;gap:18px;justify-content:center;">
        <div id="sc2_k1" style="background:#FACC15;color:#1A1A1A;font-family:Poppins,sans-serif;font-weight:900;font-size:66px;padding:12px 28px;border-radius:20px;border:5px solid #1A1A1A;box-shadow:0 10px 0 #1A1A1A;">SERVICE CHARGE</div>
      </div>
      <div id="sc2_vs" style="text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#FFFFFF;margin:22px 0;">VS</div>
      <div style="display:flex;justify-content:center;">
        <div id="sc2_k2" style="background:#FFFFFF;color:#0F172A;font-family:Poppins,sans-serif;font-weight:900;font-size:66px;padding:12px 44px;border-radius:20px;border:5px solid #1A1A1A;box-shadow:0 10px 0 #1A1A1A;">GST (TAX)</div>
      </div>

      <!-- 2 Comparison Pills -->
      <div id="sc2_cmp_cards" style="margin-top:44px;display:flex;flex-direction:column;gap:22px;">
        <div id="sc2_gst_pill" style="background:#16A34A;border:5px solid #1A1A1A;border-radius:22px;padding:22px 30px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 10px 0 #1A1A1A;">
          <span style="font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#FFFFFF;">GST = Govt Tax</span>
          <span style="background:#FFFFFF;color:#16A34A;font-family:Poppins,sans-serif;font-weight:900;font-size:28px;padding:6px 18px;border-radius:12px;">COMPULSORY</span>
        </div>
        <div id="sc2_sc_pill" style="background:#DC2626;border:5px solid #1A1A1A;border-radius:22px;padding:22px 30px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 10px 0 #1A1A1A;">
          <span style="font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#FFFFFF;">Service Charge</span>
          <span style="background:#FACC15;color:#1A1A1A;font-family:Poppins,sans-serif;font-weight:900;font-size:28px;padding:6px 18px;border-radius:12px;">NOT A TAX!</span>
        </div>
      </div>
    </div>

    <!-- Part B: 4-Segment Stacked Receipt Fill Meter + Right Checkmarks (6.7s - 21.2s) -->
    <div id="sc2_part_b" style="position:absolute;left:76px;right:76px;top:375px;opacity:0;">
      <div style="display:flex;gap:34px;align-items:flex-end;">
        <!-- Left Receipt Meter Outline -->
        <div style="width:270px;height:660px;background:#093C3B;border:7px solid #FFFFFF;border-radius:26px;padding:14px;display:flex;flex-direction:column-reverse;gap:10px;box-shadow:0 18px 36px rgba(0,0,0,0.4);">
          <div id="seg1" style="height:145px;background:#3B82F6;border-radius:14px;border:4px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:26px;color:#FFFFFF;">FOOD COST</div>
          <div id="seg2" style="height:145px;background:#22C55E;border-radius:14px;border:4px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#FFFFFF;">AC & LIGHT</div>
          <div id="seg3" style="height:145px;background:#F59E0B;border-radius:14px;border:4px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#1A1A1A;">STAFF PAY</div>
          <div id="seg4" style="height:145px;background:#EC4899;border-radius:14px;border:4px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:24px;color:#FFFFFF;">MUNAFA</div>
        </div>

        <!-- Right 4 Item Cards with Green Checkmarks -->
        <div style="flex:1;display:flex;flex-direction:column;gap:26px;padding-bottom:10px;">
          <div id="chk4" style="background:#FFFFFF;border:5px solid #1A1A1A;border-radius:20px;padding:22px 22px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 8px 0 #1A1A1A;">
            <span style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#0F172A;">Cafe Profit</span>
            <span style="width:46px;height:46px;border-radius:50%;background:#22C55E;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;">✓</span>
          </div>
          <div id="chk3" style="background:#FFFFFF;border:5px solid #1A1A1A;border-radius:20px;padding:22px 22px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 8px 0 #1A1A1A;">
            <span style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#0F172A;">Staff Salary</span>
            <span style="width:46px;height:46px;border-radius:50%;background:#22C55E;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;">✓</span>
          </div>
          <div id="chk2" style="background:#FFFFFF;border:5px solid #1A1A1A;border-radius:20px;padding:22px 22px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 8px 0 #1A1A1A;">
            <span style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#0F172A;">AC & Ambience</span>
            <span style="width:46px;height:46px;border-radius:50%;background:#22C55E;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;">✓</span>
          </div>
          <div id="chk1" style="background:#FFFFFF;border:5px solid #1A1A1A;border-radius:20px;padding:22px 22px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 8px 0 #1A1A1A;">
            <span style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#0F172A;">Food Kharch</span>
            <span style="width:46px;height:46px;border-radius:50%;background:#22C55E;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;">✓</span>
          </div>
        </div>
      </div>

      <!-- Summary Pill + Red Stamp -->
      <div id="sc2_sum_pill" style="margin-top:38px;background:#FACC15;border:5px solid #1A1A1A;border-radius:999px;padding:20px 36px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#1A1A1A;box-shadow:0 10px 0 #1A1A1A;">SAB MENU PRICE KE ANDAR!</div>
    </div>

    <!-- Big Red Stamp Overlay -->
    <div id="sc2_stamp" data-layout-allow-overlap style="position:absolute;left:130px;right:130px;top:630px;background:rgba(239,68,68,0.95);border:10px solid #FFFFFF;border-radius:24px;padding:26px 32px;text-align:center;transform:rotate(-8deg) scale(2.2);opacity:0;box-shadow:0 24px 48px rgba(0,0,0,0.45);z-index:30;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:48px;color:#FFFFFF;letter-spacing:1px;">OPTIONAL!</div>
      <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:30px;color:#FEF08A;margin-top:6px;">NOT COMPULSORY (CCPA RULE)</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const pip = container.querySelector("#sc2_pip_char");
  CartoonLib.addTalkAndBlink(tl, pip, 0.15, 20.9, [
    { id: "v03_aarav_sc", at: 0.15 },
    { id: "v04_aarav_meter", at: 6.80 },
    { id: "v05_aarav_rule", at: 14.60 },
  ]);

  // Part A pops
  tl.fromTo("#sc2_k1", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.8)" }, 0.15);
  tl.fromTo("#sc2_vs", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }, 0.7);
  tl.fromTo("#sc2_k2", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.8)" }, 1.0);
  tl.fromTo("#sc2_gst_pill", { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, ease: "power3.out" }, 2.4);
  tl.fromTo("#sc2_sc_pill", { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, ease: "power3.out" }, 4.1);

  // Switch Part A -> Part B at 6.6s
  tl.fromTo("#sc2_part_a", { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.35, ease: "power2.in" }, 6.4);
  tl.fromTo("#sc2_part_b", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 6.7);

  // 4 Meter segments + Checkmarks pop in sequence during v04 (6.8s -> 14.4s)
  const items = [
    { seg: "#seg1", chk: "#chk1", t: 7.0 },
    { seg: "#seg2", chk: "#chk2", t: 8.4 },
    { seg: "#seg3", chk: "#chk3", t: 9.8 },
    { seg: "#seg4", chk: "#chk4", t: 11.2 },
  ];
  items.forEach(({ seg, chk, t }) => {
    tl.fromTo(seg, { scaleY: 0, opacity: 0, transformOrigin: "bottom" }, { scaleY: 1, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, t);
    tl.fromTo(chk, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, t + 0.15);
  });

  // Summary Pill + CCPA Red Stamp slam during v05 (14.6s -> 21.1s)
  tl.fromTo("#sc2_sum_pill", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)" }, 13.0);
  tl.fromTo("#sc2_stamp", { scale: 2.3, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -6, duration: 0.32, ease: "power4.out" }, 16.2);

  window.__timelines["sc2_sc_explainer"] = tl;
};

