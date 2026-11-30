/**
 * Calls `onActive` with the index of the target that crosses the middle band of the viewport.
 * Shared by the feature story (home) and the table of contents (features page).
 */
export function observeActive(targets: Element[], onActive: (index: number) => void): void {
  if (!targets.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onActive(targets.indexOf(entry.target));
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  targets.forEach((t) => observer.observe(t));
}
