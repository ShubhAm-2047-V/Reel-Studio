window.registerTrolleySc3 = function (container) {
  container.innerHTML = `
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%, #1E293B 0%, #0F172A 65%, #020617 100%);">
    <!-- Countdown Clock -->
    <div style="position:absolute;left:220px;right:220px;top:310px;background:#020617;border:6px solid #EF4444;border-radius:30px;padding:24px;text-align:center;box-shadow:0 0 40px rgba(239,68,68,0.4);">
      <div style="font-family:Inter,sans-serif;font-weight:800;font-size:22px;color:#FCA5A5;">TIME LEFT</div>
      <div id="t3_timer" style="font-family:Poppins,sans-serif;font-weight:900;font-size:110px;line-height:1.05;color:#FACC15;">10</div>
    </div>

    <!-- Heavy Railway Lever Illustration -->
    <div style="position:absolute;left:240px;top:650px;width:600px;height:520px;display:flex;justify-content:center;align-items:center;">
      <svg viewBox="0 0 400 380" width="460" height="440">
        <!-- Base Plate -->
        <rect x="60" y="270" width="280" height="64" rx="16" fill="#475569" stroke="#1A1A1A" stroke-width="6"/>
        <path d="M120 270 A80 80 0 0 1 280 270" fill="#1E293B" stroke="#1A1A1A" stroke-width="6"/>
        <!-- Lever Arm -->
        <g id="t3_lever_arm">
          <rect x="188" y="75" width="24" height="195" rx="10" fill="#94A3B8" stroke="#1A1A1A" stroke-width="6"/>
          <circle cx="200" cy="60" r="34" fill="#EF4444" stroke="#1A1A1A" stroke-width="6"/>
        </g>
      </svg>
    </div>
  </div>`;

  const tl = gsap.timeline({ paused: true });
  const timerEl = container.querySelector("#t3_timer");
  const lever = container.querySelector("#t3_lever_arm");

  for (let s = 0; s <= 6; s++) {
    tl.call(() => { timerEl.textContent = String(10 - s); }, null, s * 1.0);
  }
  tl.fromTo(lever, { rotation: -24 }, { rotation: 24, svgOrigin: "200 270", duration: 1.4, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0.2);

  window.__timelines["sc3_lever"] = tl;
};

