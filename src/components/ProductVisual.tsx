import { useState } from 'react';
import { Flame } from 'lucide-react';
import { VisualVariant } from '../types';

interface ProductVisualProps {
  name: string;
  image?: string;
  visualVariant?: VisualVariant;
  sizeTag?: string;
  imageZoom?: boolean;
  className?: string;
  compact?: boolean;
}

const SUPREME_BURGER_IMG = '/src/assets/images/burger_bacon_supreme_1798475079223.jpg';
const CLASSICO_BURGER_IMG = '/src/assets/images/burger_classico_1798475078857.jpg';
const CLASSIC_FRIES_IMG = '/src/assets/images/fries_classic_1798513309591.jpg';

/**
 * Renders generated high-res studio food & beverage photography,
 * real-photo combo collages (for Combo Supreme & Combo Duplo),
 * and a clean minimal fallback if an image ever fails to load.
 */
export function ProductVisual({
  name,
  image,
  visualVariant,
  sizeTag,
  imageZoom = false,
  className = '',
  compact = false,
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  // Real photographic product card (with optional portion framing & size tag)
  if (image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#141211] ${className}`}>
        <img
          src={image}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out ${
            imageZoom
              ? 'scale-[1.16] group-hover:scale-[1.2]'
              : 'group-hover:scale-[1.03]'
          }`}
        />
        {sizeTag && !compact && (
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-[#F4EDE2]/15 bg-[#0F0E0D]/80 px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#F4EDE2] backdrop-blur-sm">
            {sizeTag}
          </div>
        )}
      </div>
    );
  }

  // Real-photo collage for Combo Supreme (Bacon Supreme + Batata Frita + Refri)
  if (visualVariant === 'combo-supreme') {
    return (
      <div
        className={`relative overflow-hidden bg-[#0F0E0D] ${className}`}
        aria-label={name}
      >
        <div className="grid h-full w-full grid-cols-[1.35fr_1fr] gap-[2px] bg-[#0F0E0D]">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={SUPREME_BURGER_IMG}
              alt="Bacon Supreme do combo"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={CLASSIC_FRIES_IMG}
              alt="Batata frita crocante do combo"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent to-[#0F0E0D]/25"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F0E0D]/85 via-[#0F0E0D]/30 to-transparent"
        />
        {!compact && (
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-[#F4EDE2]/15 bg-[#0F0E0D]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#F4EDE2] backdrop-blur-sm">
            SUPREME + BATATA + LATA
          </div>
        )}
      </div>
    );
  }

  // Real-photo dual showcase for Combo Duplo (2× Brasa Clássico + 2 Latas)
  if (visualVariant === 'combo-duplo') {
    return (
      <div
        className={`relative overflow-hidden bg-[#0F0E0D] ${className}`}
        aria-label={name}
      >
        <div className="grid h-full w-full grid-cols-2 gap-[2px] bg-[#0F0E0D]">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={CLASSICO_BURGER_IMG}
              alt="Brasa Clássico 1"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.08] object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.12]"
            />
          </div>
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={CLASSICO_BURGER_IMG}
              alt="Brasa Clássico 2"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full -scale-x-[1.08] scale-y-[1.08] object-cover object-center transition-transform duration-300 ease-out group-hover:-scale-x-[1.12] group-hover:scale-y-[1.12]"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F0E0D]/85 via-[#0F0E0D]/30 to-transparent"
        />
        {!compact && (
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-[#F4EDE2]/15 bg-[#0F0E0D]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#F4EDE2] backdrop-blur-sm">
            2× CLÁSSICO + 2 LATAS
          </div>
        )}
      </div>
    );
  }

  // Minimal fallback surface if an image ever fails to load
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1C1816] to-[#110F0E] px-4 text-center ${className}`}
      aria-label={name}
      role="img"
    >
      <Flame className="h-6 w-6 text-[#C83E2B]/80" aria-hidden="true" />
      {!compact && (
        <span className="text-xs font-medium tracking-[0.04em] text-[#C5BAA9]">
          {name}
        </span>
      )}
    </div>
  );
}
