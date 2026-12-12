import { useState } from 'react';
import { PackageCheck, Search, X } from 'lucide-react';
import type { OrderRecord } from '../types';
import { formatOrderDate, formatRupiah } from '../utils/format';

interface OrderHistoryModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

export function OrderHistoryModal({ isOpen, orders, onClose }: OrderHistoryModalProps) {
  const [searchCode, setSearchCode] = useState('');

  if (!isOpen) return null;

  const query = searchCode.trim().toLowerCase();
  const filtered = orders.filter(
    (o) =>
      !query ||
      o.orderId.toLowerCase().includes(query) ||
      o.customer.fullName.toLowerCase().includes(query)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Riwayat & Pelacakan Pesanan Piu Matcha"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF9F6] w-full max-w-2xl max-h-[88vh] rounded-2xl border border-[#DCDAD2] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white px-6 py-4 border-b border-[#E3E1DA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PackageCheck className="w-5 h-5 text-[#2D5A3D]" aria-hidden="true" />
            <h2 className="font-display text-xl font-medium text-[#171B17]">
              Lacak &amp; Riwayat Pesanan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup riwayat pesanan"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A524A] hover:bg-[#EFECE5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6A736A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder="Cari nomor pesanan (contoh: PIU-123456) atau nama..."
              aria-label="Cari pesanan"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#DCDAD2] rounded-lg focus:outline-none focus:border-[#2D5A3D]"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-[#E3E1DA] rounded-xl p-10 text-center">
              <p className="text-base font-medium text-[#171B17] mb-1">
                Belum ada riwayat pesanan
              </p>
              <p className="text-sm text-[#5A635A]">
                Pesanan yang telah dibayar akan tersimpan otomatis di sini sebagai bukti transaksi Anda.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((order) => (
                <div
                  key={order.orderId}
                  className="bg-white border border-[#E3E1DA] rounded-xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0EEE8]">
                    <div>
                      <p className="font-mono text-sm font-semibold text-[#171B17] tabular-nums">
                        {order.orderId}
                      </p>
                      <p className="text-xs text-[#6A736A]">{formatOrderDate(order.createdAt)}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#2D5A3D]">
                      {order.status}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-sm">
                    {order.items.map((item) => (
                      <li
                        key={`${item.productId}-${item.variantId}`}
                        className="flex justify-between gap-3"
                      >
                        <span className="text-[#3D463E]">
                          {item.name} ({item.variantLabel}) × {item.quantity}
                        </span>
                        <span className="font-medium text-[#171B17] tabular-nums">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[#F0EEE8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A635A]">
                    <span>
                      {order.payment.label} · {order.shipping.name}
                    </span>
                    <span className="text-sm font-semibold text-[#171B17] tabular-nums">
                      Total {formatRupiah(order.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
