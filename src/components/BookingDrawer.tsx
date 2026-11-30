import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  User,
  X,
} from 'lucide-react';
import type { CleaningService, ServiceVariant } from '../data/services';

export interface CartItem {
  key: string;
  service: CleaningService;
  variant: ServiceVariant;
  quantity: number;
}

interface BookingDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const TIME_SLOTS = ['09:00 AM', '12:00 PM', '03:00 PM', '05:30 PM'];

export function BookingDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: BookingDrawerProps) {
  const [customerName, setCustomerName] = useState('Anitha Reddy');
  const [phone, setPhone] = useState('+91 77299 46387');
  const [address, setAddress] = useState('Plot 24, Telecom Nagar, Gachibowli, Hyderabad');
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.variant.price * item.quantity,
    0
  );
  const bundleDiscount = items.length >= 2 ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - bundleDiscount;

  const handleConfirmDemo = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `SSV-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(randomCode);
    onClearCart();
  };

  const resetAndClose = () => {
    setConfirmedRef(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#072943]/45 backdrop-blur-sm">
          <div className="flex-1" onClick={resetAndClose} />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="flex h-full w-full max-w-[430px] flex-col bg-[#F5F9FC] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0A3D62]/10 bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0095E8]/12 text-[#0095E8]">
                  <ShoppingBag className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-[#072943]">SSV Booking Bag</h2>
                  <p className="text-[11px] font-medium text-[#0A3D62]/60">
                    Interactive Demo • No payment required
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close booking bag"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F8] text-[#072943] hover:bg-[#0A3D62] hover:text-white transition cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
              {confirmedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-3xl bg-white p-6 text-center shadow-sm border border-emerald-200 mt-6"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#072943]">
                    Demo Booking Confirmed!
                  </h3>
                  <p className="mt-1 text-xs font-bold text-[#0095E8]">
                    Reference #{confirmedRef}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#0A3D62]/75">
                    Thank you, <strong>{customerName}</strong>! Your SSV Home Cleaning crew is
                    scheduled for <strong>{selectedDate}</strong> at{' '}
                    <strong>{selectedSlot}</strong>. (Demo preview — no database used.)
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 w-full rounded-full bg-[#0A3D62] py-3 text-sm font-bold text-white hover:bg-[#0095E8] transition cursor-pointer"
                  >
                    Back to SSV Home
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="rounded-3xl bg-white p-8 text-center border border-[#0A3D62]/8 mt-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4F8] text-[#0095E8]">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-[#072943]">
                    Your booking bag is empty
                  </h3>
                  <p className="mt-1 text-xs text-[#0A3D62]/65">
                    Add Deep Cleaning, Kitchen, Bathroom, Sofa, or Gardening services to preview
                    an instant demo quote.
                  </p>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <div className="space-y-2.5">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center gap-3 rounded-2xl bg-white p-3 border border-[#0A3D62]/8 shadow-sm"
                      >
                        <img
                          src={item.service.image}
                          alt={item.service.title}
                          className="h-16 w-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-extrabold text-[#072943] truncate">
                            {item.service.title}
                          </h4>
                          <p className="text-[11px] font-semibold text-[#0095E8]">
                            {item.variant.label} • {item.variant.duration}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-sm font-extrabold text-[#072943]">
                              ₹{(item.variant.price * item.quantity).toLocaleString('en-IN')}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EEF4F8] text-[#072943] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-bold w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EEF4F8] text-[#072943] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label="Remove item"
                                className="ml-1 text-rose-500 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Schedule & Customer Form (Demo) */}
                  <form id="ssv-demo-booking-form" onSubmit={handleConfirmDemo} className="space-y-3">
                    <div className="rounded-2xl bg-white p-4 border border-[#0A3D62]/8 space-y-3">
                      <p className="text-xs font-extrabold text-[#072943] flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#0095E8]" />
                        Preferred Day & Slot
                      </p>

                      <div className="flex gap-2">
                        {['Today', 'Tomorrow', 'This Weekend'].map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setSelectedDate(day)}
                            className={`flex-1 rounded-xl py-2 text-[11px] font-bold transition cursor-pointer ${
                              selectedDate === day
                                ? 'bg-[#0A3D62] text-white'
                                : 'bg-[#EEF4F8] text-[#072943]'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition cursor-pointer ${
                              selectedSlot === slot
                                ? 'bg-[#0095E8] text-white'
                                : 'bg-[#EEF4F8] text-[#072943]'
                            }`}
                          >
                            <Clock className="h-3 w-3" />
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#0A3D62]/8 space-y-2.5">
                      <p className="text-xs font-extrabold text-[#072943]">Contact Details (Demo)</p>
                      <label className="flex items-center gap-2 rounded-xl bg-[#F5F9FC] px-3 py-2 border border-[#0A3D62]/10">
                        <User className="h-3.5 w-3.5 text-[#0095E8]" />
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Full Name"
                          className="w-full bg-transparent text-xs font-semibold text-[#072943] outline-none"
                        />
                      </label>
                      <label className="flex items-center gap-2 rounded-xl bg-[#F5F9FC] px-3 py-2 border border-[#0A3D62]/10">
                        <Phone className="h-3.5 w-3.5 text-[#0095E8]" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone Number"
                          className="w-full bg-transparent text-xs font-semibold text-[#072943] outline-none"
                        />
                      </label>
                      <label className="flex items-center gap-2 rounded-xl bg-[#F5F9FC] px-3 py-2 border border-[#0A3D62]/10">
                        <MapPin className="h-3.5 w-3.5 text-[#0095E8]" />
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Home Address"
                          className="w-full bg-transparent text-xs font-semibold text-[#072943] outline-none"
                        />
                      </label>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && !confirmedRef && (
              <div className="border-t border-[#0A3D62]/10 bg-white p-5 space-y-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-[#0A3D62]/70 font-medium">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {bundleDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Combo Bundle Savings (10%)</span>
                      <span>-₹{bundleDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-extrabold text-[#072943] pt-1">
                    <span>Estimated Total</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="ssv-demo-booking-form"
                  className="w-full rounded-full bg-gradient-to-r from-[#0A3D62] to-[#0095E8] py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(0,149,232,0.3)] hover:brightness-110 transition cursor-pointer"
                >
                  Confirm Demo Booking
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
