// Reveal sections when scrolled into view
function revealOnScroll() {
  const elements = document.querySelectorAll(
    '.content-section, .cards-container, #effects ul, .solution-grid'
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

// Run on scroll and on page load
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
