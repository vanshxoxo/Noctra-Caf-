import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import Masonry from 'react-responsive-masonry';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1602320574582-741740d4fcd7?w=600',
    alt: 'Espresso coffee',
  },
  {
    url: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=600',
    alt: 'Fresh pasta',
  },
  {
    url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
    alt: 'Margherita pizza',
  },
  {
    url: 'https://images.unsplash.com/photo-1553710095-bbf2c78c7486?w=600',
    alt: 'Café interior',
  },
  {
    url: 'https://images.unsplash.com/photo-1691775755061-f34cd860e85d?w=600',
    alt: 'Steam from coffee',
  },
  {
    url: 'https://images.unsplash.com/photo-1514516870926-20598973e480?w=600',
    alt: 'Fresh ingredients',
  },
  {
    url: 'https://images.unsplash.com/photo-1526385159909-196a9ac0ef64?w=600',
    alt: 'Coffee with steam',
  },
  {
    url: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=600',
    alt: 'Artisan pizza',
  },
  {
    url: 'https://images.unsplash.com/photo-1679312061521-d7d619a8cfb7?w=600',
    alt: 'Luxury dining',
  },
];

export default function Gallery() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#F5EFE7] to-[#FAF6F1]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="text-[#D4AF37]" size={20} />
            <span className="text-[#656D4A] tracking-[0.3em] uppercase text-sm font-medium">
              Gallery
            </span>
            <Sparkles className="text-[#D4AF37]" size={20} />
          </motion.div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#3E2723] mb-4">
            Moments & Flavors
          </h2>
          <p className="text-lg text-[#656D4A] max-w-2xl mx-auto">
            A glimpse into our world of culinary artistry and cozy ambiance
          </p>
        </div>

        {/* Masonry Gallery */}
        <Masonry columnsCount={3} gutter="20px">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative group overflow-hidden rounded-2xl cursor-pointer shadow-lg"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/80 via-[#3E2723]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-[#FAF6F1] font-medium text-lg">{image.alt}</p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(212,175,55,0.3)]" />
              </div>
            </motion.div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}
