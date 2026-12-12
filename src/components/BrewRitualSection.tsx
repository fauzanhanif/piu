import { useState } from 'react';
import { ChevronDown, ExternalLink, MessageCircle } from 'lucide-react';
import {
  BRAND_ASSETS,
  OPENING_HOURS,
  SOCIAL_LINKS,
  WHATSAPP_NUMBER,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

export function BrewRitualSection() {
  const [hoursOpen, setHoursOpen] = useState(false);

  const openWhatsApp = () => {
    const text = encodeURIComponent('Hi Piu! Aku mau tanya tentang Piu Matcha :)');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* ABOUT US SECTION */}
      <section id="about" className="bg-white border-t border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
          {/* Story & Mascot Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#E6E2D8] bg-[#FAF8F3]">
                <ResilientImage
                  src={BRAND_ASSETS.mascotTin}
                  alt="Ilustrasi maskot gadis dan kelinci abu-abu mengocok matcha di atas kaleng hijau piu matcha"
                  fallbackTitle="hi, i'm piu!"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#5B8021] mb-2">About Us</p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#2A1D1B] text-balance lowercase mb-5">
                  hi, i’m piu!
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#554744] leading-relaxed lowercase">
                  <p>
                    to be honest, piu didn’t start with a big business plan—it started casually at home in bogor, just me wanting to share one matcha recipe i really loved, with zero big expectations
                  </p>
                  <p>
                    after lots of nervous taste tests, messy pours, worrying about ice melting too fast, making silly stories for the cup sleeves, and unexpected love from piu-pel in bogor who helped shape every detail, piu finally came to life
                  </p>
                  <p className="font-semibold text-[#2A1D1B]">
                    putting a lot of heart into tiny details for every piu-pel &lt;3
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-[#D4CEC2] hover:border-[#4A201D] bg-[#FAF8F3] text-xs sm:text-sm font-medium text-[#2A1D1B] transition-colors"
                >
                  <span>Instagram {SOCIAL_LINKS.handle}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#6B5D59]" aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-[#D4CEC2] hover:border-[#4A201D] bg-[#FAF8F3] text-xs sm:text-sm font-medium text-[#2A1D1B] transition-colors"
                >
                  <span>Threads {SOCIAL_LINKS.handle}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#6B5D59]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Gallery & Process Strip — all cards uniform height with uncropped video */}
          <div id="galeri" className="pt-10 border-t border-[#E6E2D8]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[#5B8021] mb-1.5">From Bogor Home Café</p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#2A1D1B] lowercase">
                  tiny details for every piu-pel
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#6B5D59]">
                Bagikan momen cup Piu favoritmu dengan tag {SOCIAL_LINKS.handle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Hand-whisking with Marukyu Koyamaen tin photo */}
              <div className="rounded-xl overflow-hidden border border-[#E6E2D8] bg-[#FAF8F3] flex flex-col">
                <div className="h-[380px] w-full overflow-hidden bg-[#EFECE5]">
                  <ResilientImage
                    src={BRAND_ASSETS.whiskingBowl}
                    alt="Proses mengocok matcha Uji dengan chasen bambu di mangkuk katakuchi biru di samping kaleng matcha"
                    fallbackTitle="Marukyu Koyamaen Ceremonial"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-[#2A1D1B]">
                    100% Marukyu Koyamaen Matcha
                  </p>
                  <p className="text-xs text-[#6B5D59] mt-0.5">
                    Dikocok segar memakai chasen bambu untuk setiap pesanan
                  </p>
                </div>
              </div>

              {/* Ambient Tray Reel Video — object-contain so cup & tray stay completely uncropped */}
              <div className="rounded-xl overflow-hidden border border-[#E6E2D8] bg-[#FAF8F3] flex flex-col">
                <div className="h-[380px] w-full bg-[#DFCBB5] flex items-center justify-center overflow-hidden">
                  <video
                    src={BRAND_ASSETS.trayVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    aria-label="Video penyajian nampan kayu Piu Matcha bersama chasen dan es batu matcha"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-[#2A1D1B]">Ritual Nampan Piu Matcha</p>
                  <p className="text-xs text-[#6B5D59] mt-0.5">
                    Disajikan dingin dengan 2 big square ice cubes terpisah
                  </p>
                </div>
              </div>

              {/* Community Stack Photo */}
              <div className="rounded-xl overflow-hidden border border-[#E6E2D8] bg-[#FAF8F3] flex flex-col">
                <div className="h-[380px] w-full overflow-hidden bg-[#EFECE5]">
                  <ResilientImage
                    src={BRAND_ASSETS.communityStack}
                    alt="Empat cup Piu Matcha bertumpuk dipegang bersama di luar ruangan"
                    fallbackTitle="Piu-pel in Bogor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-[#2A1D1B]">Piu-pel in Bogor</p>
                  <p className="text-xs text-[#6B5D59] mt-0.5">
                    Setiap cup hadir dengan cup sleeve cerita khas Piu
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIND US & OPENING HOURS SECTION */}
      <section id="find-us" className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl border border-[#E6E2D8] p-8 sm:p-10 text-center">
            <p className="text-xs font-medium text-[#5B8021] mb-2">Find Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2A1D1B] lowercase mb-1">
              bogor home café
            </h2>
            <p className="text-xs font-semibold text-[#4A201D] uppercase tracking-wider mb-4">
              no dine-in
            </p>
            <p className="text-sm sm:text-base text-[#554744] leading-relaxed lowercase max-w-[44ch] mx-auto mb-6">
              got questions, bulk events, special hours, or feedback &amp; complaints? message piu directly!
            </p>
            <button
              type="button"
              onClick={openWhatsApp}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat via WhatsApp</span>
            </button>
          </div>

          <div className="max-w-2xl mx-auto">
            <p className="text-xs font-semibold text-[#6B5D59] uppercase tracking-wider mb-2.5">
              Opening Hours
            </p>
            <button
              type="button"
              onClick={() => setHoursOpen((prev) => !prev)}
              aria-expanded={hoursOpen}
              className="w-full bg-white rounded-xl px-5 py-4 border border-[#E6E2D8] flex items-center justify-between text-sm sm:text-base font-semibold text-[#2A1D1B] hover:border-[#B8B0A4] transition-colors cursor-pointer"
            >
              <span>Today</span>
              <span className="flex items-center gap-3 tabular-nums">
                <span>10:00 – 22:00 WIB</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${hoursOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </button>

            {hoursOpen && (
              <div className="mt-2 bg-white rounded-xl border border-[#E6E2D8] divide-y divide-[#F2EFE8]">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="px-5 py-2.5 flex items-center justify-between text-sm"
                  >
                    <span className="text-[#554744]">{row.day}</span>
                    <span className="font-medium text-[#2A1D1B] tabular-nums">{row.hours}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="text-sm text-[#554744] mt-3 pl-1 lowercase">
              other hours?{' '}
              <button
                type="button"
                onClick={openWhatsApp}
                className="underline font-semibold text-[#2A1D1B] hover:text-[#5B8021] cursor-pointer"
              >
                chat via whatsapp
              </button>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
