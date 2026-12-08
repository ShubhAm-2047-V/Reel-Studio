window.registerScene4 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 52%, #073332 100%);">
    ${CartoonLib.pipAvatarHTML("sc4_pip")}

    <!-- Smartphone Mockup (Center-Left / Center) -->
    <div id="sc4_phone" style="position:absolute;left:220px;top:370px;width:540px;height:880px;background:#0F172A;border:12px solid #1A1A1A;border-radius:56px;padding:24px;box-shadow:0 28px 60px rgba(0,0,0,0.55);overflow:hidden;">
      <!-- Phone Notch -->
      <div style="width:160px;height:24px;background:#1A1A1A;border-radius:999px;margin:0 auto 18px auto;"></div>

      <!-- Screen 1: Dialer 1915 -->
      <div id="sc4_scr1" style="position:absolute;left:24px;right:24px;top:64px;bottom:24px;background:#FFFFFF;border-radius:36px;padding:26px;display:flex;flex-direction:column;align-items:center;">
        <div style="font-family:Inter,sans-serif;font-weight:700;font-size:20px;color:#64748B;">NATIONAL CONSUMER HELPLINE</div>
        <div id="sc4_dial_num" style="font-family:Poppins,sans-serif;font-weight:900;font-size:74px;color:#0E5A58;letter-spacing:6px;margin:18px 0 26px 0;">1915</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;width:100%;max-width:360px;">
          <div id="k_1" style="height:82px;border-radius:50%;background:#E2E8F0;border:3px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#1A1A1A;">1</div>
          <div style="height:82px;border-radius:50%;background:#F1F5F9;border:3px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#475569;">2</div>
          <div style="height:82px;border-radius:50%;background:#F1F5F9;border:3px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#475569;">3</div>
          <div style="height:82px;border-radius:50%;background:#F1F5F9;border:3px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#475569;">4</div>
          <div id="k_5" style="height:82px;border-radius:50%;background:#E2E8F0;border:3px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#1A1A1A;">5</div>
          <div style="height:82px;border-radius:50%;background:#F1F5F9;border:3px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#475569;">6</div>
          <div style="height:82px;border-radius:50%;background:#F1F5F9;border:3px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#475569;">7</div>
          <div style="height:82px;border-radius:50%;background:#F1F5F9;border:3px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#475569;">8</div>
          <div id="k_9" style="height:82px;border-radius:50%;background:#E2E8F0;border:3px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;color:#1A1A1A;">9</div>
        </div>
        <div id="sc4_call_btn" style="margin-top:26px;width:240px;height:74px;border-radius:999px;background:#22C55E;border:4px solid #1A1A1A;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#FFFFFF;">CALL 1915</div>
      </div>

      <!-- Screen 2: Stacked Helpline Cards -->
      <div id="sc4_scr2" style="position:absolute;left:24px;right:24px;top:64px;bottom:24px;background:#F8FAFC;border-radius:36px;padding:24px;display:flex;flex-direction:column;gap:22px;opacity:0;">
        <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#0E5A58;text-align:center;margin-top:8px;">3 EASY WAYS TO REPORT</div>
        <div id="card_wa" style="background:#FFFFFF;border:4px solid #1A1A1A;border-radius:20px;padding:22px;box-shadow:0 8px 0 #1A1A1A;">
          <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:24px;color:#16A34A;">WhatsApp Helpline</div>
          <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:36px;color:#0F172A;margin-top:4px;">8800001915</div>
        </div>
        <div id="card_web" style="background:#FFFFFF;border:4px solid #1A1A1A;border-radius:20px;padding:22px;box-shadow:0 8px 0 #1A1A1A;">
          <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:24px;color:#2563EB;">Official Portal</div>
          <div style="font-family:Inter,sans-serif;font-weight:800;font-size:26px;color:#0F172A;margin-top:4px;">consumerhelpline.gov.in</div>
        </div>
        <div id="card_app" style="background:#FACC15;border:4px solid #1A1A1A;border-radius:20px;padding:22px;box-shadow:0 8px 0 #1A1A1A;">
          <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:28px;color:#1A1A1A;">NCH Mobile App</div>
          <div style="font-family:Inter,sans-serif;font-weight:700;font-size:22px;color:#1E293B;margin-top:4px;">2-Minute Complaint Form</div>
        </div>
      </div>

      <!-- Screen 3: Complaint Form + Photo + UPI + Submit -->
      <div id="sc4_scr3" style="position:absolute;left:24px;right:24px;top:64px;bottom:24px;background:#FFFFFF;border-radius:36px;padding:22px;display:flex;flex-direction:column;gap:14px;opacity:0;">
        <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:26px;color:#0E5A58;text-align:center;">NCH COMPLAINT FORM</div>
        <div id="f_name" style="background:#F1F5F9;border:3px solid #1A1A1A;border-radius:12px;padding:12px 16px;">
          <div style="font-size:15px;color:#64748B;font-weight:700;">CAFE NAME</div>
          <div style="font-size:23px;color:#0F172A;font-weight:800;">Spice Hub Cafe</div>
        </div>
        <div id="f_amt" style="display:flex;gap:12px;">
          <div style="flex:1;background:#F1F5F9;border:3px solid #1A1A1A;border-radius:12px;padding:12px;">
            <div style="font-size:14px;color:#64748B;font-weight:700;">MENU BILL</div>
            <div style="font-size:24px;color:#16A34A;font-weight:900;">₹900</div>
          </div>
          <div style="flex:1;background:#FEE2E2;border:3px solid #EF4444;border-radius:12px;padding:12px;">
            <div style="font-size:14px;color:#DC2626;font-weight:700;">EXTRA CHARGED</div>
            <div style="font-size:24px;color:#DC2626;font-weight:900;">+₹180</div>
          </div>
        </div>
        <div id="f_proofs" style="display:flex;gap:12px;margin-top:4px;">
          <div style="flex:1;background:#FEF3C7;border:3px solid #1A1A1A;border-radius:14px;padding:14px;text-align:center;">
            <div style="font-size:28px;">🧾</div>
            <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:17px;color:#1A1A1A;">Bill Photo</div>
          </div>
          <div style="flex:1;background:#DCFCE7;border:3px solid #1A1A1A;border-radius:14px;padding:14px;text-align:center;">
            <div style="font-size:28px;">📱</div>
            <div style="font-family:Poppins,sans-serif;font-weight:800;font-size:17px;color:#1A1A1A;">UPI Proof</div>
          </div>
        </div>
        <div id="f_submit" style="margin-top:8px;height:70px;background:#2563EB;border:4px solid #1A1A1A;border-radius:16px;display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:900;font-size:28px;color:#FFFFFF;">SUBMIT COMPLAINT</div>

        <!-- Green Registered Stamp -->
        <div id="sc4_reg_stamp" data-layout-allow-overlap style="position:absolute;left:28px;right:28px;top:290px;background:#16A34A;border:6px solid #FFFFFF;border-radius:18px;padding:22px;text-align:center;transform:rotate(-5deg) scale(1.8);opacity:0;box-shadow:0 16px 32px rgba(0,0,0,0.4);">
          <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#FFFFFF;">COMPLAINT</div>
          <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:34px;color:#FEF08A;">REGISTERED! ✓</div>
        </div>
      </div>
    </div>

    <!-- 2D Cartoon Pointing Hand -->
    <div id="sc4_hand" style="position:absolute;left:0;top:0;width:130px;height:150px;z-index:50;pointer-events:none;transform:translate(365px,690px);">
      <svg viewBox="0 0 120 140" width="120" height="140">
        <path d="M46 15 C46 4 64 4 64 15 L64 62 L76 58 C84 56 90 62 90 70 L90 105 C90 124 74 134 54 134 C34 134 22 118 22 96 L22 72 C22 62 32 58 40 62 L46 65 Z" fill="#F5C6A5" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round"/>
      </svg>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const pip = container.querySelector("#sc4_pip_char");
  CartoonLib.addTalkAndBlink(tl, pip, 0.15, 20.5, [
    { id: "v07_aarav_1915", at: 0.15 },
    { id: "v08_aarav_apps", at: 4.45 },
    { id: "v09_aarav_form", at: 12.85 },
  ]);

  tl.fromTo("#sc4_phone", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 0.05);

  // Hand taps 1 - 9 - 1 - 5 using GPU x/y transforms
  const taps = [
    { x: 325, y: 695, k: "#k_1", t: 0.9 },
    { x: 565, y: 885, k: "#k_9", t: 1.45 },
    { x: 325, y: 695, k: "#k_1", t: 2.0 },
    { x: 445, y: 790, k: "#k_5", t: 2.55 },
  ];
  let prevX = 365, prevY = 690;
  taps.forEach(({ x, y, k, t }, idx) => {
    tl.fromTo("#sc4_hand", { x: prevX, y: prevY }, { x, y, duration: 0.25, ease: "power2.out", immediateRender: idx === 0 }, t - 0.25);
    tl.fromTo(k, { scale: 1, backgroundColor: "#E2E8F0" }, { scale: 0.9, backgroundColor: "#FACC15", duration: 0.15, yoyo: true, repeat: 1, immediateRender: !(k === "#k_1" && idx > 0) }, t);
    prevX = x; prevY = y;
  });

  // Switch Screen 1 -> Screen 2 at 4.3s
  tl.fromTo("#sc4_scr1", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 4.2);
  tl.fromTo("#sc4_scr2", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.35 }, 4.35);
  tl.fromTo("#sc4_hand", { opacity: 1 }, { opacity: 0, duration: 0.2, immediateRender: false }, 4.2);
  tl.fromTo("#card_wa", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 5.1);
  tl.fromTo("#card_web", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 7.2);
  tl.fromTo("#card_app", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 9.4);

  // Switch Screen 2 -> Screen 3 (Complaint Form) at 12.6s
  tl.fromTo("#sc4_scr2", { opacity: 1 }, { opacity: 0, duration: 0.3, immediateRender: false }, 12.5);
  tl.fromTo("#sc4_scr3", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.35 }, 12.65);
  tl.fromTo("#f_name", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 13.0);
  tl.fromTo("#f_amt", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 14.3);
  tl.fromTo("#f_proofs", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 16.2);

  // Hand reappears & taps SUBMIT at 18.9s -> Green Stamp!
  tl.fromTo("#sc4_hand", { x: 520, y: 1120, opacity: 0 }, { x: 465, y: 1055, opacity: 1, duration: 0.35, immediateRender: false }, 18.5);
  tl.fromTo("#f_submit", { scale: 1 }, { scale: 0.92, duration: 0.14, yoyo: true, repeat: 1 }, 18.9);
  tl.fromTo("#sc4_reg_stamp", { scale: 2.0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "power4.out" }, 19.2);

  window.__timelines["sc4_phone_helpline"] = tl;
};

