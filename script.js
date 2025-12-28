let flippedCount = 0;

/* PASSWORD */
function checkPass() {
  const pass = document.getElementById("pass").value;
  if (pass.toLowerCase() === "nikku") {
    hideAll();
    show("envelope");
  } else {
    alert("This love is only for Nikku 💖");
  }
}

function hideAll() {
  document.querySelectorAll(".card").forEach(c => c.classList.add("hidden"));
}

function show(id) {
  document.getElementById(id).classList.remove("hidden");
}

/* LETTER TYPING */
const text = `My dearest Nikku,

Every moment with you feels like a beautiful dream that I never want to wake up from.
You are the most precious person in my life.
Every day with you is a gift, and I’m grateful for every second we share together.
You make me want to be the best version of myself.

With all my love,
Always yours 💕`;

let i = 0;
function openLetter() {
  hideAll();
  show("letter");
  document.getElementById("typedText").innerHTML = "";
  i = 0;
  typeEffect();
}

function typeEffect() {
  if (i < text.length) {
    document.getElementById("typedText").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 35);
  }
}

/* MUSIC */
function playMusic(id) {
  ['song1','song2','song3'].forEach(s => document.getElementById(s).pause());
  document.getElementById(id).play();
}

function pauseMusic(id) {
  document.getElementById(id).pause();
}

function openMusic1() { hideAll(); show("music1"); }
function openMusic2() { hideAll(); show("music2"); }
function openMusic3() { hideAll(); show("music3"); }

/* FLIP CARDS */
function openCards() { hideAll(); show("cards"); }

function flip(card) {
  if (!card.classList.contains("flipped")) {
    card.classList.add("flipped");
    flippedCount++;
  }
  if (flippedCount === 3) {
    setTimeout(() => {
      hideAll();
      show("final-letter");
    }, 800);
  }
}

/* FINAL */
function sealLetter() {
  hideAll();
  show("sealed");
}

function restart() {
  flippedCount = 0;
  document.querySelectorAll(".flip-card").forEach(c => c.classList.remove("flipped"));
  hideAll();
  show("intro");
}

/* VIRTUAL KISS */
setInterval(() => createKiss(), 300); // continuous kiss shower

function createKiss(xPos) {
  const kiss = document.createElement("span");
  kiss.innerHTML = "💋";
  kiss.classList.add("glow-kiss");
  kiss.style.left = xPos !== undefined ? xPos + "px" : Math.random() * 100 + "vw";
  kiss.style.top = "100vh";
  kiss.style.fontSize = (20 + Math.random() * 30) + "px";

  // Color cycling
  const colors = [
    { color: "#ff4d88", shadow: "0 0 5px #ff99cc,0 0 10px #ff99cc,0 0 15px #ff66aa,0 0 20px #ff66aa" },
    { color: "#cc66ff", shadow: "0 0 5px #d699ff,0 0 10px #d699ff,0 0 15px #b366ff,0 0 20px #b366ff" },
    { color: "#ff3366", shadow: "0 0 5px #ff6699,0 0 10px #ff6699,0 0 15px #ff3366,0 0 20px #ff3366" }
  ];
  const chosen = colors[Math.floor(Math.random() * colors.length)];
  kiss.style.color = chosen.color;
  kiss.style.textShadow = chosen.shadow;

  document.body.appendChild(kiss);

  const horizontalShift = (Math.random() - 0.5) * 200;
  const duration = 4000 + Math.random() * 2000;

  kiss.animate([
    { transform: "translate(0,0)", opacity: 1 },
    { transform: `translate(${horizontalShift}px, -120vh)`, opacity: 0 }
  ], { duration: duration, easing: "ease-out" });

  // Cycle colors
  let colorIndex = 0;
  const colorInterval = setInterval(() => {
    colorIndex = (colorIndex + 1) % colors.length;
    kiss.style.color = colors[colorIndex].color;
    kiss.style.textShadow = colors[colorIndex].shadow;
  }, 400);

  setTimeout(() => {
    clearInterval(colorInterval);
    kiss.remove();
  }, duration);
}

function sendKiss() {
  for (let i = 0; i < 5; i++) createKiss();
  alert("💋 A sweet virtual kiss sent to Nikku!");
}
document.getElementById("startMusicBtn").addEventListener("click", () => {
  hideAll();
  show("music1");

  const song1 = document.getElementById("song1");
  // Attempt to play the song
  const playPromise = song1.play();

  // Handle autoplay restrictions
  if (playPromise !== undefined) {
    playPromise.then(() => {
      // Automatic playback started
      console.log("Song 1 playing");
    }).catch(error => {
      // Auto-play was prevented, user must press play
      alert("Please click ▶ Play to start the song");
    });
  }
});
function openMusic2() {
  hideAll();
  show("music2");
  const song2 = document.getElementById("song2");
  song2.play().catch(() => alert("Click ▶ Play to start the song"));
}

function openMusic3() {
  hideAll();
  show("music3");
  const song3 = document.getElementById("song3");
  song3.play().catch(() => alert("Click ▶ Play to start the song"));
}
function pauseAllSongs() {
  ['song1', 'song2', 'song3'].forEach(id => {
    const song = document.getElementById(id);
    if (!song.paused) song.pause();
  });
}
function openMusic1() {
  hideAll();
  show("music1");
  pauseAllSongs();
  document.getElementById("song1").play();
}

function openMusic2() {
  hideAll();
  show("music2");
  pauseAllSongs();
  document.getElementById("song2").play();
}

function openMusic3() {
  hideAll();
  show("music3");
  pauseAllSongs();
  document.getElementById("song3").play();
}
function playMusic(id) {
  pauseAllSongs();
  document.getElementById(id).play();
}

function pauseMusic(id) {
  document.getElementById(id).pause();
}
function pauseAllSongs() {
  ['song1', 'song2', 'song3'].forEach(id => {
    const song = document.getElementById(id);
    if (!song.paused) song.pause();
  });
}

function playMusic(id) {
  pauseAllSongs();
  document.getElementById(id).play();
}

function pauseMusic(id) {
  document.getElementById(id).pause();
}

function openMusic1() {
  hideAll();
  show("music1");
  pauseAllSongs();
  document.getElementById("song1").play();
}

function openMusic2() {
  hideAll();
  show("music2");
  pauseAllSongs();
  document.getElementById("song2").play();
}

function openMusic3() {
  hideAll();
  show("music3");
  pauseAllSongs();
  document.getElementById("song3").play();
}
function sendKissHug() {
  const count = 6; // number of icons per click
  for (let i = 0; i < count; i++) {
    createFloatingIcon('kiss');
    createFloatingIcon('hug');
  }
  alert("💋🤗 Love sent to Nikku!");
}

// Floating icon generator
function createFloatingIcon(type) {
  const icon = document.createElement("span");
  icon.innerHTML = type === 'kiss' ? "💋" : "🤗";
  icon.classList.add(type === 'kiss' ? "glow-kiss" : "glow-hug");

  icon.style.left = Math.random() * 90 + "vw";
  icon.style.top = "80vh";
  icon.style.fontSize = (25 + Math.random() * 25) + "px";

  document.body.appendChild(icon);

  const horizontalShift = (Math.random() - 0.5) * 200;
  const duration = 4000 + Math.random() * 2000;

  icon.animate([
    { transform: "translate(0,0)", opacity: 1 },
    { transform: `translate(${horizontalShift}px, -100vh)`, opacity: 0 }
  ], { duration: duration, easing: "ease-out" });

  setTimeout(() => icon.remove(), duration);
}
// --- Continuous floating kisses (background) ---
setInterval(() => {
  createFloatingIcon('kiss');
}, 400); // one kiss every 0.4s

// --- Tap-triggered extra kisses & hugs ---
function sendKissHug() {
  const count = 6; // number of icons per click
  for (let i = 0; i < count; i++) {
    createFloatingIcon('kiss');
    createFloatingIcon('hug');
  }
  alert("💋🤗 Love sent to Nikku!");
}

// --- Floating icon generator ---
function createFloatingIcon(type) {
  const icon = document.createElement("span");
  icon.innerHTML = type === 'kiss' ? "💋" : "🤗";
  icon.classList.add(type === 'kiss' ? "glow-kiss" : "glow-hug");

  // Random starting position at bottom
  icon.style.left = Math.random() * 90 + "vw";
  icon.style.top = "90vh";
  icon.style.fontSize = (20 + Math.random() * 25) + "px";

  document.body.appendChild(icon);

  // Random drift
  const horizontalShift = (Math.random() - 0.5) * 200;
  const duration = 4000 + Math.random() * 2000;

  icon.animate([
    { transform: "translate(0,0)", opacity: 1 },
    { transform: `translate(${horizontalShift}px, -120vh)`, opacity: 0 }
  ], { duration: duration, easing: "ease-out" });

  // Remove after animation
  setTimeout(() => icon.remove(), duration);
}
const allSongs = document.querySelectorAll("audio");

function playSong(id) {
  allSongs.forEach(song => {
    song.pause();
    song.currentTime = 0;
  });

  document.getElementById(id).play();
}

function pauseSong(id) {
  document.getElementById(id).pause();
}
document.body.addEventListener("click", () => {
  document.querySelectorAll("audio").forEach(a => a.play().then(()=>a.pause()));
}, { once: true });
