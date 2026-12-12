import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { MILK_OPTIONS, NO_SUGAR_NOTES, SUGAR_OPTIONS } from '../data/products';
import type { MenuItem } from '../types';
import { formatRupiah } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    customSummary: string,
    variantId: string,
    unitPrice: number,
    quantity: number
  ) => void;
}

export function ProductDetailModal({ item, onClose, onAddToCart }: ProductDetailModalProps) {
  const [milkId, setMilkId] = useState(MILK_OPTIONS[0].id);
  const [sugar, setSugar] = useState<(typeof SUGAR_OPTIONS)[number]>('Normal');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setMilkId(MILK_OPTIONS[0].id);
      setSugar('Normal');
      setQuantity(1);
    }
  }, [item]);

  if (!item) return null;

  const selectedMilk = item.hasMilk
    ? MILK_OPTIONS.find((m) => m.id === milkId) ?? MILK_OPTIONS[0]
    : null;

  const unitPrice = item.basePrice + (selectedMilk?.extraPrice ?? 0);

  const handleSubmit = () => {
    const parts: string[] = [];
    if (selectedMilk) {
      parts.push(selectedMilk.label);
    }
    if (item.sugarType !== 'none') {
      parts.push(sugar);
    } else {
      parts.push('Signature Recipe');
    }
    parts.push('2 Big Square Ice Cubes (Terpisah)');
    const customSummary = parts.join(' · ');
    const variantId = `${selectedMilk?.id ?? 'default'}_${item.sugarType === 'none' ? 'fixed' : sugar}`;
    onAddToCart(item, customSummary, variantId, unitPrice, quantity);
    onClose();
  };

  const noSugarNote =
    item.sugarType !== 'none' && sugar === 'No Sugar'
      ? NO_SUGAR_NOTES[item.sugarType]
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl rounded-2xl border border-[#E6E2D8] overflow-hidden shadow-xl max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:w-5/12 bg-[#EFECE5] shrink-0">
          {item.image && (
            <ResilientImage
              src={item.image}
              alt={item.imageAlt || item.name}
              fallbackTitle={item.name}
              className={`w-full h-64 sm:h-72 md:h-full object-cover ${item.imageClassName || ''}`}
            />
          )}
        </div>

        <div className="md:w-7/12 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#6B5D59] mb-1">
                  {item.categoryLabel}
                  {item.badgeText ? ` · ${item.badgeText}` : ''}
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#2A1D1B]"
                >
                  {item.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup kustomisasi minuman"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A3B38] hover:bg-[#F0ECE2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xl font-semibold text-[#2A1D1B] tabular-nums">
              {formatRupiah(unitPrice)}
            </p>

            <p className="text-sm text-[#554744] leading-relaxed">
              {item.fullDescription || item.description}
            </p>

            {/* Milk Option (Matcha only) */}
            {item.hasMilk && (
              <div>
                <p className="text-xs font-semibold text-[#4A3B38] mb-2">Milk Option</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MILK_OPTIONS.map((opt) => {
                    const active = opt.id === milkId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMilkId(opt.id)}
                        className={`text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#6D972A] bg-[#6D972A]/8 text-[#2A1D1B]'
                            : 'border-[#DCD6CA] hover:border-[#8E817C] text-[#554744]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#2A1D1B]">{opt.label}</span>
                          <span className="text-[11px] text-[#5B8021] tabular-nums">
                            {opt.extraPrice === 0 ? 'Included' : `+${formatRupiah(opt.extraPrice)}`}
                          </span>
                        </div>
                        {opt.note && <p className="text-[11px] text-[#6B5D59] mt-1">{opt.note}</p>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sugar Level (Matcha & Chocolate only) */}
            {item.sugarType !== 'none' && (
              <div>
                <p className="text-xs font-semibold text-[#4A3B38] mb-2">Sugar Level</p>
                <div className="flex flex-wrap gap-2">
                  {SUGAR_OPTIONS.map((opt) => {
                    const active = opt === sugar;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSugar(opt)}
                        className={`px-3.5 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#6D972A] bg-[#6D972A] text-white'
                            : 'border-[#DCD6CA] bg-[#FAF8F3] text-[#4A3B38]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {noSugarNote && (
                  <p className="text-xs text-[#5B8021] bg-[#6D972A]/10 border border-[#6D972A]/25 px-3 py-2 rounded-lg mt-2.5">
                    {noSugarNote}
                  </p>
                )}
              </div>
            )}

            {/* Milky Way Coffee Special Note */}
            {item.isCoffee && (
              <div className="bg-[#FAF8F3] border border-[#E6E2D8] rounded-xl px-4 py-3 text-xs text-[#4A3B38] leading-relaxed">
                no sweetness option—we crafted the default recipe for people who usually can’t drink coffee but still want to enjoy it, that’s why it’s super creamy with zero bitterness
              </div>
            )}

            {/* Ice Packing Note */}
            <div className="bg-[#F3F8EE] border border-[#DCE7D1] rounded-xl px-4 py-3 text-xs text-[#2A1D1B]">
              <strong>ice packing:</strong> comes with 2 big square ice cubes, packed separately
            </div>
          </div>

          {/* Quantity & Add CTA */}
          <div className="pt-3 border-t border-[#EFECE3] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#DCD6CA] rounded-lg bg-[#FAF8F3]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Kurangi jumlah"
                className="w-10 h-11 inline-flex items-center justify-center text-[#2A1D1B] hover:bg-[#EFECE3] rounded-l-lg cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Tambah jumlah"
                className="w-10 h-11 inline-flex items-center justify-center text-[#2A1D1B] hover:bg-[#EFECE3] rounded-r-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Add to Order · {formatRupiah(unitPrice * quantity)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
