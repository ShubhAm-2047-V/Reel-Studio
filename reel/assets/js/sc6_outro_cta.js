window.registerScene6 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 55%, #073332 100%);">
    <!-- Subtle Floor Anchor Line -->
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <!-- Manager peeks in from left (full body with legs) -->
    <div id="sc6_mgr" style="position:absolute;left:0;top:635px;width:320px;height:620px;transform:translateX(-280px);">
      ${CartoonLib.characterSVG("manager", "sc6_mgr_svg", true)}
    </div>

    <!-- Aarav Hero Speaking to Camera (full body with legs) -->
    <div id="sc6_aarav" style="position:absolute;left:380px;top:610px;width:320px;height:620px;transform:scale(1.10);">
      ${CartoonLib.characterSVG("aarav", "sc6_aarav_svg", true)}
    </div>

    <!-- 3 Quick Takeaway Badges -->
    <div id="sc6_badges" style="position:absolute;left:76px;right:76px;top:295px;display:flex;flex-direction:column;gap:18px;">
      <div id="b_1" style="background:#FFFFFF;border:5px solid #1A1A1A;border-radius:18px;padding:16px 26px;font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#0F172A;box-shadow:0 8px 0 #1A1A1A;">1. Bill Ki Photo Lo</div>
      <div id="b_2" style="background:#FFFFFF;border:5px solid #1A1A1A;border-radius:18px;padding:16px 26px;font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#0F172A;box-shadow:0 8px 0 #1A1A1A;">2. Service Charge Mana Karo</div>
      <div id="b_3" style="background:#FACC15;border:5px solid #1A1A1A;border-radius:18px;padding:16px 26px;font-family:Poppins,sans-serif;font-weight:900;font-size:30px;color:#1A1A1A;box-shadow:0 8px 0 #1A1A1A;">3. 1915 Pe Report Karo!</div>
    </div>

    <!-- Follow CTA Card (pops at 8.7s) -->
    <div id="sc6_cta" style="position:absolute;left:110px;right:110px;top:350px;background:#FFFFFF;border:6px solid #1A1A1A;border-radius:28px;padding:30px 34px;text-align:center;box-shadow:0 16px 0 #1A1A1A;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;color:#0E5A58;">@SmartGrahak</div>
      <div style="margin-top:16px;display:inline-flex;align-items:center;gap:14px;background:#EF4444;border:4px solid #1A1A1A;border-radius:999px;padding:12px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:32px;color:#FFFFFF;">
        <span>FOLLOW</span><span id="sc6_heart">♥</span>
      </div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const aarav = container.querySelector("#sc6_aarav_svg");
  const mgr = container.querySelector("#sc6_mgr_svg");

  CartoonLib.addTalkAndBlink(tl, aarav, 0.15, 6.57, "v12_aarav_tip");
  CartoonLib.addTalkGestures(tl, aarav, 0.15, 6.5, "explain");
  tl.fromTo("#b_1", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, 1.6);
  tl.fromTo("#b_2", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, 2.9);
  tl.fromTo("#b_3", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, 4.4);

  // Manager peeks in at 6.75s -> asks "Aur tujhe ye sab kaise pata?"
  tl.fromTo("#sc6_badges", { opacity: 1 }, { opacity: 0, duration: 0.25 }, 6.6);
  tl.fromTo("#sc6_mgr", { x: -280 }, { x: 40, duration: 0.4, ease: "back.out(1.4)" }, 6.7);
  CartoonLib.addTalkAndBlink(tl, mgr, 6.87, 1.84, "v13_mgr_ask");
  CartoonLib.addTalkGestures(tl, mgr, 6.87, 1.8, "explain");

  // Aarav answers + CTA pops at 8.85s
  CartoonLib.addTalkAndBlink(tl, aarav, 8.85, 2.64, "v14_aarav_cta");
  CartoonLib.addTalkGestures(tl, aarav, 8.85, 2.5, "explain");
  tl.fromTo("#sc6_cta", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.8)" }, 8.9);
  tl.fromTo("#sc6_heart", { scale: 1 }, { scale: 1.35, duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut" }, 9.4);

  window.__timelines["sc6_outro_cta"] = tl;
};
