
/* ==========================================
   ASOMI ENTERPRISE
   HAPPY NEW YEAR 2027
   COMPLETE JAVASCRIPT
========================================== */


/* ==========================================
   1. FIREWORKS ANIMATION
========================================== */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width;
let height;

let particles = [];

const colors = [
  "#f4d58b",
  "#d94c42",
  "#9bc9a8",
  "#fff0c7",
  "#d8a94f"
];


function resizeCanvas() {

  const ratio = window.devicePixelRatio || 1;

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


/* FIREWORK BURST */

function burst(x, y) {

  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  for (let i = 0; i < 62; i++) {

    const angle = Math.random() * Math.PI * 2;

    const speed = 1.1 + Math.random() * 4.2;

    particles.push({

      x: x,
      y: y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      life: 65 + Math.random() * 25,
      max: 90,

      color: color,

      size: 1 + Math.random() * 2

    });

  }

}


/* RANDOM FIREWORK */

function launchFirework() {

  const x = 70 + Math.random() * (width - 140);

  const y = 70 + Math.random() * height * 0.42;

  burst(x, y);

}


let lastLaunch = 0;


function animate(time) {

  ctx.clearRect(0, 0, width, height);

  if (time - lastLaunch > 1250) {

    launchFirework();

    lastLaunch = time;

  }

  particles = particles.filter(p => p.life > 0);

  for (const p of particles) {

    p.x += p.vx;
    p.y += p.vy;

    p.vy += 0.025;
    p.vx *= 0.992;

    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / p.max);

    ctx.fillStyle = p.color;

    ctx.beginPath();

    ctx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI * 2
    );

    ctx.fill();

  }

  ctx.globalAlpha = 1;

  requestAnimationFrame(animate);

}

requestAnimationFrame(animate);


/* ==========================================
   2. WISH POPUP
========================================== */

const modal = document.getElementById("wishModal");

const wishButton = document.getElementById("wishBtn");

const closeButton = document.getElementById("closeBtn");


wishButton.addEventListener("click", () => {

  modal.classList.add("show");

  modal.setAttribute("aria-hidden", "false");

});


function closeModal() {

  modal.classList.remove("show");

  modal.setAttribute("aria-hidden", "true");

}


closeButton.addEventListener("click", closeModal);


modal.addEventListener("click", (event) => {

  if (event.target === modal) {

    closeModal();

  }

});


document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    closeModal();

  }

});


/* ==========================================
   3. COPY WISH
========================================== */

const wishText =
  "শুভ নৱবৰ্ষ ২০২৭! আপোনাৰ প্ৰতিটো দিন হাঁহি, মৰম আৰু আশাৰে ভৰি পৰক। নতুন বছৰৰ বহুত বহুত শুভেচ্ছা!";


const copyButton = document.getElementById("copyBtn");

const copyStatus = document.getElementById("copyStatus");


copyButton.addEventListener("click", async () => {

  try {

    await navigator.clipboard.writeText(wishText);

    copyStatus.textContent = "Wish copied successfully!";

  }

  catch (error) {

    copyStatus.textContent = wishText;

  }

});


/* ==========================================
   4. WHATSAPP SHARE
========================================== */

const whatsappButton = document.getElementById("whatsappBtn");


whatsappButton.addEventListener("click", async () => {

  const message =
    "🌸 শুভ নৱবৰ্ষ ২০২৭! 🌸\n\n" +
    "নতুন বছৰে আপোনাৰ জীৱনলৈ কঢ়িয়াই আনক সুখ, শান্তি, সুস্বাস্থ্য আৰু সফলতা।\n\n" +
    "Wishing you and your family a very Happy New Year 2027!\n\n" +
    "— ASOMI ENTERPRISE";

  const pageLink = window.location.href;

  const shareText = message + "\n\n" + pageLink;

  if (navigator.share) {

    try {

      await navigator.share({

        title: "Happy New Year 2027",

        text: message,

        url: pageLink

      });

    }

    catch (error) {

      if (error.name !== "AbortError") {

        openWhatsApp(shareText);

      }

    }

  }

  else {

    openWhatsApp(shareText);

  }

});


function openWhatsApp(text) {

  const url =
    "https://wa.me/?text=" + encodeURIComponent(text);

  window.open(url, "_blank");

}


/* ==========================================
   5. SOUND ON / OFF
========================================== */

let audioContext = null;

const soundButton = document.getElementById("soundBtn");

const soundText = document.getElementById("soundText");


soundButton.addEventListener("click", () => {

  const enabled =
    soundButton.getAttribute("aria-pressed") !== "true";

  soundButton.setAttribute(
    "aria-pressed",
    String(enabled)
  );

  soundText.textContent =
    enabled ? "Sound on" : "Sound off";


  if (enabled) {

    try {

      audioContext = audioContext ||
        new (window.AudioContext || window.webkitAudioContext)();

      if (audioContext.state === "suspended") {

        audioContext.resume();

      }

      [523.25, 659.25, 783.99].forEach((frequency, index) => {

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        const startTime =
          audioContext.currentTime + index * 0.18;

        oscillator.frequency.value = frequency;

        oscillator.type = "sine";

        gain.gain.setValueAtTime(0.0001, startTime);

        gain.gain.exponentialRampToValueAtTime(
          0.07,
          startTime + 0.03
        );

        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          startTime + 0.5
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start(startTime);

        oscillator.stop(startTime + 0.55);

      });

    }

    catch (error) {

      console.log("Audio is not supported.");

    }

  }

  else if (audioContext) {

    audioContext.suspend();

  }

});


/* ==========================================
   6. CONSOLE MESSAGE
========================================== */

console.log(
  "ASOMI ENTERPRISE - HAPPY NEW YEAR 2027"
);
