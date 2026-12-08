import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_qr"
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
    ("v01_q_s1", "hm_psi",   1.14, "भाई, इस छोटे से चौकोर निशान में इतनी सारी जानकारी कैसे छिप सकती है?"),
    ("v02_e_s1", "hm_omega", 1.14, "क्योंकि ये सिर्फ एक फोटो नहीं, बल्कि एक पूरा डेटा स्टोर करने का तरीका है!"),
    ("v03_q_s2", "hm_psi",   1.14, "लेकिन ये काले सफेद डिब्बे आखिर करते क्या हैं?"),
    ("v04_e_s2", "hm_omega", 1.14, "इन छोटे छोटे डिब्बों में डेटा को खास पैटर्न के रूप में स्टोर किया जाता है!"),
    ("v05_q_s3", "hm_psi",   1.14, "अच्छा! लेकिन इसके तीन कोनों में ये बड़े बड़े डिब्बे क्यों होते हैं?"),
    ("v06_e_s3", "hm_omega", 1.14, "ये फोन के कैमरे को बताते हैं कि क्यूआर कोड किस दिशा में है और उसका आकार कितना है!"),
    ("v07_q_s4", "hm_psi",   1.14, "तो मेरा फोन इसे पढ़ता कैसे है?"),
    ("v08_e_s4", "hm_omega", 1.14, "कैमरा इसकी तस्वीर लेता है, फिर फोन का सॉफ्टवेयर पैटर्न को पहचानकर उसमें छिपी जानकारी डिकोड करता है!"),
    ("v09_e_s5", "hm_omega", 1.14, "और अगर कोड का थोड़ा हिस्सा खराब भी हो जाए, तो एरर करेक्शन की मदद से कई बार जानकारी फिर भी पढ़ी जा सकती है!"),
    ("v10_q_s5", "hm_psi",   1.14, "मतलब थोड़ा कोड खराब होने पर भी ये काम कर सकता है?"),
    ("v11_q_s6", "hm_psi",   1.14, "यार! इतने सारे राज़ इन छोटे छोटे डिब्बों में छिपे हैं!"),
    ("v12_e_s6", "hm_omega", 1.14, "अभी तो बस एक राज़ खुला है, बाकी के लिए जुड़े रहना, स्टोरी ऑफ़ सीक्रेट!"),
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

