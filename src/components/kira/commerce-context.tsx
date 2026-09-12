import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { products, type Product } from "@/lib/catalog";

export type CartLine = { productId: string; quantity: number; size: string; extras?: string[] };
type CommerceContextValue = {
  cart: CartLine[]; wishlist: string[]; recentlyViewed: string[]; cartOpen: boolean; setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size?: string, extras?: string[]) => void; removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void; toggleWishlist: (product: Product) => void; markViewed: (id: string) => void;
  cartCount: number; subtotal: number;
};
const CommerceContext = createContext<CommerceContextValue | null>(null);
const STORAGE = "kira-commerce-v1";

export function CommerceProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem(STORAGE) ?? "{}"); setCart(saved.cart ?? []); setWishlist(saved.wishlist ?? []); setRecentlyViewed(saved.recentlyViewed ?? []); } catch { /* fresh state */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(STORAGE, JSON.stringify({ cart, wishlist, recentlyViewed })); }, [cart, wishlist, recentlyViewed, ready]);
  const addToCart = (product: Product, size = product.sizes[0] ?? "One Size", extras: string[] = []) => {
    setCart((current) => { const found = current.find((line) => line.productId === product.id && line.size === size); return found ? current.map((line) => line === found ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { productId: product.id, quantity: 1, size, extras }]; });
    setCartOpen(true); toast.success(`${product.name} added to your bag`);
  };
  const removeFromCart = (id: string) => setCart((current) => current.filter((line) => line.productId !== id));
  const updateQuantity = (id: string, quantity: number) => setCart((current) => quantity < 1 ? current.filter((line) => line.productId !== id) : current.map((line) => line.productId === id ? { ...line, quantity } : line));
  const toggleWishlist = (product: Product) => { const adding = !wishlist.includes(product.id); setWishlist((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id]); toast(adding ? `${product.name} saved to your wishlist` : `${product.name} removed from your wishlist`, { id: `wish-${product.id}` }); };
  const markViewed = (id: string) => setRecentlyViewed((current) => [id, ...current.filter((item) => item !== id)].slice(0, 6));
  const value = useMemo(() => ({ cart, wishlist, recentlyViewed, cartOpen, setCartOpen, addToCart, removeFromCart, updateQuantity, toggleWishlist, markViewed, cartCount: cart.reduce((sum, line) => sum + line.quantity, 0), subtotal: cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity, 0) }), [cart, wishlist, recentlyViewed, cartOpen]);
  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>;
}
export function useCommerce() { const value = useContext(CommerceContext); if (!value) throw new Error("useCommerce must be used within CommerceProvider"); return value; }
