import { useState, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Sparkles } from 'lucide-react';
import { menuItems, categories, type MenuItem } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function InteractiveMenu() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!headerRef.current || hasAnimated.current) return;
    hasAnimated.current = true;

    gsap.from(headerRef.current, {
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
    });
  }, []);

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-20 md:py-28 px-6 bg-gradient-to-b from-[#FAF6F1] via-[#F5EFE7] to-[#FAF6F1]">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="text-[#D4AF37]" size={20} />
            <span className="text-[#4E342E] tracking-[0.3em] uppercase text-sm font-semibold">
              Our Menu
            </span>
            <Sparkles className="text-[#D4AF37]" size={20} />
          </motion.div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#3E2723] mb-4 font-['Playfair_Display']">
            Culinary Excellence
          </h2>
          <p className="text-lg text-[#4E342E] max-w-2xl mx-auto leading-relaxed">
            Handcrafted dishes inspired by Italian tradition and Parisian elegance
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16 px-2">
          {['All', ...categories].map((category) => {
            const isActive =
              category === 'All' ? selectedCategory === 'All' : selectedCategory === category;
            const label = category === 'All' ? 'All Items' : category;

            return (
              <motion.button
                key={category}
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(category === 'All' ? 'All' : category)}
                className={`px-5 md:px-6 py-2.5 md:py-3 rounded-full font-medium transition-all duration-400 ${
                  isActive
                    ? 'bg-[#3E2723] text-[#FAF6F1] shadow-lg ring-2 ring-[#D4AF37]/30'
                    : 'glass-luxury text-[#3E2723] hover:border-[#D4AF37]/50 hover:shadow-md'
                }`}
              >
                {label}
              </motion.button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <MenuCard
                key={item.id}
                item={item}
                index={index}
                isHovered={hoveredItem === item.id}
                onHover={() => setHoveredItem(item.id)}
                onLeave={() => setHoveredItem(null)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

interface MenuCardProps {
  item: MenuItem;
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

const MenuCard = memo(function MenuCard({
  item,
  index,
  isHovered,
  onHover,
  onLeave,
}: MenuCardProps) {
  const { addMenuItem } = useCart();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group relative glass-luxury rounded-2xl overflow-hidden hover-lift cursor-pointer"
    >
      {item.isChefRecommended && (
        <div className="absolute top-4 right-4 z-20 bg-[#D4AF37] text-[#1C1917] px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <ChefHat size={14} />
          <span className="text-xs font-semibold">Chef&apos;s Pick</span>
        </div>
      )}

      <div className="relative h-52 md:h-56 overflow-hidden">
        <motion.div
          className="w-full h-full"
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <ImageWithFallback
            src={item.image}
            fallbackSrc={item.imageFallback}
            alt={item.name}
            dishName={item.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <AnimatePresence>
          {isHovered && (
            <>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-14 h-14 rounded-full bg-white/25 blur-2xl pointer-events-none"
                  style={{ left: `${28 + i * 22}%`, bottom: '18%' }}
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: -70, opacity: [0, 0.45, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.35 }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/75 via-[#1C1917]/25 to-transparent pointer-events-none" />
      </div>

      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg md:text-xl font-bold text-[#3E2723] group-hover:text-[#D4AF37] transition-colors duration-300 font-['Playfair_Display']">
            {item.name}
          </h3>
          <div
            className={`shrink-0 w-5 h-5 border-2 rounded flex items-center justify-center ${
              item.isVeg ? 'border-green-700' : 'border-red-700'
            }`}
            title={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
          >
            <div
              className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-700' : 'bg-red-700'}`}
            />
          </div>
        </div>

        <p className="text-[#4E342E] text-sm mb-4 line-clamp-2 leading-relaxed">{item.description}</p>

        <AnimatePresence>
          {isHovered && item.ingredients && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-4 overflow-hidden"
            >
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="px-2.5 py-1 bg-[#F5EFE7] text-[#3E2723] rounded-full text-xs border border-[#E7DCC8]/80"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#E7DCC8]/60">
          <span className="text-2xl font-bold text-[#D4AF37]">${item.price}</span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation();
              addMenuItem(item);
            }}
            className="px-5 py-2 bg-[#3E2723] text-[#FAF6F1] rounded-full text-sm font-medium shadow-md hover:bg-[#4E342E] transition-colors duration-300 ring-1 ring-[#D4AF37]/10"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>

      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          boxShadow: isHovered
            ? '0 0 36px rgba(212, 175, 55, 0.22), inset 0 0 0 1px rgba(212, 175, 55, 0.15)'
            : '0 0 0px rgba(212, 175, 55, 0)',
        }}
        transition={{ duration: 0.35 }}
      />
    </motion.article>
  );
});
