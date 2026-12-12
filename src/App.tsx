/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BrewRitualSection } from './components/BrewRitualSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuPosterModal } from './components/MenuPosterModal';
import { Navbar } from './components/Navbar';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { MENU_ITEMS, PROMO_CODES } from './data/products';
import type { CartItem, MenuItem, OrderRecord } from './types';

const CART_STORAGE_KEY = 'piu_matcha_cart_v2';
const ORDERS_STORAGE_KEY = 'piu_matcha_orders_v2';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [posterOpen, setPosterOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2400);
  };

  const addToCart = (
    item: MenuItem,
    customSummary: string,
    variantId: string,
    unitPrice: number,
    quantity: number
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (cartItem) => cartItem.productId === item.id && cartItem.variantId === variantId
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: item.id,
          variantId,
          name: item.name,
          variantLabel: customSummary,
          unitPrice,
          image: item.image,
          imageAlt: item.imageAlt,
          imageClassName: item.imageClassName,
          quantity,
        },
      ];
    });
    showToast(`${item.name} ditambahkan ke keranjang.`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const parts: string[] = [];
    if (item.hasMilk) parts.push('Fresh Milk');
    parts.push(item.sugarType === 'none' ? 'Signature Recipe' : 'Normal');
    parts.push('2 Big Square Ice Cubes (Terpisah)');
    addToCart(
      item,
      parts.join(' · '),
      `${item.hasMilk ? 'fresh-milk' : 'default'}_${item.sugarType === 'none' ? 'fixed' : 'Normal'}`,
      item.basePrice,
      1
    );
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleApplyPromo = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Masukkan kode promo terlebih dahulu.' };
    }
    const found = PROMO_CODES[normalized];
    if (!found) {
      return { ok: false, message: 'Kode promo tidak valid. Coba PIUMATCHA10 atau GRATISONGKIR.' };
    }
    setPromoCode(normalized);
    return { ok: true, message: `Promo ${found.label} berhasil diterapkan.` };
  };

  const handleOrderComplete = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode('');
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#2A1D1B]">
      <Navbar
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onOpenMenuPoster={() => setPosterOpen(true)} />
        <ProductCatalog
          items={MENU_ITEMS}
          onQuickAdd={handleQuickAdd}
          onSelectItem={setSelectedItem}
          onOpenMenuPoster={() => setPosterOpen(true)}
        />
        <BrewRitualSection />
      </main>

      <Footer onOpenOrders={() => setOrdersOpen(true)} />

      {/* Drink Customization Modal */}
      <ProductDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={addToCart}
      />

      {/* Official Menu Poster Lightbox */}
      <MenuPosterModal isOpen={posterOpen} onClose={() => setPosterOpen(false)} />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={handleApplyPromo}
        onClearPromo={() => setPromoCode('')}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {/* Online Payment Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
        onViewOrderHistory={() => setOrdersOpen(true)}
      />

      {/* Order History & Tracking Modal */}
      <OrderHistoryModal
        isOpen={ordersOpen}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
      />

      {/* Add-to-Cart Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#2A1D1B] text-white px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm max-w-sm"
        >
          <Check className="w-4 h-4 text-[#9FD152] shrink-0" aria-hidden="true" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-xs font-semibold text-[#C2E882] hover:text-white underline whitespace-nowrap cursor-pointer"
          >
            Lihat Keranjang
          </button>
        </div>
      )}
    </div>
  );
}
