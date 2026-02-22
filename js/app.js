(function () {
  'use strict';

  const layer = document.getElementById('animation-layer');
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');

  let activeAnimationId = null;
  let rafId = null;
  let timeoutIds = [];

  function clearLayer() {
    layer.innerHTML = '';
    if (rafId != null) cancelAnimationFrame(rafId);
    timeoutIds.forEach(clearTimeout);
    timeoutIds = [];
    activeAnimationId = null;
  }

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ---- Confetti: falling particles from top ----
  function runConfetti() {
    clearLayer();
    const colors = ['#7c5cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff9f43'];
    const count = 80;
    const particles = [];
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-particle';
      el.style.cssText = [
        'left:' + random(0, 100) + 'vw',
        'width:' + random(6, 14) + 'px',
        'height:' + random(6, 14) + 'px',
        'background:' + pickOne(colors),
        'animation-delay:' + random(0, 1.5) + 's',
        'animation-duration:' + random(2, 3.5) + 's',
        'transform:rotate(' + random(0, 360) + 'deg)',
      ].join(';');
      frag.appendChild(el);
      particles.push({ el, delay: parseFloat(el.style.animationDelay) });
    }
    layer.appendChild(frag);

    const maxDuration = 3.5 + 1.5;
    const tid = setTimeout(() => {
      clearLayer();
    }, (maxDuration + 0.5) * 1000);
    timeoutIds.push(tid);
  }

  // ---- Party popper: burst from center ----
  function runPartyPopper() {
    clearLayer();
    const colors = ['#ff6b9d', '#ffd93d', '#7c5cff', '#6bcb77', '#ff9f43'];
    const count = 60;
    const centerX = 50;
    const centerY = 50;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const velocity = 8 + Math.random() * 12;
      const tx = Math.cos(angle) * velocity * 4;
      const ty = Math.sin(angle) * velocity * 4;
      const size = 4 + Math.random() * 8;
      const duration = 0.8 + Math.random() * 0.6;
      const el = document.createElement('div');
      el.className = 'popper-particle';
      el.style.cssText = [
        'left:' + centerX + 'vw',
        'top:' + centerY + 'vh',
        'width:' + size + 'px',
        'height:' + size + 'px',
        'background:' + pickOne(colors),
        '--tx:' + tx + 'vw',
        '--ty:' + ty + 'vh',
        '--dur:' + duration + 's',
      ].join(';');
      frag.appendChild(el);
    }
    layer.appendChild(frag);

    const tid = setTimeout(() => clearLayer(), 2000);
    timeoutIds.push(tid);
  }

  // ---- Glowing burst: expanding rings ----
  function runGlowingBurst() {
    clearLayer();
    const ringCount = 4;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < ringCount; i++) {
      const el = document.createElement('div');
      el.className = 'burst-ring';
      el.style.cssText = [
        'left:50%',
        'top:50%',
        'animation-delay:' + i * 0.12 + 's',
      ].join(';');
      frag.appendChild(el);
    }
    layer.appendChild(frag);

    const tid = setTimeout(() => clearLayer(), 1600);
    timeoutIds.push(tid);
  }

  const animations = [runConfetti, runPartyPopper, runGlowingBurst];

  function onGreet() {
    const name = nameInput.value.trim();
    greetingOutput.textContent = name ? 'Hello ' + name + '!' : 'Hello!';

    clearLayer();
    pickOne(animations)();
  }

  greetBtn.addEventListener('click', onGreet);
  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') onGreet();
  });
})();
