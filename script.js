
/* ==========================================
   ASOMI ENTERPRISE | NEW YEAR 2027
   FIREWORKS + WISH + WHATSAPP + SOUND
========================================== */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* FIREWORKS */

let particles = [];
let rockets = [];

const colors = [
  "#f6d98c",
  "#ffffff",
  "#e8c77b",
  "#e65d50",
  "#67d6a0",
  "#f7a84b"
];

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;

    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;

    this.alpha = 1;
    this.decay = Math.random() * 0.015 + 0.009;
    this.size = Math.random() * 2.5 + 1;
    this.gravity = 0.035;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    this.vy += this.gravity;
    this.vx *= 0.985;
    this.vy *= 0.985;

    this.alpha -= this.decay;
  }

  draw() {
    ctx.globalAlpha = Math.max(this.alpha, 0);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

class Rocket {
  constructor() {
    this.x = Math.random() * width;
    this.y = height + 10;

    this.targetY = Math.random() * height * 0.48 + 50;
    this.speed = Math.random() * 3 + 5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.y -= this.speed;

    if (this.y <= this.targetY) {
      this.explode();
      return false;
    }

    return true;
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  explode() {
    const count = 45 + Math.floor(Math.random() * 35);

    for (let i = 0; i < count; i++) {
      particles.push(new Particle(this.x, this.y, this.color));
    }
  }
}

let lastLaunch = 0;

function animateFireworks(timestamp) {
  ctx.clearRect(0, 0, width, height);

  if (timestamp - lastLaunch > 950 + Math.random() * 700) {
    if (rockets.length < 4) {
      rockets.push(new Rocket());
    }

    lastLaunch = timestamp;
  }

  rockets = rockets.filter(rocket => {
    const active = rocket.update();
    if (active) rocket.draw();
    return active;
  });

  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  particles = particles.filter(p => p.alpha > 0);

  requestAnimationFrame(animateFireworks);
}

requestAnimationFrame(animateFireworks);

/* WISH POPUP */

const wishBtn = document.getElementById("wishBtn");
const closeBtn = document.getElementById("closeBtn");
const wishModal = document.getElementById("wishModal");
const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");

function openWish() {
  wishModal.classList.add("show");
  wishModal.setAttribute("aria-hidden", "false");
}

function closeWish() {
  wishModal.classList.remove("show");
  wishModal.setAttribute("aria-hidden", "true");
}

wishBtn.addEventListener("click", openWish);
closeBtn.addEventListener("click", closeWish);

wishModal.addEventListener("click", function(event) {
  if (event.target === wishModal) {
    closeWish();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeWish();
  }
});

/* COPY WISH */

const wishText =
  "শুভ নৱবৰ্ষ ২০২৭! আপোনাৰ প্ৰতিটো দিন হাঁহি, মৰম আৰু আশাৰে ভৰি পৰক। সুখ, শান্তি, সুস্বাস্থ্য আৰু সফলতাৰ আন্তৰিক শুভেচ্ছা।";

copyBtn.addEventListener("click", async function() {
  try {
    await navigator.clipboard.writeText(wishText);
    copyStatus.textContent = "✓ Wish copied successfully!";
  } catch (error) {
    copyStatus.textContent = "Please copy this wish manually.";
  }
});

/* WHATSAPP SHARE */

const whatsappBtn = document.getElementById("whatsappBtn");

whatsappBtn.addEventListener("click", async function() {
  const shareText =
    "🎉 শুভ নৱবৰ্ষ ২০২৭ 🎉\n\n" +
    "নতুন বছৰে আপোনাৰ জীৱনলৈ কঢ়িয়াই আনক সুখ, শান্তি, সুস্বাস্থ্য আৰু সফলতা।\n\n" +
    "Happy New Year 2027!\n" +
    "With best wishes from ASOMI ENTERPRISE ❤️";

  const shareData = {
    title: "শুভ নৱবৰ্ষ ২০২৭",
    text: shareText,
    url: window.location.protocol.startsWith("http")
      ? window.location.href
      : ""
  };

  if (navigator.share && window.isSecureContext) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(
      shareText + (shareData.url ? "\n\n" + shareData.url : "")
    );

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

/* SOUND BUTTON */

const soundBtn = document.getElementById("soundBtn");
const soundText = document.getElementById("soundText");
const soundIcon = document.getElementById("soundIcon");

let audioContext = null;
let soundEnabled = false;
let soundTimer = null;

function playTone() {
  if (!audioContext || !soundEnabled) return;

  const notes = [523.25, 659.25, 783.99, 1046.5];
  const frequency = notes[Math.floor(Math.random() * notes.length)];

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.035,
    audioContext.currentTime + 0.05
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + 0.65
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.7);
}

soundBtn.addEventListener("click", async function() {
  try {
    if (!audioContext) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) {
        soundText.textContent = "NOT SUPPORTED";
        return;
      }

      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    soundEnabled = !soundEnabled;

    if (soundEnabled) {
      soundText.textContent = "SOUND ON";
      soundIcon.textContent = "♫";

      playTone();
      soundTimer = setInterval(playTone, 1500);
    } else {
      soundText.textContent = "SOUND OFF";
      soundIcon.textContent = "♪";

      clearInterval(soundTimer);
    }
  } catch (error) {
    soundText.textContent = "SOUND OFF";
    soundEnabled = false;
    clearInterval(soundTimer);
  }
});

console.log("ASOMI ENTERPRISE - Happy New Year 2027 Loaded!");
