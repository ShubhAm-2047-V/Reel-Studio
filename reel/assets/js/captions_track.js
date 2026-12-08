window.registerCaptions = function (container) {
  container.innerHTML = `
  <div id="cap_wrap" style="position:absolute;left:76px;right:150px;top:1415px;display:flex;justify-content:center;z-index:80;">
    <div id="cap_box" style="display:inline-block;background:rgba(15,23,42,0.80);border:3px solid rgba(255,255,255,0.28);border-radius:24px;padding:14px 30px;text-align:center;font-family:Poppins,sans-serif;font-weight:900;font-size:40px;line-height:1.3;color:#FFFFFF;text-shadow:0 3px 6px rgba(0,0,0,0.85);box-shadow:0 14px 32px rgba(0,0,0,0.45);"></div>
  </div>`;

  const box = container.querySelector("#cap_box");
  const CUES = [
    [0.10, 2.60, "Bhaiya, khana toh <span style='color:#FACC15'>₹900</span> ka tha,"],
    [2.60, 5.99, "ye <span style='color:#FACC15'>₹180 Service Charge</span> kis baat ka?"],
    [6.15, 8.90, "Sir, AC, music aur <span style='color:#FACC15'>table service</span> ka lagta hai!"],
    [8.90, 11.47, "Yahan sab dete hain, ye <span style='color:#FACC15'>rule</span> hai!"],
    [11.75, 14.90, "Bhaiya, <span style='color:#FACC15'>Service Charge</span> aur <span style='color:#FACC15'>GST</span> mein farq pata hai?"],
    [14.90, 18.21, "GST tax hai, par Service Charge <span style='color:#FACC15'>TAX NAHI HAI!</span>"],
    [18.40, 22.10, "Food, AC, staff salary aur <span style='color:#FACC15'>munafa</span>,"],
    [22.10, 26.03, "sab pehle se <span style='color:#FACC15'>MENU PRICE</span> ke andar hai!"],
    [26.20, 29.50, "CCPA rule ke hisaab se Service Charge"],
    [29.50, 32.71, "<span style='color:#FACC15'>OPTIONAL</span> hai—<span style='color:#FACC15'>COMPULSORY NAHI!</span>"],
    [32.95, 35.86, "Toh kya kar lega? Bill toh <span style='color:#FACC15'>poora</span> dena padega!"],
    [36.20, 40.34, "Bas ek call: <span style='color:#FACC15'>1915</span> — National Consumer Helpline!"],
    [40.50, 44.30, "Call nahi karna? WhatsApp karo <span style='color:#FACC15'>8800001915</span>,"],
    [44.30, 48.74, "ya <span style='color:#FACC15'>NCH App</span> pe complaint daalo!"],
    [48.90, 52.60, "Cafe ka naam, menu price aur <span style='color:#FACC15'>extra charge</span> bharo!"],
    [52.60, 56.57, "Bill photo, UPI screenshot... aur <span style='color:#FACC15'>SUBMIT!</span>"],
    [57.15, 59.50, "Humse bhi kal <span style='color:#FACC15'>₹250 extra</span> liye the!"],
    [59.50, 61.81, "Hum bhi <span style='color:#FACC15'>complaint</span> karenge!"],
    [62.00, 65.40, "Arre ruko sir! Galti ho gayi, <span style='color:#FACC15'>maaf kar do!</span>"],
    [65.40, 69.02, "Ye lo <span style='color:#FACC15'>₹180 wapas</span>, kabhi nahi lunga!"],
    [69.40, 72.50, "Yaad rakhna: Service Charge <span style='color:#FACC15'>aapki marzi</span> hai!"],
    [72.50, 75.97, "Photo lo, mana karo, ya <span style='color:#FACC15'>1915</span> pe report karo!"],
    [76.12, 77.96, "Aur tujhe ye sab <span style='color:#FACC15'>kaise pata?</span>"],
    [78.10, 80.74, "Kyunki main <span style='color:#FACC15'>SmartGrahak</span> ko FOLLOW karta hoon!"],
  ];

  const tl = gsap.timeline({ paused: true });
  CUES.forEach(([s, e, html], idx) => {
    tl.call(() => { box.innerHTML = html; }, null, s);
    tl.fromTo(box, { scale: 0.9, y: 8, opacity: 0.75 }, { scale: 1, y: 0, opacity: 1, duration: 0.14, ease: "back.out(1.6)", immediateRender: idx === 0 }, s);
    tl.call(() => { box.innerHTML = ""; }, null, e);
  });

  window.__timelines["captions_track"] = tl;
};
