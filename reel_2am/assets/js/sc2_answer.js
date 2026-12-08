window.register2amSc2 = function (container) {
  container.innerHTML = `
  <div id="h2_cam" style="position:absolute;inset:0;transform-origin:520px 850px;">
    ${HorrorLib.livingRoomSVG()}
    <div id="h2_rahul" style="position:absolute;left:360px;top:675px;width:320px;height:620px;transform:scale(1.16);">
      ${HorrorLib.rahulSVG("h2_rahul_svg")}
    </div>

    <!-- Eerie Whisper Waveform Box (pops when phone voice speaks) -->
    <div id="h2_whisper" style="position:absolute;left:150px;right:150px;top:430px;background:rgba(15,23,42,0.92);border:4px solid #38BDF8;border-radius:26px;padding:24px 30px;text-align:center;box-shadow:0 18px 42px rgba(56,189,248,0.28);opacity:0;">
      <div style="font-family:Inter,sans-serif;font-weight:700;font-size:20px;color:#38BDF8;letter-spacing:1.5px;">CALLER (VOICE MATCH: 100%)</div>
      <div style="font-family:Poppins,sans-serif;font-weight:900;font-size:40px;color:#EF4444;margin-top:8px;">"Don't go upstairs."</div>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const rahul = container.querySelector("#h2_rahul_svg");
  const armR = rahul.querySelector(".arm-r");
  const foreR = rahul.querySelector(".forearm-r");
  const pupils = rahul.querySelectorAll(".pupil-l, .pupil-r");
  const head = rahul.querySelector(".head");

  // Raise phone to ear naturally!
  tl.fromTo(armR, { rotation: -22 }, { rotation: -45, svgOrigin: "226 264", duration: 0.45, ease: "power2.out" }, 0.1);
  tl.fromTo(foreR, { rotation: -58 }, { rotation: -102, svgOrigin: "226 326", duration: 0.45, ease: "back.out(1.4)" }, 0.1);
  tl.fromTo("#h2_cam", { scale: 1.0 }, { scale: 1.15, duration: 6.1, ease: "sine.inOut" }, 0);
  HorrorLib.addIdleBlink(tl, rahul, 0.2, 6.0);

  // At 4.4s ("Don't go upstairs."), whisper box pops + eyes dart UP toward stairs!
  tl.fromTo("#h2_whisper", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, 4.4);
  tl.fromTo(pupils, { y: 0, x: 0 }, { y: -5, x: 4, duration: 0.25, ease: "power2.out" }, 4.5);
  tl.fromTo(head, { rotation: 0 }, { rotation: -4, svgOrigin: "160 225", duration: 0.35, ease: "power2.out" }, 4.5);

  window.__timelines["sc2_answer"] = tl;
};

