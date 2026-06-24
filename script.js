/* ===========================
   REASONS YOU'RE AMAZING
   script.js
   =========================== */

// ============================================================
// COMPLIMENTS — add / edit your own here!
// Format: { t: "text", e: "emoji" }
// ============================================================
const comps = [
  { t: "The way your eyes light up when you talk about something you love — it's honestly one of the most beautiful things I've ever seen.", e: "🌸" },
  { t: "You have this rare ability to make people feel genuinely seen. Most people don't know how to do that. You do it effortlessly.", e: "💫" },
  { t: "When you laugh — really laugh — it's contagious in the best possible way. Don't ever tone it down.", e: "😂" },
  { t: "You're kind without being naive. That's a combination that doesn't come easy, and you make it look completely natural.", e: "✨" },
  { t: "There's something about your energy that just makes a room different. Lighter somehow. I notice it every single time.", e: "🌟" },
  { t: "You are so much more capable than you give yourself credit for. Genuinely. That's not encouragement — that's a fact.", e: "💪" },
  { t: "The little things you do — the ones you don't think anyone notices — people notice. I notice.", e: "🌷" },
  { t: "You have excellent taste. In music, in people, in what matters. Trust it more often.", e: "🎵" },
  { t: "When you care about something, you care completely. That kind of depth is rare and it's worth everything.", e: "🔥" },
  { t: "You are braver than you know. The things you've faced quietly would have broken a lot of people.", e: "🦋" },
  { t: "Somehow you manage to be both chaos and calm at once. It should be confusing. It's actually wonderful.", e: "🌊" },
  { t: "Your stubbornness is not a flaw. It means you stand for things. Don't let anyone convince you otherwise.", e: "🌹" },
  { t: "You make ordinary moments feel like they matter. That is a superpower most people spend their whole lives searching for.", e: "⭐" },
  { t: "The way you look when you think no one is watching — completely at peace with yourself — is one of my favourite versions of you.", e: "🌙" },
  { t: "I don't think you realize how many times you've made someone's day better without even trying.", e: "💌" },
  { t: "You remember the things that matter. The small details people mention once and forget you heard. That's a rare kind of care.", e: "🎀" },
  { t: "Your voice when you're excited about something? Genuinely one of the best sounds.", e: "🎶" },
  { t: "You make people want to be better just by being around you. That's not something you can fake.", e: "🌺" },
];

// Track which compliments have been shown
let shown = new Set([0]);
const total = comps.length;

// ============================================================
// COMPLIMENT: show next random unseen compliment
// ============================================================
function nextComp() {
  const available = comps.map((_, i) => i).filter(i => !shown.has(i));

  // If all seen, reset and start again
  if (available.length === 0) shown.clear();

  const pool = available.length > 0 ? available : comps.map((_, i) => i);
  const idx  = pool[Math.floor(Math.random() * pool.length)];
  shown.add(idx);

  const textEl = document.getElementById('compText');

  // Fade out
  textEl.classList.add('out');

  setTimeout(() => {
    textEl.textContent                          = comps[idx].t;
    document.getElementById('compEmoji').textContent  = comps[idx].e;
    document.getElementById('compTag').textContent    = `Reason #${shown.size} of ${total}`;
    document.getElementById('compCounter').textContent = `${shown.size} discovered`;
    document.getElementById('compBar').style.width    = ((shown.size / total) * 100).toFixed(1) + '%';

    // Fade back in
    textEl.classList.remove('out');
  }, 350);

  burstHearts(document.querySelector('.comp-card'));
}

// ============================================================
// HEART BURST ANIMATION
// ============================================================
function burstHearts(target) {
  const rect    = target.getBoundingClientRect();
  const symbols = ['♡', '✿', '✦', '❀', '♡'];
  const colors  = ['#d4606a', '#b8904a', '#e8909a', '#f5c6cb'];

  symbols.forEach((sym, i) => {
    const el = document.createElement('span');
    el.className = 'h-burst';
    el.textContent = sym;
    el.style.cssText = `
      left: ${rect.left + Math.random() * rect.width}px;
      top: ${rect.top + rect.height * 0.4}px;
      color: ${colors[i % colors.length]};
      font-size: ${14 + Math.random() * 14}px;
      animation-delay: ${i * 0.07}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  });
}

// ============================================================
// MEMORY TIMELINE: toggle open / close
// ============================================================
function toggleMem(el) {
  const isOpen = el.classList.contains('open');
  el.classList.toggle('open');
  const hint = el.querySelector('.memory-hint');
  hint.textContent = isOpen
    ? '🔓 Tap to unlock a hidden thought'
    : '🔒 Tap to close';
}

// ============================================================
// ENVELOPES: open once
// ============================================================
function openEnv(el) {
  if (el.classList.contains('opened')) return;
  el.classList.add('opened');
  showToast('💌 Secret unlocked!');
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

// ============================================================
// CANVAS PETAL ANIMATION
// ============================================================
(function initPetals() {
  const canvas = document.getElementById('petalCanvas');
  const ctx    = canvas.getContext('2d');
  let petals   = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function makePetal(randomY) {
    return {
      x:         Math.random() * window.innerWidth,
      y:         randomY ? Math.random() * window.innerHeight : -20,
      size:      6 + Math.random() * 10,
      speed:     0.6 + Math.random() * 1.2,
      drift:     (Math.random() - 0.5) * 0.6,
      rot:       Math.random() * 360,
      rotSpeed:  (Math.random() - 0.5) * 2,
      alpha:     0.3 + Math.random() * 0.4,
      color:     Math.random() > 0.5 ? '#f5c6cb' : '#fce8f0',
    };
  }

  resize();
  window.addEventListener('resize', resize);

  // Seed petals across the full screen on load
  for (let i = 0; i < 22; i++) petals.push(makePetal(true));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Move petal
      p.y   += p.speed;
      p.x   += p.drift;
      p.rot += p.rotSpeed;

      // Reset when off screen
      if (p.y > window.innerHeight + 20) {
        Object.assign(p, makePetal(false));
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
})();

// ============================================================
// SCROLL REVEAL
// ============================================================
(function initReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// ============================================================
// AMBIENT MUSIC (WebAudio API — no external file needed)
// ============================================================
let audioCtx = null;
let playing  = false;
let nodes    = [];

function toggleMusic() {
  const btn = document.getElementById('musicBtn');

  if (!playing) {
    // Start music
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    // Soft C-major chord: C4 E4 G4 C5 E5
    const frequencies = [261.63, 311.13, 392.00, 523.25, 659.25];

    frequencies.forEach((freq, i) => {
      const osc  = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      // Subtle tremolo
      const lfo     = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();

      osc.type            = 'sine';
      osc.frequency.value = freq;

      // Fade in gently
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.038 - i * 0.004, audioCtx.currentTime + 2.5);

      lfo.frequency.value = 0.25 + i * 0.04;
      lfoGain.gain.value  = 0.008;

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      lfo.start();
      osc.start();

      nodes.push(osc, gain, lfo);
    });

    playing = true;
    btn.classList.add('playing');
    btn.textContent = '🎶';
    showToast('🎵 Soft music playing...');

  } else {
    // Stop music — fade out gracefully
    nodes.forEach(n => {
      try {
        if (n instanceof GainNode) {
          n.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
        } else {
          n.stop(audioCtx.currentTime + 1.8);
        }
      } catch (e) { /* already stopped */ }
    });

    nodes = [];
    setTimeout(() => {
      if (audioCtx) { audioCtx.close(); audioCtx = null; }
    }, 2100);

    playing = false;
    btn.classList.remove('playing');
    btn.textContent = '🎵';
  }
}
