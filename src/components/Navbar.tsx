import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PiuLogo } from './PiuLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export function Navbar({ cartCount, onOpenCart, onOpenOrders }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E6E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          aria-label="piu matcha home café bogor"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D972A] rounded-sm"
        >
          <PiuLogo size="sm" />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A3B38]"
        >
          <a
            href="#menu"
            className="hover:text-[#4A201D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Menu
          </a>
          <a
            href="#about"
            className="hover:text-[#4A201D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            About Us
          </a>
          <a
            href="#find-us"
            className="hover:text-[#4A201D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Find Us
          </a>
          <button
            type="button"
            onClick={onOpenOrders}
            className="hover:text-[#4A201D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pesanan
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Order Now (${cartCount} item)`}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D972A] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Order Now</span>
            <span className="tabular-nums font-mono text-xs bg-white/20 px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCD6CA] text-[#4A201D] hover:bg-[#F0ECE2] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E2D8] bg-[#FAF8F3] px-4 py-3">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-[#2A1D1B] rounded-lg hover:bg-[#F0ECE2]"
            >
              Menu
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-[#2A1D1B] rounded-lg hover:bg-[#F0ECE2]"
            >
              About Us
            </a>
            <a
              href="#find-us"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-[#2A1D1B] rounded-lg hover:bg-[#F0ECE2]"
            >
              Find Us
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrders();
              }}
              className="text-left py-2.5 px-3 text-sm font-medium text-[#2A1D1B] rounded-lg hover:bg-[#F0ECE2] cursor-pointer"
            >
              Riwayat Pesanan
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
