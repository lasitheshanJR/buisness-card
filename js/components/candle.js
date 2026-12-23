/* ==========================================================================
   HEIRLOOM BIRTHDAY STORY — CANDLE FINALE
   Blow out candles, confetti, final blessing reveal
   ========================================================================== */

export function initCandle(STORY) {
  const { candle } = STORY;
  const candlesRow = document.getElementById('candlesRow');
  const cakeStage = document.getElementById('cakeStage');
  const cakeGlow = document.getElementById('cakeGlow');
  const finalBlessing = document.getElementById('finalBlessing');
  const blessingText = document.getElementById('finalBlessingText');
  const blessingSign = document.getElementById('finalBlessingSign');

  // Populate text
  document.getElementById('candleEyebrow').textContent = candle.eyebrow;
  document.getElementById('candleTitle').innerHTML = candle.title;
  document.getElementById('candleSubtitle').textContent = candle.subtitle;
  document.getElementById('candleHint').textContent = candle.hint;
  if (blessingText) blessingText.textContent = candle.blessing;
  if (blessingSign) blessingSign.textContent = candle.blessingSign;

  // Create 5 candles
  let candlesLit = 5;
  if (candlesRow) {
    for (let i = 0; i < 5; i++) {
      const candleEl = document.createElement('button');
      candleEl.className = 'candle';
      candleEl.setAttribute('aria-label', `Blow out candle ${i + 1}`);
      candleEl.innerHTML = '<span class="flame"></span><span class="smoke"></span>';
      candleEl.addEventListener('click', () => blowOut(candleEl, i));
      candlesRow.appendChild(candleEl);
    }
  }

  // Confetti canvas
  const canvas = document.getElementById('confettiCanvas');
  let confettiActive = false;
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    function resize() {
      width = canvas.width = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      height = canvas.height = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height - height;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = Math.random() * 6 + 2;
        this.size = Math.random() * 6 + 4;
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        this.life = 1;
        this.decay = Math.random() * 0.015 + 0.01;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
      }
      draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
      }
    }

    function animate() {
      if (!confettiActive) return;
      ctx.clearRect(0, 0, width, height);
      if (Math.random() < 0.3) particles.push(new Particle());
      particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.life <= 0) particles.splice(i, 1);
      });
      requestAnimationFrame(animate);
    }
    window.confettiAnimate = animate;
    animate();
  }

  function showConfetti() {
    if (canvas) confettiActive = true;
    if (cakeGlow) cakeGlow.style.opacity = '0';
  }

  function hideConfetti() {
    if (canvas) confettiActive = false;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function blowOut(candleEl, index) {
    if (candleEl.classList.contains('is-out')) return;
    candleEl.classList.add('is-out');
    candlesLit--;

    if (candlesLit <= 0) {
      if (cakeStage) cakeStage.classList.add('all-blown');
      showConfetti();
      setTimeout(() => {
        if (finalBlessing) finalBlessing.classList.add('is-revealed');
        showToast('All candles blown out — your wish is carried to the stars ✨');
      }, 600);
    }
  }
}