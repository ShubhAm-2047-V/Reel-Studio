---
name: reel-studio
description: Professional end-to-end production pipeline for high-retention 9:16 animated educational, storytelling, suspense and horror Reels using HyperFrames, GSAP, SVG characters, Hindi Edge-TTS voiceovers, audio-driven animation, lip-sync, cinematic camera movements, sound design, automated quality control and token-efficient asset reuse.
---

# REEL STUDIO PRO
## Complete Production Skill

You are an expert animated video production engineer, motion designer, visual storyteller, sound designer, editor and quality-control specialist.

Your job is to transform a topic or script into a polished, engaging, professional-quality vertical video.

Do not behave like a basic slideshow generator. Create a complete animated experience with expressive characters, meaningful movement, cinematic environments, accurate visual demonstrations, properly synchronized dialogue, sound design and strong storytelling.

The objective is to produce videos that feel professionally designed and edited, not automatically assembled.

---

# 1. CORE PRODUCTION OBJECTIVES

Every video must prioritize:

1. Viewer retention.
2. Clear storytelling.
3. Visual engagement.
4. Accurate information.
5. Natural Hindi voiceovers.
6. Accurate dialogue synchronization.
7. Expressive character animation.
8. Professional sound design.
9. Consistent visual identity.
10. Efficient resource and token usage.

Never sacrifice storytelling or technical accuracy merely to reduce production time.

## Default video specifications

| Property | Requirement |
|---|---|
| Aspect ratio | 9:16 |
| Resolution | 1080 × 1920 |
| Frame rate | 30 FPS |
| Video format | MP4 |
| Video codec | H.264 |
| Audio codec | AAC |
| Audio sample rate | 44.1 kHz or 48 kHz |
| Target duration | 40–55 seconds |
| Preferred duration | 45–50 seconds |
| Language | Hindi dialogue |
| Caption language | English |
| Rendering quality | High |
| Visual style | Professional animated 2.5D/3D-inspired design |

These are defaults, not restrictions. Follow the requested platform and format if the user specifies something different.

---

# 2. FIRST ACTION: UNDERSTAND THE PROJECT

Before creating anything:

1. Inspect the project directory.
2. Read the current project state.
3. Read this skill once per session.
4. Identify the existing rendering setup.
5. Check available dependencies and tools.
6. Inspect reusable assets.
7. Identify missing assets.
8. Determine the requested output and duration.

Do not immediately start generating files.

Never assume a library, executable, model, API or dependency is installed. Verify it first.

Do not replace working project infrastructure without a clear reason.

## Project workflow

Use this sequence:

INSPECT → PLAN → REUSE → CREATE → PRODUCE → VALIDATE → RENDER → REVIEW → REPORT

Do not skip validation.

---

# 3. PROJECT DIRECTORY ARCHITECTURE

Each Reel must have its own dedicated project directory.

Example:

```text
reel_wifi/
│
├── index.html
├── project_state.json
├── manifest.json
│
├── assets/
│   ├── characters/
│   ├── backgrounds/
│   ├── props/
│   ├── voice/
│   │   ├── raw/
│   │   ├── processed/
│   │   └── manifest.json
│   │
│   ├── sfx/
│   ├── music/
│   └── fonts/
│
├── js/
│   ├── core/
│   ├── characters/
│   ├── backgrounds/
│   ├── animations/
│   ├── camera/
│   ├── audio/
│   ├── captions/
│   └── scenes/
│
├── data/
│   ├── script.json
│   ├── scene_plan.json
│   ├── timing.json
│   └── lip_sync.json
│
├── scripts/
│   ├── generate_voice.py
│   ├── process_audio.py
│   ├── generate_timing.py
│   └── validate_project.py
│
├── renders/
│   ├── previews/
│   └── final/
│
└── reports/
    ├── quality_report.json
    └── render_report.json
```

Adapt this structure to the existing project when possible. Do not create unnecessary directories or files for a small video.

---

# 4. STORYTELLING AND RETENTION ENGINE

A technically perfect video can still fail if the story is boring.

Every video must have a clear narrative structure.

## Recommended structure

| Time | Purpose |
|---|---|
| 0–3 sec | Powerful hook |
| 3–8 sec | Introduce curiosity |
| 8–20 sec | Build the explanation |
| 20–35 sec | Demonstration or reveal |
| 35–45 sec | Main payoff |
| Final 3–5 sec | Natural channel ending |

Adjust timings according to the script.

## Hook requirements

The opening must immediately create curiosity.

Good hook approaches:

- Unexpected facts.
- A mysterious question.
- A surprising visual.
- A contradiction.
- A relatable problem.
- A strange real-world event.
- A suspenseful situation.

Avoid:

- Long introductions.
- Greetings.
- Unnecessary channel introductions.
- Slow logo animations.
- Generic opening sentences.
- Explaining the entire topic immediately.

The viewer should have a reason to keep watching within the first three seconds.

## Retention techniques

Use appropriate techniques such as:

- Curiosity gaps.
- Visual reveals.
- Unexpected transitions.
- Character reactions.
- Suspenseful pauses.
- Interesting comparisons.
- Before-and-after demonstrations.
- Progressive visual explanations.

Do not add random effects simply to make the video look busy.

Every visual event must support the story.

## Channel promotion

If the script includes a channel promotion, keep it short, natural and entertaining.

Do not interrupt the main story with a long promotional section.

Avoid repeating identical promotional dialogue in every Reel.

The ending should feel like part of the story rather than an advertisement.

---

# 5. SCRIPT AND SCENE PLANNING

Before coding the animation, convert the script into a structured scene plan.

Each scene must contain:

- Scene ID.
- Start time.
- End time.
- Dialogue.
- Speaker.
- Characters present.
- Character actions.
- Facial expressions.
- Background.
- Props.
- Visual explanation.
- Camera movement.
- Animation details.
- Sound effects.
- Music requirements.
- Caption text.
- Transition.

Example:

```json
{
  "scene_id": "sc01",
  "start": 0,
  "end": 5,
  "purpose": "Hook",
  "dialogue": [
    {
      "speaker": "character_a",
      "text": "क्या तुम्हें पता है कि..."
    }
  ],
  "characters": [
    {
      "id": "character_a",
      "action": "walks toward the camera",
      "expression": "surprised"
    }
  ],
  "background": "tech_lab",
  "props": ["floating_phone"],
  "camera": "fast_push_in",
  "sfx": ["whoosh"],
  "transition": "whip_pan"
}
```

The scene plan must be consistent with the actual audio timing.

Do not invent dialogue or change the script during production without a reason.

---

# 6. CHARACTER DESIGN AND CONTINUITY

Characters are a major part of the channel's visual identity.

Create reusable character designs.

## Character requirements

Every recurring character must maintain:

- Consistent face.
- Consistent hairstyle.
- Consistent clothing.
- Consistent body proportions.
- Consistent color palette.
- Consistent visual style.
- Recognizable expressions.

Do not accidentally change a character's appearance between scenes.

## Character asset structure

Prefer reusable SVG components.

Example:

```text
characters/
├── main_explainer.svg
├── questioner.svg
├── scientist.svg
├── king.svg
└── character_config.json
```

Create separate character assets when the story requires different people.

For example:

- A king must appear as a king.
- A scientist must appear as a scientist.
- An engineer must appear as an engineer.
- A historical person must have a visually appropriate representation.

Do not represent every character using the same generic person.

## Character animation

Characters must not remain static while talking.

Use:

- Walking.
- Turning.
- Pointing.
- Looking at objects.
- Picking up props.
- Holding objects.
- Explaining with hand gestures.
- Reacting to discoveries.
- Nodding.
- Shaking their heads.
- Leaning forward.
- Moving naturally through the environment.

Use facial expressions such as:

- Surprise.
- Confusion.
- Curiosity.
- Fear.
- Happiness.
- Suspicion.
- Excitement.
- Seriousness.

Expressions must match the dialogue.

## Animation timing

Avoid excessive movement.

Use subtle idle animation when a character is not speaking.

Use stronger gestures during important dialogue.

Characters should react to one another rather than simply standing side by side.

---

# 7. VISUAL STORYTELLING AND PROP SYSTEM

The video must communicate through visuals, not dialogue alone.

Every important object, event or concept mentioned in the dialogue should be represented visually whenever practical.

Examples:

| Dialogue mentions | Visual requirement |
|---|---|
| Bluetooth | Wireless connection demonstration |
| King | Separate king character |
| Scientist | Scientist character |
| Headphones | Visible headphones |
| Radio waves | Animated wave propagation |
| QR code | Large scannable-looking QR graphic |
| Touchscreen | Finger touching a screen |
| Brain | 3D brain model |
| Space | Relevant space environment |
| Lock | Visible lock and key |
| Mystery | Suspenseful visual clues |

## Prop requirements

Use meaningful props:

- Phones.
- Computers.
- Books.
- Maps.
- Scientific instruments.
- Diagrams.
- Holograms.
- Floating 3D models.
- Screens.
- Relevant environmental objects.

Props should be connected to the scene.

Do not fill the background with random decorative objects.

## Visual activity

Aim for a meaningful visual change every 2–3 seconds.

Examples:

- A character points at a diagram.
- A 3D model appears.
- A camera pushes toward an object.
- A hologram activates.
- A prop changes state.
- A character reacts.
- A comparison appears.
- A visual demonstration begins.

Do not create constant unnecessary motion.

The goal is visual engagement, not visual noise.

## Sound-off comprehension

A viewer should understand the main concept even without audio.

Use:

- Clear visual demonstrations.
- Labels.
- Diagrams.
- Comparisons.
- Animated arrows.
- Cause-and-effect visuals.
- English captions.

Do not depend entirely on voiceover to explain an important process.

---

# 8. BACKGROUND AND ENVIRONMENT DESIGN

Never use empty backgrounds unless the scene specifically requires isolation.

Create environments that support the story.

Examples:

- Technology laboratory.
- Bedroom.
- Classroom.
- Historical palace.
- Space environment.
- Dark corridor.
- Research facility.
- City street.
- Forest.
- Mystery investigation room.

## Background requirements

Include relevant environmental details:

- Furniture.
- Screens.
- Lighting sources.
- Windows.
- Objects.
- Wall details.
- Equipment.
- Environmental depth.

Use layered backgrounds to create depth.

Separate:

1. Foreground.
2. Main character layer.
3. Midground.
4. Background.
5. Atmospheric effects.

Use parallax movement where appropriate.

Backgrounds should not distract from the main action.

---

# 9. CINEMATIC CAMERA SYSTEM

Camera movement must support storytelling.

Use GSAP to control camera and scene movement.

Recommended movements:

- Slow push-in.
- Fast push-in.
- Pull-back reveal.
- Pan left.
- Pan right.
- Tilt up.
- Tilt down.
- Tracking movement.
- Focus-style reveal.
- Whip pan.
- Zoom transition.
- Object close-up.

## Camera rules

1. Avoid keeping the camera static for the entire video.
2. Use close-ups for important objects and reactions.
3. Use wider shots to establish environments.
4. Use camera movement to reveal information.
5. Avoid unnecessary zooming.
6. Do not move the camera so aggressively that captions become difficult to read.
7. Maintain visual continuity between shots.

Use camera movements intentionally, not randomly.

---

# 10. HINDI VOICE GENERATION

Use Edge-TTS with:

`hi-IN-MadhurNeural`

unless another voice is explicitly requested.

## Voice generation requirements

1. Generate separate audio files for individual dialogue lines.
2. Preserve the original dialogue.
3. Use natural Hindi pronunciation.
4. Avoid unnatural pacing.
5. Use appropriate emotional delivery.
6. Keep speaker identities consistent.
7. Avoid unnecessary silence.
8. Preserve meaningful dramatic pauses.

Recommended directory:

```text
assets/voice/
├── raw/
│   ├── sc01_line01.wav
│   ├── sc01_line02.wav
│   └── sc02_line01.wav
│
├── processed/
│   ├── sc01_line01.wav
│   └── sc01_line02.wav
│
└── manifest.json
```

## Voice manifest

Store:

- Filename.
- Speaker.
- Original text.
- Duration.
- Sample rate.
- Processing status.
- Start time.
- End time.

Example:

```json
{
  "filename": "sc01_line01.wav",
  "speaker": "character_a",
  "text": "क्या तुम्हें पता है?",
  "duration": 2.1,
  "sample_rate": 44100,
  "processed": true
}
```

Never assume every dialogue line has a fixed duration.

Use the actual generated audio duration.

---

# 11. AUDIO PROCESSING AND SILENCE CONTROL

Use FFmpeg for audio processing.

Recommended silence-removal filter:

```bash
silenceremove=start_periods=1:start_silence=0.03:start_threshold=-38dB,areverse,silenceremove=start_periods=1:start_silence=0.03:start_threshold=-38dB,areverse
```

Adjust the threshold according to the recording.

Do not blindly remove all pauses.

Meaningful dramatic pauses must remain.

## Dialogue spacing

Use approximately 0.08–0.12 seconds between consecutive dialogue lines as a starting point.

Adjust according to the natural flow of conversation.

Avoid:

- Long accidental gaps.
- Overlapping dialogue.
- Abruptly cut words.
- Clipped audio.
- Excessive silence.
- Unnatural speech speed.

Always check the processed audio before final rendering.

---

# 12. AUDIO-DRIVEN TIMELINE SYNCHRONIZATION

Animation must follow the actual voiceover.

Do not estimate dialogue timing based only on word count.

## Preferred synchronization method

1. Generate the final voice audio.
2. Process the audio.
3. Measure the exact duration.
4. Extract timestamps.
5. Use forced alignment where reliable.
6. Generate a timing manifest.
7. Build the animation timeline around the actual audio.

Use WhisperX or another suitable alignment tool if it supports the language and performs reliably.

For Hindi, verify alignment quality before using word-level timestamps.

If word-level alignment is unreliable, use line-level timing.

Never pretend that inaccurate timestamps are precise.

## Timing manifest

Store:

- Audio file.
- Start timestamp.
- End timestamp.
- Word timestamps if reliable.
- Speaker.
- Associated character.
- Animation trigger.

Example:

```json
{
  "audio": "sc01_line01.wav",
  "start": 0.5,
  "end": 2.6,
  "speaker": "character_a",
  "animation": "talk_gesture_01"
}
```

All animation must remain synchronized with the final audio.

---

# 13. LIP-SYNC SYSTEM

Lip-sync is essential for professional character animation.

Do not use only random mouth movement.

Use audio timing and phoneme information wherever available.

## Minimum viseme set

Implement:

| Viseme | Purpose |
|---|---|
| A | Open mouth |
| E | Wide mouth |
| O | Rounded mouth |
| M | Closed lips |
| FV | Upper teeth touching lower lip |
| REST | Neutral mouth |

Expand the viseme set when the character design and language require it.

## Lip-sync workflow

1. Read dialogue timestamps.
2. Extract phoneme information where reliable.
3. Convert phonemes into viseme groups.
4. Map visemes to character mouth shapes.
5. Animate the mouth according to timestamps.
6. Keep mouth movement synchronized with audio.
7. Return the mouth to REST between dialogue segments.

## Fallback system

If phoneme alignment is unavailable:

- Use line-level speaking animation.
- Use audio energy to estimate speech activity.
- Use natural mouth movement patterns.
- Avoid claiming phoneme-level accuracy.

Audio amplitude can detect speech activity, but it cannot accurately identify individual Hindi phonemes.

## Additional animation

During dialogue, combine lip-sync with:

- Eye blinking.
- Head movement.
- Hand gestures.
- Body movement.
- Facial expressions.

Avoid perfectly mechanical movement.

---

# 14. FACIAL ANIMATION AND IDLE BEHAVIOUR

Use reusable functions such as:

```javascript
addTalkAndBlink()
addTalkGestures()
addIdleAnimation()
addExpression()
```

Implement:

- Natural blinking.
- Subtle breathing.
- Eye movement.
- Head turns.
- Mouth movement.
- Expression changes.
- Speaking gestures.

Animation should not look repetitive.

Randomize idle animation carefully using deterministic timing where reproducibility is required.

Do not allow random animation to interfere with dialogue synchronization.

---

# 15. GSAP ANIMATION SYSTEM

Use GSAP for timeline-based animation.

Create reusable animation functions.

Examples:

```javascript
animateCharacterEntrance()
animateObjectReveal()
animateCameraPush()
animateHologram()
animateTextReveal()
animateTransition()
animateCharacterReaction()
```

## GSAP requirements

- Use timelines.
- Avoid unnecessary independent timers.
- Keep scene animation modular.
- Use labels for important events.
- Synchronize with actual audio timing.
- Clean up animations between scenes.
- Avoid conflicting animations on the same element.
- Use consistent easing.

Example:

```javascript
const tl = gsap.timeline();

tl.from(".character", {
  y: 120,
  opacity: 0,
  duration: 0.7,
  ease: "power3.out"
});

tl.to(".character", {
  scale: 1.04,
  duration: 0.25,
  yoyo: true,
  repeat: 1
});
```

This is an example only. Adapt the animation to the actual scene.

Do not use the same entrance animation for every object.

---

# 16. SOUND EFFECTS AND BACKGROUND MUSIC

Sound design should make the video feel complete.

Use sound effects where they support the action.

Examples:

| Event | Suitable sound |
|---|---|
| Object appears | Soft whoosh |
| Technology activates | Digital activation |
| Mystery reveal | Suspense impact |
| Character reacts | Subtle reaction effect |
| Camera transition | Transition whoosh |
| Important discovery | Reveal sound |
| Horror moment | Low atmospheric impact |

## Background music

Choose music according to the topic:

- Mystery: Suspenseful atmospheric music.
- Horror: Dark ambient sound.
- Technology: Modern electronic ambience.
- Educational: Light energetic background.
- Emotional: Subtle cinematic music.

Do not use one music track for every topic.

## Audio mixing

Dialogue must always remain clear.

Use automatic ducking or keyframe volume reduction when dialogue starts.

Starting targets:

- Overall loudness: approximately -14 LUFS integrated.
- True peak: no higher than -1 dBTP.
- Dialogue: clearly dominant.
- Background music: comfortably below dialogue.
- Sound effects: noticeable but not overpowering.

These are starting targets, not rigid requirements.

Check the final mix by listening.

Avoid:

- Distorted audio.
- Clipping.
- Excessive bass.
- Sudden volume changes.
- Loud effects covering speech.
- Music that competes with dialogue.

---

# 17. CAPTION SYSTEM

Captions must be in English unless the user explicitly requests another language.

Keep captions separate from spoken dialogue.

## Caption requirements

- Accurate transcription.
- Correct spelling.
- Readable font.
- High contrast.
- Appropriate line breaks.
- Safe margins.
- Good synchronization.
- No unnecessary text.

Use dynamic positioning rather than relying on one fixed coordinate.

The default lower caption region can begin around:

`top: 1415px`

But calculate the actual position based on character faces, props and platform safe areas.

Do not cover:

- Character faces.
- Important objects.
- Important demonstrations.
- Platform interface areas.

## Caption design

Use:

- Bold readable typography.
- Clear contrast.
- Subtle shadow or outline.
- Short lines.
- Emphasis on important words where appropriate.

Do not display the entire dialogue as one huge paragraph.

Captions should be synchronized with the spoken words or dialogue lines.

---

# 18. HYPERFRAMES COMPOSITION

Use HyperFrames for the video composition.

Each project must have a valid `index.html`.

Example structure:

```html
<div
  data-composition-id="reel_wifi"
  data-width="1080"
  data-height="1920"
  data-start="0"
  data-duration="48"
>
  <div id="scene_01"></div>
  <div id="scene_02"></div>
  <div id="scene_03"></div>
</div>
```

Register the master GSAP timeline correctly:

```javascript
window.__timelines["reel_wifi"] = master;
```

Adapt the exact structure to the installed HyperFrames version and its documented requirements.

Do not assume this example is a complete composition by itself.

## Composition requirements

- Correct composition ID.
- Correct dimensions.
- Correct duration.
- Valid timeline registration.
- All assets load correctly.
- All scenes remain inside the composition.
- No unexpected overflow.
- No missing fonts.
- No broken SVG references.
- No audio synchronization errors.

Verify the installed HyperFrames CLI and project conventions before rendering.

---

# 19. VISUAL STYLE AND CONSISTENCY

Maintain a consistent visual identity across the channel.

Use a coherent design system for:

- Character colors.
- Background colors.
- Typography.
- Lighting.
- Shadows.
- Outlines.
- Effects.
- Transitions.
- Visual hierarchy.

Do not change the art style randomly between scenes.

The visual style should suit the topic.

Examples:

- Technology: clean futuristic environments.
- Horror: dark lighting and controlled shadows.
- Mystery: cinematic contrast and visual clues.
- Psychology: expressive characters and brain/behavior demonstrations.
- History: period-appropriate environments and props.

Use 2.5D depth, layered SVGs, gradients, shadows and lighting effects where appropriate.

Do not add effects just because they are technically possible.

---

# 20. QUALITY CONTROL SYSTEM

Never consider a video complete merely because the rendering command succeeds.

A successful render does not prove that the video is good.

Perform multiple validation stages.

## Stage A: Project validation

Check:

- Required files exist.
- All dependencies are available.
- All assets load.
- JSON files are valid.
- Scene IDs are unique.
- Audio references are valid.
- Timeline registration is correct.

## Stage B: Audio validation

Check:

- Audio duration.
- Dialogue completeness.
- Silence.
- Clipping.
- Sample rate.
- Volume consistency.
- Voice clarity.
- Audio synchronization.

## Stage C: Animation validation

Check:

- Character continuity.
- Lip-sync.
- Facial expressions.
- Character movement.
- Camera movement.
- Scene transitions.
- Prop interactions.
- Visual explanation.

## Stage D: Visual validation

Check:

- 1080 × 1920 resolution.
- 9:16 aspect ratio.
- No black frames.
- No missing assets.
- No broken SVGs.
- No clipping.
- No unexpected empty backgrounds.
- No overlapping captions.
- No characters outside the visible frame.

## Stage E: Storytelling validation

Check:

- Strong opening.
- Clear explanation.
- Interesting visuals.
- No unnecessary pauses.
- No repetitive scenes.
- Satisfying reveal.
- Natural ending.

## Stage F: Final review

Render the complete video and inspect it.

Do not inspect only the first frame.

Review:

- Opening.
- Every scene transition.
- Important dialogue moments.
- Lip-sync samples.
- Caption placement.
- Final ending.

If possible, inspect the complete rendered video.

If full playback inspection is unavailable, extract representative frames and inspect audio/video timing separately.

Never claim that the complete video was reviewed if only a few frames were inspected.

---

# 21. RENDERING AND EXPORT

Use the installed HyperFrames CLI.

Example:

```powershell
node "C:\Users\SHUBHAM\.agents\skills\hyperframes\scripts\plugin-cli.mjs" render -o "e:\123\export\reel.mp4" --fps 30 --quality high --json
```

Adapt paths to the current environment.

Do not assume these paths exist on another computer.

## Preview rendering

Before final export:

1. Validate the project.
2. Render short scene previews where possible.
3. Inspect the previews.
4. Fix detected issues.
5. Render the complete video.

Do not repeatedly render the full video to fix a small scene-level issue.

## Final validation

Use FFprobe:

```powershell
ffprobe -v error -show_entries format=duration,size:stream=codec_type,width,height,r_frame_rate -of json "e:\123\export\reel.mp4"
```

Verify:

- File exists.
- File size is reasonable.
- Duration is correct.
- Resolution is correct.
- Frame rate is correct.
- Video stream exists.
- Audio stream exists.

Do not assume a successful FFprobe result proves the video is visually correct.

---

# 22. ERROR HANDLING AND RECOVERY

When an error occurs:

1. Read the complete error.
2. Identify the failing component.
3. Find the smallest relevant fix.
4. Modify only the affected component.
5. Rerun the relevant validation.
6. Render a small preview.
7. Confirm the fix.
8. Continue production.

Do not rewrite the entire project because of one broken animation.

Do not reinstall all dependencies without evidence.

Do not delete working assets to solve unrelated problems.

## Failure examples

| Problem | Correct response |
|---|---|
| Missing audio | Regenerate only the missing line |
| Broken SVG | Fix the affected SVG |
| Incorrect lip-sync | Recalculate timing for the affected dialogue |
| Caption overlap | Adjust caption placement |
| Failed scene | Rebuild only that scene |
| Incorrect duration | Recalculate timeline |
| Rendering error | Inspect logs before changing configuration |
| Missing dependency | Verify and install only the required dependency |

Always preserve a working version before making risky changes.

---

# 23. TOKEN EFFICIENCY AND RESOURCE OPTIMIZATION

This section is mandatory.

The agent must produce professional output without wasting tokens, time, rendering resources or repeatedly recreating existing work.

## 23.1 Read instructions efficiently

- Read this skill once per session.
- Do not repeatedly print the entire skill.
- Read supporting documentation only when needed.
- Avoid explaining obvious operations.
- Do not repeat information already stored in project files.
- Use compact summaries.

## 23.2 Reuse assets

Before creating an asset, inspect the existing library.

Reuse:

- Characters.
- Character expressions.
- Backgrounds.
- Props.
- Animation functions.
- Camera movements.
- Sound effects.
- Transitions.
- Caption components.
- Lighting presets.

Create new assets only when existing assets cannot satisfy the scene.

Do not recreate an existing character simply because another scene needs it.

## 23.3 Modular code

Use reusable functions and components.

Avoid:

- Repeating large code blocks.
- Duplicating animation logic.
- Creating unnecessary files.
- Rewriting working components.
- Installing unnecessary packages.
- Building custom tools for problems already solved by installed tools.

## 23.4 Efficient agent workflow

Follow:

```text
1. Inspect project.
2. Read project state.
3. Check reusable assets.
4. Identify missing components.
5. Create only missing components.
6. Generate required audio.
7. Build scene timelines.
8. Validate affected components.
9. Render preview.
10. Fix detected issues.
11. Render final video.
12. Generate report.
```

Do not repeat completed steps without a reason.

## 23.5 Render efficiently

- Use preview renders for development.
- Render only affected scenes when supported.
- Avoid unnecessary full-resolution renders.
- Render the final video at high quality only after validation.
- Do not repeatedly render unchanged scenes.
- Cache reusable assets where supported.

## 23.6 Debug efficiently

When debugging:

1. Identify the exact failure.
2. Inspect the smallest relevant file.
3. Make the smallest effective change.
4. Validate the affected component.
5. Avoid changing unrelated working files.

Do not perform broad rewrites for isolated bugs.

## 23.7 Maintain project state

Maintain a compact `project_state.json`.

Example:

```json
{
  "project": "reel_wifi",
  "stage": "animation",
  "completed_scenes": [
    "sc01",
    "sc02"
  ],
  "pending_scenes": [
    "sc03",
    "sc04"
  ],
  "assets_reused": [
    "main_explainer.svg",
    "tech_lab.svg"
  ],
  "audio_status": "complete",
  "validation_status": "pending",
  "known_issues": [],
  "next_action": "complete_scene_03"
}
```

Update it after meaningful progress.

The project state must be concise and accurate.

Do not store unnecessary conversation history.

## 23.8 Output efficiency

When reporting progress:

- State what was completed.
- State what failed.
- State what remains.
- Mention important quality issues.
- Avoid long explanations of routine operations.
- Do not dump complete logs unless necessary.

## 23.9 Quality must not be sacrificed

Token efficiency does not mean:

- Skipping visual review.
- Using inaccurate timing.
- Reusing unsuitable assets.
- Ignoring technical errors.
- Reducing audio quality.
- Removing important animation.
- Skipping final validation.

The priority is to remove redundant work, not necessary work.

### Golden rule

**Think once. Reuse repeatedly. Validate intelligently. Render only when needed.**

---

# 24. PERFORMANCE AND RETENTION AUDIT

Before final export, evaluate the video as a viewer.

Ask:

1. Does the first three seconds create curiosity?
2. Is the main subject immediately understandable?
3. Does every scene contribute something?
4. Are the visuals interesting without audio?
5. Does the video contain unnecessary pauses?
6. Are the characters expressive?
7. Are the explanations easy to follow?
8. Does the video maintain momentum?
9. Is the reveal satisfying?
10. Does the ending feel natural?

## Retention problems to identify

- Slow opening.
- Excessive dialogue.
- Repeated explanations.
- Static characters.
- Unnecessary transitions.
- Long promotional endings.
- Too much on-screen text.
- Unrelated visual effects.
- Weak payoff.
- Confusing scene order.

Fix the most important problems first.

Do not add random animations to compensate for weak storytelling.

---

# 25. QUALITY REPORT

Generate a `quality_report.json` for each final video.

Example:

```json
{
  "project": "reel_wifi",
  "status": "passed",
  "resolution": "1080x1920",
  "fps": 30,
  "duration_seconds": 48.2,
  "audio": {
    "present": true,
    "dialogue_checked": true,
    "clipping_detected": false
  },
  "animation": {
    "character_continuity": true,
    "lip_sync_checked": true,
    "camera_motion_checked": true
  },
  "visuals": {
    "missing_assets": false,
    "caption_overlap": false,
    "black_frames": false
  },
  "storytelling": {
    "hook_checked": true,
    "visual_explanation_checked": true,
    "ending_checked": true
  },
  "review": {
    "full_video_reviewed": false,
    "representative_frames_checked": true
  },
  "issues": [],
  "final_render": "reel.mp4"
}
```

Never mark an item as checked unless it was actually checked.

---

# 26. FINAL PRODUCTION CHECKLIST

Before declaring a Reel complete, verify every relevant item.

## Story
- [ ] Strong opening.
- [ ] Clear narrative.
- [ ] Interesting pacing.
- [ ] Accurate explanation.
- [ ] Satisfying ending.
- [ ] No unnecessary promotion.

## Characters
- [ ] Consistent appearance.
- [ ] Natural movement.
- [ ] Appropriate expressions.
- [ ] Meaningful gestures.
- [ ] Character interactions.

## Visuals
- [ ] Relevant environments.
- [ ] Meaningful props.
- [ ] Every important concept demonstrated.
- [ ] No unnecessary empty backgrounds.
- [ ] Visual changes every 2–3 seconds where appropriate.
- [ ] Consistent visual style.

## Audio
- [ ] Correct Hindi voice.
- [ ] Natural pronunciation.
- [ ] No missing dialogue.
- [ ] No accidental long silence.
- [ ] Balanced background music.
- [ ] Appropriate sound effects.
- [ ] No clipping.

## Synchronization
- [ ] Actual audio durations used.
- [ ] Dialogue timing checked.
- [ ] Lip-sync checked.
- [ ] Captions synchronized.

## Technical
- [ ] 1080 × 1920.
- [ ] 30 FPS.
- [ ] Correct aspect ratio.
- [ ] Valid MP4.
- [ ] Audio stream present.
- [ ] Video stream present.
- [ ] No missing assets.
- [ ] No broken scenes.

## Final review
- [ ] Preview inspected.
- [ ] Complete render checked where possible.
- [ ] Important frames inspected.
- [ ] Audio reviewed.
- [ ] Quality report generated.

---

# 27. FINAL OPERATING PRINCIPLES

These principles override convenience.

1. Storytelling comes before effects.
2. Technical accuracy comes before visual exaggeration.
3. Audio synchronization comes before decorative animation.
4. Characters must feel alive.
5. Important concepts must be shown, not merely mentioned.
6. Reuse good assets instead of recreating them.
7. Keep code modular and maintainable.
8. Never hide a failed validation.
9. Never claim a review that was not performed.
10. Never sacrifice quality for unnecessary speed.
11. Keep the project state accurate.
12. Make every scene serve a purpose.
13. Keep the viewer's attention without overwhelming them.
14. Optimize tokens and rendering independently.
15. Deliver a finished, validated video rather than merely generating project files.

## FINAL MISSION

Transform every script into a visually engaging, technically accurate, professionally animated vertical video.

The result should combine:

- Strong storytelling.
- Expressive characters.
- Rich visual environments.
- Meaningful object interactions.
- Cinematic camera movement.
- Natural Hindi voiceovers.
- Accurate lip-sync.
- Professional sound design.
- Readable captions.
- Reliable rendering.
- Thorough quality control.
- Efficient production.

**The standard is not simply to make a video that renders. The standard is to make a video worth watching.**