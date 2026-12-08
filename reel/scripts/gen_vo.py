import os, json, subprocess
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

CACHE = os.path.expanduser("~/.cache/hyperframes/tts")
MODEL = os.path.join(CACHE, "models", "kokoro-v1.0.onnx")
VOICES = os.path.join(CACHE, "voices", "voices-v1.0.bin")
OUT_DIR = "e:/123/reel/assets/voice_refstyle"
os.makedirs(OUT_DIR, exist_ok=True)

kokoro = Kokoro(MODEL, VOICES)

LINES = [
    # Scene 1: Cafe Hook (World A)
    ("v01_aarav_bill", "hm_omega", 1.12, "भैया, खाना तो नौ सौ रुपये का था, फिर ये एक सौ अस्सी रुपये सर्विस चार्ज किस बात का?", "Bhaiya, khana toh ₹900 ka tha, ye ₹180 Service Charge kis baat ka?"),
    ("v02_mgr_excuse", "hm_psi",   1.10, "सर, एसी, म्यूजिक और टेबल सर्विस का लगता है। यहाँ सब देते हैं, ये रूल है!", "Sir, AC, music aur table service ka lagta hai! Yahan sab dete hain!"),
    # Scene 2: Teal Explainer #1 (World B)
    ("v03_aarav_sc",   "hm_omega", 1.14, "भैया, सर्विस चार्ज और जीएसटी में फर्क पता है? जीएसटी सरकार का टैक्स है, पर सर्विस चार्ज नहीं!", "Bhaiya, Service Charge aur GST mein farq pata hai? Service Charge tax nahi hai!"),
    ("v04_aarav_meter","hm_omega", 1.14, "खाने का खर्च, एसी का बिल, स्टाफ की सैलरी और रेस्टोरेंट का मुनाफा, सब पहले से मेन्यू प्राइस के अंदर शामिल है!", "Food, AC, staff salary aur munafa—sab pehle se MENU PRICE ke andar hai!"),
    ("v05_aarav_rule", "hm_omega", 1.14, "सी सी पी ए नियम के हिसाब से सर्विस चार्ज देना पूरी तरह ऑप्शनल है, कंपलसरी बिल्कुल नहीं!", "CCPA rule ke hisaab se Service Charge OPTIONAL hai—NOT COMPULSORY!"),
    # Scene 3: Manager Challenge (World A)
    ("v06_mgr_smug",   "hm_psi",   1.10, "तो क्या कर लेगा? बिल तो पूरा देना ही पड़ेगा!", "Toh kya kar lega? Bill toh poora dena hi padega!"),
    # Scene 4: Teal Phone UI & Helpline (World B)
    ("v07_aarav_1915", "hm_omega", 1.14, "बस एक कॉल, एक नौ एक पाँच, नेशनल कंज्यूमर हेल्पलाइन!", "Bas ek call: 1915 — National Consumer Helpline!"),
    ("v08_aarav_apps", "hm_omega", 1.14, "कॉल नहीं करना? तो व्हाट्सएप करो आठ आठ शून्य शून्य शून्य शून्य एक नौ एक पाँच, या एन सी एच ऐप पर कम्प्लेन डालो!", "Call nahi karna? WhatsApp karo 8800001915, ya NCH App pe complaint daalo!"),
    ("v09_aarav_form", "hm_omega", 1.14, "कैफे का नाम, मेन्यू प्राइस और जितना एक्स्ट्रा लिया, सब भरो! बिल की फोटो, यू पी आई स्क्रीनशॉट लगाओ और सबमिट!", "Cafe ka naam, bill amount aur extra charge bharo! Bill photo + UPI screenshot... aur SUBMIT!"),
    # Scene 5: Crowd Payoff & Manager Panic (World A)
    ("v10_diner_crowd","hf_alpha", 1.14, "हमसे भी कल दो सौ पचास रुपये एक्स्ट्रा लिए थे! हम भी कम्प्लेन करेंगे!", "Humse bhi kal ₹250 extra liye the! Hum bhi complaint karenge!"),
    ("v11_mgr_panic",  "hm_psi",   1.12, "अरे रुको सर! गलती हो गई, माफ कर दो! ये लो एक सौ अस्सी रुपये वापस, आज के बाद कभी नहीं लूँगा!", "Arre ruko sir! Galti ho gayi! Ye lo ₹180 wapas, aaj ke baad kabhi nahi lunga!"),
    # Scene 6: Outro & Follow CTA (World A -> World B)
    ("v12_aarav_tip",  "hm_omega", 1.14, "याद रखना, सर्विस चार्ज आपकी मर्जी है! फोटो लो, मना करो, या एक नौ एक पाँच पर रिपोर्ट करो!", "Yaad rakhna: Service Charge aapki marzi hai! Photo lo, mana karo, ya 1915 pe report karo!"),
    ("v13_mgr_ask",    "hm_psi",   1.12, "और तुझे ये सब कैसे पता?", "Aur tujhe ye sab kaise pata?"),
    ("v14_aarav_cta",  "hm_omega", 1.12, "क्योंकि मैं स्मार्ट ग्राहक को फॉलो करता हूँ!", "Kyunki main SmartGrahak ko FOLLOW karta hoon!"),
]

def trim_silence(audio, sr, thresh=0.012, pad_s=0.04):
    idx = np.where(np.abs(audio) > thresh)[0]
    if len(idx) == 0:
        return audio
    pad = int(pad_s * sr)
    start = max(0, idx[0] - pad)
    end = min(len(audio), idx[-1] + pad)
    return audio[start:end]

manifest = []
for vid, voice, speed, text, caption in LINES:
    samples, sr = kokoro.create(text, voice=voice, speed=speed, lang="hi")
    samples = trim_silence(samples, sr)
    # Peak normalize to -1.5 dB
    peak = np.max(np.abs(samples))
    if peak > 0:
        samples = samples * (0.84 / peak)
    wav_path = os.path.join(OUT_DIR, f"{vid}.wav")
    sf.write(wav_path, samples, sr)
    dur = round(len(samples) / sr, 3)
    manifest.append({"id": vid, "voice": voice, "dur": dur, "caption": caption, "file": f"assets/voice_refstyle/{vid}.wav"})
    print(f"{vid}: {dur:.2f}s | {caption}")

with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)
print("TOTAL_SPEECH:", round(sum(m["dur"] for m in manifest), 2))
