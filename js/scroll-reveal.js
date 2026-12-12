  /** scroll-reveal: fades each card in the first time it enters the screen */

    (function () {
      // 1. Find every card on the page.
      const cards = document.querySelectorAll('.card');

      // Fallback: if the browser has no IntersectionObserver, just show everything.
      if (!('IntersectionObserver' in window)) {
        cards.forEach(function (card) {
          card.classList.remove('card-hidden');
        });
        return;
      }

      // 2. Watch for cards entering the viewport.
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          // Remove the hidden class so the CSS transition fades the card in.
          entry.target.classList.remove('card-hidden');

          // We only need to reveal each card once.
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.15 }); // reveal when ~15% of the card is visible

      // 3. Start watching each card.
      cards.forEach(function (card) {
        observer.observe(card);
      });
    })();