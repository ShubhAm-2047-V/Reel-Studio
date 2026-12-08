import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_bluetooth"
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
    ("v01_d1_hook",  "hm_omega", 1.12, "तुम्हारे फोन में ब्लूटूथ है, लेकिन क्या तुम्हें पता है इसका नाम एक राजा के नाम पर रखा गया था?"),
    ("v02_d2_ask",   "hm_psi",   1.12, "क्या? ब्लूटूथ का किसी राजा से क्या लेना देना?"),
    ("v03_d1_king",  "hm_omega", 1.12, "करीब एक हजार साल पहले डेनमार्क में हेराल्ड ब्लूटूथ नाम का एक राजा हुआ करता था!"),
    ("v04_d2_how",   "hm_psi",   1.12, "अच्छा, लेकिन उसका नाम मोबाइल में कैसे पहुँच गया?"),
    ("v05_d1_link",  "hm_omega", 1.12, "उस राजा ने अलग अलग इलाकों को एक साथ जोड़ा था। इसी तरह ब्लूटूथ टेक्नोलॉजी अलग अलग डिवाइस को आपस में जोड़ती है!"),
    ("v06_d2_logo",  "hm_psi",   1.12, "और इसका अजीब सा निशान? वो किस चीज़ का है?"),
    ("v07_d1_rune",  "hm_omega", 1.12, "वो असल में राजा हेराल्ड के नाम के पुराने नॉर्डिक अक्षरों का मेल है!"),
    ("v08_d1_wave",  "hm_omega", 1.12, "और मज़ेदार बात! ब्लूटूथ रेडियो तरंगों से काम करता है। इसलिए बिना तार के तुम्हारे हेडफोन तक आवाज़ पहुँचती है!"),
    ("v09_d2_wow",   "hm_psi",   1.12, "मतलब मेरे हेडफोन में भी एक राजा का इतिहास छिपा है!"),
    ("v10_d1_cta",   "hm_omega", 1.12, "अभी तो बस एक राज़ खुला है, बाकी के लिए जुड़े रहना, स्टोरी ऑफ़ सीक्रेट!"),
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

