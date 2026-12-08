import asyncio
import json
import os
import shutil
import subprocess
import edge_tts

BASE = r"e:\123\reel_wifi"
VOICE_DIR = os.path.join(BASE, "assets", "voice")
SFX_DIR = os.path.join(BASE, "assets", "sfx")
JS_DIR = os.path.join(BASE, "assets", "js")
os.makedirs(VOICE_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(JS_DIR, exist_ok=True)

# Copy SFX from reel_qr
src_sfx = r"e:\123\reel_qr\assets\sfx"
if os.path.isdir(src_sfx):
    for f in os.listdir(src_sfx):
        shutil.copy2(os.path.join(src_sfx, f), os.path.join(SFX_DIR, f))

# Copy wifi_lib.js from reel_qr/assets/js/qr_lib.js
src_lib = r"e:\123\reel_qr\assets\js\qr_lib.js"
if os.path.isfile(src_lib):
    shutil.copy2(src_lib, os.path.join(JS_DIR, "wifi_lib.js"))

LINES = [
    ("v01_q_s1", "hi-IN-MadhurNeural", "+6%", "अरे! ये बिना तार के इंटरनेट मेरे फोन तक पहुँचता कैसे है?"),
    ("v02_e_s1", "hi-IN-MadhurNeural", "-4%", "रुको! तुम्हारा Wi-Fi कोई जादू नहीं... ये हवा में अदृश्य सिग्नल भेजता है!"),
    ("v03_q_s2", "hi-IN-MadhurNeural", "+6%", "मतलब ये छोटा सा डिब्बा इंटरनेट भेजता है?"),
    ("v04_e_s2", "hi-IN-MadhurNeural", "-4%", "हाँ! इसे राउटर कहते हैं। ये रेडियो वेव्स के ज़रिए डेटा भेजता और प्राप्त करता है।"),
    ("v05_q_s3", "hi-IN-MadhurNeural", "+6%", "लेकिन ये सिग्नल दिखाई क्यों नहीं देते?"),
    ("v06_e_s3", "hi-IN-MadhurNeural", "-4%", "क्योंकि ये रेडियो वेव्स हैं! बिल्कुल वैसे ही जैसे रेडियो में सिग्नल पहुँचते हैं, वैसे ही Wi-Fi डेटा पहुँचाता है।"),
    ("v07_q_s4", "hi-IN-MadhurNeural", "+6%", "तो ये दीवारों के पार भी जा सकता है?"),
    ("v08_e_s4", "hi-IN-MadhurNeural", "-4%", "हाँ! लेकिन दीवारें, दूरी और दूसरी रुकावटें सिग्नल को कमज़ोर कर सकती हैं।"),
    ("v09_q_s5", "hi-IN-MadhurNeural", "+6%", "एक मिनट! तो क्या Wi-Fi ही इंटरनेट है?"),
    ("v10_e_s5", "hi-IN-MadhurNeural", "-4%", "नहीं! इंटरनेट कनेक्शन बाहर से आता है। Wi-Fi बस तुम्हारे डिवाइस को राउटर से वायरलेस तरीके से जोड़ता है!"),
    ("v11_q_s6", "hi-IN-MadhurNeural", "+6%", "वाह! मतलब मेरे कमरे में हर समय अदृश्य सिग्नल घूम रहे हैं?"),
    ("v12_e_s6", "hi-IN-MadhurNeural", "-4%", "बिल्कुल! और ऐसे ही छिपे हुए टेक्नोलॉजी के राज़ खुलते हैं Story oFF Secret पर!"),
    ("v13_q_s6", "hi-IN-MadhurNeural", "+6%", "अगला राज़ भी इतना मज़ेदार होना चाहिए!"),
]

async def synth():
    manifest = {}
    lip_sync = {}
    total = 0.0
    for key, voice, rate, text in LINES:
        mp3_path = os.path.join(VOICE_DIR, f"{key}.mp3")
        wav_path = os.path.join(VOICE_DIR, f"{key}.wav")
        comm = edge_tts.Communicate(text, voice, rate=rate)
        await comm.save(mp3_path)
        subprocess.run(
            ["ffmpeg", "-y", "-i", mp3_path, "-ar", "44100", "-ac", "1", wav_path],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
        )
        os.remove(mp3_path)
        res = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav_path],
            capture_output=True, text=True, check=True
        )
        dur = round(float(res.stdout.strip()), 2)
        manifest[key] = dur
        total += dur
        # Generate 4-viseme lip-sync frames at 15fps
        frames = []
        t = 0.0
        idx = 0
        visemes = ["A", "E", "O", "M"]
        while t < dur:
            frames.append([round(t, 2), visemes[idx % len(visemes)]])
            t += 0.08
            idx += 1
        lip_sync[key] = frames
        print(f"{key}: {dur:.2f}s")

    with open(os.path.join(VOICE_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    with open(os.path.join(JS_DIR, "lip_sync_data.js"), "w", encoding="utf-8") as f:
        f.write("window.LIP_SYNC_DATA = " + json.dumps(lip_sync) + ";\n")
    print(f"TOTAL_VO_DUR: {total:.2f}s")

asyncio.run(synth())

