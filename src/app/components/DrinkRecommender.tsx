import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, X, Sparkles } from 'lucide-react';
import { drinks } from '../data/drinksData';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function DrinkRecommender() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<{
    type?: 'hot' | 'cold';
    taste?: 'sweet' | 'bitter';
    texture?: 'creamy' | 'strong';
  }>({});
  const [recommendations, setRecommendations] = useState<typeof drinks>([]);
  const { addDrink } = useCart();

  const resetQuiz = () => {
    setStep(1);
    setPreferences({});
    setRecommendations([]);
  };

  const handleSelection = (key: string, value: string) => {
    const newPreferences = { ...preferences, [key]: value };
    setPreferences(newPreferences);

    if (step < 3) {
      setStep(step + 1);
    } else {
      const matches = drinks.filter(
        (drink) =>
          drink.type === newPreferences.type &&
          drink.taste === newPreferences.taste &&
          drink.texture === newPreferences.texture
      );
      setRecommendations(matches.length > 0 ? matches : drinks.slice(0, 2));
      setStep(4);
    }
  };

  const handleAddDrink = (drink: (typeof drinks)[0]) => {
    addDrink(drink);
    setIsOpen(false);
    resetQuiz();
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fab-drink w-14 h-14 bg-gradient-to-br from-[#656D4A] to-[#A4AC86] text-[#FAF6F1] rounded-full shadow-2xl flex items-center justify-center ring-2 ring-white/30"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Drink recommender"
      >
        <Coffee size={26} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[62] bg-black/55 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
            onClick={() => {
              setIsOpen(false);
              resetQuiz();
            }}
          >
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-luxury rounded-t-3xl md:rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#D4AF37]/20 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#656D4A] to-[#A4AC86] p-5 md:p-6 text-[#FAF6F1] shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Coffee size={28} />
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold font-['Playfair_Display']">
                        Drink Recommender
                      </h2>
                      <p className="text-sm text-[#F5EFE7]/90">Find your perfect drink</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      resetQuiz();
                    }}
                    className="hover:bg-white/15 p-2 rounded-full"
                    aria-label="Close"
                  >
                    <X size={22} />
                  </button>
                </div>
              </div>

              <div className="p-5 md:p-8 overflow-y-auto flex-1 min-h-[320px]">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                    >
                      <p className="text-[#656D4A] text-sm mb-2 flex items-center gap-2">
                        <Sparkles size={16} className="text-[#D4AF37]" /> Question 1 of 3
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#3E2723] mb-6">
                        Hot or Cold?
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { val: 'hot', emoji: '☕', label: 'Hot Drink', sub: 'Warm & comforting' },
                          { val: 'cold', emoji: '🧊', label: 'Cold Drink', sub: 'Refreshing' },
                        ].map((opt) => (
                          <motion.button
                            key={opt.val}
                            type="button"
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleSelection('type', opt.val)}
                            className="p-6 bg-gradient-to-br from-[#F5EFE7] to-[#E7DCC8] rounded-2xl text-left hover:shadow-lg transition-shadow"
                          >
                            <div className="text-4xl mb-2">{opt.emoji}</div>
                            <h4 className="font-bold text-[#3E2723]">{opt.label}</h4>
                            <p className="text-sm text-[#656D4A]">{opt.sub}</p>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                    >
                      <p className="text-[#656D4A] text-sm mb-2 flex items-center gap-2">
                        <Sparkles size={16} className="text-[#D4AF37]" /> Question 2 of 3
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#3E2723] mb-6">
                        Sweet or Bitter?
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { val: 'sweet', emoji: '🍯', label: 'Sweet', sub: 'Indulgent' },
                          { val: 'bitter', emoji: '☕', label: 'Bitter', sub: 'Bold & rich' },
                        ].map((opt) => (
                          <motion.button
                            key={opt.val}
                            type="button"
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleSelection('taste', opt.val)}
                            className="p-6 bg-gradient-to-br from-[#F5EFE7] to-[#E7DCC8] rounded-2xl text-left"
                          >
                            <div className="text-4xl mb-2">{opt.emoji}</div>
                            <h4 className="font-bold text-[#3E2723]">{opt.label}</h4>
                            <p className="text-sm text-[#656D4A]">{opt.sub}</p>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                    >
                      <p className="text-[#656D4A] text-sm mb-2 flex items-center gap-2">
                        <Sparkles size={16} className="text-[#D4AF37]" /> Question 3 of 3
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#3E2723] mb-6">
                        Creamy or Strong?
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { val: 'creamy', emoji: '🥛', label: 'Creamy', sub: 'Velvety' },
                          { val: 'strong', emoji: '💪', label: 'Strong', sub: 'Intense' },
                        ].map((opt) => (
                          <motion.button
                            key={opt.val}
                            type="button"
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleSelection('texture', opt.val)}
                            className="p-6 bg-gradient-to-br from-[#F5EFE7] to-[#E7DCC8] rounded-2xl text-left"
                          >
                            <div className="text-4xl mb-2">{opt.emoji}</div>
                            <h4 className="font-bold text-[#3E2723]">{opt.label}</h4>
                            <p className="text-sm text-[#656D4A]">{opt.sub}</p>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="text-center mb-6">
                        <Sparkles className="text-[#D4AF37] mx-auto mb-3" size={28} />
                        <h3 className="text-2xl font-bold text-[#3E2723] font-['Playfair_Display']">
                          Perfect Match
                        </h3>
                        <p className="text-[#656D4A] text-sm mt-1">Tap to add to your order</p>
                      </div>
                      <div className="space-y-3 mb-4">
                        {recommendations.map((drink, index) => (
                          <motion.div
                            key={drink.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex gap-3 bg-white/80 rounded-2xl p-3 border border-[#E7DCC8]"
                          >
                            <ImageWithFallback
                              src={drink.image}
                              alt={drink.name}
                              className="w-20 h-20 rounded-xl object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-[#3E2723]">{drink.name}</h4>
                              <p className="text-xs text-[#656D4A] line-clamp-2 mb-2">
                                {drink.description}
                              </p>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[#D4AF37] font-bold">${drink.price.toFixed(2)}</span>
                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.04 }}
                                  whileTap={{ scale: 0.96 }}
                                  onClick={() => handleAddDrink(drink)}
                                  className="px-4 py-2 bg-[#3E2723] text-[#FAF6F1] rounded-full text-sm font-medium"
                                >
                                  Add to Cart
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={resetQuiz}
                        className="w-full py-3 border-2 border-[#D4AF37] text-[#3E2723] rounded-full font-medium hover:bg-[#F5EFE7]"
                      >
                        Try Again
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
