// Inattentional Blindness Reel SVG Builders + Audio-Synced & Walking Animation Helpers
window.BlindLib = (function () {
  function courtBgSVG() {
    return `
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gymWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F1F5F9"/>
          <stop offset="100%" stop-color="#CBD5E1"/>
        </linearGradient>
        <linearGradient id="woodFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#gymWall)"/>
      <!-- Gym Wall Panels & Windows -->
      <rect x="60" y="290" width="280" height="150" rx="12" fill="#BAE6FD" stroke="#1E293B" stroke-width="5"/>
      <rect x="400" y="290" width="280" height="150" rx="12" fill="#BAE6FD" stroke="#1E293B" stroke-width="5"/>
      <rect x="740" y="290" width="280" height="150" rx="12" fill="#BAE6FD" stroke="#1E293B" stroke-width="5"/>
      <!-- Wall Mat Wainscoting -->
      <rect y="950" width="1080" height="230" fill="#1E3A8A" stroke="#0F172A" stroke-width="5"/>
      <!-- Wood Court Floor -->
      <rect y="1180" width="1080" height="740" fill="url(#woodFloor)"/>
      <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#0F172A" stroke-width="6"/>
      <line x1="0" y1="1360" x2="1080" y2="1360" stroke="#FFFFFF" stroke-width="6" opacity="0.65"/>
      <ellipse cx="540" cy="1270" rx="260" ry="42" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.65"/>
    </svg>`;
  }

  function basketballSVG(id) {
    return `
    <div id="${id}" style="position:absolute;left:0;top:0;width:86px;height:86px;z-index:35;pointer-events:none;">
      <svg viewBox="0 0 86 86" width="86" height="86">
        <circle cx="43" cy="43" r="38" fill="#F97316" stroke="#1A1A1A" stroke-width="5"/>
        <path d="M43 5 L43 81 M5 43 L81 43 M16 16 Q43 43 16 70 M70 16 Q43 43 70 70" fill="none" stroke="#1A1A1A" stroke-width="3.5"/>
      </svg>
    </div>`;
  }

  function characterSVG(role, idPrefix) {
    const palettes = {
      host:    { shirt: "#2563EB", shade: "#1D4ED8", pants: "#1E293B", skin: "#F5C6A5", hair: "#18181B" },
      p_white: { shirt: "#F8FAFC", shade: "#E2E8F0", pants: "#1E293B", skin: "#EAB38F", hair: "#27272A" },
      p_navy:  { shirt: "#1E3A8A", shade: "#172554", pants: "#0F172A", skin: "#F5C6A5", hair: "#1C1917" },
      p_slate: { shirt: "#64748B", shade: "#475569", pants: "#1E293B", skin: "#D99B78", hair: "#18181B" },
      red_man: { shirt: "#EF4444", shade: "#DC2626", pants: "#111827", skin: "#F5C6A5", hair: "#18181B" },
    };
    const p = palettes[role] || palettes.host;
    return `
    <svg viewBox="0 0 320 620" width="320" height="620" xmlns="http://www.w3.org/2000/svg" id="${idPrefix}" style="overflow:visible;">
      <!-- Full Legs (individually pivotable at hips for walking!) -->
      <g class="leg-l" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <rect x="102" y="395" width="48" height="175" rx="14" fill="${p.pants}"/>
        <path d="M92 565 Q125 556 154 565 L154 590 Q120 594 86 588 Q82 574 92 565 Z" fill="#0F172A"/>
      </g>
      <g class="leg-r" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <rect x="170" y="395" width="48" height="175" rx="14" fill="${p.pants}"/>
        <path d="M166 565 Q195 556 228 565 Q238 574 234 588 Q200 594 166 590 Z" fill="#0F172A"/>
      </g>

      <!-- Torso -->
      <g class="torso" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <path d="M92 246 Q160 232 228 246 L236 404 Q160 416 84 404 Z" fill="${p.shirt}"/>
        <path d="M188 243 L228 246 L236 404 Q208 410 190 409 Z" fill="${p.shade}" stroke="none"/>
      </g>

      <!-- Left Arm: Shoulder (94, 264), Elbow (94, 326) -->
      <g class="arm-l">
        <rect x="76" y="246" width="36" height="86" rx="18" fill="${p.shirt}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="forearm-l">
          <rect x="79" y="314" width="30" height="72" rx="15" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
          <path d="M78 380 Q94 374 108 382 Q112 404 96 410 Q76 408 78 380 Z" fill="${p.skin}" stroke="#1A1A1A" stroke-width="4.5"/>
        </g>
      </g>

      <!-- Right Arm: Shoulder (226, 264), Elbow (226, 326) -->
      <g class="arm-r">
        <rect x="208" y="246" width="36" height="86" rx="18" fill="${p.shade}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="forearm-r">
          <rect x="211" y="314" width="30" height="72" rx="15" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
          <path d="M212 380 Q226 374 242 382 Q244 408 224 410 Q208 404 212 380 Z" fill="${p.skin}" stroke="#1A1A1A" stroke-width="4.5"/>
        </g>
      </g>

      <!-- Head -->
      <g class="head">
        <rect x="142" y="206" width="36" height="42" rx="10" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <circle cx="88" cy="148" r="16" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <circle cx="232" cy="148" r="16" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <rect x="92" y="72" width="136" height="148" rx="64" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <path d="M88 128 Q84 48 162 46 Q234 48 232 128 Q214 96 190 102 Q165 82 142 104 Q112 92 88 128 Z" fill="${p.hair}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="brows" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round">
          <line x1="114" y1="120" x2="144" y2="118"/>
          <line x1="176" y1="118" x2="206" y2="120"/>
        </g>
        <g class="eyes">
          <ellipse cx="130" cy="144" rx="14" ry="17" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="4"/>
          <ellipse cx="190" cy="144" rx="14" ry="17" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="4"/>
          <circle cx="132" cy="145" r="7" fill="#1A1A1A"/>
          <circle cx="192" cy="145" r="7" fill="#1A1A1A"/>
          <circle cx="135" cy="142" r="2.5" fill="#FFFFFF"/>
          <circle cx="195" cy="142" r="2.5" fill="#FFFFFF"/>
        </g>
        <path d="M158 148 Q166 164 155 170" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>
        <g class="mouth">
          <path class="m-0" d="M140 192 Q160 201 180 192" fill="none" stroke="#1A1A1A" stroke-width="4.5" stroke-linecap="round"/>
          <g class="m-1" opacity="0">
            <path d="M140 190 Q160 187 180 190 Q176 202 160 202 Q144 202 140 190 Z" fill="#7F1D1D" stroke="#1A1A1A" stroke-width="3.5"/>
            <path d="M143 190 Q160 188 177 190 L175 194 L145 194 Z" fill="#FFFFFF"/>
          </g>
          <g class="m-2" opacity="0">
            <path d="M138 188 Q160 185 182 188 Q180 208 160 208 Q140 208 138 188 Z" fill="#7F1D1D" stroke="#1A1A1A" stroke-width="4"/>
            <path d="M141 188 Q160 186 179 188 L177 194 L143 194 Z" fill="#FFFFFF"/>
            <ellipse cx="160" cy="204" rx="11" ry="4.5" fill="#F472B6"/>
          </g>
          <g class="m-3" opacity="0">
            <path d="M136 187 Q160 183 184 187 Q183 214 160 214 Q137 214 136 187 Z" fill="#7F1D1D" stroke="#1A1A1A" stroke-width="4"/>
            <path d="M139 187 Q160 184 181 187 L179 194 L141 194 Z" fill="#FFFFFF"/>
            <ellipse cx="160" cy="209" rx="13" ry="5.5" fill="#F472B6"/>
          </g>
        </g>
      </g>
    </svg>`;
  }

  function addTalkAndBlink(tl, scopeEl, startOffset, duration, audioId) {
    const mouths = [".m-0", ".m-1", ".m-2", ".m-3"].map((s) => scopeEl.querySelector(s));
    const head = scopeEl.querySelector(".head");
    const eyes = scopeEl.querySelector(".eyes");
    const lipMap = window.LIP_SYNC || {};
    const entry = audioId && lipMap[audioId];

    if (mouths[0]) {
      if (entry) {
        let prev = -1;
        entry.visemes.forEach((v, i) => {
          if (v === prev) return;
          mouths.forEach((el, idx) => tl.set(el, { opacity: idx === v ? 1 : 0 }, startOffset + i * entry.hop));
          prev = v;
        });
      }
      mouths.forEach((el, idx) => tl.set(el, { opacity: idx === 0 ? 1 : 0 }, startOffset + duration));
    }

    if (head && entry && entry.peaks.length) {
      entry.peaks.forEach((p, i) => {
        const pt = startOffset + p;
        const tilt = i % 2 === 0 ? -3 : 3;
        tl.fromTo(head, { rotation: 0, y: 0 }, { rotation: tilt, y: 3, svgOrigin: "160 225", duration: 0.16, ease: "power2.out", immediateRender: i === 0 }, pt);
        tl.fromTo(head, { rotation: tilt, y: 3 }, { rotation: 0, y: 0, svgOrigin: "160 225", duration: 0.24, ease: "sine.inOut", immediateRender: false }, pt + 0.16);
      });
    }

    if (eyes) {
      let first = true;
      for (let bt = startOffset + 1.0; bt < startOffset + duration - 0.3; bt += 2.6) {
        tl.fromTo(eyes, { scaleY: 1 }, { scaleY: 0.08, svgOrigin: "160 144", duration: 0.07, immediateRender: first }, bt);
        tl.fromTo(eyes, { scaleY: 0.08 }, { scaleY: 1, svgOrigin: "160 144", duration: 0.09, immediateRender: false }, bt + 0.07);
        first = false;
      }
    }
  }

  function addTalkGestures(tl, scopeEl, startOffset, duration) {
    const armL = scopeEl.querySelector(".arm-l");
    const foreL = scopeEl.querySelector(".forearm-l");
    const armR = scopeEl.querySelector(".arm-r");
    const foreR = scopeEl.querySelector(".forearm-r");
    const beats = Math.max(1, Math.floor(duration / 1.4));
    for (let i = 0; i < beats; i++) {
      const t = startOffset + i * 1.4;
      const even = i % 2 === 0;
      tl.fromTo(armR, { rotation: even ? 0 : -26 }, { rotation: even ? -30 : -10, svgOrigin: "226 264", duration: 0.45, ease: "power2.out", immediateRender: i === 0 }, t);
      tl.fromTo(foreR, { rotation: even ? 0 : -52 }, { rotation: even ? -58 : -22, svgOrigin: "226 326", duration: 0.45, ease: "back.out(1.4)", immediateRender: i === 0 }, t);
      tl.fromTo(armL, { rotation: even ? 8 : 22 }, { rotation: even ? 22 : 8, svgOrigin: "94 264", duration: 0.5, ease: "sine.inOut", immediateRender: i === 0 }, t + 0.2);
      tl.fromTo(foreL, { rotation: even ? 16 : 44 }, { rotation: even ? 44 : 16, svgOrigin: "94 326", duration: 0.5, ease: "sine.inOut", immediateRender: i === 0 }, t + 0.2);
    }
    tl.to(armL, { rotation: 0, svgOrigin: "94 264", duration: 0.25 }, startOffset + duration - 0.1);
    tl.to(foreL, { rotation: 0, svgOrigin: "94 326", duration: 0.25 }, startOffset + duration - 0.1);
    tl.to(armR, { rotation: 0, svgOrigin: "226 264", duration: 0.25 }, startOffset + duration - 0.1);
    tl.to(foreR, { rotation: 0, svgOrigin: "226 326", duration: 0.25 }, startOffset + duration - 0.1);
  }

  function addWalkCycle(tl, wrapperEl, svgEl, startOffset, duration, fromX, toX) {
    tl.fromTo(wrapperEl, { x: fromX, opacity: 1 }, { x: toX, opacity: 1, duration, ease: "none" }, startOffset);
    const legL = svgEl.querySelector(".leg-l");
    const legR = svgEl.querySelector(".leg-r");
    const armL = svgEl.querySelector(".arm-l");
    const armR = svgEl.querySelector(".arm-r");
    const stepDur = 0.35;
    const steps = Math.floor(duration / stepDur);
    for (let i = 0; i < steps; i++) {
      const t = startOffset + i * stepDur;
      const a = i % 2 === 0 ? 22 : -22;
      const b = -a;
      tl.fromTo(legL, { rotation: b }, { rotation: a, svgOrigin: "126 395", duration: stepDur, ease: "sine.inOut", immediateRender: i === 0 }, t);
      tl.fromTo(legR, { rotation: a }, { rotation: b, svgOrigin: "194 395", duration: stepDur, ease: "sine.inOut", immediateRender: i === 0 }, t);
      tl.fromTo(armL, { rotation: a }, { rotation: b, svgOrigin: "94 264", duration: stepDur, ease: "sine.inOut", immediateRender: i === 0 }, t);
      tl.fromTo(armR, { rotation: b }, { rotation: a, svgOrigin: "226 264", duration: stepDur, ease: "sine.inOut", immediateRender: i === 0 }, t);
    }
  }

  return { courtBgSVG, basketballSVG, characterSVG, addTalkAndBlink, addTalkGestures, addWalkCycle };
})();
