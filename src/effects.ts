export function initEffects(): void {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches) {
    return;
  }

  const revealItems = document.querySelectorAll<HTMLElement>('.reveal');
  let observer: IntersectionObserver | undefined;

  if ('IntersectionObserver' in window && revealItems.length > 0) {
    document.documentElement.classList.add('has-scroll-reveal');
    const revealObserver = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.08 },
    );

    observer = revealObserver;
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const glow = document.querySelector<HTMLElement>('.pointer-glow');
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let removePointerListeners = (): void => {};

  if (pointer.matches && glow) {
    const handlePointerMove = (event: PointerEvent): void => {
      if (event.pointerType === 'touch') return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (frame !== 0) return;

      frame = window.requestAnimationFrame(() => {
        glow.style.setProperty('--pointer-x', `${pointerX}px`);
        glow.style.setProperty('--pointer-y', `${pointerY}px`);
        glow.classList.add('pointer-glow--active');
        frame = 0;
      });
    };

    const handlePointerLeave = (): void => {
      glow.classList.remove('pointer-glow--active');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    removePointerListeners = (): void => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      glow.classList.remove('pointer-glow--active');

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };
  }

  motionPreference.addEventListener('change', (event) => {
    if (!event.matches) return;

    observer?.disconnect();
    document.documentElement.classList.remove('has-scroll-reveal');
    revealItems.forEach((item) => item.classList.add('is-visible'));
    removePointerListeners();
  });
}
