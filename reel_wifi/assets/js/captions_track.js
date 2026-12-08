(function () {
  var CUES = [
    [0.05, 4.54, "Wait, how does the internet reach my phone without any wires?"],
    [4.62, 11.89, "Hold on! Wi-Fi isn't magic — it sends invisible signals through the air!"],
    [12.03, 14.86, "You mean this little box sends the internet?"],
    [14.94, 23.31, "Yes! It's called a router. It sends and receives data using radio waves."],
    [23.43, 25.70, "But why can't we see these signals?"],
    [25.78, 35.06, "Because they are radio waves! Just like a radio receives music, Wi-Fi delivers data."],
    [35.18, 37.33, "So can it even pass through walls?"],
    [37.41, 43.75, "Yes! But thick walls, distance, and obstacles can weaken the signal."],
    [43.88, 47.07, "Wait a minute! So is Wi-Fi itself the internet?"],
    [47.15, 57.09, "No! The internet comes from outside via cable. Wi-Fi just connects your device wirelessly to the router!"],
    [57.23, 62.08, "Whoa! So invisible signals are travelling around my room all the time?"],
    [62.16, 68.87, "Exactly! And that's how hidden tech secrets are revealed on Story oFF Secret!"],
    [68.95, 71.49, "The next secret better be just as fun!"]
  ];

  window.registerWifiCaptions = function registerWifiCaptions(master) {
    var box = document.getElementById("cap_box");
    var txt = document.getElementById("cap_txt");
    if (!box || !txt) return;

    var tl = gsap.timeline();
    tl.set(box, { opacity: 0 }, 0);

    CUES.forEach(function (c) {
      var s = c[0], e = c[1], line = c[2];
      tl.call(function () { txt.textContent = line; }, null, s);
      tl.to(box, { opacity: 1, duration: 0.16 }, s);
      tl.to(box, { opacity: 0, duration: 0.16 }, e);
    });

    master.add(tl, 0);
  };
})();

