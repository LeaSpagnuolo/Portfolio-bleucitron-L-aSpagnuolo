// Interactions légères : apparition progressive des sections au scroll.
const items = document.querySelectorAll('.experience, .project-note, .skills-grid > div');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => { item.classList.add('reveal'); observer.observe(item); });
}
