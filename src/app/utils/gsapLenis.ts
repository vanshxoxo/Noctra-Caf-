import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/** Wire Lenis smooth scroll to GSAP ScrollTrigger so parallax/reveals stay in sync. */
export function connectLenisToScrollTrigger(lenis: Lenis) {
  lenis.on('scroll', ScrollTrigger.update);

  const tickerRaf = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerRaf);
  gsap.ticker.lagSmoothing(0);

  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      if (arguments.length && value !== undefined) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? 'transform' : 'fixed',
  });

  const onRefresh = () => lenis.resize();
  ScrollTrigger.addEventListener('refresh', onRefresh);
  ScrollTrigger.refresh();

  return () => {
    gsap.ticker.remove(tickerRaf);
    ScrollTrigger.removeEventListener('refresh', onRefresh);
    ScrollTrigger.scrollerProxy(document.documentElement, {});
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}
