(() => {
  const walker = document.querySelector('#netosis-14 video');
  if (!walker || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const playback = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .35) walker.pause();
    else walker.play().catch(() => {}); // Native controls remain available.
  }, { threshold: .35 });
  playback.observe(walker);
})();
