// Shared 2D Cartoon & Infographic SVG Builders + Deterministic GSAP Acting Helpers
window.CartoonLib = (function () {
  function cafeBgSVG(includeCounter = true) {
    return `
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF7E6"/>
          <stop offset="100%" stop-color="#F8E7CA"/>
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#FDE68A" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="glassCase" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E0F7FA" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#B2EBF2" stop-opacity="0.68"/>
        </linearGradient>
      </defs>

      <!-- Wall & Floor -->
      <rect width="1080" height="1920" fill="url(#wallGrad)"/>
      <rect y="1280" width="1080" height="640" fill="#E8D3B3"/>
      <rect y="1268" width="1080" height="16" fill="#C49A6C" stroke="#1A1A1A" stroke-width="4"/>

      <!-- Wall Wainscoting -->
      <g stroke="#E5CEAA" stroke-width="4" fill="none">
        <rect x="40" y="1300" width="220" height="260" rx="8"/>
        <rect x="290" y="1300" width="220" height="260" rx="8"/>
        <rect x="570" y="1300" width="220" height="260" rx="8"/>
        <rect x="820" y="1300" width="220" height="260" rx="8"/>
      </g>

      <!-- Warm Pendant Lamps -->
      <circle cx="290" cy="360" r="240" fill="url(#lampGlow)"/>
      <circle cx="790" cy="360" r="240" fill="url(#lampGlow)"/>
      <g stroke="#1A1A1A" stroke-width="4">
        <line x1="290" y1="0" x2="290" y2="210"/>
        <path d="M220 270 Q290 190 360 270 Z" fill="#F59E0B"/>
        <ellipse cx="290" cy="272" rx="34" ry="12" fill="#FEF08A"/>
        <line x1="790" y1="0" x2="790" y2="210"/>
        <path d="M720 270 Q790 190 860 270 Z" fill="#F59E0B"/>
        <ellipse cx="790" cy="272" rx="34" ry="12" fill="#FEF08A"/>
      </g>

      <!-- Hanging Cafe Menu Board -->
      <g transform="translate(85, 315)">
        <rect width="380" height="250" rx="14" fill="#1E293B" stroke="#854D0E" stroke-width="10"/>
        <rect x="8" y="8" width="364" height="234" rx="8" fill="none" stroke="#1A1A1A" stroke-width="3"/>
        <text x="190" y="54" text-anchor="middle" fill="#FACC15" font-family="Poppins,sans-serif" font-weight="800" font-size="28">SPICE HUB CAFE</text>
        <line x1="36" y1="72" x2="344" y2="72" stroke="#475569" stroke-width="3"/>
        <text x="36" y="112" fill="#F8FAFC" font-family="Inter,sans-serif" font-weight="700" font-size="22">PASTA ALFREDO ........ ₹340</text>
        <text x="36" y="152" fill="#F8FAFC" font-family="Inter,sans-serif" font-weight="700" font-size="22">FARMHOUSE PIZZA .... ₹400</text>
        <text x="36" y="192" fill="#F8FAFC" font-family="Inter,sans-serif" font-weight="700" font-size="22">COLD COFFEE ............ ₹160</text>
        <text x="190" y="226" text-anchor="middle" fill="#94A3B8" font-family="Inter,sans-serif" font-weight="600" font-size="16">*ALL PRICES INCLUSIVE OF TAXES</text>
      </g>

      <!-- Stocked Cafe Back Shelves -->
      <g transform="translate(520, 320)" stroke="#1A1A1A" stroke-width="4">
        <rect x="0" y="120" width="490" height="22" rx="6" fill="#A16207"/>
        <rect x="0" y="260" width="490" height="22" rx="6" fill="#A16207"/>
        <rect x="28" y="34" width="46" height="86" rx="10" fill="#EF4444"/>
        <rect x="88" y="48" width="42" height="72" rx="8" fill="#3B82F6"/>
        <rect x="144" y="28" width="52" height="92" rx="12" fill="#10B981"/>
        <rect x="212" y="42" width="46" height="78" rx="8" fill="#F59E0B"/>
        <circle cx="305" cy="84" r="36" fill="#22C55E"/>
        <rect x="286" y="92" width="38" height="28" rx="6" fill="#B45309"/>
        <rect x="366" y="36" width="44" height="84" rx="10" fill="#8B5CF6"/>
        <rect x="424" y="50" width="44" height="70" rx="8" fill="#EC4899"/>
        <rect x="24" y="182" width="60" height="78" rx="8" fill="#DC2626"/>
        <rect x="98" y="190" width="54" height="70" rx="8" fill="#0EA5E9"/>
        <rect x="170" y="176" width="64" height="84" rx="10" fill="#EAB308"/>
        <rect x="258" y="210" width="44" height="50" rx="6" fill="#FFFFFF"/>
        <rect x="314" y="210" width="44" height="50" rx="6" fill="#FFFFFF"/>
        <rect x="378" y="178" width="84" height="82" rx="10" fill="#14B8A6"/>
      </g>

      ${includeCounter ? cafeCounterGroup() : ""}
    </svg>`;
  }

  function cafeCounterGroup() {
    return `
      <g transform="translate(520, 825)">
        <!-- Glass Pastry Display -->
        <rect x="30" y="-175" width="240" height="175" rx="14" fill="url(#glassCase)" stroke="#1A1A1A" stroke-width="4"/>
        <line x1="34" y1="-90" x2="266" y2="-90" stroke="#1A1A1A" stroke-width="3"/>
        <ellipse cx="90" cy="-104" rx="28" ry="16" fill="#F59E0B" stroke="#1A1A1A" stroke-width="3"/>
        <ellipse cx="165" cy="-104" rx="28" ry="16" fill="#EC4899" stroke="#1A1A1A" stroke-width="3"/>
        <rect x="68" y="-42" width="48" height="36" rx="6" fill="#A16207" stroke="#1A1A1A" stroke-width="3"/>
        <rect x="148" y="-42" width="48" height="36" rx="6" fill="#FACC15" stroke="#1A1A1A" stroke-width="3"/>

        <!-- Espresso Machine -->
        <rect x="295" y="-150" width="185" height="150" rx="14" fill="#475569" stroke="#1A1A1A" stroke-width="4"/>
        <rect x="315" y="-130" width="145" height="48" rx="8" fill="#94A3B8" stroke="#1A1A1A" stroke-width="3"/>
        <circle cx="350" cy="-106" r="10" fill="#EF4444"/>
        <circle cx="425" cy="-106" r="10" fill="#22C55E"/>

        <!-- Main Striped Teal Counter -->
        <rect x="0" y="0" width="520" height="320" rx="12" fill="#1D7874" stroke="#1A1A1A" stroke-width="5"/>
        <rect x="-12" y="-16" width="544" height="34" rx="10" fill="#B87A4B" stroke="#1A1A1A" stroke-width="5"/>
        <g fill="#155E5B">
          <rect x="30" y="34" width="38" height="260" rx="6"/>
          <rect x="108" y="34" width="38" height="260" rx="6"/>
          <rect x="186" y="34" width="38" height="260" rx="6"/>
          <rect x="264" y="34" width="38" height="260" rx="6"/>
          <rect x="342" y="34" width="38" height="260" rx="6"/>
          <rect x="420" y="34" width="38" height="260" rx="6"/>
        </g>

        <!-- Taped Cardboard Sign on Counter -->
        <g id="counter_sign" transform="translate(85, 65)">
          <rect width="310" height="165" rx="10" fill="#FEF3C7" stroke="#1A1A1A" stroke-width="4"/>
          <rect x="120" y="-14" width="70" height="24" rx="4" fill="#E2E8F0" opacity="0.88" stroke="#1A1A1A" stroke-width="2"/>
          <text x="155" y="48" text-anchor="middle" fill="#1A1A1A" font-family="Poppins,sans-serif" font-weight="800" font-size="25">SERVICE CHARGE</text>
          <text x="155" y="96" text-anchor="middle" fill="#DC2626" font-family="Poppins,sans-serif" font-weight="900" font-size="38">20% EXTRA</text>
          <rect x="45" y="114" width="220" height="34" rx="8" fill="#DC2626"/>
          <text x="155" y="138" text-anchor="middle" fill="#FFFFFF" font-family="Poppins,sans-serif" font-weight="800" font-size="20">COMPULSORY!</text>
        </g>
      </g>`;
  }

  function cafeCounterOverlaySVG() {
    return `
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg" style="pointer-events:none;">
      <defs>
        <linearGradient id="glassCase2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E0F7FA" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#B2EBF2" stop-opacity="0.68"/>
        </linearGradient>
      </defs>
      <g transform="translate(520, 825)">
        <rect x="0" y="0" width="520" height="340" rx="12" fill="#1D7874" stroke="#1A1A1A" stroke-width="5"/>
        <rect x="-12" y="-16" width="544" height="34" rx="10" fill="#B87A4B" stroke="#1A1A1A" stroke-width="5"/>
        <g fill="#155E5B">
          <rect x="30" y="34" width="38" height="280" rx="6"/>
          <rect x="108" y="34" width="38" height="280" rx="6"/>
          <rect x="186" y="34" width="38" height="280" rx="6"/>
          <rect x="264" y="34" width="38" height="280" rx="6"/>
          <rect x="342" y="34" width="38" height="280" rx="6"/>
          <rect x="420" y="34" width="38" height="280" rx="6"/>
        </g>
        <g transform="translate(85, 68)">
          <rect width="310" height="165" rx="10" fill="#FEF3C7" stroke="#1A1A1A" stroke-width="4"/>
          <rect x="120" y="-14" width="70" height="24" rx="4" fill="#E2E8F0" opacity="0.88" stroke="#1A1A1A" stroke-width="2"/>
          <text x="155" y="48" text-anchor="middle" fill="#1A1A1A" font-family="Poppins,sans-serif" font-weight="800" font-size="25">SERVICE CHARGE</text>
          <text x="155" y="96" text-anchor="middle" fill="#DC2626" font-family="Poppins,sans-serif" font-weight="900" font-size="38">20% EXTRA</text>
          <rect x="45" y="114" width="220" height="34" rx="8" fill="#DC2626"/>
          <text x="155" y="138" text-anchor="middle" fill="#FFFFFF" font-family="Poppins,sans-serif" font-weight="800" font-size="20">COMPULSORY!</text>
        </g>
      </g>
    </svg>`;
  }

  function characterSVG(role, idPrefix, showLegs = true) {
    const palettes = {
      aarav: {
        shirt: "#2563EB",
        shirtShade: "#1D4ED8",
        hair: "#1E1B18",
        skin: "#F5C6A5",
        skinShade: "#E5AA84",
        pants: "#1E293B",
        pantsShade: "#0F172A",
        shoes: "#111827",
        mustache: false,
      },
      manager: {
        shirt: "#B91C1C",
        shirtShade: "#991B1B",
        hair: "#27272A",
        skin: "#EAB38F",
        skinShade: "#D4966F",
        pants: "#18181B",
        pantsShade: "#09090B",
        shoes: "#27272A",
        mustache: true,
      },
      diner: {
        shirt: "#D97706",
        shirtShade: "#B45309",
        hair: "#292524",
        skin: "#F3C19D",
        skinShade: "#DF9F78",
        pants: "#334155",
        pantsShade: "#1E293B",
        shoes: "#1E293B",
        mustache: false,
      },
    };
    const p = palettes[role] || palettes.aarav;

    const legsMarkup = showLegs ? `
      <!-- Full Legs & Shoes -->
      <g class="legs" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <!-- Left Leg -->
        <rect x="102" y="395" width="48" height="175" rx="14" fill="${p.pants}"/>
        <rect x="130" y="398" width="17" height="170" rx="6" fill="${p.pantsShade}" stroke="none"/>
        <!-- Right Leg -->
        <rect x="170" y="395" width="48" height="175" rx="14" fill="${p.pants}"/>
        <rect x="198" y="398" width="17" height="170" rx="6" fill="${p.pantsShade}" stroke="none"/>
        <!-- Shoes -->
        <path d="M92 565 Q125 556 154 565 L154 590 Q120 594 86 588 Q82 574 92 565 Z" fill="${p.shoes}"/>
        <path d="M166 565 Q195 556 228 565 Q238 574 234 588 Q200 594 166 590 Z" fill="${p.shoes}"/>
        <rect x="90" y="582" width="62" height="8" rx="4" fill="#E2E8F0" stroke="none"/>
        <rect x="168" y="582" width="62" height="8" rx="4" fill="#E2E8F0" stroke="none"/>
      </g>` : "";

    return `
    <svg viewBox="0 0 320 620" width="320" height="620" xmlns="http://www.w3.org/2000/svg" id="${idPrefix}" style="overflow:visible;">
      ${legsMarkup}

      <!-- Torso & Cel-Shaded Shirt -->
      <g class="torso" stroke="#1A1A1A" stroke-width="5" stroke-linejoin="round">
        <path d="M92 246 Q160 232 228 246 L236 404 Q160 416 84 404 Z" fill="${p.shirt}"/>
        <path d="M188 243 L228 246 L236 404 Q208 410 190 409 Z" fill="${p.shirtShade}" stroke="none"/>
        ${role === "manager"
          ? `<polygon points="140,242 180,242 160,290" fill="#FFFFFF"/><polygon points="153,254 167,254 164,325 156,325" fill="#18181B"/>`
          : `<path d="M126 244 Q160 274 194 244" fill="none" stroke="#FFFFFF" stroke-width="5"/>`
        }
      </g>

      <!-- Left Arm: Shoulder center (94, 264), Elbow center (94, 326) -->
      <g class="arm-l">
        <rect x="76" y="246" width="36" height="86" rx="18" fill="${p.shirt}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="forearm-l">
          <rect x="79" y="314" width="30" height="72" rx="15" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
          <path d="M78 380 Q94 374 108 382 Q112 404 96 410 Q76 408 78 380 Z" fill="${p.skin}" stroke="#1A1A1A" stroke-width="4.5"/>
          <path d="M104 382 Q115 386 111 395" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>

      <!-- Right Arm: Shoulder center (226, 264), Elbow center (226, 326) -->
      <g class="arm-r">
        <rect x="208" y="246" width="36" height="86" rx="18" fill="${p.shirtShade}" stroke="#1A1A1A" stroke-width="5"/>
        <g class="forearm-r">
          <rect x="211" y="314" width="30" height="72" rx="15" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
          <path d="M212 380 Q226 374 242 382 Q244 408 224 410 Q208 404 212 380 Z" fill="${p.skin}" stroke="#1A1A1A" stroke-width="4.5"/>
          <path d="M216 382 Q205 386 209 395" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>

      <!-- Head Group -->
      <g class="head" style="transform-origin: 160px 235px;">
        <rect x="142" y="206" width="36" height="42" rx="10" fill="${p.skinShade}" stroke="#1A1A1A" stroke-width="5"/>
        <circle cx="88" cy="148" r="16" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <circle cx="232" cy="148" r="16" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <rect x="92" y="72" width="136" height="148" rx="64" fill="${p.skin}" stroke="#1A1A1A" stroke-width="5"/>
        <path d="M188 85 A62 62 0 0 1 224 148 L224 166 A62 62 0 0 1 180 214 Q208 155 188 85 Z" fill="${p.skinShade}" opacity="0.45"/>

        ${role === "manager"
          ? `<path d="M90 124 Q92 52 160 52 Q228 52 230 124 Q205 90 160 96 Q115 90 90 124 Z" fill="${p.hair}" stroke="#1A1A1A" stroke-width="5"/>`
          : `<path d="M88 128 Q84 48 162 46 Q234 48 232 128 Q214 96 190 102 Q165 82 142 104 Q112 92 88 128 Z" fill="${p.hair}" stroke="#1A1A1A" stroke-width="5"/>`
        }

        <g class="brows" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round">
          <line class="brow-l" x1="114" y1="120" x2="144" y2="118"/>
          <line class="brow-r" x1="176" y1="118" x2="206" y2="120"/>
        </g>

        <g class="eyes" style="transform-origin: 160px 144px;">
          <ellipse cx="130" cy="144" rx="14" ry="17" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="4"/>
          <ellipse cx="190" cy="144" rx="14" ry="17" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="4"/>
          <circle class="pupil-l" cx="133" cy="145" r="7" fill="#1A1A1A"/>
          <circle class="pupil-r" cx="193" cy="145" r="7" fill="#1A1A1A"/>
          <circle cx="135" cy="142" r="2.5" fill="#FFFFFF"/>
          <circle cx="195" cy="142" r="2.5" fill="#FFFFFF"/>
        </g>

        <path d="M158 148 Q166 164 155 170" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>
        ${p.mustache ? `<path d="M132 182 Q160 168 188 182 Q174 190 160 184 Q146 190 132 182 Z" fill="${p.hair}" stroke="#1A1A1A" stroke-width="3"/>` : ""}

        <g class="mouth">
          <!-- 0: Closed smile -->
          <path class="m-0" d="M140 192 Q160 201 180 192" fill="none" stroke="#1A1A1A" stroke-width="4.5" stroke-linecap="round"/>
          <!-- 1: Small parted (teeth) -->
          <g class="m-1" opacity="0">
            <path d="M140 190 Q160 187 180 190 Q176 202 160 202 Q144 202 140 190 Z" fill="#7F1D1D" stroke="#1A1A1A" stroke-width="3.5"/>
            <path d="M143 190 Q160 188 177 190 L175 194 L145 194 Z" fill="#FFFFFF"/>
          </g>
          <!-- 2: Medium open (teeth + tongue) -->
          <g class="m-2" opacity="0">
            <path d="M138 188 Q160 185 182 188 Q180 208 160 208 Q140 208 138 188 Z" fill="#7F1D1D" stroke="#1A1A1A" stroke-width="4"/>
            <path d="M141 188 Q160 186 179 188 L177 194 L143 194 Z" fill="#FFFFFF"/>
            <ellipse cx="160" cy="204" rx="11" ry="4.5" fill="#F472B6"/>
          </g>
          <!-- 3: Wide open (expressive) -->
          <g class="m-3" opacity="0">
            <path d="M136 187 Q160 183 184 187 Q183 214 160 214 Q137 214 136 187 Z" fill="#7F1D1D" stroke="#1A1A1A" stroke-width="4"/>
            <path d="M139 187 Q160 184 181 187 L179 194 L141 194 Z" fill="#FFFFFF"/>
            <ellipse cx="160" cy="209" rx="13" ry="5.5" fill="#F472B6"/>
          </g>
        </g>

        <g class="sweat" opacity="0">
          <path d="M222 96 Q234 114 222 122 Q210 114 222 96 Z" fill="#38BDF8" stroke="#1A1A1A" stroke-width="2.5"/>
          <path d="M98 104 Q108 120 98 126 Q88 120 98 104 Z" fill="#38BDF8" stroke="#1A1A1A" stroke-width="2.5"/>
        </g>
      </g>
    </svg>`;
  }

  function addTalkAndBlink(tl, scopeEl, startOffset, duration, audioIds) {
    const m0 = scopeEl.querySelector(".m-0");
    const m1 = scopeEl.querySelector(".m-1");
    const m2 = scopeEl.querySelector(".m-2");
    const m3 = scopeEl.querySelector(".m-3");
    const head = scopeEl.querySelector(".head");
    const brows = scopeEl.querySelector(".brows");
    const eyes = scopeEl.querySelector(".eyes");
    const pupils = scopeEl.querySelectorAll(".pupil-l, .pupil-r");

    // Build real audio-driven viseme & peak lists if audioIds provided
    let visemeEvents = [];
    let peakTimes = [];
    const lipMap = window.LIP_SYNC || {};
    if (audioIds) {
      const list = Array.isArray(audioIds) ? audioIds : [{ id: audioIds, at: startOffset }];
      list.forEach(({ id, at }) => {
        const entry = lipMap[id];
        if (!entry) return;
        entry.visemes.forEach((v, i) => visemeEvents.push({ t: at + i * entry.hop, v }));
        entry.peaks.forEach((p) => peakTimes.push(at + p));
      });
    }

    if (m0 && m1 && m2 && m3) {
      const mouths = [m0, m1, m2, m3];
      if (visemeEvents.length > 0) {
        let prev = -1;
        visemeEvents.forEach(({ t, v }) => {
          if (v === prev) return;
          mouths.forEach((el, idx) => tl.set(el, { opacity: idx === v ? 1 : 0 }, t));
          prev = v;
        });
      } else {
        const step = 0.09;
        const steps = Math.floor(duration / step);
        const pattern = [1, 2, 3, 2, 1, 0, 2, 3, 1];
        for (let i = 0; i < steps; i++) {
          const v = pattern[i % pattern.length];
          mouths.forEach((el, idx) => tl.set(el, { opacity: idx === v ? 1 : 0 }, startOffset + i * step));
        }
      }
      mouths.forEach((el, idx) => tl.set(el, { opacity: idx === 0 ? 1 : 0 }, startOffset + duration));
    }

    // Natural neck-pivoted head nods & tilts on speech emphasis peaks
    if (head) {
      if (peakTimes.length > 0) {
        peakTimes.forEach((pt, i) => {
          const tilt = i % 2 === 0 ? -3.2 : 3.2;
          tl.fromTo(head, { rotation: 0, y: 0 }, { rotation: tilt, y: 3, svgOrigin: "160 225", duration: 0.16, ease: "power2.out", immediateRender: i === 0 }, pt);
          tl.fromTo(head, { rotation: tilt, y: 3 }, { rotation: 0, y: 0, svgOrigin: "160 225", duration: 0.24, ease: "sine.inOut", immediateRender: false }, pt + 0.16);
          if (brows) {
            tl.fromTo(brows, { y: 0 }, { y: -4, duration: 0.14, ease: "power2.out", immediateRender: i === 0 }, pt);
            tl.fromTo(brows, { y: -4 }, { y: 0, duration: 0.22, ease: "sine.inOut", immediateRender: false }, pt + 0.16);
          }
        });
      } else {
        const bobDur = 0.48;
        const bobs = Math.floor(duration / bobDur);
        for (let i = 0; i < bobs; i++) {
          const t = startOffset + i * bobDur;
          tl.fromTo(
            head,
            { rotation: i % 2 === 0 ? -2.2 : 2.2, y: i % 2 === 0 ? 0 : -3 },
            { rotation: i % 2 === 0 ? 2.2 : -2.2, y: i % 2 === 0 ? -3 : 0, svgOrigin: "160 225", duration: bobDur, ease: "sine.inOut", immediateRender: i === 0 },
            t
          );
        }
        tl.to(head, { rotation: 0, y: 0, svgOrigin: "160 225", duration: 0.15 }, startOffset + duration);
      }
    }

    // Subtle natural eye blinks + occasional pupil glance
    if (eyes) {
      let firstBlink = true;
      for (let bt = startOffset + 1.1; bt < startOffset + duration - 0.3; bt += 2.6) {
        tl.fromTo(eyes, { scaleY: 1 }, { scaleY: 0.08, duration: 0.07, ease: "power1.in", immediateRender: firstBlink }, bt);
        tl.fromTo(eyes, { scaleY: 0.08 }, { scaleY: 1, duration: 0.09, ease: "power1.out", immediateRender: false }, bt + 0.07);
        firstBlink = false;
      }
    }
    if (pupils.length && duration > 2.5) {
      tl.fromTo(pupils, { x: 0 }, { x: 2.5, duration: 0.25, ease: "sine.inOut" }, startOffset + 0.8);
      tl.fromTo(pupils, { x: 2.5 }, { x: 0, duration: 0.25, ease: "sine.inOut", immediateRender: false }, startOffset + 2.0);
    }
  }

  function addIdleBlink(tl, scopeEl, startOffset, duration) {
    const eyes = scopeEl.querySelector(".eyes");
    if (!eyes) return;
    let firstBlink = true;
    for (let bt = startOffset + 0.9; bt < startOffset + duration - 0.3; bt += 2.9) {
      tl.fromTo(eyes, { scaleY: 1 }, { scaleY: 0.08, duration: 0.07, immediateRender: firstBlink }, bt);
      tl.fromTo(eyes, { scaleY: 0.08 }, { scaleY: 1, duration: 0.09, immediateRender: false }, bt + 0.07);
      firstBlink = false;
    }
  }

  // Deterministic expressive 2-segment arm+elbow gestures (zero robotic stick-flailing)
  function addTalkGestures(tl, scopeEl, startOffset, duration, style = "explain") {
    const armL = scopeEl.querySelector(".arm-l");
    const foreL = scopeEl.querySelector(".forearm-l");
    const armR = scopeEl.querySelector(".arm-r");
    const foreR = scopeEl.querySelector(".forearm-r");
    if (!armL || !foreL || !armR || !foreR) return;

    if (style === "panic") {
      // Both arms raised in clean V-shape + forearms waving naturally at the elbows
      tl.fromTo(armL, { rotation: 0 }, { rotation: 128, svgOrigin: "94 264", duration: 0.32, ease: "back.out(1.6)" }, startOffset);
      tl.fromTo(armR, { rotation: 0 }, { rotation: -128, svgOrigin: "226 264", duration: 0.32, ease: "back.out(1.6)" }, startOffset);
      const waves = Math.max(2, Math.floor((duration - 0.5) / 0.35));
      for (let i = 0; i < waves; i++) {
        const t = startOffset + 0.32 + i * 0.35;
        tl.fromTo(foreL, { rotation: i % 2 === 0 ? -20 : 20 }, { rotation: i % 2 === 0 ? 20 : -20, svgOrigin: "94 326", duration: 0.35, ease: "sine.inOut", immediateRender: i === 0 }, t);
        tl.fromTo(foreR, { rotation: i % 2 === 0 ? 20 : -20 }, { rotation: i % 2 === 0 ? -20 : 20, svgOrigin: "226 326", duration: 0.35, ease: "sine.inOut", immediateRender: i === 0 }, t);
      }
      return;
    }

    // Conversational "explain" / "point" beat cycle (exact SVG shoulder & elbow pivots)
    const beats = Math.max(1, Math.floor(duration / 1.4));
    for (let i = 0; i < beats; i++) {
      const t = startOffset + i * 1.4;
      const even = i % 2 === 0;
      tl.fromTo(armR, { rotation: even ? 0 : -28 }, { rotation: even ? -32 : -10, svgOrigin: "226 264", duration: 0.45, ease: "power2.out", immediateRender: i === 0 }, t);
      tl.fromTo(foreR, { rotation: even ? 0 : -55 }, { rotation: even ? -62 : -25, svgOrigin: "226 326", duration: 0.45, ease: "back.out(1.4)", immediateRender: i === 0 }, t);
      tl.fromTo(armL, { rotation: even ? 8 : 24 }, { rotation: even ? 24 : 6, svgOrigin: "94 264", duration: 0.5, ease: "sine.inOut", immediateRender: i === 0 }, t + 0.2);
      tl.fromTo(foreL, { rotation: even ? 18 : 48 }, { rotation: even ? 48 : 15, svgOrigin: "94 326", duration: 0.5, ease: "sine.inOut", immediateRender: i === 0 }, t + 0.2);
    }
    tl.to(armL, { rotation: 0, svgOrigin: "94 264", duration: 0.3, ease: "power2.inOut" }, startOffset + duration - 0.1);
    tl.to(foreL, { rotation: 0, svgOrigin: "94 326", duration: 0.3, ease: "power2.inOut" }, startOffset + duration - 0.1);
    tl.to(armR, { rotation: 0, svgOrigin: "226 264", duration: 0.3, ease: "power2.inOut" }, startOffset + duration - 0.1);
    tl.to(foreR, { rotation: 0, svgOrigin: "226 326", duration: 0.3, ease: "power2.inOut" }, startOffset + duration - 0.1);
  }

  function pipAvatarHTML(id) {
    return `
    <div id="${id}" style="position:absolute;top:145px;right:72px;width:210px;height:210px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#38BDF8,#0284C7);border:8px solid #FFFFFF;box-shadow:0 16px 36px rgba(0,0,0,0.45);overflow:hidden;z-index:40;">
      <div style="position:relative;width:320px;height:620px;transform:translate(-55px,-28px) scale(0.95);">
        ${characterSVG("aarav", id + "_char", false)}
      </div>
    </div>`;
  }

  return { cafeBgSVG, cafeCounterOverlaySVG, characterSVG, addTalkAndBlink, addIdleBlink, addTalkGestures, pipAvatarHTML };
})();
