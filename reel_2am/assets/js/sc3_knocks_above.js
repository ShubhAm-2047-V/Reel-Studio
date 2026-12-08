window.register2amSc3 = function (container) {
  container.innerHTML = `
  <div id="h3_cam" style="position:absolute;inset:0;transform-origin:540px 850px;">
    ${HorrorLib.livingRoomSVG()}
    <div id="h3_rahul" style="position:absolute;left:330px;top:680px;width:320px;height:620px;transform:scale(1.06);">
      ${HorrorLib.rahulSVG("h3_rahul_svg")}
    </div>

    <!-- 3 Upstairs Knock Shockwave Rings -->
    <div id="h3_k1" style="position:absolute;left:715px;top:375px;width:240px;height:240px;border-radius:50%;border:10px solid #EF4444;opacity:0;pointer-events:none;"></div>
    <div id="h3_k2" style="position:absolute;left:715px;top:375px;width:240px;height:240px;border-radius:50%;border:10px solid #FACC15;opacity:0;pointer-events:none;"></div>
    <div id="h3_k3" style="position:absolute;left:715px;top:375px;width:240px;height:240px;border-radius:50%;border:10px solid #EF4444;opacity:0;pointer-events:none;"></div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const cam = container.querySelector("#h3_cam");
  const rahul = container.querySelector("#h3_rahul_svg");
  const armR = rahul.querySelector(".arm-r");
  const foreR = rahul.querySelector(".forearm-r");
  const m2 = rahul.querySelector(".m-2");
  const m0 = rahul.querySelector(".m-0");
  const sweat = rahul.querySelector(".sweat");
  const pupils = rahul.querySelectorAll(".pupil-l, .pupil-r");

  // Keep phone at ear
  tl.set(armR, { rotation: -45, svgOrigin: "226 264" }, 0);
  tl.set(foreR, { rotation: -102, svgOrigin: "226 326" }, 0);

  // Nervous laugh (0.2s - 1.7s)
  tl.set(m0, { opacity: 0 }, 0.2);
  tl.set(m2, { opacity: 1 }, 0.2);
  tl.fromTo(rahul.querySelector(".head"), { y: 0 }, { y: -5, svgOrigin: "160 225", duration: 0.16, yoyo: true, repeat: 5 }, 0.25);
  tl.set(m2, { opacity: 0 }, 1.6);
  tl.set(m0, { opacity: 1 }, 1.6);

  // 3 Loud Knocks from upstairs at 2.40s, 2.80s, 3.20s!
  ["#h3_k1", "#h3_k2", "#h3_k3"].forEach((id, idx) => {
    const t = 2.40 + idx * 0.40;
    tl.fromTo(id, { scale: 0.3, opacity: 1 }, { scale: 2.0, opacity: 0, duration: 0.55, ease: "power2.out" }, t);
    tl.fromTo(cam, { y: 0 }, { y: 8, duration: 0.08, yoyo: true, repeat: 1, immediateRender: idx === 0 }, t);
  });

  // Freeze in shock + sweat + pupils dart up!
  tl.fromTo(sweat, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 2.6);
  tl.fromTo(pupils, { x: 0, y: 0 }, { x: 5, y: -5, duration: 0.2 }, 2.45);
  HorrorLib.addIdleBlink(tl, rahul, 0.2, 6.5);

  window.__timelines["sc3_knocks_above"] = tl;
};

