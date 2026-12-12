import { ExternalLink } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/products';
import { PiuLogo } from './PiuLogo';

interface FooterProps {
  onOpenOrders: () => void;
}

export function Footer({ onOpenOrders }: FooterProps) {
  return (
    <footer className="bg-[#F3EFE6] border-t border-[#E6E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DFD9CC]">
          <div className="md:col-span-5 space-y-3">
            <PiuLogo size="md" />
            <p className="text-xs font-medium text-[#6B5D59] lowercase">home café • bogor</p>
            <p className="font-display italic text-sm text-[#5B7D24]">
              born from the word “pure”, crafted with Marukyu Koyamaen ceremonial powder
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#2A1D1B]">Navigation</p>
            <ul className="space-y-2 text-[#554744]">
              <li>
                <a href="#menu" className="hover:text-[#2A1D1B]">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#2A1D1B]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#find-us" className="hover:text-[#2A1D1B]">
                  Find Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hover:text-[#2A1D1B] cursor-pointer"
                >
                  Riwayat Pesanan
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-semibold text-[#2A1D1B]">Follow Piu Matcha</p>
            <ul className="space-y-2 text-[#554744]">
              <li>
                <a
                  href={SOCIAL_LINKS.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#2A1D1B]"
                >
                  <span>Threads: @piu.matcha</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#2A1D1B]"
                >
                  <span>Instagram: @piu.matcha</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#2A1D1B]"
                >
                  <span>TikTok: @piu.matcha</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B5D59]">
          <p>© {new Date().getFullYear()} piu matcha — home café bogor.</p>
          <p>Gunakan kode PIUMATCHA10 untuk potongan 10% di keranjang.</p>
        </div>
      </div>
    </footer>
  );
}
