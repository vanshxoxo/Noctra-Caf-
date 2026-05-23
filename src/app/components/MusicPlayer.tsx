import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // In production, this would control actual audio playback
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <motion.div
      className="fixed bottom-6 left-4 md:bottom-8 md:left-8 z-40"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1 }}
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="absolute bottom-20 left-0 bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-[#D4AF37]/20 min-w-[280px]"
          >
            <h3 className="text-lg font-bold text-[#3E2723] mb-4">Café Ambience</h3>

            {/* Now Playing */}
            <div className="mb-4 p-4 bg-[#F5EFE7] rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-[#3E2723] to-[#656D4A] rounded-lg flex items-center justify-center">
                  <Music className="text-[#FAF6F1]" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#3E2723] text-sm">Parisian Jazz</h4>
                  <p className="text-xs text-[#656D4A]">Café Lounge Mix</p>
                </div>
              </div>

              {/* Animated Bars */}
              {isPlaying && (
                <div className="flex items-end gap-1 h-8">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-[#D4AF37] rounded-full"
                      animate={{
                        height: ['20%', '100%', '40%', '80%', '30%'],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.1,
                        ease: 'easeInOut',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleMute}
                  className="w-10 h-10 bg-[#F5EFE7] rounded-full flex items-center justify-center hover:bg-[#E7DCC8] transition-colors"
                >
                  {isMuted ? (
                    <VolumeX size={18} className="text-[#3E2723]" />
                  ) : (
                    <Volume2 size={18} className="text-[#3E2723]" />
                  )}
                </button>

                <div className="flex-1">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      if (parseFloat(e.target.value) > 0) setIsMuted(false);
                    }}
                    className="w-full h-2 bg-[#E7DCC8] rounded-full appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${(isMuted ? 0 : volume) * 100}%, #E7DCC8 ${(isMuted ? 0 : volume) * 100}%, #E7DCC8 100%)`,
                    }}
                  />
                </div>
              </div>

              <p className="text-xs text-[#656D4A] text-center">
                Soft jazz creates the perfect ambience
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={togglePlay}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isPlaying
            ? 'bg-gradient-to-br from-[#D4AF37] to-[#F4E4C1] text-[#3E2723]'
            : 'bg-gradient-to-br from-[#3E2723] to-[#4E342E] text-[#FAF6F1]'
        }`}
        animate={
          isPlaying
            ? {
                boxShadow: [
                  '0 0 20px rgba(212, 175, 55, 0.3)',
                  '0 0 40px rgba(212, 175, 55, 0.5)',
                  '0 0 20px rgba(212, 175, 55, 0.3)',
                ],
              }
            : {}
        }
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
          },
        }}
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
      </motion.button>
    </motion.div>
  );
}
