import { useEffect, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles, X, ChefHat, Flame, ClipboardList } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart, type OrderStatus } from '../context/CartContext';
import { useLoyalty } from '../context/LoyaltyContext';

const STAGES: {
  status: OrderStatus;
  label: string;
  shortLabel: string;
  icon: typeof ClipboardList;
}[] = [
  { status: 'received', label: 'Order Received', shortLabel: 'Received', icon: ClipboardList },
  { status: 'preparing', label: 'Preparing', shortLabel: 'Prep', icon: ChefHat },
  { status: 'cooking', label: 'Cooking', shortLabel: 'Cooking', icon: Flame },
  { status: 'ready', label: 'Ready to Serve', shortLabel: 'Ready', icon: Sparkles },
];

const STATUS_INDEX: Record<OrderStatus, number> = {
  idle: -1,
  received: 0,
  preparing: 1,
  cooking: 2,
  ready: 3,
};

function StageProgress({ activeIndex }: { activeIndex: number }) {
  const progress =
    activeIndex < 0 ? 0 : ((activeIndex + 0.5) / STAGES.length) * 100;

  return (
    <div className="relative h-1.5 bg-[#E7DCC8]/80 rounded-full overflow-hidden mb-5">
      <motion.div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#D4AF37] via-[#F4E4C1] to-[#D4AF37] rounded-full"
        initial={{ width: '8%' }}
        animate={{ width: `${Math.max(8, progress)}%` }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)]"
        animate={{ left: `calc(${Math.max(4, progress)}% - 6px)` }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

const StageList = memo(function StageList({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="grid grid-cols-4 gap-1 sm:gap-2">
      {STAGES.map((stage, index) => {
        const isComplete = activeIndex > index;
        const isActive = activeIndex === index;
        const Icon = stage.icon;

        return (
          <div key={stage.status} className="flex flex-col items-center text-center min-w-0">
            <motion.div
              className={`relative w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${
                isComplete
                  ? 'bg-[#3E2723] border-[#D4AF37] text-[#FAF6F1]'
                  : isActive
                    ? 'bg-[#D4AF37] border-[#F4E4C1] text-[#3E2723] shadow-[0_0_20px_rgba(212,175,55,0.45)]'
                    : 'bg-[#F5EFE7] border-[#E7DCC8] text-[#656D4A]'
              }`}
              animate={
                isActive
                  ? { scale: [1, 1.06, 1], boxShadow: ['0 0 20px rgba(212,175,55,0.35)', '0 0 28px rgba(212,175,55,0.55)', '0 0 20px rgba(212,175,55,0.35)'] }
                  : { scale: 1 }
              }
              transition={
                isActive
                  ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.35 }
              }
            >
              {isComplete ? (
                <Check size={20} strokeWidth={2.5} />
              ) : (
                <Icon size={20} strokeWidth={1.75} />
              )}
              {isActive && (
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/50"
                  animate={{ scale: [1, 1.25], opacity: [0.6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.div>
            <span
              className={`mt-2 text-[9px] sm:text-[10px] md:text-xs font-semibold leading-tight px-0.5 ${
                isActive ? 'text-[#3E2723]' : isComplete ? 'text-[#4E342E]' : 'text-[#656D4A]'
              }`}
            >
              <span className="hidden sm:inline">{stage.label}</span>
              <span className="sm:hidden">{stage.shortLabel}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
});

export default function OrderStatusExperience() {
  const {
    orderStatus,
    orderUiPhase,
    placedOrder,
    dismissOrderTracking,
  } = useCart();
  const { addPoints } = useLoyalty();
  const pointsAwardedRef = useRef(false);
  const confettiFiredRef = useRef(false);

  const activeIndex = STATUS_INDEX[orderStatus];
  const isVisible = orderUiPhase === 'celebration' || orderUiPhase === 'tracking';
  const table = placedOrder?.tableNumber ?? '';

  useEffect(() => {
    if (orderStatus === 'received' && placedOrder && !pointsAwardedRef.current) {
      pointsAwardedRef.current = true;
      addPoints(Math.max(1, Math.floor(placedOrder.totalPrice)));
    }
    if (orderStatus === 'idle') {
      pointsAwardedRef.current = false;
      confettiFiredRef.current = false;
    }
  }, [orderStatus, placedOrder, addPoints]);

  useEffect(() => {
    if (orderStatus === 'ready' && !confettiFiredRef.current) {
      confettiFiredRef.current = true;
      confetti({
        particleCount: 55,
        spread: 50,
        origin: { y: 0.65 },
        colors: ['#D4AF37', '#FAF6F1', '#3E2723'],
      });
    }
  }, [orderStatus]);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Celebration — brief, non-blocking feel with light backdrop */}
          {orderUiPhase === 'celebration' && (
            <motion.div
              key="celebration"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12, filter: 'blur(4px)' }}
                transition={{ type: 'spring', damping: 22, stiffness: 340 }}
                className="glass-luxury max-w-sm w-full rounded-3xl p-8 text-center shadow-2xl border border-[#D4AF37]/35 pointer-events-auto"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.08, stiffness: 400 }}
                  className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F4E4C1] flex items-center justify-center"
                >
                  <Check className="text-[#3E2723]" size={32} strokeWidth={2.5} />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#3E2723] font-['Playfair_Display'] mb-1">
                  Order Placed
                </h3>
                <p className="text-[#656D4A] text-sm">
                  Table {table} · Preparing your experience
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Live tracker — appears after celebration */}
          {orderUiPhase === 'tracking' && (
            <motion.div
              key="tracker"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="order-tracker-safe fixed z-[68] inset-x-3 bottom-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:bottom-auto md:top-24 md:w-full md:max-w-xl"
            >
              <div
                className={`glass-luxury rounded-3xl shadow-2xl border overflow-hidden ${
                  orderStatus === 'ready'
                    ? 'border-[#D4AF37]/50 shadow-[0_8px_40px_rgba(212,175,55,0.2)]'
                    : 'border-[#D4AF37]/25'
                }`}
              >
                <div className="bg-gradient-to-r from-[#3E2723]/95 to-[#4E342E]/95 px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-[#F4E4C1] text-xs uppercase tracking-widest font-medium">
                      Live order
                    </p>
                    <p className="text-[#FAF6F1] font-bold font-['Playfair_Display']">
                      Table {table}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={dismissOrderTracking}
                    className="p-2 rounded-full hover:bg-white/10 text-[#FAF6F1]/80 transition-colors"
                    aria-label="Dismiss order tracker"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="p-4 md:p-5 bg-white/75 backdrop-blur-xl">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={orderStatus}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35 }}
                      className="text-center text-sm font-medium text-[#4E342E] mb-4 min-h-[20px]"
                    >
                      {orderStatus === 'received' && 'Your order has been received by the kitchen'}
                      {orderStatus === 'preparing' && 'Our chefs are preparing your selections'}
                      {orderStatus === 'cooking' && 'Finishing touches — almost there'}
                      {orderStatus === 'ready' && (
                        <span className="text-[#3E2723] font-semibold">
                          Ready to serve — a waiter is on the way
                        </span>
                      )}
                    </motion.p>
                  </AnimatePresence>

                  <StageProgress activeIndex={activeIndex} />
                  <StageList activeIndex={activeIndex} />

                  {orderStatus === 'ready' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-[#E7DCC8]/80 text-center"
                    >
                      <p className="text-[#D4AF37] font-semibold text-sm flex items-center justify-center gap-2">
                        <Sparkles size={16} />
                        Buon appetito
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
}
