window.boot = {
  el: document.getElementById('boot'),
  fill: document.getElementById('boot-fill'),
  line: document.getElementById('boot-line'),
  pct: document.getElementById('boot-pct'),
  start: performance.now(),
  min: 900,
  steps: [
    [20, 'Standby.'],
    [55, 'Loading cards.'],
    [85, 'Syncing progress.'],
    [100, 'Cleared hot.']
  ],
  set(i) {
    if (!this.el || !this.el.isConnected) return;
    const [pct, text] = this.steps[i];
    this.fill.style.width = pct + '%';
    this.line.textContent = text;
    this.pct.textContent = String(pct).padStart(2, '0') + '%';
  },
  finish() {
    if (!this.el || !this.el.isConnected) return;
    try { sessionStorage.setItem('booted', '1'); } catch (e) {}
    this.set(3);
    const wait = Math.max(0, this.min - (performance.now() - this.start));
    setTimeout(() => this.el.classList.add('done'), wait + 250);
    setTimeout(() => this.el.remove(), wait + 800);
  }
};

if (window.boot.el && window.boot.el.isConnected) {
  window.boot.set(0);
  requestAnimationFrame(() => window.boot.set(1));
  window.addEventListener('load', () => window.boot.set(2));
  setTimeout(() => window.boot.finish(), 8000);
}