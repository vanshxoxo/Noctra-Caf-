import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Star, Gift, Crown, X } from 'lucide-react';
import { useLoyalty } from '../context/LoyaltyContext';

interface Reward {
  id: number;
  name: string;
  points: number;
  description: string;
  icon: string;
  unlocked: boolean;
}

export default function LoyaltyBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const { points } = useLoyalty();

  const rewards: Reward[] = [
    {
      id: 1,
      name: 'First Visit',
      points: 0,
      description: 'Welcome to Noctra Café!',
      icon: '👋',
      unlocked: true,
    },
    {
      id: 2,
      name: 'Coffee Enthusiast',
      points: 50,
      description: 'Earned 50 loyalty points',
      icon: '☕',
      unlocked: points >= 50,
    },
    {
      id: 3,
      name: 'Pasta Lover',
      points: 100,
      description: 'Ordered 5 pasta dishes',
      icon: '🍝',
      unlocked: points >= 100,
    },
    {
      id: 4,
      name: 'VIP Member',
      points: 200,
      description: 'Reached VIP status',
      icon: '👑',
      unlocked: points >= 200,
    },
    {
      id: 5,
      name: 'Noctra Legend',
      points: 500,
      description: 'Ultimate loyalty status',
      icon: '⭐',
      unlocked: points >= 500,
    },
  ];

  const nextReward = rewards.find((r) => !r.unlocked);
  const progressPercent = nextReward
    ? Math.min(100, (points / nextReward.points) * 100)
    : 100;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fab-loyalty relative bg-gradient-to-br from-[#D4AF37] to-[#F4E4C1] rounded-2xl shadow-xl p-3 md:p-4 border-2 border-white/80 max-w-[140px] md:max-w-none"
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        aria-label="Loyalty rewards"
      >
        <div className="flex items-center gap-2 md:gap-3">
          <Crown className="text-[#3E2723] shrink-0" size={22} />
          <div className="text-left min-w-0">
            <p className="text-[10px] md:text-xs font-semibold text-[#3E2723] truncate">Loyalty</p>
            <p className="text-xl md:text-2xl font-bold text-[#3E2723]">{points}</p>
          </div>
        </div>
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#3E2723] text-[#FAF6F1] rounded-full flex items-center justify-center">
          <Star size={11} className="fill-[#D4AF37] text-[#D4AF37]" />
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[72] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 md:p-6"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF6F1] rounded-3xl w-full max-w-2xl max-h-[min(92vh,820px)] shadow-2xl flex flex-col overflow-hidden border border-[#D4AF37]/20"
            >
              <div className="bg-gradient-to-r from-[#D4AF37] to-[#F4E4C1] p-5 md:p-8 text-[#3E2723] relative shrink-0">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 hover:bg-white/25 p-2 rounded-full z-10"
                  aria-label="Close"
                >
                  <X size={22} />
                </button>

                <div className="flex items-center gap-3 md:gap-4 mb-4 pr-10">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shrink-0">
                    <Crown size={28} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold font-['Playfair_Display']">
                      Loyalty Rewards
                    </h2>
                    <p className="text-[#3E2723]/70 text-sm">Member since May 2024</p>
                  </div>
                </div>

                <div className="bg-white/90 rounded-2xl p-4 md:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold">Current Points</span>
                    <span className="text-3xl md:text-4xl font-bold text-[#D4AF37]">{points}</span>
                  </div>
                  {nextReward && (
                    <>
                      <div className="w-full h-2.5 bg-[#E7DCC8] rounded-full overflow-hidden mb-2">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#D4AF37] to-[#3E2723]"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                      <p className="text-sm text-[#3E2723]/75">
                        {Math.max(0, nextReward.points - points)} pts until {nextReward.name}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 md:p-8 min-h-0">
                <h3 className="text-xl font-bold text-[#3E2723] mb-4 font-['Playfair_Display']">
                  Your Achievements
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {rewards.map((reward) => (
                    <div
                      key={reward.id}
                      className={`p-4 md:p-5 rounded-2xl border-2 transition-all ${
                        reward.unlocked
                          ? 'bg-gradient-to-br from-[#F5EFE7] to-[#E7DCC8] border-[#D4AF37]'
                          : 'bg-[#F5EFE7]/60 border-[#E7DCC8] opacity-75'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`text-3xl ${reward.unlocked ? '' : 'grayscale opacity-70'}`}>
                          {reward.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-[#3E2723]">{reward.name}</h4>
                          <p className="text-xs text-[#656D4A] mt-0.5">{reward.description}</p>
                          <div className="flex items-center gap-1 mt-2">
                            <Star
                              size={12}
                              className={
                                reward.unlocked
                                  ? 'fill-[#D4AF37] text-[#D4AF37]'
                                  : 'text-[#656D4A]/40'
                              }
                            />
                            <span className="text-xs font-semibold text-[#656D4A]">
                              {reward.points} pts
                            </span>
                          </div>
                        </div>
                        {reward.unlocked && (
                          <Award size={18} className="text-[#D4AF37] shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 bg-gradient-to-br from-[#3E2723] to-[#4E342E] rounded-2xl p-5 md:p-6 text-[#FAF6F1]">
                  <h4 className="font-bold mb-3 flex items-center gap-2 font-['Playfair_Display']">
                    <Gift className="text-[#D4AF37]" size={18} />
                    Member Perks
                  </h4>
                  <ul className="space-y-2 text-sm text-[#E7DCC8]">
                    {[
                      'Earn 1 point for every $1 spent',
                      'Birthday reward: Free dessert of your choice',
                      'Free drink every 100 points',
                      'Priority seating for VIP members',
                    ].map((perk) => (
                      <li key={perk} className="flex gap-2">
                        <span className="text-[#D4AF37]">✓</span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
