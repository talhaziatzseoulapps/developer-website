const root = document.documentElement;
const motionButton = document.querySelector('.motion-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
function updateMotion() {
  root.classList.toggle('motion-paused', paused);
  motionButton.textContent = paused ? 'Motion paused' : 'Pause motion';
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.disabled = reducedMotion.matches;
  motionButton.title = reducedMotion.matches ? 'Reduced motion is enabled in your device settings' : '';
}
motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
reducedMotion.addEventListener('change', event => { paused = event.matches; updateMotion(); });
updateMotion();
document.addEventListener('visibilitychange', () => {
  root.classList.toggle('page-hidden', document.hidden);
});
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  for (const element of document.querySelectorAll('.reveal')) {
    element.classList.add('pending');
    observer.observe(element);
  }
}

if ('IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('motion-offscreen', !entry.isIntersecting);
    }
  }, { rootMargin: '80px' });
  document.querySelectorAll('.hero-art, .value-visual, .studio-band, .principles-strip')
    .forEach(element => motionObserver.observe(element));
}
