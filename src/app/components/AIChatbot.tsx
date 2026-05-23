import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Bot, Sparkles, Coffee } from 'lucide-react';
import { menuItems } from '../data/menuData';
import { drinks } from '../data/drinksData';
import { useCart } from '../context/CartContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const quickQuestions = [
  'Recommend a signature dish',
  'Suggest a coffee pairing',
  'Do you have vegan options?',
  'What drinks are popular?',
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: 'Bonsoir. I am Marcel, your evening host at Noctra Café. Shall I recommend a dish, a wine, or something from our coffee bar?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addMenuItem, addDrink } = useCart();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const getBotResponse = (question: string): string => {
    const q = question.toLowerCase();

    if (q.includes('coffee') || q.includes('drink') || q.includes('latte') || q.includes('espresso')) {
      const pick = drinks[Math.floor(Math.random() * drinks.length)];
      return `From our coffee bar, I would suggest the ${pick.name} — ${pick.description}. At $${pick.price.toFixed(2)}, it pairs beautifully with our pastries. Say "add ${pick.name}" and I will place it in your cart.`;
    }
    if (q.includes('signature') || q.includes('popular') || q.includes('chef')) {
      const chef = menuItems.find((m) => m.isChefRecommended) ?? menuItems[0];
      return `Tonight I recommend our ${chef.name} — ${chef.description}. It is a guest favourite at $${chef.price}.`;
    }
    if (q.includes('wine') || q.includes('pairing')) {
      return 'For pasta, our Chianti Classico sings with tomato and herbs. For seafood, a crisp Pinot Grigio. For something indulgent, try Barolo with our Osso Buco.';
    }
    if (q.includes('vegan') || q.includes('vegetarian')) {
      return 'We offer Penne Arrabbiata, Margherita Pizza, and Melanzane alla Parmigiana. Our kitchen happily adapts most antipasti to be fully plant-based.';
    }
    if (q.includes('recommend') || q.includes('suggest')) {
      return 'Begin with Bruschetta Classica, follow with Tagliatelle al Tartufo or Spaghetti Carbonara, and finish with tiramisu. Shall I suggest a drink to accompany?';
    }
    if (q.includes('reserv') || q.includes('table')) {
      return 'You may reserve through our Reservations section below, or I can note a preference for window seating — our team will honour it when possible.';
    }
    if (q.includes('add ') && q.includes('cart')) {
      return 'Browse our menu and tap "Add to Cart", or tell me a dish name and I will guide you.';
    }

    return 'A wonderful question. Our menu blends Roman soul with Parisian elegance. Ask about dishes, drinks, pairings, or dietary preferences — I am at your service.';
  };

  const tryAddFromMessage = (text: string) => {
    const lower = text.toLowerCase();
    const drink = drinks.find((d) => lower.includes(d.name.toLowerCase()));
    if (drink) {
      addDrink(drink);
      return `I have added ${drink.name} to your cart. Anything else this evening?`;
    }
    const dish = menuItems.find((m) => lower.includes(m.name.toLowerCase()));
    if (dish) {
      addMenuItem(dish);
      return `${dish.name} is now in your cart. Shall I suggest a pairing?`;
    }
    return null;
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      text: trimmed,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const added = tryAddFromMessage(trimmed);

    window.setTimeout(() => {
      const botMessage: Message = {
        id: `b-${Date.now()}`,
        text: added ?? getBotResponse(trimmed),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 900 + Math.random() * 600);
  };

  const handleSend = () => sendMessage(input);

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            className="fab-chat w-14 h-14 bg-gradient-to-br from-[#3E2723] to-[#4E342E] text-[#FAF6F1] rounded-full shadow-2xl flex items-center justify-center ring-2 ring-[#D4AF37]/30"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open AI waiter"
          >
            <MessageCircle size={26} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[58] bg-black/30 backdrop-blur-[2px] md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="fixed z-[59] inset-x-3 bottom-3 md:left-auto md:right-8 md:bottom-8 w-auto md:w-[400px] h-[min(85vh,640px)] glass-luxury rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-[#D4AF37]/25"
            >
              <div className="bg-gradient-to-r from-[#3E2723] to-[#4E342E] p-4 md:p-5 text-[#FAF6F1] shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-lg">
                      <Bot size={22} className="text-[#3E2723]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg font-['Playfair_Display']">Marcel</h3>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="text-xs text-[#E7DCC8]">AI Sommelier · Online</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="hover:bg-white/10 p-2 rounded-full"
                    aria-label="Close chat"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 bg-gradient-to-b from-[#FAF6F1]/50 to-transparent">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        message.sender === 'user'
                          ? 'bg-[#3E2723] text-[#FAF6F1] rounded-br-md'
                          : 'bg-white/90 text-[#3E2723] border border-[#E7DCC8] rounded-bl-md shadow-sm'
                      }`}
                    >
                      {message.sender === 'bot' && (
                        <div className="flex items-center gap-1.5 mb-1.5 text-[#D4AF37]">
                          <Sparkles size={12} />
                          <span className="text-[10px] font-semibold uppercase tracking-wider">
                            Marcel
                          </span>
                        </div>
                      )}
                      <p>{message.text}</p>
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/90 border border-[#E7DCC8] px-4 py-3 rounded-2xl rounded-bl-md flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-2 h-2 bg-[#D4AF37] rounded-full"
                          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="px-3 pb-2 flex gap-2 overflow-x-auto shrink-0 scrollbar-hide">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    className="shrink-0 px-3 py-1.5 bg-[#F5EFE7] text-[#3E2723] rounded-full text-xs border border-[#D4AF37]/25 hover:bg-[#E7DCC8] transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>

              <div className="p-3 md:p-4 bg-white/95 border-t border-[#E7DCC8] shrink-0">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask Marcel anything..."
                    className="flex-1 px-4 py-3 bg-[#F5EFE7] text-[#3E2723] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                  />
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className="w-11 h-11 bg-[#3E2723] text-[#FAF6F1] rounded-full flex items-center justify-center disabled:opacity-50 shadow-lg"
                  >
                    <Send size={18} />
                  </motion.button>
                </div>
                <p className="text-[10px] text-[#656D4A] text-center mt-2 flex items-center justify-center gap-1">
                  <Coffee size={10} /> Try: &quot;add Vanilla Latte&quot;
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
