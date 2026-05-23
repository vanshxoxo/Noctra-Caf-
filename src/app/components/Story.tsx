import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const storyReveal = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Story() {
  const storyRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!storyRef.current || !imageRef.current) return;

    const parallax = gsap.to(imageRef.current, {
      scrollTrigger: {
        trigger: storyRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
      y: -60,
      ease: 'none',
    });

    return () => {
      parallax.scrollTrigger?.kill();
      parallax.kill();
    };
  }, []);

  return (
    <section
      ref={storyRef}
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-[#3E2723]"
    >
      {/* Readability gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 70% 50%, rgba(212, 175, 55, 0.06) 0%, transparent 55%), linear-gradient(180deg, rgba(28, 25, 23, 0.2) 0%, transparent 40%, rgba(28, 25, 23, 0.15) 100%)',
        }}
      />

      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="relative h-[420px] md:h-[560px] rounded-3xl overflow-hidden shadow-2xl">
              <div
                ref={imageRef}
                className="absolute inset-0 w-full h-[115%] gpu-layer"
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1553710095-bbf2c78c7486?w=800&q=80)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/50 via-transparent to-transparent" />
              <div className="absolute inset-0 border-2 border-[#D4AF37]/40 rounded-3xl pointer-events-none" />

              <motion.div
                className="absolute -bottom-6 -right-6 w-28 h-28 md:w-32 md:h-32 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-2xl ring-4 ring-[#FAF6F1]/20"
                animate={{ rotate: [0, 8, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-5xl md:text-6xl" role="img" aria-label="coffee">
                  ☕
                </span>
              </motion.div>
            </div>
          </div>

          <div className="order-1 md:order-2 story-prose">
            <motion.div
              custom={0}
              variants={storyReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="flex items-center gap-2 mb-6"
            >
              <Sparkles className="text-[#D4AF37]" size={20} />
              <span className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm font-semibold">
                Our Story
              </span>
            </motion.div>

            <motion.h2
              custom={1}
              variants={storyReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#FAF6F1] font-['Playfair_Display'] leading-tight"
            >
              Where Italian Soul
              <br />
              <span className="text-[#F4E4C1]">Meets Parisian Charm</span>
            </motion.h2>

            <div className="space-y-5 md:space-y-6 leading-relaxed">
              <motion.p
                custom={2}
                variants={storyReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="text-lg md:text-xl"
              >
                Nestled in the heart of the city,{' '}
                <span className="text-[#D4AF37] font-semibold italic">Noctra Café</span> is more
                than just a dining destination—it&apos;s a sensory journey through the cobblestone
                streets of Rome and the elegant boulevards of Paris.
              </motion.p>

              <motion.p
                custom={3}
                variants={storyReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="text-base md:text-lg text-[#F5EFE7]"
              >
                Our founders, inspired by childhood memories of Italian trattorias and Parisian
                bistros, envisioned a space where traditional recipes meet contemporary artistry.
                Every dish tells a story, every ingredient is carefully sourced, and every moment
                is crafted to create lasting memories.
              </motion.p>

              <motion.p
                custom={4}
                variants={storyReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="text-base md:text-lg text-[#F5EFE7]"
              >
                From our hand-rolled pasta to our artisan coffee beans roasted in-house, we believe
                in the power of authenticity. Our chefs honor centuries-old techniques while
                embracing modern culinary innovation, creating a menu that feels both familiar and
                extraordinary.
              </motion.p>

              <motion.div
                custom={5}
                variants={storyReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                className="pt-6"
              >
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-[#D4AF37]/50" />
                  <span className="text-[#D4AF37] italic font-['Cormorant'] text-2xl md:text-3xl">
                    Buon appetito
                  </span>
                  <div className="h-px flex-1 bg-[#D4AF37]/50" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
