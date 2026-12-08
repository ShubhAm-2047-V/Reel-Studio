import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_trolley"
VO_DIR = os.path.join(PROJ, "assets", "voice")
SFX_DIR = os.path.join(PROJ, "assets", "sfx")
JS_DIR = os.path.join(PROJ, "assets", "js")
os.makedirs(VO_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(JS_DIR, exist_ok=True)

src_sfx = "e:/123/reel/assets/sfx"
for fn in os.listdir(src_sfx):
    shutil.copy2(os.path.join(src_sfx, fn), os.path.join(SFX_DIR, fn))

CACHE = os.path.expanduser("~/.cache/hyperframes/tts")
kokoro = Kokoro(
    os.path.join(CACHE, "models", "kokoro-v1.0.onnx"),
    os.path.join(CACHE, "voices", "voices-v1.0.bin"),
)

LINES = [
    ("v01_hook", "hm_omega", 1.12,
     "सोचिए, आपके पास सिर्फ दस सेकंड हैं और आपको एक बहुत मुश्किल फैसला लेना है!"),
    ("v02_tracks", "hm_omega", 1.12,
     "एक तेज़ रफ्तार ट्रेन के ब्रेक फेल हो चुके हैं। तीन अलग-अलग पटरियों पर तीन लोग फँसे हुए हैं। पहली पटरी पर आपका सबसे अच्छा दोस्त, दूसरी पर एक छोटा बच्चा, और तीसरी पर तीन अनजान लोग।"),
    ("v03_lever", "hm_omega", 1.12,
     "आपके पास सिर्फ एक लीवर है। आप सिर्फ एक पटरी बदल सकते हैं। और आपके पास हैं सिर्फ दस सेकंड!"),
    ("v04_ask", "hm_omega", 1.12,
     "बताइए, आप किसे बचाएंगे? अपने सबसे अच्छे दोस्त को? एक मासूम बच्चे को? या तीन अनजान लोगों को?"),
    ("v05_twist", "hm_omega", 1.08,
     "लेकिन एक बात और... अगर आपको पता हो कि आपके फैसले के बारे में किसी को कभी पता नहीं चलेगा, तो क्या आप फिर भी वही फैसला लेंगे?"),
    ("v06_cta", "hm_omega", 1.10,
     "अपना जवाब कमेंट में बताइए!"),
]

def trim_silence(audio, sr, thresh=0.012, pad_s=0.04):
    idx = np.where(np.abs(audio) > thresh)[0]
    if len(idx) == 0:
        return audio
    pad = int(pad_s * sr)
    return audio[max(0, idx[0] - pad):min(len(audio), idx[-1] + pad)]

manifest = []
lip_data = {}
hop_s = 0.06

for vid, voice, speed, text in LINES:
    samples, sr = kokoro.create(text, voice=voice, speed=speed, lang="hi")
    samples = trim_silence(samples, sr)
    peak = np.max(np.abs(samples))
    if peak > 0:
        samples = samples * (0.86 / peak)
    wav_path = os.path.join(VO_DIR, f"{vid}.wav")
    sf.write(wav_path, samples, sr)
    dur = round(len(samples) / sr, 3)
    manifest.append({"id": vid, "dur": dur})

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
    print(f"{vid}: {dur:.2f}s")

# Synthesize 8-second ticking clock SFX
sr_t = 24000
tick_buf = np.zeros(int(8.0 * sr_t), dtype=np.float32)
for sec in range(8):
    i0 = int(sec * sr_t)
    t = np.linspace(0, 0.06, int(0.06 * sr_t), endpoint=False)
    freq = 1200 if sec % 2 == 0 else 950
    click = np.sin(2 * np.pi * freq * t) * np.exp(-90 * t)
    tick_buf[i0:i0+len(t)] += click.astype(np.float32)
tick_buf = tick_buf / (np.max(np.abs(tick_buf)) + 1e-9) * 0.65
sf.write(os.path.join(SFX_DIR, "tick_clock.wav"), tick_buf, sr_t)

with open(os.path.join(VO_DIR, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)
with open(os.path.join(JS_DIR, "lip_sync_data.js"), "w", encoding="utf-8") as f:
    f.write("window.LIP_SYNC = " + json.dumps(lip_data) + ";\n")
print("TOTAL_VO_DUR:", round(sum(m["dur"] for m in manifest), 2))

