import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Story', href: '#story' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reservations', href: '#reservations' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FAF6F1]/96 backdrop-blur-xl shadow-lg border-b border-[#E7DCC8]/80'
          : 'bg-gradient-to-b from-[#FAF6F1]/90 via-[#FAF6F1]/40 to-transparent backdrop-blur-[2px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.a
            href="#home"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <div className="w-11 h-11 bg-gradient-to-br from-[#3E2723] to-[#D4AF37] rounded-full flex items-center justify-center shadow-lg ring-2 ring-[#D4AF37]/30 group-hover:ring-[#D4AF37]/50 transition-all duration-300">
              <Coffee className="text-[#FAF6F1]" size={20} />
            </div>
            <span
              className={`text-2xl md:text-[1.65rem] font-bold font-['Playfair_Display'] text-[#3E2723] transition-all duration-300 ${
                isScrolled ? 'brand-glow-nav-scrolled' : 'brand-glow-nav'
              }`}
            >
              Noctra Café
            </span>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative font-medium text-[#3E2723] transition-colors duration-300 hover:text-[#D4AF37] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 bg-[#3E2723] text-[#FAF6F1] rounded-full font-medium hover:bg-[#4E342E] transition-colors duration-300 shadow-lg ring-1 ring-[#D4AF37]/15"
            >
              Order Now
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#3E2723] rounded-lg hover:bg-[#E7DCC8]/40 transition-colors"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-6 space-y-4 border-t border-[#E7DCC8]/50 mt-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-[#3E2723] font-medium text-lg hover:text-[#D4AF37] transition-colors py-1"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-6 py-3 bg-[#3E2723] text-[#FAF6F1] rounded-full font-medium shadow-lg"
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
