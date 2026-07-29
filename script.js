/* ============================================================
   CONFIG — put your WhatsApp community invite link here.
   Example: "https://chat.whatsapp.com/XXXXXXXXXXXXXXXXXXXXXX"
   ============================================================ */
const WHATSAPP_LINK = "https://chat.whatsapp.com/J2VYpan0PRrFxW9d4kTCJr";
document.addEventListener("DOMContentLoaded", () => {
  // Wire up every "Apply Now" button that should open WhatsApp
  const applyButton = document.getElementById("whatsapp-cta");

  if (WHATSAPP_LINK) {
    applyButton.href = WHATSAPP_LINK;
  } else {
    // No link set yet — keep it visibly disabled instead of a dead click
    applyButton.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Add your WhatsApp community link in script.js (WHATSAPP_LINK) to activate this button.");
    });
  }

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ============================================================
   Ambient particle field — quiet, low-opacity "data points"
   drifting behind the page for the sci-fi HUD feel.
   Respects prefers-reduced-motion.
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  let width, height, particles;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(70, Math.floor((width * height) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      vy: Math.random() * 0.15 + 0.03,
      alpha: Math.random() * 0.5 + 0.15,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(79, 243, 255, 1)";
    for (const p of particles) {
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      p.y -= p.vy;
      if (p.y < -4) {
        p.y = height + 4;
        p.x = Math.random() * width;
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
})();
