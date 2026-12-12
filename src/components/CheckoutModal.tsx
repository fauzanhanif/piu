import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, PROMO_CODES, SHIPPING_OPTIONS } from '../data/products';
import type {
  BankCode,
  CartItem,
  CustomerDetails,
  EWalletCode,
  OrderRecord,
  PaymentCategory,
} from '../types';
import {
  formatOrderDate,
  formatRupiah,
  generateOrderId,
  generateReferenceCode,
} from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onOrderComplete: (order: OrderRecord) => void;
  onViewOrderHistory: () => void;
}

type CheckoutStep = 'shipping' | 'payment' | 'verifying' | 'success';

const BANKS: { code: BankCode; label: string; prefix: string }[] = [
  { code: 'BCA', label: 'BCA Virtual Account', prefix: '8277' },
  { code: 'Mandiri', label: 'Mandiri Virtual Account', prefix: '8902' },
  { code: 'BNI', label: 'BNI Virtual Account', prefix: '8804' },
  { code: 'BRI', label: 'BRI Virtual Account (BRIVA)', prefix: '2621' },
];

const EWALLETS: { code: EWalletCode; label: string }[] = [
  { code: 'GoPay', label: 'GoPay' },
  { code: 'OVO', label: 'OVO' },
  { code: 'ShopeePay', label: 'ShopeePay' },
  { code: 'DANA', label: 'DANA' },
];

function QrisMatrixSvg() {
  const cells: { x: number; y: number }[] = [];
  const size = 21;
  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const inner = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (border || inner) cells.push({ x: c, y: r });
      } else if ((r * 7 + c * 11 + (r ^ c) * 3) % 5 < 2) {
        cells.push({ x: c, y: r });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      className="w-44 h-44 bg-white p-2 rounded-xl border border-[#DCD6CA]"
      role="img"
      aria-label="Kode QRIS Pembayaran Piu Matcha"
    >
      <rect width={size + 2} height={size + 2} fill="#FFFFFF" />
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.x + 1}
          y={cell.y + 1}
          width="0.92"
          height="0.92"
          fill="#2A1D1B"
        />
      ))}
    </svg>
  );
}

export function CheckoutModal({
  isOpen,
  items,
  promoCode,
  onClose,
  onOrderComplete,
  onViewOrderHistory,
}: CheckoutModalProps) {
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [selectedShippingId, setSelectedShippingId] = useState<'pickup' | 'instant' | 'sameday'>(
    'instant'
  );
  const [paymentCategory, setPaymentCategory] = useState<PaymentCategory>('qris');
  const [selectedBank, setSelectedBank] = useState<BankCode>('BCA');
  const [selectedEWallet, setSelectedEWallet] = useState<EWalletCode>('GoPay');
  const [ewalletPhone, setEwalletPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [copiedVa, setCopiedVa] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('shipping');
      setFormError('');
      setPaymentError('');
      setSecondsLeft(900);
      setCompletedOrder(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || step !== 'payment') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, step]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const activePromo = promoCode ? PROMO_CODES[promoCode] : undefined;
  const productDiscount =
    activePromo?.type === 'percent' ? Math.round(subtotal * activePromo.value) : 0;

  const shippingOption =
    SHIPPING_OPTIONS.find((s) => s.id === selectedShippingId) ?? SHIPPING_OPTIONS[1];

  const isFreeSameDay =
    shippingOption.id === 'sameday' &&
    (subtotal >= FREE_DELIVERY_THRESHOLD || activePromo?.type === 'shipping');
  const shippingCost =
    shippingOption.id === 'pickup' ? 0 : isFreeSameDay ? 0 : shippingOption.baseCost;
  const grandTotal = Math.max(0, subtotal - productDiscount + shippingCost);

  const generatedVaNumber = useMemo(() => {
    const bank = BANKS.find((b) => b.code === selectedBank) ?? BANKS[0];
    const phoneDigits = customer.phone.replace(/\D/g, '').slice(-8).padStart(8, '0');
    return `${bank.prefix}${phoneDigits}`;
  }, [selectedBank, customer.phone]);

  if (!isOpen) return null;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const isPickup = selectedShippingId === 'pickup';

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.fullName.trim() || !customer.phone.trim() || !customer.email.trim()) {
      setFormError('Mohon lengkapi nama, nomor WhatsApp, dan email pemesan.');
      return;
    }
    if (!isPickup && (!customer.address.trim() || !customer.city.trim())) {
      setFormError('Mohon isi alamat lengkap dan kota tujuan pengiriman.');
      return;
    }
    setFormError('');
    if (!ewalletPhone) {
      setEwalletPhone(customer.phone);
    }
    setStep('payment');
  };

  const handleConfirmPayment = () => {
    setPaymentError('');
    if (paymentCategory === 'ewallet' && ewalletPhone.replace(/\D/g, '').length < 9) {
      setPaymentError('Masukkan nomor HP terdaftar E-Wallet yang valid.');
      return;
    }
    if (paymentCategory === 'card') {
      const digits = cardNumber.replace(/\s+/g, '');
      if (digits.length < 15 || !cardExpiry.includes('/') || cardCvv.length < 3 || !cardName.trim()) {
        setPaymentError('Periksa kembali nomor kartu, masa berlaku (BB/TT), CVV, dan nama pemegang kartu.');
        return;
      }
    }

    setStep('verifying');

    window.setTimeout(() => {
      let paymentLabel = 'QRIS Instan';
      let referenceCode = generateReferenceCode('QRIS-');
      if (paymentCategory === 'va') {
        paymentLabel = `${selectedBank} Virtual Account`;
        referenceCode = generatedVaNumber;
      } else if (paymentCategory === 'ewallet') {
        paymentLabel = `${selectedEWallet} (${ewalletPhone})`;
        referenceCode = generateReferenceCode('EW-');
      } else if (paymentCategory === 'card') {
        const last4 = cardNumber.replace(/\D/g, '').slice(-4) || '0000';
        paymentLabel = `Kartu Kredit/Debit •••• ${last4}`;
        referenceCode = generateReferenceCode('CC-');
      }

      const finalCustomer: CustomerDetails = isPickup
        ? {
            ...customer,
            address: customer.address.trim() || 'Ambil Langsung di Home Café Piu Matcha',
            city: customer.city.trim() || 'Jakarta',
          }
        : customer;

      const newOrder: OrderRecord = {
        orderId: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'Lunas — Sedang Diracik',
        customer: finalCustomer,
        shipping: {
          id: shippingOption.id,
          name: shippingOption.name,
          eta: shippingOption.eta,
          cost: shippingCost,
        },
        payment: {
          category: paymentCategory,
          label: paymentLabel,
          referenceCode,
        },
        items: [...items],
        subtotal,
        discount: productDiscount,
        promoCode: promoCode || undefined,
        total: grandTotal,
      };

      setCompletedOrder(newOrder);
      setStep('success');
      onOrderComplete(newOrder);
    }, 1050);
  };

  const handleCopyVa = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generatedVaNumber).catch(() => {});
    }
    setCopiedVa(true);
    window.setTimeout(() => setCopiedVa(false), 1800);
  };

  const formatCardInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Pembayaran Online Piu Matcha"
    >
      <div className="bg-[#FAF8F3] w-full max-w-4xl max-h-[94vh] rounded-2xl border border-[#DCD6CA] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-[#E6E2D8] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {step === 'payment' && (
              <button
                type="button"
                onClick={() => setStep('shipping')}
                aria-label="Kembali ke data pesanan"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-[#F0ECE2] text-[#2A1D1B] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg sm:text-xl font-medium text-[#2A1D1B]">
              {step === 'shipping' && '1. Detail Pemesan & Pengambilan'}
              {step === 'payment' && '2. Pilih Metode Pembayaran Online'}
              {step === 'verifying' && 'Memverifikasi Pembayaran...'}
              {step === 'success' && 'Pembayaran Berhasil Dikonfirmasi'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pembayaran"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A3B38] hover:bg-[#F0ECE2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                {/* Pickup / Delivery Selector first */}
                <div className="bg-white border border-[#E6E2D8] rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#6D972A]" aria-hidden="true" />
                    <h3 className="font-sans text-sm font-semibold text-[#2A1D1B]">
                      Metode Pengambilan / Pengiriman
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {SHIPPING_OPTIONS.map((option) => {
                      const active = option.id === selectedShippingId;
                      const freeSameDayApplied =
                        option.id === 'sameday' &&
                        (subtotal >= FREE_DELIVERY_THRESHOLD || activePromo?.type === 'shipping');
                      const displayCost =
                        option.id === 'pickup' || freeSameDayApplied ? 0 : option.baseCost;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-center justify-between gap-4 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                            active
                              ? 'border-[#6D972A] bg-[#6D972A]/8'
                              : 'border-[#E6E2D8] hover:border-[#B8B0A4]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping"
                              checked={active}
                              onChange={() => setSelectedShippingId(option.id)}
                              className="accent-[#6D972A]"
                            />
                            <div>
                              <p className="text-sm font-medium text-[#2A1D1B]">{option.name}</p>
                              <p className="text-xs text-[#6B5D59]">{option.eta}</p>
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-[#2A1D1B] tabular-nums">
                            {displayCost === 0 ? 'Gratis' : formatRupiah(displayCost)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Info */}
                <div className="bg-white border border-[#E6E2D8] rounded-xl p-5 space-y-4">
                  <h3 className="font-sans text-sm font-semibold text-[#2A1D1B]">
                    Data Pemesan {isPickup ? '(Untuk Notifikasi Pengambilan)' : '& Alamat Antar'}
                  </h3>

                  {formError && (
                    <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                        placeholder="Nadia Kusuma"
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="081234567890"
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                      Alamat Email (untuk struk digital) *
                    </label>
                    <input
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      placeholder="nadia@email.com"
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                    />
                  </div>

                  {!isPickup && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                          Alamat Lengkap &amp; Patokan *
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={customer.address}
                          onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                          placeholder="Jl. Kemang Raya No. 48, pagar putih sebelah kafe"
                          className="w-full px-3 py-2 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                            Kota / Kecamatan *
                          </label>
                          <input
                            type="text"
                            required
                            value={customer.city}
                            onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                            placeholder="Jakarta Selatan"
                            className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                            Kode Pos
                          </label>
                          <input
                            type="text"
                            value={customer.postalCode}
                            onChange={(e) =>
                              setCustomer({ ...customer, postalCode: e.target.value })
                            }
                            placeholder="12730"
                            className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A] tabular-nums"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                      Catatan Pesanan / Jam Ambil (Opsional)
                    </label>
                    <input
                      type="text"
                      value={customer.notes || ''}
                      onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                      placeholder="Mis. Diambil jam 14.00, minta es terpisah"
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                    />
                  </div>
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E6E2D8] rounded-xl p-5 space-y-4 sticky top-0">
                  <h3 className="font-sans text-sm font-semibold text-[#2A1D1B]">
                    Ringkasan Pesanan ({items.reduce((s, i) => s + i.quantity, 0)} cup)
                  </h3>
                  <ul className="divide-y divide-[#F2EFE8] max-h-60 overflow-y-auto">
                    {items.map((item) => (
                      <li
                        key={`${item.productId}-${item.variantId}`}
                        className="py-2.5 flex justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#2A1D1B] truncate">
                            {item.name} × {item.quantity}
                          </p>
                          <p className="text-xs text-[#6B5D59]">{item.variantLabel}</p>
                        </div>
                        <span className="font-medium text-[#2A1D1B] tabular-nums shrink-0">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-[#E6E2D8] pt-3 space-y-2 text-sm">
                    <div className="flex justify-between text-[#554744]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">{formatRupiah(subtotal)}</span>
                    </div>
                    {productDiscount > 0 && (
                      <div className="flex justify-between text-[#5B8021]">
                        <span>Diskon ({promoCode})</span>
                        <span className="tabular-nums">-{formatRupiah(productDiscount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#554744]">
                      <span>Biaya Pengiriman</span>
                      <span className="tabular-nums">
                        {shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-semibold text-[#2A1D1B] pt-2 border-t border-[#E6E2D8]">
                      <span>Total Tagihan</span>
                      <span className="tabular-nums">{formatRupiah(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 min-h-[44px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Lanjut ke Pembayaran
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'qris' as const, label: 'QRIS Instan', icon: QrCode },
                    { id: 'va' as const, label: 'Virtual Account', icon: Building2 },
                    { id: 'ewallet' as const, label: 'E-Wallet', icon: Smartphone },
                    { id: 'card' as const, label: 'Kartu Kredit', icon: CreditCard },
                  ].map((method) => {
                    const Icon = method.icon;
                    const active = paymentCategory === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => {
                          setPaymentCategory(method.id);
                          setPaymentError('');
                        }}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#6D972A] bg-[#6D972A]/8 text-[#2A1D1B]'
                            : 'border-[#E6E2D8] bg-white hover:border-[#B8B0A4] text-[#4A3B38]'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 mb-1.5 ${active ? 'text-[#5B8021]' : 'text-[#6B5D59]'}`}
                          aria-hidden="true"
                        />
                        <p className="text-xs font-semibold text-[#2A1D1B] whitespace-nowrap">
                          {method.label}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-white border border-[#E6E2D8] rounded-xl p-6">
                  {paymentError && (
                    <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2 mb-4">
                      {paymentError}
                    </p>
                  )}

                  {paymentCategory === 'qris' && (
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="flex flex-col items-center shrink-0">
                        <QrisMatrixSvg />
                        <p className="text-[11px] font-mono text-[#6B5D59] mt-2 tabular-nums">
                          Batas waktu {formatTimer(secondsLeft)}
                        </p>
                      </div>
                      <div className="space-y-2.5 text-sm">
                        <p className="text-xs font-medium text-[#5B8021]">QRIS Standar Nasional</p>
                        <h3 className="font-sans text-base font-semibold text-[#2A1D1B]">
                          PIU MATCHA INDONESIA
                        </h3>
                        <p className="text-xl font-semibold text-[#2A1D1B] tabular-nums">
                          {formatRupiah(grandTotal)}
                        </p>
                        <ol className="text-xs text-[#554744] space-y-1.5 list-decimal list-inside pt-1">
                          <li>Buka aplikasi GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.</li>
                          <li>Pilih Scan / Bayar QRIS lalu arahkan kamera ke kode di samping.</li>
                          <li>Tekan konfirmasi di sebelah kanan setelah pembayaran selesai.</li>
                        </ol>
                      </div>
                    </div>
                  )}

                  {paymentCategory === 'va' && (
                    <div className="space-y-4">
                      <p className="text-xs font-semibold text-[#4A3B38]">Pilih Bank Transfer VA</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {BANKS.map((bank) => (
                          <button
                            key={bank.code}
                            type="button"
                            onClick={() => setSelectedBank(bank.code)}
                            className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                              selectedBank === bank.code
                                ? 'border-[#6D972A] bg-[#6D972A] text-white'
                                : 'border-[#DCD6CA] bg-[#FAF8F3] text-[#2A1D1B]'
                            }`}
                          >
                            {bank.code}
                          </button>
                        ))}
                      </div>

                      <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E6E2D8] flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#6B5D59] mb-1">
                            Nomor {selectedBank} Virtual Account
                          </p>
                          <p className="font-mono text-lg font-semibold text-[#2A1D1B] tabular-nums">
                            {generatedVaNumber}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyVa}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD6CA] bg-white hover:border-[#4A201D] text-xs font-medium text-[#2A1D1B] cursor-pointer"
                        >
                          {copiedVa ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#5B8021]" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Salin Nomor</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-xs text-[#554744] leading-relaxed">
                        Transfer nominal tepat sebesar{' '}
                        <span className="font-semibold text-[#2A1D1B] tabular-nums">
                          {formatRupiah(grandTotal)}
                        </span>{' '}
                        melalui m-Banking atau ATM {selectedBank}.
                      </p>
                    </div>
                  )}

                  {paymentCategory === 'ewallet' && (
                    <div className="space-y-4">
                      <p className="text-xs font-semibold text-[#4A3B38]">Pilih Dompet Digital</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {EWALLETS.map((ew) => (
                          <button
                            key={ew.code}
                            type="button"
                            onClick={() => setSelectedEWallet(ew.code)}
                            className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                              selectedEWallet === ew.code
                                ? 'border-[#6D972A] bg-[#6D972A] text-white'
                                : 'border-[#DCD6CA] bg-[#FAF8F3] text-[#2A1D1B]'
                            }`}
                          >
                            {ew.label}
                          </button>
                        ))}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                          Nomor HP Terdaftar {selectedEWallet}
                        </label>
                        <input
                          type="tel"
                          value={ewalletPhone}
                          onChange={(e) => setEwalletPhone(e.target.value)}
                          placeholder="081234567890"
                          className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A] tabular-nums"
                        />
                        <p className="text-xs text-[#6B5D59] mt-1.5">
                          Permintaan pembayaran akan dikirim ke aplikasi {selectedEWallet} Anda.
                        </p>
                      </div>
                    </div>
                  )}

                  {paymentCategory === 'card' && (
                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                          Nomor Kartu (Visa / Mastercard / JCB)
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                          placeholder="4532 8812 9043 1120"
                          className="w-full px-3 py-2.5 text-sm font-mono bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A] tabular-nums"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                            Masa Berlaku (BB/TT)
                          </label>
                          <input
                            type="text"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => {
                              const cleaned = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                              const formatted =
                                cleaned.length > 2
                                  ? `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`
                                  : cleaned;
                              setCardExpiry(formatted);
                            }}
                            placeholder="08/29"
                            className="w-full px-3 py-2.5 text-sm font-mono bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A] tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                            CVV / CVC
                          </label>
                          <input
                            type="password"
                            maxLength={4}
                            inputMode="numeric"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="123"
                            className="w-full px-3 py-2.5 text-sm font-mono bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A] tabular-nums"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4A3B38] mb-1">
                          Nama Pemegang Kartu
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="NADIA KUSUMA"
                          className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#6D972A]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E6E2D8] rounded-xl p-5 space-y-4">
                  <div className="text-xs text-[#6B5D59] pb-3 border-b border-[#E6E2D8]">
                    <p className="font-semibold text-[#2A1D1B] mb-0.5">Detail Penerima:</p>
                    <p>
                      {customer.fullName} ({customer.phone})
                    </p>
                    <p className="mt-0.5">
                      {isPickup
                        ? 'Ambil Langsung di Home Café Piu Matcha'
                        : `${customer.address}, ${customer.city} ${customer.postalCode}`}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-[#554744]">
                      <span>Subtotal Minuman</span>
                      <span className="tabular-nums">{formatRupiah(subtotal)}</span>
                    </div>
                    {productDiscount > 0 && (
                      <div className="flex justify-between text-[#5B8021]">
                        <span>Diskon ({promoCode})</span>
                        <span className="tabular-nums">-{formatRupiah(productDiscount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#554744]">
                      <span>{shippingOption.name}</span>
                      <span className="tabular-nums">
                        {shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-[#2A1D1B] pt-2 border-t border-[#E6E2D8]">
                      <span>Total Bayar</span>
                      <span className="tabular-nums">{formatRupiah(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    className="w-full py-3.5 px-5 min-h-[46px] rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {paymentCategory === 'qris'
                      ? 'Konfirmasi Pembayaran QRIS'
                      : paymentCategory === 'va'
                        ? 'Konfirmasi Transfer Virtual Account'
                        : 'Bayar Sekarang'}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-xs text-[#6B5D59]">
                    <ShieldCheck className="w-4 h-4 text-[#6D972A]" aria-hidden="true" />
                    <span>Transaksi terenkripsi &amp; verifikasi instan</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 'verifying' && (
            <div className="py-16 flex flex-col items-center justify-center text-center">
              <Loader2 className="w-10 h-10 text-[#6D972A] animate-spin mb-4" aria-hidden="true" />
              <p className="font-display text-2xl font-medium text-[#2A1D1B] mb-1">
                Mengonfirmasi Pembayaran Anda
              </p>
              <p className="text-sm text-[#5E504C]">
                Mohon tunggu sebentar, pesanan segera masuk ke bar racik Piu Matcha...
              </p>
            </div>
          )}

          {step === 'success' && completedOrder && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-white border border-[#E6E2D8] rounded-xl p-6 sm:p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#6D972A]/12 text-[#5B8021] flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="text-xs font-medium text-[#5B8021] mb-1">{completedOrder.status}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#2A1D1B] mb-1">
                  Terima kasih, {completedOrder.customer.fullName}
                </h3>
                <p className="text-sm text-[#5E504C]">
                  Pesananmu sudah masuk antrean bar racik Piu Matcha.
                </p>
              </div>

              <div className="bg-white border border-[#E6E2D8] rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#E6E2D8] text-xs sm:text-sm">
                  <div>
                    <p className="text-[#6B5D59]">Nomor Pesanan</p>
                    <p className="font-mono font-semibold text-[#2A1D1B] tabular-nums">
                      {completedOrder.orderId}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6B5D59]">Tanggal Pembayaran</p>
                    <p className="font-medium text-[#2A1D1B]">
                      {formatOrderDate(completedOrder.createdAt)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6B5D59]">Metode Pembayaran</p>
                    <p className="font-medium text-[#2A1D1B]">{completedOrder.payment.label}</p>
                  </div>
                  <div>
                    <p className="text-[#6B5D59]">Referensi Transaksi</p>
                    <p className="font-mono font-medium text-[#2A1D1B] tabular-nums">
                      {completedOrder.payment.referenceCode}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#4A3B38]">Rincian Minuman</p>
                  {completedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#2A1D1B]">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-xs text-[#6B5D59]">{item.variantLabel}</p>
                      </div>
                      <span className="font-medium text-[#2A1D1B] tabular-nums shrink-0">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E6E2D8] pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#554744]">
                    <span>Pengiriman ({completedOrder.shipping.name})</span>
                    <span className="tabular-nums">
                      {completedOrder.shipping.cost === 0
                        ? 'Gratis'
                        : formatRupiah(completedOrder.shipping.cost)}
                    </span>
                  </div>
                  {completedOrder.discount > 0 && (
                    <div className="flex justify-between text-[#5B8021]">
                      <span>Diskon Promo</span>
                      <span className="tabular-nums">-{formatRupiah(completedOrder.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-semibold text-[#2A1D1B] pt-2 border-t border-[#E6E2D8]">
                    <span>Total Dibayar</span>
                    <span className="tabular-nums">{formatRupiah(completedOrder.total)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewOrderHistory();
                  }}
                  className="px-5 py-2.5 rounded-lg border border-[#D4CEC2] bg-white hover:border-[#4A201D] text-sm font-medium text-[#2A1D1B] cursor-pointer"
                >
                  Lihat Riwayat Pesanan
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg bg-[#6D972A] hover:bg-[#5B8021] text-white text-sm font-semibold cursor-pointer"
                >
                  Kembali ke Menu
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
