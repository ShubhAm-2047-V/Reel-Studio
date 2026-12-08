import os, json, shutil
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PROJ = "e:/123/reel_touchscreen"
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
    ("v01_q_s1", "hm_psi",   1.14, "भाई, मैं फोन की स्क्रीन को छूता हूँ और उसे तुरंत पता चल जाता है कि मैंने कहाँ टच किया!"),
    ("v02_e_s1", "hm_omega", 1.14, "लेकिन क्या तुम्हें पता है, तुम्हारी स्क्रीन तुम्हारी उंगली को महसूस कैसे करती है?"),
    ("v03_q_s2", "hm_psi",   1.14, "अरे, इसमें कोई छोटा कैमरा लगा है क्या जो मेरी उंगली देखता है?"),
    ("v04_e_s2", "hm_omega", 1.14, "नहीं! ज़्यादातर स्मार्टफोन में एक खास टेक्नोलॉजी होती है, जिसे कैपेसिटिव टचस्क्रीन कहते हैं!"),
    ("v05_q_s3", "hm_psi",   1.14, "लेकिन काँच के ऊपर टच करने से फोन को कैसे पता चलता है?"),
    ("v06_e_s3", "hm_omega", 1.14, "क्योंकि तुम्हारी उंगली में थोड़ी बिजली होती है, और स्क्रीन के अंदर पहले से एक इलेक्ट्रिक फील्ड बना होता है!"),
    ("v07_q_s4", "hm_psi",   1.14, "तो फोन को कैसे पता चलता है कि मैंने स्क्रीन के किस हिस्से को छुआ?"),
    ("v08_e_s4", "hm_omega", 1.14, "इसके अंदर मौजूद सेंसर इस बदलाव को पहचानते हैं और एक खास चिप को बताते हैं कि तुमने कहाँ टच किया!"),
    ("v09_e_s5", "hm_omega", 1.14, "और फिर ये चिप फोन को बताती है कि तुम्हारी उंगली कहाँ है, ताकि स्क्रीन तुरंत तुम्हारे टच का जवाब दे सके!"),
    ("v10_q_s5", "hm_psi",   1.14, "मतलब एक छोटे से टच के पीछे इतनी सारी टेक्नोलॉजी काम करती है!"),
    ("v11_q_s6", "hm_psi",   1.14, "यार, अब तो फोन की स्क्रीन भी जादू जैसी लग रही है!"),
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

