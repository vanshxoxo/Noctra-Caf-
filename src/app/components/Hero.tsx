import { useEffect, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Coffee, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  const particlePositions = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        left: `${10 + (i * 9) % 85}%`,
        top: `${15 + (i * 13) % 70}%`,
        size: 22 + (i % 4) * 6,
      })),
    []
  );

  useEffect(() => {
    if (!heroRef.current || !textRef.current) return;

    const parallax = gsap.to(heroRef.current, {
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
      y: 100,
      opacity: 0.35,
      ease: 'none',
    });

    gsap.from(textRef.current.children, {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.2,
    });

    if (particlesRef.current) {
      const particles = particlesRef.current.children;
      const tweens = Array.from(particles).map((particle, i) =>
        gsap.to(particle, {
          y: -24,
          x: (i % 2 === 0 ? 1 : -1) * 8,
          duration: 3.5 + (i % 3),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.25,
        })
      );

      return () => {
        parallax.scrollTrigger?.kill();
        parallax.kill();
        tweens.forEach((t) => t.kill());
      };
    }

    return () => {
      parallax.scrollTrigger?.kill();
      parallax.kill();
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#FAF6F1] via-[#F5EFE7] to-[#E7DCC8]">
      <div
        ref={heroRef}
        className="absolute inset-0 z-0 gpu-layer"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1502920764203-b859c2384716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
        }}
      />

      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#FAF6F1]/30 via-[#FAF6F1]/50 to-[#FAF6F1]" />

      <div ref={particlesRef} className="absolute inset-0 z-10 pointer-events-none">
        {particlePositions.map((p, i) => (
          <div
            key={i}
            className="absolute gpu-layer"
            style={{ left: p.left, top: p.top }}
          >
            <Coffee className="text-[#3E2723]/12" size={p.size} style={{ filter: 'blur(1px)' }} />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-28 h-28 rounded-full bg-white/8 blur-3xl gpu-layer"
            style={{ left: `${15 + i * 14}%`, bottom: '18%' }}
            animate={{
              y: [-60, -320],
              opacity: [0, 0.25, 0],
              scale: [0.85, 1.35],
            }}
            transition={{
              duration: 9 + i,
              repeat: Infinity,
              delay: i * 1.8,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-30 flex h-full items-center justify-center px-6">
        <div ref={textRef} className="text-center max-w-5xl">
          <motion.div
            className="mb-6 flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <Sparkles className="text-[#D4AF37]" size={24} />
            <span className="text-[#4E342E] tracking-[0.3em] uppercase text-sm font-semibold">
              Est. 2024
            </span>
            <Sparkles className="text-[#D4AF37]" size={24} />
          </motion.div>

          <h1 className="brand-title text-6xl md:text-8xl lg:text-[7.5rem] font-bold mb-6 tracking-tight leading-[0.95] text-[#3E2723]">
            Noctra Café
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-[#3E2723] font-light mb-4 italic font-['Cormorant']">
            A Luxurious Journey of Italian & Parisian Flavors
          </p>

          <p className="text-base md:text-lg text-[#4E342E] max-w-2xl mx-auto mb-12 leading-relaxed">
            Where artisanal coffee meets culinary excellence in an atmosphere of organic luxury
            and timeless elegance
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-[#3E2723] text-[#FAF6F1] rounded-full font-medium text-lg shadow-xl hover:shadow-2xl transition-shadow duration-400 hover:bg-[#4E342E] ring-1 ring-[#D4AF37]/20"
            >
              Explore Menu
            </motion.a>

            <motion.a
              href="#reservations"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="glass-luxury px-10 py-4 text-[#3E2723] rounded-full font-medium text-lg border-2 border-[#D4AF37]/60 shadow-xl hover:shadow-2xl transition-all duration-400 hover:border-[#D4AF37]"
            >
              Reserve Table
            </motion.a>
          </div>

          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-6 h-10 border-2 border-[#3E2723]/35 rounded-full flex items-start justify-center p-2">
              <motion.div
                className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
