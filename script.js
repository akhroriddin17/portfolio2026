/* ============================================================
   AKHROROV AKHRORIDDIN — script.js
   ============================================================ */

/* ── PARTICLE CANVAS ───────────────────────────────────────── */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x    = Math.random() * W;
    this.y    = Math.random() * H;
    this.r    = Math.random() * 1.5 + .3;
    this.vx   = (Math.random() - .5) * .3;
    this.vy   = (Math.random() - .5) * .3;
    this.life = Math.random();
    this.maxLife = Math.random() * 200 + 100;
    this.age  = 0;
    const colors = ['rgba(0,245,160,', 'rgba(79,70,229,', 'rgba(247,37,133,'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.x += this.vx; this.y += this.vy; this.age++;
    if (this.age > this.maxLife) this.reset();
  }
  draw() {
    const alpha = Math.sin(Math.PI * this.age / this.maxLife) * .6;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + alpha + ')';
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

(function animParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animParticles);
})();

/* ── TYPEWRITER ────────────────────────────────────────────── */
const roles = ['REEL CREATOR', 'VIDEOGRAPHER', 'MOBILOGRAPHER', 'IT PROGRAMMER'];
let ri = 0, ci = 0, deleting = false;
const twEl = document.getElementById('typewriter');

function typeLoop() {
  const word = roles[ri];
  if (!deleting) {
    twEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typeLoop, 2000); return; }
    setTimeout(typeLoop, 90);
  } else {
    twEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    setTimeout(typeLoop, 50);
  }
}
typeLoop();

/* ── PARALLAX PHOTO ────────────────────────────────────────── */
const photoFrame = document.getElementById('photoFrame');
const hero       = document.getElementById('hero');

hero.addEventListener('mousemove', e => {
  const rect = hero.getBoundingClientRect();
  const cx = rect.width  / 2;
  const cy = rect.height / 2;
  const dx = (e.clientX - rect.left - cx) / cx;
  const dy = (e.clientY - rect.top  - cy) / cy;
  photoFrame.style.transform = `perspective(800px) rotateY(${dx * 6}deg) rotateX(${-dy * 4}deg)`;
});
hero.addEventListener('mouseleave', () => {
  photoFrame.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
});

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: .15 });
reveals.forEach(el => observer.observe(el));

/* ── VIDEO MODAL ───────────────────────────────────────────── */
const modal   = document.getElementById('videoModal');
const video   = document.getElementById('modalVideo');

function openVideo(url) {
  video.src = url;
  video.load();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  video.play().catch(() => {});
}
function closeVideo(e) {
  if (e && e.target !== modal && !e.target.classList.contains('modal-close')) return;
  modal.classList.remove('active');
  video.pause();
  video.removeAttribute('src');
  video.load();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo({target: modal}); });
window.openVideo  = openVideo;
window.closeVideo = closeVideo;

/* ── SKILL CARD HOVER TRAIL ────────────────────────────────── */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - .5) * 2;
    const y = ((e.clientY - r.top)  / r.height - .5) * 2;
    card.style.transform = `translateY(-4px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale(1.04)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── HIRE ME BUTTON RIPPLE ─────────────────────────────────── */
document.querySelector('.hire-me')?.addEventListener('click', function(e) {
  const r = this.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position:absolute;
    border-radius:50%;
    width:6px;height:6px;
    background:rgba(255,255,255,.6);
    left:${e.clientX - r.left - 3}px;
    top:${e.clientY - r.top - 3}px;
    transform:scale(0);
    animation:rippleAnim .6s linear;
    pointer-events:none;
  `;
  if (!this.style.position) this.style.position = 'relative';
  this.style.overflow = 'hidden';
  this.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(40); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* ── WORKS GRID STAGGER ────────────────────────────────────── */
const workCards = document.querySelectorAll('.work-card');
const workObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.parentElement.querySelectorAll('.work-card');
      cards.forEach((c, i) => {
        setTimeout(() => c.classList.add('visible'), i * 100);
      });
      workObs.unobserve(entry.target);
    }
  });
}, { threshold: .1 });
if (workCards[0]) workObs.observe(workCards[0]);

/* ── SMOOTH SCROLL (nav or internal links) ─────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
