import { motion } from 'motion/react';
import { Star, Quote, Sparkles } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Martinez',
    rating: 5,
    text: 'Absolutely divine! The Tagliatelle al Tartufo was the best pasta I\'ve ever had. The ambiance is so elegant and cozy at the same time.',
    date: 'April 2024',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'A true gem! The attention to detail in every dish is remarkable. The coffee is phenomenal, and the service is impeccable.',
    date: 'March 2024',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  },
  {
    id: 3,
    name: 'Emma Thompson',
    rating: 5,
    text: 'This place transports you to Italy and Paris at once. The Osso Buco melted in my mouth. Perfect for special occasions!',
    date: 'May 2024',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
  },
];

export default function Reviews() {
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
              Reviews
            </span>
            <Sparkles className="text-[#D4AF37]" size={20} />
          </motion.div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#3E2723] mb-4">
            What Our Guests Say
          </h2>
          <p className="text-lg text-[#656D4A] max-w-2xl mx-auto">
            Stories from our satisfied diners
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-[#E7DCC8] relative overflow-hidden"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={60} className="text-[#D4AF37]" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-[#656D4A] mb-6 leading-relaxed relative z-10">"{review.text}"</p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]"
                />
                <div>
                  <h4 className="font-bold text-[#3E2723]">{review.name}</h4>
                  <p className="text-sm text-[#656D4A]">{review.date}</p>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-[#656D4A] mb-6">Join hundreds of satisfied guests</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-[#3E2723] text-[#FAF6F1] rounded-full font-bold text-lg shadow-xl hover:bg-[#4E342E] transition-colors"
          >
            Share Your Experience
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
