// The last box plus the footer fill exactly one screen, so the box needs the real footer height.
const footer = document.getElementById('footer') || document.querySelector('footer');
if (footer) {
  const measure = () => document.documentElement.style.setProperty('--footer-height', `${footer.getBoundingClientRect().height}px`);
  measure();
  new ResizeObserver(measure).observe(footer);
}
