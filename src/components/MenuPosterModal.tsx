import { X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface MenuPosterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuPosterModal({ isOpen, onClose }: MenuPosterModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Poster Menu Resmi Piu Matcha"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-xl rounded-2xl border border-[#E6E2D8] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-[#E6E2D8] flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-medium text-[#2A1D1B]">
            Poster Menu Resmi Piu Matcha
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup poster menu"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A3B38] hover:bg-[#F0ECE2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 bg-[#FAF8F3] max-h-[78vh] overflow-y-auto">
          <ResilientImage
            src={BRAND_ASSETS.menuPoster}
            alt="Poster menu resmi Piu Matcha: Sea Salt Matcha Latte 57K, Piu Signature Matcha Latte 50K, Sea Salt Iced Chocolate 42K, Iced Chocolate 35K, Milky Way Iced Coffee 30K"
            fallbackTitle="The Menu — Piu Matcha"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}
