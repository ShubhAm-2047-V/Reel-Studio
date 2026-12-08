---
name: reel-studio
description: End-to-end pipeline for creating 9:16 vertical animated educational Reels (1080x1920, 30fps) with HyperFrames, GSAP, Edge-TTS Hindi voiceover, silence trimming, 4-viseme lip-sync, and SVG characters.
---

# Reel Studio Pipeline

## 1. Project Structure
Create a dedicated folder per reel (e.g. `reel_wifi/`, `reel_qr/`):
- `index.html`: Root composition (`data-composition-id`, `data-width="1080"`, `data-height="1920"`, `data-start="0"`, `data-duration="<total>"`) with `div.scene-layer` containers, `<audio>` voiceover + SFX elements, and `window.__timelines["<id>"] = master`.
- `assets/js/`:
  - `*_lib.js`: Shared SVG backgrounds (`bedroomSVG()`, `techLabSVG()`), `characterSVG(role, idPrefix)`, `addTalkAndBlink()`, `addTalkGestures()`.
  - `lip_sync_data.js`: Generated 4-viseme (`A`, `E`, `O`, `M`) frame data.
  - `sc1_*.js` .. `sc6_*.js`: Each exports `register*ScX(container)` returning a paused GSAP timeline.
  - `captions_track.js`: English-only captions in `#cap_box` at `top: 1415px` (always below character faces).
- `assets/voice/`: Synthesized `.wav` files (44.1kHz mono) + `manifest.json`.
- `assets/sfx/`: Sound effects (`.mp3`).
- `scripts/gen_*_audio.py`: Edge-TTS synthesis + `ffmpeg` silence trimming.

## 2. Audio & Lip-Sync Rules
1. Synthesize each Hindi dialogue line with `edge-tts` (`hi-IN-MadhurNeural`).
2. Trim leading/trailing silence with `ffmpeg`:
   `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-38dB,areverse,silenceremove=start_periods=1:start_silence=0.03:start_threshold=-38dB,areverse`
3. Keep dialogue gaps tight (`0.08s`–`0.12s`) so there is no dead air.

## 3. Visual & Layout Rules
- Use `<div>` containers for scenes that inject HTML/SVG markup (`<div>` inside `<svg>` does not render in Chrome).
- Position characters above `y = 1100` so they never overlap the `#cap_box` caption bar at `top: 1415px`.
- Keep all props (QR codes, routers, phones) cleanly inside their bounding containers.

## 4. Render & Verify
```powershell
node "C:\Users\SHUBHAM\.agents\skills\hyperframes\scripts\plugin-cli.mjs" render -o "e:\123\export\<name>.mp4" --fps 30 --quality high --json
ffprobe -v error -show_entries format=duration,size:stream=codec_type,width,height,r_frame_rate -of json "e:\123\export\<name>.mp4"
```
