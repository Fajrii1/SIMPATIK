import { useEffect, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../lib/gsap';

const REVEAL_SELECTOR = '[data-reveal]';

/**
 * Cari elemen leluhur yang menjadi wadah scroll (mis. <main> pada MainLayout).
 * ScrollTrigger membutuhkan `scroller` yang tepat agar posisi trigger akurat.
 */
function findScrollParent(node: HTMLElement): HTMLElement | null {
  let current: HTMLElement | null = node;
  while (current) {
    const overflowY = getComputedStyle(current).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

/**
 * Animasi muncul (fade + geser naik) untuk setiap elemen bertanda `data-reveal`
 * ketika elemen tersebut masuk ke area pandang. Bekerja pada container yang
 * bisa di-scroll, termasuk konten yang baru dirender setelah data API dimuat.
 *
 * Atribut opsional:
 * - `data-reveal-delay="0.15"` untuk menunda animasi (detik).
 */
export function useScrollReveal(container: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = container.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scroller = findScrollParent(root) ?? undefined;
    const revealed = new WeakSet<HTMLElement>();
    const tweens: gsap.core.Tween[] = [];
    let frame = 0;

    const setup = () => {
      root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        if (revealed.has(el)) return;
        revealed.add(el);

        const delay = Number(el.dataset.revealDelay ?? 0);

        tweens.push(
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            delay: Number.isFinite(delay) ? delay : 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          })
        );
      });

      if (tweens.length) ScrollTrigger.refresh();
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(setup);
    };

    setup();

    // Konten dashboard baru muncul setelah data API selesai dimuat.
    const observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };
  }, [container, pathname]);
}
