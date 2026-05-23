import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { MenuItem } from '../data/menuData';
import type { DrinkProduct } from '../data/drinksData';

export interface CartLineItem {
  id: string;
  name: string;
  price: number;
  image: string;
  imageFallback?: string;
  quantity: number;
}

export type OrderStatus = 'idle' | 'received' | 'preparing' | 'cooking' | 'ready';

/** UI phase: brief celebration popup → live stage tracker */
export type OrderUiPhase = 'idle' | 'celebration' | 'tracking';

export interface PlacedOrderMeta {
  tableNumber: string;
  totalPrice: number;
  itemCount: number;
}

interface CartContextValue {
  items: CartLineItem[];
  addMenuItem: (item: MenuItem) => void;
  addDrink: (drink: DrinkProduct) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  tableNumber: string;
  setTableNumber: (value: string) => void;
  showTableSelect: boolean;
  setShowTableSelect: (value: boolean) => void;
  orderStatus: OrderStatus;
  orderUiPhase: OrderUiPhase;
  placedOrder: PlacedOrderMeta | null;
  placeOrder: () => void;
  dismissOrderTracking: () => void;
  lastAddedName: string | null;
  dismissAddedToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Cinematic timing (ms) */
const TIMING = {
  celebration: 1400,
  toPreparing: 2800,
  toCooking: 5400,
  toReady: 8000,
  complete: 12000,
} as const;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState('');
  const [showTableSelect, setShowTableSelect] = useState(false);
  const [orderStatus, setOrderStatus] = useState<OrderStatus>('idle');
  const [orderUiPhase, setOrderUiPhase] = useState<OrderUiPhase>('idle');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrderMeta | null>(null);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const orderTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearOrderTimers = useCallback(() => {
    orderTimersRef.current.forEach(clearTimeout);
    orderTimersRef.current = [];
  }, []);

  const scheduleOrderTimer = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    orderTimersRef.current.push(id);
  }, []);

  const resetOrderFlow = useCallback(() => {
    clearOrderTimers();
    setOrderUiPhase('idle');
    setOrderStatus('idle');
    setPlacedOrder(null);
  }, [clearOrderTimers]);

  const showAddedToast = useCallback((name: string) => {
    setLastAddedName(name);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setLastAddedName(null), 2200);
  }, []);

  const addLineItem = useCallback(
    (line: Omit<CartLineItem, 'quantity'>) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === line.id);
        if (existing) {
          return prev.map((i) =>
            i.id === line.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { ...line, quantity: 1 }];
      });
      showAddedToast(line.name);
      setIsCartOpen(true);
    },
    [showAddedToast]
  );

  const addMenuItem = useCallback(
    (item: MenuItem) => {
      addLineItem({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        imageFallback: item.imageFallback,
      });
    },
    [addLineItem]
  );

  const addDrink = useCallback(
    (drink: DrinkProduct) => {
      addLineItem({
        id: drink.id,
        name: drink.name,
        price: drink.price,
        image: drink.image,
      });
    },
    [addLineItem]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const placeOrder = useCallback(() => {
    if (items.length === 0) return;
    if (!tableNumber) {
      setShowTableSelect(true);
      setIsCartOpen(true);
      return;
    }

    const meta: PlacedOrderMeta = {
      tableNumber,
      totalPrice,
      itemCount: totalItems,
    };

    clearOrderTimers();
    setIsCartOpen(false);
    setPlacedOrder(meta);
    setOrderStatus('received');
    setOrderUiPhase('celebration');

    // Brief success → hand off to tracker
    scheduleOrderTimer(() => setOrderUiPhase('tracking'), TIMING.celebration);

    // Stage progression (runs while tracker is visible)
    scheduleOrderTimer(() => setOrderStatus('preparing'), TIMING.toPreparing);
    scheduleOrderTimer(() => setOrderStatus('cooking'), TIMING.toCooking);
    scheduleOrderTimer(() => setOrderStatus('ready'), TIMING.toReady);

    scheduleOrderTimer(() => {
      resetOrderFlow();
      clearCart();
    }, TIMING.complete);
  }, [
    items.length,
    tableNumber,
    totalPrice,
    totalItems,
    clearOrderTimers,
    scheduleOrderTimer,
    resetOrderFlow,
    clearCart,
  ]);

  const dismissOrderTracking = useCallback(() => {
    resetOrderFlow();
    clearCart();
  }, [resetOrderFlow, clearCart]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      addMenuItem,
      addDrink,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      totalPrice,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      toggleCart: () => setIsCartOpen((o) => !o),
      tableNumber,
      setTableNumber,
      showTableSelect,
      setShowTableSelect,
      orderStatus,
      orderUiPhase,
      placedOrder,
      placeOrder,
      dismissOrderTracking,
      lastAddedName,
      dismissAddedToast: () => setLastAddedName(null),
    }),
    [
      items,
      addMenuItem,
      addDrink,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      totalPrice,
      isCartOpen,
      tableNumber,
      showTableSelect,
      orderStatus,
      orderUiPhase,
      placedOrder,
      placeOrder,
      dismissOrderTracking,
      lastAddedName,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
