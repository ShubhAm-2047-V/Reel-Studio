import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_lock"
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
    ("v01_d1_hook",  "hm_omega", 1.12, "एक ऐसा ताला, जो चार सौ साल से बंद था, और जब उसका कोड मिला, तो एक नया रहस्य सामने आ गया!"),
    ("v02_d2_ask",   "hm_psi",   1.12, "चार सौ साल? आखिर ये ताला मिला कहाँ?"),
    ("v03_d1_wales", "hm_omega", 1.12, "पंद्रह सौ तिरासी में वेल्स के समुद्र तट के पास डूबे एक जहाज़ के मलबे में!"),
    ("v04_d1_ship",  "hm_omega", 1.12, "उस जहाज़ का नाम था एन फ्रांसिस। उसके मलबे से सोने के सिक्के और एक पीतल का रहस्यमयी ताला मिला था।"),
    ("v05_d2_try",   "hm_psi",   1.12, "तो फिर किसी ने उसे खोलने की कोशिश नहीं की?"),
    ("v06_d1_ct",    "hm_omega", 1.12, "की थी! लेकिन कोई कामयाब नहीं हुआ। आखिरकार वैज्ञानिकों ने सीटी स्कैन से ताले के अंदर का हिस्सा देखा।"),
    ("v07_d1_ance",  "hm_omega", 1.12, "और पता चला उसका चार अक्षरों वाला कोड था, ए एन सी ई!"),
    ("v08_d2_what",  "hm_psi",   1.12, "लेकिन इसके अंदर क्या था?"),
    ("v09_d1_sec",   "hm_omega", 1.12, "यही तो राज़ है! वैज्ञानिक आज भी नहीं जानते कि ताला किस चीज़ की रखवाली कर रहा था।"),
    ("v10_d2_end",   "hm_psi",   1.12, "तो खज़ाना अभी भी गायब है?"),
    ("v11_d1_cta",   "hm_omega", 1.12, "अभी तो बस एक राज़ खुला है, बाकी के लिए जुड़े रहना, स्टोरी ऑफ़ सीक्रेट!"),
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

