// 2 AM Horror Reel SVG Builders + Audio-Synced Acting Helpers
window.HorrorLib = (function () {
  function livingRoomSVG() {
    return `
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nightWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B132B"/>
          <stop offset="65%" stop-color="#1C2541"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
        <radialGradient id="lampPool" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FDE68A" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="moonBeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#93C5FD" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Dark Living Room Wall & Wood Floor -->
      <rect width="1080" height="1920" fill="url(#nightWall)"/>
      <rect y="1285" width="1080" height="635" fill="#1E1B18"/>
      <rect y="1272" width="1080" height="16" fill="#3F2E21" stroke="#090D16" stroke-width="4"/>

      <!-- Moonlit Window (Left) -->
      <g transform="translate(80, 320)">
        <rect width="270" height="360" rx="12" fill="#090D16" stroke="#334155" stroke-width="10"/>
        <circle cx="195" cy="85" r="34" fill="#E2E8F0" opacity="0.9"/>
        <line x1="135" y1="0" x2="135" y2="360" stroke="#334155" stroke-width="8"/>
        <line x1="0" y1="180" x2="270" y2="180" stroke="#334155" stroke-width="8"/>
      </g>
      <polygon points="80,680 350,680 560,1270 120,1270" fill="url(#moonBeam)"/>

      <!-- Digital Clock: 02:00 AM -->
      <g transform="translate(410, 330)" data-layout-ignore>
        <rect width="230" height="92" rx="14" fill="#020617" stroke="#334155" stroke-width="5"/>
        <text x="115" y="62" text-anchor="middle" fill="#EF4444" font-family="Poppins,sans-serif" font-weight="900" font-size="42" letter-spacing="3">02:00</text>
      </g>

      <!-- Dark Staircase Leading Upstairs + Closed Bedroom Door (Right) -->
      <g id="stairs_group" transform="translate(650, 360)">
        <!-- Upper Hallway Shadow -->
        <rect x="70" y="0" width="300" height="310" fill="#020617" stroke="#1E293B" stroke-width="5"/>
        <!-- Upstairs Bedroom Door -->
        <g id="bedroom_door" transform="translate(135, 35)">
          <rect width="165" height="260" rx="6" fill="#3F2E21" stroke="#090D16" stroke-width="6"/>
          <rect x="20" y="24" width="125" height="90" rx="4" fill="#291D14" stroke="#090D16" stroke-width="4"/>
          <rect x="20" y="136" width="125" height="95" rx="4" fill="#291D14" stroke="#090D16" stroke-width="4"/>
          <circle cx="142" cy="145" r="9" fill="#FACC15" stroke="#090D16" stroke-width="3"/>
        </g>
        <!-- Steps Descending -->
        <g stroke="#090D16" stroke-width="4">
          <rect x="55" y="305" width="320" height="72" fill="#334155"/>
          <rect x="35" y="377" width="340" height="76" fill="#293548"/>
          <rect x="15" y="453" width="360" height="78" fill="#1E293B"/>
          <rect x="-5" y="531" width="380" height="80" fill="#172030"/>
          <rect x="-25" y="611" width="400" height="82" fill="#0F172A"/>
          <rect x="-45" y="693" width="420" height="84" fill="#0B1120"/>
          <rect x="-65" y="777" width="440" height="135" fill="#090D16"/>
        </g>
      </g>

      <!-- Warm Floor Lamp (Left) -->
      <circle id="lamp_glow" cx="155" cy="790" r="280" fill="url(#lampPool)"/>
      <g stroke="#090D16" stroke-width="5">
        <line x1="155" y1="810" x2="155" y2="1275" stroke="#475569" stroke-width="12"/>
        <ellipse cx="155" cy="1278" rx="52" ry="12" fill="#334155"/>
        <polygon points="105,815 205,815 182,735 128,735" fill="#F59E0B"/>
      </g>

      <!-- Living Room Sofa (Left-Center) -->
      <g transform="translate(80, 1020)" stroke="#090D16" stroke-width="5">
        <rect x="20" y="30" width="380" height="150" rx="22" fill="#334155"/>
        <rect x="0" y="95" width="420" height="105" rx="18" fill="#475569"/>
        <rect x="0" y="65" width="52" height="145" rx="14" fill="#1E293B"/>
        <rect x="368" y="65" width="52" height="145" rx="14" fill="#1E293B"/>
      </g>
    </svg>`;
  }

  function rahulSVG(idPrefix) {
    return `
    <svg viewBox="0 0 320 620" width="320" height="620" xmlns="http://www.w3.org/2000/svg" id="${idPrefix}" style="overflow:visible;">
      <!-- Full Legs & Shoes -->
      <g class="legs" stroke="#0B0F19" stroke-width="5" stroke-linejoin="round">
        <rect x="102" y="395" width="48" height="175" rx="14" fill="#1E293B"/>
        <rect x="130" y="398" width="17" height="170" rx="6" fill="#0F172A" stroke="none"/>
        <rect x="170" y="395" width="48" height="175" rx="14" fill="#1E293B"/>
        <rect x="198" y="398" width="17" height="170" rx="6" fill="#0F172A" stroke="none"/>
        <path d="M92 565 Q125 556 154 565 L154 590 Q120 594 86 588 Q82 574 92 565 Z" fill="#111827"/>
        <path d="M166 565 Q195 556 228 565 Q238 574 234 588 Q200 594 166 590 Z" fill="#111827"/>
      </g>

      <!-- Torso (Dark Teal Hoodie) -->
      <g class="torso" stroke="#0B0F19" stroke-width="5" stroke-linejoin="round">
        <path d="M92 246 Q160 232 228 246 L236 404 Q160 416 84 404 Z" fill="#0F766E"/>
        <path d="M188 243 L228 246 L236 404 Q208 410 190 409 Z" fill="#115E59" stroke="none"/>
        <path d="M126 244 Q160 274 194 244" fill="none" stroke="#99F6E4" stroke-width="4"/>
      </g>

      <!-- Left Arm: Shoulder (94, 264), Elbow (94, 326) -->
      <g class="arm-l">
        <rect x="76" y="246" width="36" height="86" rx="18" fill="#0F766E" stroke="#0B0F19" stroke-width="5"/>
        <g class="forearm-l">
          <rect x="79" y="314" width="30" height="72" rx="15" fill="#E5B293" stroke="#0B0F19" stroke-width="5"/>
          <path d="M78 380 Q94 374 108 382 Q112 404 96 410 Q76 408 78 380 Z" fill="#E5B293" stroke="#0B0F19" stroke-width="4.5"/>
        </g>
      </g>

      <!-- Right Arm + Phone in Hand: Shoulder (226, 264), Elbow (226, 326) -->
      <g class="arm-r">
        <rect x="208" y="246" width="36" height="86" rx="18" fill="#115E59" stroke="#0B0F19" stroke-width="5"/>
        <g class="forearm-r">
          <rect x="211" y="314" width="30" height="72" rx="15" fill="#E5B293" stroke="#0B0F19" stroke-width="5"/>
          <!-- Glowing Smartphone held in right hand -->
          <rect class="hand-phone" x="204" y="366" width="34" height="58" rx="7" fill="#0F172A" stroke="#0B0F19" stroke-width="4"/>
          <rect class="hand-phone-scr" x="209" y="372" width="24" height="44" rx="4" fill="#38BDF8"/>
          <path d="M212 380 Q226 374 242 382 Q244 408 224 410 Q208 404 212 380 Z" fill="#E5B293" stroke="#0B0F19" stroke-width="4.5"/>
        </g>
      </g>

      <!-- Head Group -->
      <g class="head">
        <rect x="142" y="206" width="36" height="42" rx="10" fill="#D49C7B" stroke="#0B0F19" stroke-width="5"/>
        <circle cx="88" cy="148" r="16" fill="#E5B293" stroke="#0B0F19" stroke-width="5"/>
        <circle cx="232" cy="148" r="16" fill="#E5B293" stroke="#0B0F19" stroke-width="5"/>
        <rect x="92" y="72" width="136" height="148" rx="64" fill="#E5B293" stroke="#0B0F19" stroke-width="5"/>
        <path d="M88 128 Q84 48 162 46 Q234 48 232 128 Q214 96 190 102 Q165 82 142 104 Q112 92 88 128 Z" fill="#18181B" stroke="#0B0F19" stroke-width="5"/>

        <g class="brows" stroke="#0B0F19" stroke-width="6" stroke-linecap="round">
          <line class="brow-l" x1="114" y1="118" x2="144" y2="115"/>
          <line class="brow-r" x1="176" y1="115" x2="206" y2="118"/>
        </g>

        <g class="eyes">
          <ellipse cx="130" cy="144" rx="15" ry="18" fill="#FFFFFF" stroke="#0B0F19" stroke-width="4"/>
          <ellipse cx="190" cy="144" rx="15" ry="18" fill="#FFFFFF" stroke="#0B0F19" stroke-width="4"/>
          <circle class="pupil-l" cx="130" cy="145" r="7" fill="#0B0F19"/>
          <circle class="pupil-r" cx="190" cy="145" r="7" fill="#0B0F19"/>
          <circle cx="133" cy="142" r="2.5" fill="#FFFFFF"/>
          <circle cx="193" cy="142" r="2.5" fill="#FFFFFF"/>
        </g>

        <path d="M158 148 Q166 164 155 170" fill="none" stroke="#0B0F19" stroke-width="4" stroke-linecap="round"/>

        <g class="mouth">
          <path class="m-0" d="M142 194 Q160 198 178 194" fill="none" stroke="#0B0F19" stroke-width="4.5" stroke-linecap="round"/>
          <g class="m-1" opacity="0">
            <path d="M140 190 Q160 187 180 190 Q176 202 160 202 Q144 202 140 190 Z" fill="#7F1D1D" stroke="#0B0F19" stroke-width="3.5"/>
            <path d="M143 190 Q160 188 177 190 L175 194 L145 194 Z" fill="#FFFFFF"/>
          </g>
          <g class="m-2" opacity="0">
            <path d="M138 188 Q160 185 182 188 Q180 208 160 208 Q140 208 138 188 Z" fill="#7F1D1D" stroke="#0B0F19" stroke-width="4"/>
            <path d="M141 188 Q160 186 179 188 L177 194 L143 194 Z" fill="#FFFFFF"/>
            <ellipse cx="160" cy="204" rx="11" ry="4.5" fill="#F472B6"/>
          </g>
          <g class="m-3" opacity="0">
            <path d="M136 187 Q160 183 184 187 Q183 214 160 214 Q137 214 136 187 Z" fill="#7F1D1D" stroke="#0B0F19" stroke-width="4"/>
            <path d="M139 187 Q160 184 181 187 L179 194 L141 194 Z" fill="#FFFFFF"/>
            <ellipse cx="160" cy="209" rx="13" ry="5.5" fill="#F472B6"/>
          </g>
        </g>

        <g class="sweat" opacity="0">
          <path d="M222 96 Q234 114 222 122 Q210 114 222 96 Z" fill="#38BDF8" stroke="#0B0F19" stroke-width="2.5"/>
        </g>
      </g>
    </svg>`;
  }

  function addIdleBlink(tl, scopeEl, startOffset, duration) {
    const eyes = scopeEl.querySelector(".eyes");
    if (!eyes) return;
    let first = true;
    for (let bt = startOffset + 0.8; bt < startOffset + duration - 0.3; bt += 2.6) {
      tl.fromTo(eyes, { scaleY: 1 }, { scaleY: 0.08, svgOrigin: "160 144", duration: 0.07, immediateRender: first }, bt);
      tl.fromTo(eyes, { scaleY: 0.08 }, { scaleY: 1, svgOrigin: "160 144", duration: 0.09, immediateRender: false }, bt + 0.07);
      first = false;
    }
  }

  return { livingRoomSVG, rahulSVG, addIdleBlink };
})();
