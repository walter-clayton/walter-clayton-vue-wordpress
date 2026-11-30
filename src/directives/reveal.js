// v-reveal: fades an element in the first time it scrolls into view.
// v-reveal="150" waits 150 ms first, to stagger a row of cards.
let observer = null;

const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
  }
  return observer;
};

export default {
  mounted(el, binding) {
    el.classList.add('reveal');
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`;
    // Once faded in, hand the element back to its own transitions (e.g. the card hover lift).
    // 'is-visible' stays, because section-title rules key off it.
    const done = (event) => {
      if (event.target !== el || event.propertyName !== 'opacity') return;
      el.classList.remove('reveal');
      el.style.transitionDelay = '';
      el.removeEventListener('transitionend', done);
    };
    el.addEventListener('transitionend', done);
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    getObserver().observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};
