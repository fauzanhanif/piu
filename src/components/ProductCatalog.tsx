import { useMemo, useState } from 'react';
import { Image as ImageIcon, Plus, Search } from 'lucide-react';
import type { MenuCategory, MenuItem } from '../types';
import { formatRupiah } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  items: MenuItem[];
  onQuickAdd: (item: MenuItem) => void;
  onSelectItem: (item: MenuItem) => void;
  onOpenMenuPoster: () => void;
}

type FilterTab = 'all' | MenuCategory;

export function ProductCatalog({
  items,
  onQuickAdd,
  onSelectItem,
  onOpenMenuPoster,
}: ProductCatalogProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (activeTab === 'snacks') return [];
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeTab === 'all' || item.category === activeTab;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [items, activeTab, searchQuery]);

  const renderCard = (item: MenuItem) => {
    return (
      <article
        key={item.id}
        className="group bg-white rounded-xl border border-[#E6E2D8] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
      >
        <button
          type="button"
          onClick={() => onSelectItem(item)}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6D972A] cursor-pointer"
        >
          <div className="aspect-[4/3] w-full bg-[#EFECE5] overflow-hidden">
            {item.image && (
              <ResilientImage
                src={item.image}
                alt={item.imageAlt || item.name}
                fallbackTitle={item.name}
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${item.imageClassName || ''}`}
              />
            )}
          </div>
        </button>

        <div className="p-5 flex flex-col flex-1 justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6B5D59] mb-1.5">
              <span>{item.categoryLabel}</span>
              {item.badgeText && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#5B8021]">{item.badgeText}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelectItem(item)}
              className="text-left block w-full cursor-pointer"
            >
              <h3 className="font-sans text-base font-semibold text-[#2A1D1B] group-hover:text-[#5B8021] transition-colors">
                {item.name}
              </h3>
            </button>
            <p className="text-xs sm:text-sm text-[#5E504C] mt-1.5 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="pt-3 border-t border-[#F2EFE8] flex items-center justify-between gap-3">
            <p className="text-[15px] font-semibold text-[#2A1D1B] tabular-nums">
              {formatRupiah(item.basePrice)}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectItem(item)}
                className="px-3 py-2 min-h-[40px] rounded-lg border border-[#DCD6CA] hover:border-[#4A201D] text-xs font-medium text-[#2A1D1B] transition-colors whitespace-nowrap cursor-pointer"
              >
                Customize Menu
              </button>
              <button
                type="button"
                onClick={() => onQuickAdd(item)}
                aria-label={`Pesan ${item.name}`}
                className="inline-flex items-center gap-1 px-4 py-2 min-h-[40px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Order</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-medium text-[#5B8021] mb-2">Our Menu</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#2A1D1B] text-balance lowercase">
            did someone say matcha?
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          {/* Interactive category filter tabs matching All, Matcha, Non-Matcha, Snacks */}
          <div
            role="tablist"
            aria-label="Filter kategori menu"
            className="inline-flex items-center gap-1 p-1 bg-[#EFECE3] rounded-lg overflow-x-auto"
          >
            {[
              { id: 'all' as const, label: 'All' },
              { id: 'matcha' as const, label: 'Matcha' },
              { id: 'non_matcha' as const, label: 'Non-Matcha' },
              { id: 'snacks' as const, label: 'Snacks' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 min-h-[36px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#2A1D1B] shadow-sm'
                      : 'text-[#5E504C] hover:text-[#2A1D1B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-[#7A6D68] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu..."
              aria-label="Cari menu Piu Matcha"
              className="w-full sm:w-44 pl-9 pr-3 py-2 min-h-[40px] text-sm bg-white border border-[#DCD6CA] rounded-lg text-[#2A1D1B] placeholder:text-[#8E817C] focus:outline-none focus:border-[#6D972A] focus:ring-1 focus:ring-[#6D972A]"
            />
          </div>

          <button
            type="button"
            onClick={onOpenMenuPoster}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#DCD6CA] bg-white hover:border-[#4A201D] text-xs font-medium text-[#2A1D1B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#5B8021]" aria-hidden="true" />
            <span>Poster Menu</span>
          </button>
        </div>
      </div>

      {activeTab === 'snacks' ? (
        <div className="bg-white border border-[#E6E2D8] rounded-xl p-12 text-center">
          <p className="font-display text-2xl sm:text-3xl font-medium text-[#5B8021] mb-2">
            Coming Soon
          </p>
          <p className="text-base text-[#5E504C] lowercase">
            something sweet is baking in piu’s kitchen
          </p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white border border-[#E6E2D8] rounded-xl p-12 text-center">
          <p className="text-base font-medium text-[#2A1D1B] mb-1">Menu tidak ditemukan</p>
          <p className="text-sm text-[#5E504C] mb-4">
            Coba kata kunci lain atau tampilkan semua menu Piu Matcha.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-[#6D972A] text-white text-sm font-medium cursor-pointer"
          >
            Tampilkan Semua Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map(renderCard)}
        </div>
      )}
    </section>
  );
}
