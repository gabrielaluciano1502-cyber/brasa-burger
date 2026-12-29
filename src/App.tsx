import { useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoFooter } from './components/InfoFooter';
import { MenuSection } from './components/MenuSection';
import { ProductModal } from './components/ProductModal';
import { Toast } from './components/Toast';
import { CartItem, CategoryId, MenuItem, SelectedAddon } from './types';
import {
  formatBRL,
  getCartSubtotal,
  getCartTotalCount,
} from './utils/format';

const CART_STORAGE_KEY = 'brasa_burger_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todos');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted preview browsers
    }
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const totalItems = useMemo(() => getCartTotalCount(cartItems), [cartItems]);
  const subtotal = useMemo(() => getCartSubtotal(cartItems), [cartItems]);

  const addToCart = (
    product: MenuItem,
    quantity: number,
    addons: SelectedAddon[],
    notes: string
  ) => {
    const sortedAddonIds = [...addons]
      .map((a) => a.id)
      .sort()
      .join(',');
    const normalizedNotes = notes.trim();
    const signature = `${product.id}::${sortedAddonIds}::${normalizedNotes}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === signature);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === signature
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: signature,
          productId: product.id,
          name: product.name,
          category: product.category,
          basePrice: product.price,
          image: product.image,
          visualVariant: product.visualVariant,
          quantity,
          addons,
          notes: normalizedNotes,
        },
      ];
    });

    const plural = quantity > 1 ? `${quantity}x ${product.name}` : product.name;
    showToast(`${plural} adicionado ao pedido.`);
  };

  const handleQuickAdd = (product: MenuItem) => {
    addToCart(product, 1, [], '');
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.cartItemId !== cartItemId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleExploreMenu = () => {
    const el = document.getElementById('cardapio');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDemoSocial = (label: string) => {
    showToast(`${label} é um link ilustrativo deste projeto demonstrativo.`);
  };

  return (
    <div className="min-h-screen bg-[#0F0E0D] text-[#F4EDE2]">
      <Header
        totalItems={totalItems}
        onSelectCategory={setSelectedCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className={totalItems > 0 ? 'pb-20 md:pb-0' : ''}>
        <Hero onExploreMenu={handleExploreMenu} />
        <MenuSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenProduct={(item) => setActiveProduct(item)}
          onQuickAdd={handleQuickAdd}
        />
      </main>

      <InfoFooter onDemoLinkClick={handleDemoSocial} />

      {/* Mobile Fixed Cart Bar (compact 56px so sticky total stays <= 15% of mobile viewport) */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#2F2A26] bg-[#0F0E0D]/95 px-4 py-2 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg bg-[#C83E2B] px-4 text-sm font-semibold text-[#F4EDE2] transition-colors active:bg-[#AB3120]"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Ver pedido ({totalItems}{' '}
                {totalItems === 1 ? 'item' : 'itens'})
              </span>
            </span>
            <span className="tabular-nums font-bold">
              {formatBRL(subtotal)}
            </span>
          </button>
        </div>
      )}

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onConfirm={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNotify={showToast}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
