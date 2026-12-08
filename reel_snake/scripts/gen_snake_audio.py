import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_snake"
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
    ("v01_d1_hook",  "hm_omega", 1.12, "सोचो, एक साँप साठ साल तक वैज्ञानिकों के सामने रखा रहा, लेकिन किसी को पता ही नहीं चला कि वो एक नई प्रजाति है!"),
    ("v02_d2_ask",   "hm_psi",   1.12, "क्या? साठ साल तक? फिर इसका राज़ किसने खोला?"),
    ("v03_d1_ans",   "hm_omega", 1.12, "एक यूनिवर्सिटी के छात्र ने!"),
    ("v04_d1_2022",  "hm_omega", 1.12, "दो हजार बाईस में नेथन कुटोक नाम का छात्र पुराने साँपों के नमूनों की जाँच कर रहा था। तभी उसकी नज़र एक ऐसे साँप पर पड़ी, जो बाकी साँपों से अलग दिख रहा था।"),
    ("v05_d2_dna",   "hm_psi",   1.12, "सिर्फ देखकर उसने नई प्रजाति घोषित कर दी?"),
    ("v06_d1_dna",   "hm_omega", 1.12, "बिल्कुल नहीं! उसने मेक्सिको जाकर ऐसे छह और साँप खोजे। फिर वैज्ञानिकों ने उनके शरीर और डीएनए की जाँच की।"),
    ("v07_d1_twist", "hm_omega", 1.12, "और आखिरकार पुष्टि हुई, ये सचमुच एक नई प्रजाति थी! इसका नाम रखा गया थैमनोफिस सिटलाल्टेपेटल।"),
    ("v08_d2_twist", "hm_psi",   1.12, "यानी एक छोटी सी नज़र ने साठ साल पुराना राज़ खोल दिया!"),
    ("v09_d1_cta",   "hm_omega", 1.12, "अभी तो बस एक राज़ खुला है, बाकी के लिए जुड़े रहना, स्टोरी ऑफ़ सीक्रेट!"),
    ("v10_d2_end",   "hm_psi",   1.12, "अब पुराने डिब्बों को भी ध्यान से देखना पड़ेगा!"),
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

