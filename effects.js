const revealSelectors = ['.section-heading', '.product-card', '.why-us > div', '.benefits article', '.order > *', '.contact-intro', '.contact-cards article'];
const revealItems = document.querySelectorAll(revealSelectors.join(','));
revealItems.forEach(item => item.classList.add('reveal'));
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('is-visible'));
