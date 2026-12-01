// Lenis instance of the page scroll container (set in App.jsx); null when smooth scrolling is off.
let lenis = null;
export const setLenis = (instance) => {
  lenis = instance;
};

// Shifts the page scroll by delta (e.g. after a section above the fold changes height) without a visible jump.
// While Lenis animates a wheel scroll it ignores outside scrollTop changes and overwrites them on its next frame,
// so the shift goes through Lenis, and the wheel distance still left to travel carries on from the new position.
export function shiftScroll(scrollEl, delta) {
  if (!lenis) {
    scrollEl.scrollTop += delta;
    return;
  }
  const ahead = lenis.targetScroll - lenis.animatedScroll;
  lenis.scrollTo(lenis.animatedScroll + delta, { immediate: true, force: true });
  if (ahead) lenis.scrollTo(lenis.animatedScroll + ahead, { programmatic: false });
}
