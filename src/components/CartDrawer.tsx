import { useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, PROMO_CODES, WHATSAPP_NUMBER } from '../data/products';
import type { CartItem } from '../types';
import { formatRupiah } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onClearPromo: () => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  promoCode,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onClearPromo,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const activePromo = promoCode ? PROMO_CODES[promoCode] : undefined;
  const discount =
    activePromo?.type === 'percent' ? Math.round(subtotal * activePromo.value) : 0;
  const estimatedTotal = Math.max(0, subtotal - discount);

  const remainingForFreeShipping = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeShippingPercent = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = onApplyPromo(promoInput);
    setPromoFeedback(result);
    if (result.ok) {
      setPromoInput('');
    }
  };

  const handleWhatsAppOrder = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.variantLabel}) x${item.quantity} = ${formatRupiah(item.unitPrice * item.quantity)}`
    );
    const msg = [
      'Hi piu matcha! Saya mau pesan:',
      '',
      ...lines,
      '',
      promoCode ? `Promo: ${promoCode} (-${formatRupiah(discount)})` : null,
      `Total: ${formatRupiah(estimatedTotal)}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="My Order — Piu Matcha"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E6E2D8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6E2D8] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#6D972A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-medium text-[#2A1D1B]">My Order</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang belanja"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A3B38] hover:bg-[#F0ECE2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free delivery progress */}
        <div className="px-6 py-3.5 bg-[#FAF8F3] border-b border-[#E6E2D8]">
          <p className="text-xs text-[#4A3B38] mb-2">
            {remainingForFreeShipping === 0 ? (
              <span className="font-semibold text-[#5B8021]">
                Selamat, Anda mendapatkan gratis ongkir Same Day Delivery.
              </span>
            ) : (
              <>
                Tambah{' '}
                <span className="font-semibold text-[#2A1D1B] tabular-nums">
                  {formatRupiah(remainingForFreeShipping)}
                </span>{' '}
                lagi untuk gratis ongkir Same Day (atau gratis Self-Pickup di Bogor).
              </>
            )}
          </p>
          <div className="h-1.5 w-full bg-[#E6E2D8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#6D972A] transition-all duration-300"
              style={{ width: `${freeShippingPercent}%` }}
            />
          </div>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F3EFE6] flex items-center justify-center text-[#6B5D59] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-base font-medium text-[#2A1D1B] mb-1">Keranjang masih kosong</p>
              <p className="text-sm text-[#5E504C] max-w-[26ch] mb-6">
                Pilih Piu Signature Matcha Latte atau minuman Piu favoritmu dari menu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-[#6D972A] text-white text-sm font-medium cursor-pointer"
              >
                Lihat Menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFECE3]">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE5] border border-[#E6E2D8] shrink-0">
                    {item.image && (
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt || item.name}
                        fallbackTitle={item.name}
                        className={`w-full h-full object-cover ${item.imageClassName || ''}`}
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#2A1D1B] truncate">{item.name}</p>
                        <p className="text-xs text-[#6B5D59] line-clamp-2">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={`Hapus ${item.name}`}
                        className="p-1 text-[#7A6D68] hover:text-[#B91C1C] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-3">
                      <div className="inline-flex items-center border border-[#DCD6CA] rounded-md bg-[#FAF8F3]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                          aria-label={`Kurangi jumlah ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#2A1D1B] hover:bg-[#EFECE3] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                          aria-label={`Tambah jumlah ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#2A1D1B] hover:bg-[#EFECE3] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#2A1D1B] tabular-nums">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer summary + online payment & WhatsApp option */}
        {items.length > 0 && (
          <div className="border-t border-[#E6E2D8] bg-[#FAF8F3] px-6 py-5 space-y-4">
            {promoCode && activePromo ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#6D972A]/10 border border-[#6D972A]/30 text-xs">
                <span className="font-medium text-[#5B8021]">
                  Kode {promoCode} · {activePromo.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearPromo();
                    setPromoFeedback(null);
                  }}
                  className="text-[#4A3B38] hover:text-[#2A1D1B] font-medium underline cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="w-3.5 h-3.5 text-[#7A6D68] absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Kode promo (mis. PIUMATCHA10)"
                      aria-label="Masukkan kode promo"
                      className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#D4CEC2] bg-white hover:border-[#4A201D] text-[#2A1D1B] cursor-pointer"
                  >
                    Pakai
                  </button>
                </form>
                {promoFeedback && (
                  <p
                    className={`text-xs mt-1.5 ${
                      promoFeedback.ok ? 'text-[#5B8021]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#554744]">
                <span>Subtotal Minuman</span>
                <span className="tabular-nums font-medium text-[#2A1D1B]">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#5B8021]">
                  <span>Diskon Promo ({promoCode})</span>
                  <span className="tabular-nums font-medium">-{formatRupiah(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold text-[#2A1D1B] pt-2 border-t border-[#E6E2D8]">
                <span>Total</span>
                <span className="tabular-nums">{formatRupiah(estimatedTotal)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Bayar Online (QRIS / VA / E-Wallet)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] rounded-lg border border-[#D4CEC2] bg-white hover:border-[#4A201D] text-[#2A1D1B] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#5B8021]" aria-hidden="true" />
                <span>Atau Order via WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
