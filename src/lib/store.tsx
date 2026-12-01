import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { normalizeQuantity } from "@/lib/quantity";

export type CartProduct = { id: string; name: string; category: string; price: number; unitLabel: string; minQuantity: number; imageKey: string; stock: number };
export type CartLine = CartProduct & { quantity: number };

type StoreValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: CartProduct, quantity?: number) => void;
  change: (id: string, delta: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("horta-boa-cart");
    if (saved) {
      try { setLines(JSON.parse(saved) as CartLine[]); } catch { setLines([]); }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem("horta-boa-cart", JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<StoreValue>(() => ({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + line.price * line.minQuantity * line.quantity, 0),
    add: (product, quantity = 1) => setLines((current) => {
      if (product.stock <= 0) return current;
      const found = current.find((line) => line.id === product.id);
      return found ? current.map((line) => line.id === product.id ? { ...line, stock: product.stock, quantity: normalizeQuantity(line.quantity + quantity, product.stock) } : line) : [...current, { ...product, quantity: normalizeQuantity(quantity, product.stock) }];
    }),
    change: (id, delta) => setLines((current) => current.map((line) => line.id === id ? { ...line, quantity: normalizeQuantity(line.quantity + delta, line.stock) } : line)),
    setQuantity: (id, quantity) => setLines((current) => current.map((line) => line.id === id ? { ...line, quantity: normalizeQuantity(quantity, line.stock) } : line)),
    remove: (id) => setLines((current) => current.filter((line) => line.id !== id)),
    clear: () => setLines([]),
  }), [lines]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("StoreProvider em falta");
  return value;
}
