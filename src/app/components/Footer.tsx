import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#3E2723] via-[#4E342E] to-[#3E2723] text-[#FAF6F1] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="brand-title text-3xl font-bold mb-4 font-['Playfair_Display'] text-[#FAF6F1]">
              Noctra Café
            </h3>
            <p className="text-[#E7DCC8] mb-6 leading-relaxed">
              Where Italian soul meets Parisian elegance. Experience culinary excellence in every
              bite.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#3E2723] hover:bg-[#F4E4C1] transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#3E2723] hover:bg-[#F4E4C1] transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#3E2723] hover:bg-[#F4E4C1] transition-colors"
              >
                <Twitter size={20} />
              </motion.a>
            </div>
          </div>

          {/* Location & Hours */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-[#D4AF37]">Visit Us</h4>
            <div className="space-y-3 text-[#E7DCC8]">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-[#D4AF37]" />
                <p>123 Café Street, Downtown District, City 12345</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="mt-1 flex-shrink-0 text-[#D4AF37]" />
                <div>
                  <p>Mon - Fri: 7:00 AM - 11:00 PM</p>
                  <p>Sat - Sun: 8:00 AM - 12:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-[#D4AF37]">Contact</h4>
            <div className="space-y-3 text-[#E7DCC8]">
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-[#D4AF37]" />
                <a href="tel:+1234567890" className="hover:text-[#D4AF37] transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-[#D4AF37]" />
                <a
                  href="mailto:hello@noctracafe.com"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  hello@noctracafe.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-2 text-[#E7DCC8]">
              <li>
                <a href="#menu" className="hover:text-[#D4AF37] transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#reservations" className="hover:text-[#D4AF37] transition-colors">
                  Reservations
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF37] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Reserve CTA */}
        <div className="text-center py-8 border-t border-[#D4AF37]/20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-[#D4AF37] text-[#3E2723] rounded-full font-bold text-lg shadow-xl hover:bg-[#F4E4C1] transition-colors mb-8"
          >
            Reserve Your Table Now
          </motion.button>
        </div>

        {/* Bottom Bar */}
        <div className="text-center text-[#E7DCC8] text-sm border-t border-[#D4AF37]/20 pt-8">
          <p>© 2024 Noctra Café. All rights reserved.</p>
          <p className="mt-2">Crafted with passion, served with love.</p>
        </div>
      </div>
    </footer>
  );
}
