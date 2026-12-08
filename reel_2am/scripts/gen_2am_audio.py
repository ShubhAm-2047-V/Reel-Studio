import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_2am"
VO_DIR = os.path.join(PROJ, "assets", "voice")
SFX_DIR = os.path.join(PROJ, "assets", "sfx")
JS_DIR = os.path.join(PROJ, "assets", "js")
os.makedirs(VO_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(JS_DIR, exist_ok=True)

# Copy bundled SFX
src_sfx = "e:/123/reel/assets/sfx"
for fn in os.listdir(src_sfx):
    shutil.copy2(os.path.join(src_sfx, fn), os.path.join(SFX_DIR, fn))

CACHE = os.path.expanduser("~/.cache/hyperframes/tts")
kokoro = Kokoro(
    os.path.join(CACHE, "models", "kokoro-v1.0.onnx"),
    os.path.join(CACHE, "voices", "voices-v1.0.bin"),
)

LINES = [
    # [0-4s] Hook
    ("v01_hook", "am_adam", 1.08, False,
     "At 2 AM, a man received a phone call from his own house. But he was already standing inside it.",
     "At <span style='color:#FACC15'>2 AM</span>, a man got a call from his own house... while <span style='color:#EF4444'>standing inside it.</span>"),
    # [4-12s]
    ("v02_nar1", "am_adam", 1.08, False,
     "Confused, Rahul answered. A voice that sounded exactly like him whispered...",
     "Confused, Rahul answered. A voice <span style='color:#FACC15'>just like his</span> whispered..."),
    ("v03_phone1", "am_michael", 0.92, True,
     "Don't go upstairs.",
     "\"<span style='color:#EF4444'>Don't go upstairs.</span>\""),
    # [12-22s]
    ("v04_nar2", "am_adam", 1.06, False,
     "Rahul laughed nervously. Then he heard three loud knocks coming from the floor above. He lived alone.",
     "Rahul laughed nervously. Then—<span style='color:#FACC15'>three loud knocks</span> above. <span style='color:#EF4444'>He lived alone.</span>"),
    # [22-32s]
    ("v05_nar3", "am_adam", 1.08, False,
     "Suddenly, the voice on the phone spoke again...",
     "Suddenly, the voice on the phone spoke again..."),
    ("v06_phone2", "am_michael", 0.95, True,
     "Listen carefully. In a few seconds, someone will knock on your bedroom door.",
     "\"Listen carefully. Someone will knock on your <span style='color:#EF4444'>bedroom door.</span>\""),
    # [32-42s] Cliffhanger
    ("v07_nar4", "am_adam", 1.06, False,
     "Rahul froze. Because he was standing in the living room, and his bedroom was upstairs. Then...",
     "Rahul <span style='color:#FACC15'>froze</span>. He was in the living room... his bedroom was <span style='color:#EF4444'>upstairs.</span>"),
    ("v08_nar5", "am_adam", 1.06, False,
     "His phone screen suddenly displayed a new message...",
     "His phone flashed a <span style='color:#FACC15'>new message...</span>"),
    ("v09_phone3", "am_michael", 0.92, True,
     "Don't let yourself come downstairs.",
     "\"<span style='color:#EF4444'>Don't let yourself come downstairs.</span>\""),
]

def trim_silence(audio, sr, thresh=0.012, pad_s=0.04):
    idx = np.where(np.abs(audio) > thresh)[0]
    if len(idx) == 0:
        return audio
    pad = int(pad_s * sr)
    return audio[max(0, idx[0] - pad):min(len(audio), idx[-1] + pad)]

def phone_eq(audio, sr):
    # Subtle eerie telephone bandpass via FFT (300 Hz - 3200 Hz)
    spec = np.fft.rfft(audio)
    freqs = np.fft.rfftfreq(len(audio), 1.0 / sr)
    mask = (freqs >= 280.0) & (freqs <= 3200.0)
    spec = spec * mask
    out = np.fft.irfft(spec, n=len(audio))
    return np.tanh(out * 1.4) * 0.78

manifest = []
lip_data = {}
hop_s = 0.06

for vid, voice, speed, is_phone, text, cap in LINES:
    samples, sr = kokoro.create(text, voice=voice, speed=speed, lang="en-us")
    samples = trim_silence(samples, sr)
    if is_phone:
        samples = phone_eq(samples, sr)
    peak = np.max(np.abs(samples))
    if peak > 0:
        samples = samples * (0.86 / peak)
    wav_path = os.path.join(VO_DIR, f"{vid}.wav")
    sf.write(wav_path, samples, sr)
    dur = round(len(samples) / sr, 3)
    manifest.append({"id": vid, "dur": dur, "is_phone": is_phone, "cap": cap})

    hop = int(hop_s * sr)
    rms = [float(np.sqrt(np.mean(samples[i:i+hop]**2))) for i in range(0, len(samples), hop) if len(samples[i:i+hop]) > 0]
    pk = max(rms) if rms else 1.0
    visemes, peaks = [], []
    for idx, r in enumerate(rms):
        n = r / (pk + 1e-9)
        v = 0 if n < 0.08 else (1 if n < 0.28 else (2 if n < 0.56 else 3))
        visemes.append(v)
        if n > 0.62 and (not peaks or idx * hop_s - peaks[-1] > 0.4):
            peaks.append(round(idx * hop_s, 2))
    lip_data[vid] = {"hop": hop_s, "visemes": visemes, "peaks": peaks}
    print(f"{vid}: {dur:.2f}s | {text[:45]}")

# Synthesize realistic 3 heavy wooden door knocks (knock_3x.wav)
sr_k = 24000
knock_buf = np.zeros(int(1.35 * sr_k), dtype=np.float32)
for kt in [0.05, 0.45, 0.85]:
    i0 = int(kt * sr_k)
    t = np.linspace(0, 0.22, int(0.22 * sr_k), endpoint=False)
    thud = (np.sin(2 * np.pi * 92 * t) * np.exp(-26 * t) + 0.5 * np.sin(2 * np.pi * 175 * t) * np.exp(-40 * t))
    thud += np.random.default_rng(42).normal(0, 0.15, len(t)) * np.exp(-55 * t)
    knock_buf[i0:i0+len(t)] += thud.astype(np.float32)
knock_buf = knock_buf / (np.max(np.abs(knock_buf)) + 1e-9) * 0.92
sf.write(os.path.join(SFX_DIR, "knock_3x.wav"), knock_buf, sr_k)

with open(os.path.join(VO_DIR, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)
with open(os.path.join(JS_DIR, "lip_sync_data.js"), "w", encoding="utf-8") as f:
    f.write("window.LIP_SYNC = " + json.dumps(lip_data) + ";\n")
print("TOTAL_VO_DUR:", round(sum(m["dur"] for m in manifest), 2))

