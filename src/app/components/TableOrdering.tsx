import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Plus, Minus, X, MapPin, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import OrderStatusExperience from './OrderStatusExperience';

export default function TableOrdering() {
  const {
    items,
    updateQuantity,
    removeItem,
    totalItems,
    totalPrice,
    isCartOpen,
    openCart,
    closeCart,
    tableNumber,
    setTableNumber,
    showTableSelect,
    setShowTableSelect,
    orderUiPhase,
    placeOrder,
    lastAddedName,
    dismissAddedToast,
  } = useCart();

  const hideCartFab = orderUiPhase !== 'idle';

  return (
    <>
      <OrderStatusExperience />

      <AnimatePresence>
        {lastAddedName && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="fab-toast glass-luxury px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3"
            onClick={dismissAddedToast}
          >
            <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
              <Check size={18} className="text-[#3E2723]" />
            </div>
            <div>
              <p className="text-xs text-[#656D4A] uppercase tracking-wider">Added</p>
              <p className="font-semibold text-[#3E2723] text-sm">{lastAddedName}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {totalItems > 0 && !isCartOpen && !hideCartFab && (
          <motion.button
            type="button"
            onClick={openCart}
            className="fab-cart z-[54] bg-gradient-to-br from-[#D4AF37] to-[#F4E4C1] text-[#3E2723] rounded-full shadow-2xl flex items-center gap-2 pl-5 pr-6 py-3.5 ring-2 ring-white/50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            aria-label={`Open cart, ${totalItems} items`}
          >
            <ShoppingCart size={22} />
            <span className="font-bold">{totalItems}</span>
            <span className="text-sm font-semibold opacity-80">${totalPrice.toFixed(2)}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTableSelect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
            onClick={() => setShowTableSelect(false)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-luxury rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-[#3E2723] mb-6 text-center font-['Playfair_Display']">
                Select Your Table
              </h3>
              <div className="grid grid-cols-4 gap-2 md:gap-3 mb-6">
                {Array.from({ length: 16 }, (_, i) => {
                  const num = String(i + 1);
                  return (
                    <motion.button
                      key={num}
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setTableNumber(num);
                        setShowTableSelect(false);
                      }}
                      className={`aspect-square rounded-xl font-bold text-base md:text-lg transition-colors ${
                        tableNumber === num
                          ? 'bg-[#3E2723] text-[#FAF6F1] ring-2 ring-[#D4AF37]'
                          : 'bg-[#F5EFE7] text-[#3E2723] hover:bg-[#E7DCC8]'
                      }`}
                    >
                      {num}
                    </motion.button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setShowTableSelect(false)}
                className="w-full px-6 py-3 bg-[#D4AF37] text-[#3E2723] rounded-full font-bold hover:bg-[#F4E4C1] transition-colors"
              >
                {tableNumber ? `Confirm Table ${tableNumber}` : 'Close'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[68]"
              onClick={closeCart}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#FAF6F1] z-[69] shadow-2xl flex flex-col"
            >
              <div className="bg-gradient-to-r from-[#3E2723] to-[#4E342E] p-5 md:p-6 text-[#FAF6F1] shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShoppingCart size={26} />
                    <h2 className="text-xl md:text-2xl font-bold font-['Playfair_Display']">
                      Your Order
                    </h2>
                  </div>
                  <button type="button" onClick={closeCart} aria-label="Close cart">
                    <X size={26} />
                  </button>
                </div>
                {tableNumber ? (
                  <div className="flex items-center gap-2 text-[#D4AF37] mt-3 text-sm">
                    <MapPin size={16} />
                    <span>Table {tableNumber}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowTableSelect(true)}
                    className="mt-3 text-sm text-[#F4E4C1] underline underline-offset-4"
                  >
                    Select table number
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-3 min-h-0">
                {items.length === 0 ? (
                  <p className="text-center text-[#656D4A] py-16">Your cart is empty</p>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="bg-white/90 rounded-2xl p-4 border border-[#E7DCC8]/80 shadow-sm"
                    >
                      <div className="flex gap-3">
                        <ImageWithFallback
                          src={item.image}
                          fallbackSrc={item.imageFallback}
                          alt={item.name}
                          className="w-[72px] h-[72px] rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <h4 className="font-bold text-[#3E2723] truncate">{item.name}</h4>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="text-[#656D4A] hover:text-[#3E2723] shrink-0"
                              aria-label={`Remove ${item.name}`}
                            >
                              <X size={18} />
                            </button>
                          </div>
                          <p className="text-[#D4AF37] font-semibold mb-2">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 bg-[#F5EFE7] rounded-full flex items-center justify-center hover:bg-[#E7DCC8]"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="font-bold w-6 text-center">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 bg-[#F5EFE7] rounded-full flex items-center justify-center hover:bg-[#E7DCC8]"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="shrink-0 border-t border-[#E7DCC8] p-5 bg-white/95">
                  {!tableNumber && (
                    <button
                      type="button"
                      onClick={() => setShowTableSelect(true)}
                      className="w-full mb-3 px-5 py-3 bg-[#F5EFE7] text-[#3E2723] rounded-full font-medium flex items-center justify-center gap-2"
                    >
                      <MapPin size={18} />
                      Select Table
                    </button>
                  )}
                  <div className="flex justify-between mb-4">
                    <span className="font-bold text-[#3E2723]">Total</span>
                    <span className="text-2xl font-bold text-[#D4AF37]">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={placeOrder}
                    disabled={!tableNumber}
                    className={`w-full py-4 rounded-full font-bold text-lg shadow-xl transition-colors ${
                      tableNumber
                        ? 'bg-[#3E2723] text-[#FAF6F1] hover:bg-[#4E342E]'
                        : 'bg-[#E7DCC8] text-[#656D4A] cursor-not-allowed'
                    }`}
                  >
                    {tableNumber ? 'Place Order' : 'Select Table First'}
                  </motion.button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
