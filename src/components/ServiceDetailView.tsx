import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import type { CleaningService, ServiceVariant } from '../data/services';

export interface BookingItemInput {
  service: CleaningService;
  variant: ServiceVariant;
  quantity: number;
}

interface ServiceDetailViewProps {
  service: CleaningService;
  isFavorite: boolean;
  cartCount: number;
  mode: 'mobile-page' | 'desktop-modal';
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (input: BookingItemInput) => void;
  onOpenCart: () => void;
}

export function ServiceDetailView({
  service,
  isFavorite,
  cartCount,
  mode,
  onClose,
  onToggleFavorite,
  onAddToCart,
  onOpenCart,
}: ServiceDetailViewProps) {
  const [selectedVariant, setSelectedVariant] = useState<ServiceVariant>(service.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [activePhoto, setActivePhoto] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariant(service.variants[0]);
    setQuantity(1);
    setActivePhoto(0);
    setJustAdded(false);
  }, [service]);

  const totalPrice = selectedVariant.price * quantity;
  const photos = service.gallery.length > 0 ? service.gallery : [service.image];

  const handleBook = () => {
    onAddToCart({ service, variant: selectedVariant, quantity });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const innerContent = (
    <div className="flex h-full flex-col bg-[#F5F9FC]">
      {/* Top Bar (Reference 2 Details Header) */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 bg-[#F5F9FC]/95 backdrop-blur-md sticky top-0 z-20">
        <button
          type="button"
          onClick={onClose}
          aria-label="Back"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#072943] shadow-sm border border-[#0A3D62]/8 hover:bg-[#EEF4F8] transition cursor-pointer"
        >
          {mode === 'desktop-modal' ? (
            <X className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </button>

        <h2 className="text-[16px] font-extrabold text-[#072943]">Details</h2>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label="Open booking bag"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#072943] shadow-sm border border-[#0A3D62]/8 hover:bg-[#EEF4F8] transition cursor-pointer"
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#0095E8] px-1 text-[10px] font-extrabold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 pb-28 no-scrollbar">
        {/* Main Image Showcase + Carousel Dots */}
        <div className="relative overflow-hidden rounded-[26px] bg-white shadow-[0_12px_30px_rgba(10,61,98,0.08)]">
          <div className="relative h-60 sm:h-68 w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={photos[activePhoto]}
                src={photos[activePhoto]}
                alt={service.title}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#072943] shadow-sm">
              {service.badge}
            </span>

            <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#072943]/85 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white">
              <Clock className="h-3 w-3 text-[#38BDF8]" />
              {selectedVariant.duration}
            </span>
          </div>
        </div>

        {/* Dots */}
        {photos.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {photos.map((photo, idx) => (
              <button
                key={photo + idx}
                type="button"
                onClick={() => setActivePhoto(idx)}
                aria-label={`Photo ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activePhoto === idx ? 'w-5 bg-[#072943]' : 'w-1.5 bg-[#0A3D62]/20'
                }`}
              />
            ))}
          </div>
        )}

        {/* Title + Category + Heart */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0095E8]">
              {service.categoryLabel}
            </span>
            <h1 className="mt-0.5 text-xl font-extrabold text-[#072943] leading-snug">
              {service.title}
            </h1>
            <div className="mt-1 flex items-center gap-2 text-xs text-[#0A3D62]/70 font-medium">
              <span className="inline-flex items-center gap-1 font-bold text-[#072943]">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {service.rating}
              </span>
              <span>({service.reviews.toLocaleString()} reviews)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(service.id)}
            aria-label="Save service"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#0A3D62]/10 shadow-sm cursor-pointer active:scale-90 transition"
          >
            <Heart
              className={`h-4.5 w-4.5 ${
                isFavorite ? 'fill-rose-500 text-rose-500' : 'text-[#0A3D62]/60'
              }`}
            />
          </button>
        </div>

        {/* Verified SSV Store Row (Reference 2 Official Store row) */}
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-3 border border-[#0A3D62]/8 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5FA] p-1 border border-[#0095E8]/20">
              <img src="/logo.png" alt="SSV Home Cleaning" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-extrabold text-[#072943]">
                  SSV Home Cleaning
                </span>
                <BadgeCheck className="h-3.5 w-3.5 text-[#0095E8]" />
              </div>
              <p className="text-[11px] font-medium text-[#0A3D62]/65">Official Verified Crew</p>
            </div>
          </div>

          <span className="rounded-full bg-[#072943] px-3 py-1.5 text-[11px] font-bold text-white">
            ✓ Insured
          </span>
        </div>

        {/* Select Package Size + Quantity Stepper (Reference 2 Select Size + QTY) */}
        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="text-xs font-bold text-[#0A3D62]/70 mb-2">Select package</p>
            <div className="flex flex-wrap gap-2">
              {service.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-[#0095E8] text-white shadow-[0_6px_16px_rgba(0,149,232,0.3)]'
                        : 'bg-white text-[#072943] border border-[#0A3D62]/10 hover:border-[#0095E8]/40'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="shrink-0">
            <p className="text-xs font-bold text-[#0A3D62]/70 mb-2 text-right">
              {service.unitLabel}
            </p>
            <div className="flex items-center gap-2 rounded-xl bg-white p-1 border border-[#0A3D62]/10 shadow-sm">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF4F8] text-[#072943] hover:bg-[#0095E8] hover:text-white transition cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[18px] text-center text-xs font-extrabold text-[#072943]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF4F8] text-[#072943] hover:bg-[#0095E8] hover:text-white transition cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Description & What's Included */}
        <div className="mt-5">
          <h3 className="text-sm font-extrabold text-[#072943]">Description</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#0A3D62]/75">
            {service.description}
          </p>

          <div className="mt-4 rounded-2xl bg-white p-3.5 border border-[#0A3D62]/8">
            <p className="text-xs font-extrabold text-[#072943] mb-2.5">What&apos;s Included</p>
            <ul className="space-y-2">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#0A3D62]/80">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0095E8] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Total Price + CTA Bar (Reference 2 bottom bar) */}
      <div className="sticky bottom-0 left-0 right-0 z-20 flex items-center justify-between gap-4 border-t border-[#0A3D62]/10 bg-white/95 backdrop-blur-md px-5 py-3.5 shadow-[0_-10px_28px_rgba(7,41,67,0.08)]">
        <div>
          <p className="text-[11px] font-semibold text-[#0A3D62]/60">Total price</p>
          <p className="text-xl font-extrabold text-[#072943]">
            ₹{totalPrice.toLocaleString('en-IN')}
          </p>
        </div>

        <button
          type="button"
          onClick={handleBook}
          className={`flex-1 max-w-[230px] inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(0,149,232,0.32)] transition active:scale-95 cursor-pointer ${
            justAdded
              ? 'bg-emerald-600'
              : 'bg-gradient-to-r from-[#0A3D62] to-[#0095E8] hover:brightness-110'
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{justAdded ? 'Added to Booking!' : 'Add to Booking'}</span>
        </button>
      </div>
    </div>
  );

  if (mode === 'mobile-page') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 36 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 36 }}
        transition={{ duration: 0.25 }}
        className="h-full w-full"
      >
        {innerContent}
      </motion.div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#072943]/45 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[88vh] max-h-[760px] w-full max-w-[520px] overflow-hidden rounded-[32px] bg-[#F5F9FC] shadow-2xl border border-white"
      >
        {innerContent}
      </motion.div>
    </div>
  );
}
