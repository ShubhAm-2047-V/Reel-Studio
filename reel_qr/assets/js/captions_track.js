(function () {
  var CUES = [
    [0.10, 5.47, "Wait, how does a phone read this black-and-white box in a second?"],
    [5.65, 10.71, "Inside this tiny square is a smart digital secret!"],
    [11.05, 14.31, "What is actually hidden inside these small squares?"],
    [14.50, 19.93, "Each tiny square is binary data — 1s and 0s storing links and text!"],
    [20.25, 24.29, "Then why are there three big squares in the corners?"],
    [24.45, 30.17, "Those Finder Patterns lock the angle so your phone scans from any side!"],
    [30.45, 32.71, "So how does it open a website so fast?"],
    [32.90, 40.78, "The camera reads the grid, the processor decodes the binary, and opens the link!"],
    [40.95, 49.04, "Even if 30% of a QR code is torn or dirty, Error Correction repairs it!"],
    [49.20, 53.16, "Whoa! So it even fixes itself?!"],
    [53.35, 56.91, "That means these tiny squares are way smarter than they look!"],
    [57.10, 62.05, "Yep! Follow Story oFF Secret for more hidden tech secrets!"]
  ];

  window.registerQrCaptions = function registerQrCaptions(master) {
    var box = document.getElementById("cap_box");
    var txt = document.getElementById("cap_txt");
    if (!box || !txt) return;

    var tl = gsap.timeline();
    tl.set(box, { opacity: 0 }, 0);

    CUES.forEach(function (c) {
      var s = c[0];
      var e = c[1];
      var line = c[2];
      tl.call(function () {
        txt.textContent = line;
      }, null, s);
      tl.to(box, { opacity: 1, duration: 0.16 }, s);
      tl.to(box, { opacity: 0, duration: 0.16 }, e);
    });

    master.add(tl, 0);
  };
})();

