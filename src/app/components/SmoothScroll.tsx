import { useEffect } from 'react';
import Lenis from 'lenis';
import { connectLenisToScrollTrigger } from '../utils/gsapLenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.2,
      wheelMultiplier: 0.9,
    });

    const disconnect = connectLenisToScrollTrigger(lenis);

    return () => {
      disconnect();
      lenis.destroy();
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  return <>{children}</>;
}
