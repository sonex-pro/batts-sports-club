/** fades each card in the first time it enters the screen */
(function () {
  const cards = document.querySelectorAll('.card');

  // Old browser: leave the cards visible
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('card-hidden');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  cards.forEach(function (card) {
    card.classList.add('card-hidden');
    observer.observe(card);
  });
})();