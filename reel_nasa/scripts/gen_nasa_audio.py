import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_nasa"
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
    ("v01_c1_hook",  "hm_omega", 1.12, "रुको! नासा ने अंतरिक्ष की ऐसी तस्वीरें दिखाई हैं, जिन्हें देखकर तुम्हें लगेगा कि ये किसी दूसरी दुनिया की फिल्म है!"),
    ("v02_c2_cur",   "hm_psi",   1.12, "क्या सच में? इतनी खास क्या बात है इन तस्वीरों में?"),
    ("v03_c1_cur",   "hm_omega", 1.12, "ये तस्वीरें नासा के नए रोमन स्पेस टेलीस्कोप ने खींची हैं!"),
    ("v04_c1_rev",   "hm_omega", 1.12, "इसकी एक तस्वीर में करोड़ों नहीं, बल्कि लगभग तीस करोड़ तारे दिखाई देते हैं!"),
    ("v05_c2_rev",   "hm_psi",   1.12, "इतने सारे तारे, एक ही तस्वीर में?"),
    ("v06_c1_fact",  "hm_omega", 1.12, "और सुनो! इस टेलीस्कोप ने ओरियन नेबुला की तस्वीरें सिर्फ दस घंटे में लीं। कुछ पुराने टेलीस्कोप को ऐसा करने में कई हफ्ते लग सकते थे!"),
    ("v07_c2_ask",   "hm_psi",   1.12, "भाई, तुझे अंतरिक्ष की इतनी सीक्रेट बातें कैसे पता चलती हैं?"),
    ("v08_c1_cta",   "hm_omega", 1.12, "क्योंकि मैं सिर्फ आसमान नहीं देखता, स्टोरी ऑफ़ सीक्रेट के साथ उसके पीछे की कहानियाँ भी जानता हूँ!"),
    ("v09_c2_end",   "hm_psi",   1.12, "तो आज से मैं भी फॉलो करूँगा, कहीं अगला रहस्य मिस न हो जाए!"),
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

with open(os.path.join(VO_DIR, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)
with open(os.path.join(JS_DIR, "lip_sync_data.js"), "w", encoding="utf-8") as f:
    f.write("window.LIP_SYNC = " + json.dumps(lip_data) + ";\n")
print("TOTAL_VO_DUR:", round(sum(m["dur"] for m in manifest), 2))

