window.registerBlindSc5 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #157A76 0%, #0E5A58 55%, #073332 100%);">
    <div style="position:absolute;left:0;right:0;top:1255px;height:665px;background:rgba(0,0,0,0.16);border-top:4px solid rgba(255,255,255,0.15);"></div>

    <!-- Kinetic Reveal Card: INATTENTIONAL BLINDNESS -->
    <div id="b5_card" style="position:absolute;left:80px;right:80px;top:300px;background:#FFFFFF;border:6px solid #1A1A1A;border-radius:28px;padding:26px 30px;text-align:center;box-shadow:0 14px 0 #1A1A1A;">
      <div style="font-family:Inter,sans-serif;font-weight:800;font-size:22px;color:#0E5A58;letter-spacing:1.5px;">PSYCHOLOGY PHENOMENON</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:44px;line-height:1.15;color:#1A1A1A;margin-top:8px;">INATTENTIONAL<br/><span style="color:#EF4444;">BLINDNESS</span></div>
      <div id="b5_sub" style="margin-top:16px;background:#FACC15;border:4px solid #1A1A1A;border-radius:16px;padding:12px 18px;font-family:Poppins,sans-serif;font-weight:800;font-size:24px;color:#1A1A1A;opacity:0;">Brain focused = Misses the obvious! 🧠</div>
    </div>

    <!-- Comment Engagement Card (pops at 11.1s) -->
    <div id="b5_cta" style="position:absolute;left:110px;right:110px;top:330px;background:#FACC15;border:6px solid #1A1A1A;border-radius:28px;padding:28px 32px;text-align:center;box-shadow:0 16px 0 #1A1A1A;opacity:0;">
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:42px;color:#1A1A1A;">BE HONEST! 👀</div>
      <div style="margin-top:14px;display:inline-block;background:#0F172A;color:#FFFFFF;border:4px solid #1A1A1A;border-radius:999px;padding:12px 34px;font-family:Poppins,sans-serif;font-weight:900;font-size:28px;">COMMENT: YES or NO 👇</div>
    </div>

    <div id="b5_host" style="position:absolute;left:380px;top:635px;width:320px;height:620px;transform:scale(1.10);">
      ${BlindLib.characterSVG("host", "b5_host_svg")}
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const host = container.querySelector("#b5_host_svg");

  tl.fromTo("#b5_card", { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.2);
  tl.fromTo("#b5_sub", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }, 5.6);

  BlindLib.addTalkAndBlink(tl, host, 0.15, 10.91, "v05_reveal");
  BlindLib.addTalkGestures(tl, host, 0.15, 10.9);

  // Switch to Comment CTA at 11.1s
  tl.fromTo("#b5_card", { opacity: 1 }, { opacity: 0, duration: 0.25, immediateRender: false }, 11.0);
  tl.fromTo("#b5_cta", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 11.2);
  BlindLib.addTalkAndBlink(tl, host, 11.2, 2.79, "v06_cta");
  BlindLib.addTalkGestures(tl, host, 11.2, 2.7);

  window.__timelines["sc5_science_cta"] = tl;
};

