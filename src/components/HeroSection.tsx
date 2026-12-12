import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/products';

interface HeroSectionProps {
  onOpenMenuPoster: () => void;
}

export function HeroSection({ onOpenMenuPoster }: HeroSectionProps) {
  return (
    <section className="border-b border-[#E6E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <p className="font-display italic text-sm sm:text-base text-[#5B7D24] mb-3">
              born from the word “pure”, crafted with Marukyu Koyamaen ceremonial powder
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium tracking-tight text-[#2A1D1B] text-balance lowercase mb-5">
              for piu-pel in their own little world
            </h1>
            <p className="text-base sm:text-lg text-[#554744] leading-relaxed max-w-[50ch] lowercase mb-8">
              whisked the way you like it — customize your cup and order directly online or via whatsapp
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D972A] focus-visible:ring-offset-2"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenMenuPoster}
                className="inline-flex items-center px-5 py-3.5 min-h-[44px] rounded-lg border border-[#D4CEC2] hover:border-[#4A201D] bg-white text-[#2A1D1B] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Lihat Poster Menu
              </button>
            </div>
          </div>

          {/* Uncropped full 9:16 portrait video container so the entire glass and pour stay visible */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[330px] sm:max-w-[350px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#E5CEB8] border border-[#E6E2D8] shadow-sm">
              <video
                src={BRAND_ASSETS.pourVideo}
                poster={BRAND_ASSETS.heroPour}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Video tuangan matcha pekat dari mangkuk katakuchi biru ke dalam cup susu piu matcha"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Bogor Home Café info strip */}
        <div className="mt-10 pt-8 border-t border-[#E6E2D8] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-[#6B5D59] mb-1">Home Café</p>
            <p className="text-sm sm:text-base font-semibold text-[#2A1D1B]">
              Bogor Home Café · No Dine-In
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B5D59] mb-1">Opening Hours</p>
            <p className="text-sm sm:text-base font-semibold text-[#2A1D1B] tabular-nums">
              10:00 – 22:00 WIB
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B5D59] mb-1">Ice Packing</p>
            <p className="text-sm sm:text-base font-semibold text-[#2A1D1B]">
              2 Big Square Ice Cubes
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B5D59] mb-1">Checkout</p>
            <p className="text-sm sm:text-base font-semibold text-[#2A1D1B]">
              QRIS, VA, E-Wallet &amp; WhatsApp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
