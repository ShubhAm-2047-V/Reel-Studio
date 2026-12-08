// Doorway Effect: Subtle Illustrated 2-Room House + Walking & Camera Zoom Helpers
window.DoorwayLib = (function () {
  function twoRoomHouseSVG() {
    return `
    <svg viewBox="0 0 1800 1920" width="1800" height="1920" xmlns="http://www.w3.org/2000/svg">
      <!-- Room 1: Warm Living Room (Left: x=0..860) -->
      <rect x="0" y="0" width="860" height="1920" fill="#FDF4E7"/>
      <rect x="0" y="1250" width="860" height="670" fill="#E6CCB2"/>
      <rect x="0" y="1238" width="860" height="16" fill="#B08968" stroke="#1A1A1A" stroke-width="4"/>
      <!-- Living Room Sofa & Lamp -->
      <g transform="translate(110, 980)" stroke="#1A1A1A" stroke-width="5">
        <rect x="20" y="30" width="340" height="145" rx="22" fill="#3B82F6"/>
        <rect x="0" y="95" width="380" height="100" rx="18" fill="#2563EB"/>
      </g>
      <g stroke="#1A1A1A" stroke-width="5">
        <line x1="610" y1="780" x2="610" y2="1238" stroke="#78350F" stroke-width="12"/>
        <polygon points="560,790 660,790 638,710 582,710" fill="#FACC15"/>
      </g>

      <!-- Room 2: Clean Kitchen / Study (Right: x=940..1800) -->
      <rect x="940" y="0" width="860" height="1920" fill="#EEF6F7"/>
      <rect x="940" y="1250" width="860" height="670" fill="#CBD5E1"/>
      <rect x="940" y="1238" width="860" height="16" fill="#64748B" stroke="#1A1A1A" stroke-width="4"/>
      <!-- Kitchen Fridge & Window -->
      <rect x="1420" y="660" width="220" height="578" rx="18" fill="#E2E8F0" stroke="#1A1A1A" stroke-width="5"/>
      <line x1="1420" y1="880" x2="1640" y2="880" stroke="#1A1A1A" stroke-width="5"/>
      <rect x="1080" y="420" width="240" height="220" rx="12" fill="#BAE6FD" stroke="#1A1A1A" stroke-width="5"/>

      <!-- Dividing Wall & Open Wooden Doorway (x=820..980) -->
      <rect x="850" y="0" width="100" height="580" fill="#D6C7B2" stroke="#1A1A1A" stroke-width="5"/>
      <rect x="835" y="560" width="130" height="685" fill="#78350F" stroke="#1A1A1A" stroke-width="6"/>
      <rect x="855" y="585" width="90" height="655" fill="#1E293B" opacity="0.22"/>
    </svg>`;
  }

  function subtleStudioHTML() {
    return `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, #134E4A 0%, #0F3D3E 55%, #092428 100%);"></div>`;
  }

  function characterSVG(role, idPrefix) {
    const palettes = {
      c1: { shirt: "#2563EB", shade: "#1D4ED8", pants: "#1E293B", skin: "#F5C6A5", hair: "#18181B" },
      c2: { shirt: "#D97706", shade: "#B45309", pants: "#334155", skin: "#EAB38F", hair: "#27272A" },
    };
    const p = palettes[role] || palettes.c1;
    return `
    <svg viewBox="0 0 320 620" width="320" height="620" xmlns="http://www.w3.org/2000/svg" id="${idPrefix}" style="overflow:visible;">
      <g class="leg-l" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <rect x="102" y="395" width="48" height="175" rx="14" fill="${p.pants}"/>
        <path d="M92 565 Q125 556 154 565 L154 590 Q120 594 86 588 Q82 574 92 565 Z" fill="#0F172A"/>
      </g>
      <g class="leg-r" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <rect x="170" y="395" width="48" height="175" rx="14" fill="${p.pants}"/>
        <path d="M166 565 Q195 556 228 565 Q238 574 234 588 Q200 594 166 590 Z" fill="#0F172A"/>
      </g>
      <g class="torso" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <path d="M92 246 Q160 232 228 246 L236 404 Q160 416 84 404 Z" fill="${p.shirt}"/>
        <path d="M188 243 L228 246 L236 404 Q208 410 190 409 Z" fill="${p.shade}" stroke="none"/>
      </g>
      <g class="arm-l">
        <rect x="76" y="246" width="36" height="86" rx="18" fill="${p.shirt}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="forearm-l">
          <rect x="79" y="314" width="30" height="72" rx="15" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
          <path d="M78 380 Q94 374 108 382 Q112 404 96 410 Q76 408 78 380 Z" fill="${p.skin}" stroke="#1A1A1A" stroke-width="4.5"/>
        </g>
      </g>
      <g class="arm-r">
        <rect x="208" y="246" width="36" height="86" rx="18" fill="${p.shade}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="forearm-r">
          <rect x="211" y="314" width="30" height="72" rx="15" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
          <path d="M212 380 Q226 374 242 382 Q244 408 224 410 Q208 404 212 380 Z" fill="${p.skin}" stroke="#1A1A1A" stroke-width="4.5"/>
        </g>
      </g>
      <g class="head">
        <rect x="142" y="206" width="36" height="42" rx="10" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <circle cx="88" cy="148" r="16" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <circle cx="232" cy="148" r="16" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <rect x="92" y="72" width="136" height="148" rx="64" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <path d="M88 128 Q84 48 162 46 Q234 48 232 128 Q214 96 190 102 Q165 82 142 104 Q112 92 88 128 Z" fill="${p.hair}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="brows" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round">
          <line x1="114" y1="120" x2="144" y2="118"/><line x1="176" y1="118" x2="206" y2="120"/>
        </g>
        <g class="eyes">
          <ellipse cx="130" cy="144" rx="14" ry="17" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="4"/>
          <ellipse cx="190" cy="144" rx="14" ry="17" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="4"/>
          <circle cx="132" cy="145" r="7" fill="#1A1A1A"/><circle cx="192" cy="145" r="7" fill="#1A1A1A"/>
          <circle cx="135" cy="142" r="2.5" fill="#FFFFFF"/><circle cx="195" cy="142" r="2.5" fill="#FFFFFF"/>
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

    if (mouths[0] && entry) {
      let prev = -1;
      entry.visemes.forEach((v, i) => {
        if (v === prev) return;
        mouths.forEach((el, idx) => tl.set(el, { opacity: idx === v ? 1 : 0 }, startOffset + i * entry.hop));
        prev = v;
      });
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
    tl.fromTo(wrapperEl, { x: fromX }, { x: toX, duration, ease: "none" }, startOffset);
    const legL = svgEl.querySelector(".leg-l");
    const legR = svgEl.querySelector(".leg-r");
    const armL = svgEl.querySelector(".arm-l");
    const armR = svgEl.querySelector(".arm-r");
    const stepDur = 0.32;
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
    tl.to([legL, legR, armL, armR], { rotation: 0, duration: 0.2 }, startOffset + duration);
  }

  return { twoRoomHouseSVG, subtleStudioHTML, characterSVG, addTalkAndBlink, addTalkGestures, addWalkCycle };
})();
