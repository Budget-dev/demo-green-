import { motion } from 'framer-motion';
import { Heart, Plus, Star } from 'lucide-react';
import type { CleaningService } from '../data/services';

interface ServiceCardProps {
  service: CleaningService;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (service: CleaningService) => void;
  onQuickAdd: (service: CleaningService) => void;
  compact?: boolean;
}

export function ServiceCard({
  service,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onQuickAdd,
  compact = false,
}: ServiceCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28 }}
      className={`group ssv-shimmer-hover relative flex flex-col overflow-hidden bg-white border border-[#3A5A32]/8 shadow-[0_8px_24px_rgba(31,51,27,0.06)] hover:shadow-[0_16px_38px_rgba(74,112,49,0.14)] transition-shadow ${
        compact ? 'rounded-[22px] p-2.5' : 'rounded-[26px] p-3.5'
      }`}
    >
      {/* Image Box */}
      <div
        onClick={() => onSelect(service)}
        className={`relative overflow-hidden cursor-pointer bg-[#ECE7DC] ${
          compact ? 'h-36 rounded-[16px]' : 'h-48 rounded-[20px]'
        }`}
      >
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Shimmer bar */}
        <div className="ssv-shimmer-bar pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />

        {/* Badge */}
        <span
          className={`absolute left-2.5 top-2.5 rounded-full bg-white/92 backdrop-blur-md font-bold text-[#1F331B] shadow-sm ${
            compact ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[11px]'
          }`}
        >
          {service.badge}
        </span>

        {/* Heart Toggle (Reference 2 mobile card style) */}
        <button
          type="button"
          aria-label={isFavorite ? 'Remove from saved' : 'Save service'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(service.id);
          }}
          className={`absolute right-2.5 top-2.5 flex items-center justify-center rounded-full bg-white/92 backdrop-blur-md shadow-sm transition active:scale-90 cursor-pointer ${
            compact ? 'h-7 w-7' : 'h-8 w-8'
          }`}
        >
          <Heart
            className={`${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} transition-colors ${
              isFavorite ? 'fill-rose-500 text-rose-500' : 'text-[#3A5A32]/65 hover:text-rose-500'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div
        onClick={() => onSelect(service)}
        className={`flex flex-1 flex-col justify-between cursor-pointer ${
          compact ? 'pt-2.5 px-1' : 'pt-3.5 px-1.5'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-bold uppercase tracking-wider text-[#4A7031] ${
                compact ? 'text-[9px]' : 'text-[10px]'
              }`}
            >
              {service.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#1F331B]">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {service.rating}
            </span>
          </div>

          <h3
            className={`mt-1 font-extrabold text-[#1F331B] leading-snug line-clamp-2 ${
              compact ? 'text-[13px]' : 'text-[16px]'
            }`}
          >
            {service.title}
          </h3>

          {!compact && (
            <p className="mt-1.5 text-xs text-[#3A5A32]/70 line-clamp-2 leading-relaxed">
              {service.shortDesc}
            </p>
          )}
        </div>

        <div className={`flex items-center justify-between gap-2 ${compact ? 'mt-2.5' : 'mt-4'}`}>
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-extrabold text-[#1F331B] ${
                compact ? 'text-[14px]' : 'text-[17px]'
              }`}
            >
              ₹{service.basePrice.toLocaleString('en-IN')}
            </span>
            <span
              className={`line-through text-[#3A5A32]/40 font-medium ${
                compact ? 'text-[10px]' : 'text-xs'
              }`}
            >
              ₹{service.originalPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(service);
            }}
            className={`inline-flex items-center justify-center gap-1 rounded-full bg-[#3A5A32] hover:bg-[#4A7031] text-white font-bold shadow-sm transition active:scale-95 cursor-pointer ${
              compact ? 'h-7 px-2.5 text-[11px]' : 'h-8 px-3.5 text-xs'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{compact ? 'Add' : 'Book'}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
