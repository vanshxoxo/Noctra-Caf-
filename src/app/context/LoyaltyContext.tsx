import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface LoyaltyContextValue {
  points: number;
  addPoints: (amount: number) => void;
}

const LoyaltyContext = createContext<LoyaltyContextValue | null>(null);

export function LoyaltyProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(85);

  const addPoints = (amount: number) => {
    setPoints((p) => Math.min(500, p + amount));
  };

  const value = useMemo(() => ({ points, addPoints }), [points]);

  return <LoyaltyContext.Provider value={value}>{children}</LoyaltyContext.Provider>;
}

export function useLoyalty() {
  const ctx = useContext(LoyaltyContext);
  if (!ctx) throw new Error('useLoyalty must be used within LoyaltyProvider');
  return ctx;
}
