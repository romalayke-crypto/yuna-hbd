/* ============================================================
   ЮНА · комикс — вся интерактивность
   без библиотек, работает офлайн
   ============================================================ */
(function () {
  "use strict";

  var HEART = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-heart"></use></svg>';
  var STAR = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"></use></svg>';
  var SPARK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-spark"></use></svg>';

  /* ---------- сердечки ---------- */
  function spawnHeart(x, y, power) {
    var el = document.createElement("span");
    el.className = "heart-fly";
    el.innerHTML = HEART;
    var size = 16 + Math.random() * 18;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.setProperty("--dx", (Math.random() - 0.5) * 190 * power + "px");
    el.style.setProperty("--dy", (-80 - Math.random() * 170) * power + "px");
    el.style.setProperty("--rot", Math.round(Math.random() * 90 - 45) + "deg");
    document.body.appendChild(el);
    window.setTimeout(function () { el.remove(); }, 1400);
  }

  function burstFrom(el, count) {
    var r = el.getBoundingClientRect();
    var n = count || 5;
    for (var i = 0; i < n; i++) {
      (function (i) {
        window.setTimeout(function () {
          spawnHeart(
            r.left + r.width * (0.15 + Math.random() * 0.7),
            r.top + r.height * (0.2 + Math.random() * 0.5),
            1
          );
        }, i * 65);
      })(i);
    }
  }

  /* ---------- конфетти ---------- */
  function confetti(count) {
    var colors = ["#ff2f86", "#ff6cb0", "#ffe165", "#93ebff", "#b9f5cf", "#ffffff"];
    var n = count || 36;
    for (var i = 0; i < n; i++) {
      (function (i) {
        var c = document.createElement("span");
        c.className = "confetti";
        c.innerHTML = Math.random() < 0.55 ? HEART : (Math.random() < 0.5 ? STAR : SPARK);
        c.style.left = Math.random() * 100 + "vw";
        c.style.color = colors[i % colors.length];
        c.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";
        c.style.setProperty("--dur", (2.2 + Math.random() * 1.8).toFixed(2) + "s");
        c.style.setProperty("--rot", Math.round(360 + Math.random() * 540) + "deg");
        var s = 12 + Math.random() * 16;
        c.style.width = s + "px";
        c.style.height = s + "px";
        document.body.appendChild(c);
        window.setTimeout(function () { c.remove(); }, 4800);
      })(i);
    }
  }

  /* ---------- кнопки-якоря ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-scroll]"), function (btn) {
    btn.addEventListener("click", function () {
      var target = document.querySelector(btn.getAttribute("data-scroll"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      burstFrom(btn, 4);
    });
  });

  /* ---------- появление панелей ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -30px 0px" });
    Array.prototype.forEach.call(revealItems, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealItems, function (el) { el.classList.add("is-in"); });
  }

  /* ---------- кнопки нежности ---------- */
  var replyBox = document.getElementById("replyBox");
  var hugCounter = document.getElementById("hugCount");
  var hugs = 0;

  Array.prototype.forEach.call(document.querySelectorAll("[data-reply]"), function (btn) {
    btn.addEventListener("click", function () {
      replyBox.textContent = btn.getAttribute("data-reply");
      replyBox.style.animation = "none";
      void replyBox.offsetWidth;
      replyBox.style.animation = "pop .34s cubic-bezier(.2,.9,.3,1.3)";
      burstFrom(btn, parseInt(btn.getAttribute("data-hearts"), 10) || 4);
      hugs += 1;
      if (hugCounter) hugCounter.textContent = hugs;
    });
  });

  /* ---------- комплименты ---------- */
  var compliments = [
    "у тебя самый заразительный смех. я слышу его даже в голосовых.",
    "мне нравится твоё «доброе утро» больше, чем само утро.",
    "с тобой скучные дела превращаются в приключения.",
    "ты умеешь слушать так, что становится легче дышать.",
    "мне нравится, как ты злишься: смешно и очень мило.",
    "ты — мой любимый человек и лучший план на любой вечер.",
    "с тобой даже молчать интересно.",
    "ты сильная. но со мной можно быть слабой — это разрешено.",
    "я влюбляюсь заново каждый раз, когда вижу твоё «онлайн».",
    "твоя забота — самое тёплое, что со мной случалось.",
    "ты умеешь делать обычный вторник особенным.",
    "мне повезло. очень. и я это помню."
  ];
  var lastCompliment = -1;

  var complimentBtn = document.getElementById("complimentBtn");
  if (complimentBtn) {
    complimentBtn.addEventListener("click", function () {
      var i = lastCompliment;
      while (i === lastCompliment) i = Math.floor(Math.random() * compliments.length);
      lastCompliment = i;
      replyBox.textContent = compliments[i];
      replyBox.style.animation = "none";
      void replyBox.offsetWidth;
      replyBox.style.animation = "pop .34s cubic-bezier(.2,.9,.3,1.3)";
      burstFrom(complimentBtn, 5);
    });
  }

  /* ---------- подарок ---------- */
  var gift = document.querySelector(".gift");
  var giftBtn = document.getElementById("giftBtn");
  var letter = document.getElementById("letter");

  if (giftBtn && gift && letter) {
    giftBtn.addEventListener("click", function () {
      var open = !gift.classList.contains("is-open");
      gift.classList.toggle("is-open", open);
      letter.setAttribute("aria-hidden", String(!open));
      giftBtn.innerHTML = open
        ? 'прочитать ещё раз ' + HEART
        : 'открыть подарок <svg class="ico" viewBox="0 0 24 24"><use href="#i-mail"></use></svg>';

      if (open) {
        confetti(44);
        burstFrom(giftBtn, 6);
        window.setTimeout(function () {
          letter.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
      }
    });
  }

  /* ---------- шкатулка ---------- */
  var mb = document.getElementById("mb");
  var boxBtn = document.getElementById("boxBtn");
  var soundBtn = document.getElementById("soundBtn");
  var boxsay = document.getElementById("boxsay");

  if (mb && "IntersectionObserver" in window) {
    var mbIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          mb.classList.add("is-here");
          mbIO.disconnect();
        }
      });
    }, { threshold: 0.22 });
    mbIO.observe(mb);
  } else if (mb) {
    mb.classList.add("is-here");
  }

  /* ---------- музыкальная шкатулка: звук ---------- */
  var AC = window.AudioContext || window.webkitAudioContext;
  var actx = null, master = null;
  var musicPlaying = false, soundOn = true, loopTimer = null;

  var F = {
    F2: 87.31, G2: 98.0, A2: 110.0, B2: 123.47,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0
  };
  var BEAT = 0.63;

  var MELODY = [
    ["G4", 0, 0.5], ["G4", 0.5, 0.5], ["A4", 1, 1], ["G4", 2, 1], ["C5", 3, 1], ["B4", 4, 2],
    ["G4", 6, 0.5], ["G4", 6.5, 0.5], ["A4", 7, 1], ["G4", 8, 1], ["D5", 9, 1], ["C5", 10, 2],
    ["G4", 12, 0.5], ["G4", 12.5, 0.5], ["G5", 13, 1], ["E5", 14, 1], ["C5", 15, 1], ["B4", 16, 1], ["A4", 17, 2],
    ["F5", 18, 0.5], ["F5", 18.5, 0.5], ["E5", 19, 1], ["C5", 20, 1], ["D5", 21, 1], ["C5", 22, 2]
  ];
  var CHORDS = [
    [0, "C3", ["E4", "G4"]],
    [3, "G2", ["D4", "F4"]],
    [6, "G2", ["D4", "G4"]],
    [9, "C3", ["E4", "G4"]],
    [12, "C3", ["E4", "G4"]],
    [15, "G2", ["D4", "G4"]],
    [18, "F2", ["C4", "A4"]],
    [21, "C3", ["E4", "G4"]]
  ];

  function ensureAudio() {
    if (!AC) return false;
    if (!actx) {
      actx = new AC();
      master = actx.createGain();
      master.gain.value = 0;
      master.connect(actx.destination);
      window.__mb = { actx: actx, master: master };
    }
    if (actx.state === "suspended") actx.resume();
    return true;
  }

  function chime(freq, when, ring, vol) {
    if (!freq) return;
    var g = actx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(vol, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + ring);
    g.connect(master);

    var parts = [[1, 1], [2, 0.32], [3.01, 0.1], [4.18, 0.045]];
    for (var i = 0; i < parts.length; i++) {
      (function (p) {
        var o = actx.createOscillator();
        var og = actx.createGain();
        o.type = "sine";
        o.frequency.value = freq * p[0];
        og.gain.value = p[1];
        o.connect(og);
        og.connect(g);
        o.start(when);
        o.stop(when + ring + 0.05);
      })(parts[i]);
    }
  }

  function scheduleMelody() {
    var t0 = actx.currentTime + 0.55;
    var i, n;
    for (i = 0; i < MELODY.length; i++) {
      n = MELODY[i];
      chime(F[n[0]], t0 + n[1] * BEAT, 1.15 + n[2] * 0.34, 0.19);
    }
    for (i = 0; i < CHORDS.length; i++) {
      var bar = CHORDS[i];
      chime(F[bar[1]], t0 + bar[0] * BEAT, 1.5, 0.085);
      chime(F[bar[2][0]], t0 + (bar[0] + 1) * BEAT, 1.0, 0.05);
      chime(F[bar[2][1]], t0 + (bar[0] + 2) * BEAT, 1.0, 0.05);
    }
    var total = 24 * BEAT + 1.15;
    loopTimer = window.setTimeout(function () {
      if (musicPlaying) scheduleMelody();
    }, total * 1000);
  }

  function fadeMaster(to, sec) {
    if (!master) return;
    var now = actx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(to, now + sec);
  }

  function startMusic() {
    if (!ensureAudio()) return;
    if (musicPlaying) return;
    musicPlaying = true;
    fadeMaster(soundOn ? 0.55 : 0, 0.4);
    scheduleMelody();
  }

  function stopMusic() {
    musicPlaying = false;
    if (loopTimer) {
      window.clearTimeout(loopTimer);
      loopTimer = null;
    }
    if (master) fadeMaster(0, 0.35);
  }

  var boxOpen = false;

  function setBoxButton(open) {
    boxBtn.innerHTML = open
      ? 'закрыть шкатулку ' + HEART
      : 'открыть ещё раз ' + HEART;
  }

  if (boxBtn && mb) {
    boxBtn.addEventListener("click", function () {
      if (!boxOpen) {
        boxOpen = true;
        mb.classList.add("is-open");
        boxsay.setAttribute("aria-hidden", "false");
        setBoxButton(true);
        if (soundBtn) {
          soundBtn.hidden = false;
          soundBtn.setAttribute("aria-pressed", String(soundOn));
        }
        startMusic();
        confetti(46);
        burstFrom(boxBtn, 7);
      } else {
        boxOpen = false;
        mb.classList.remove("is-open");
        boxsay.setAttribute("aria-hidden", "true");
        stopMusic();
        setBoxButton(false);
      }
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      soundOn = !soundOn;
      soundBtn.setAttribute("aria-pressed", String(soundOn));
      if (master) fadeMaster(soundOn && musicPlaying ? 0.55 : 0, 0.2);
    });
  }

  /* ---------- маленький секрет в подвале ---------- */
  var secretBtn = document.getElementById("secretBtn");
  var secretText = document.getElementById("secretText");
  var secrets = [
    "ты — мой любимый человек. это не секрет, но я повторю.",
    "иногда я смотрю на тебя и забываю, что хотел сказать.",
    "я горжусь тобой сильнее, чем говорю вслух.",
    "если бы можно было выбрать заново — я бы выбрал тебя. сразу. без раздумий."
  ];
  var secretIndex = 0;

  if (secretBtn) {
    secretBtn.addEventListener("click", function () {
      secretText.textContent = secrets[secretIndex % secrets.length];
      secretIndex += 1;
      burstFrom(secretBtn, 5);
      if (secretIndex === secrets.length) confetti(22);
    });
  }

  /* ---------- сердечко по клику на имя ---------- */
  var nameEl = document.querySelector(".hero__name-in");
  if (nameEl) {
    nameEl.style.cursor = "pointer";
    nameEl.addEventListener("click", function () {
      burstFrom(nameEl, 8);
      nameEl.animate(
        [{ transform: "scale(1) rotate(0)" }, { transform: "scale(1.04) rotate(-1.5deg)" }, { transform: "scale(1) rotate(0)" }],
        { duration: 420, easing: "ease-out" }
      );
    });
  }
})();
