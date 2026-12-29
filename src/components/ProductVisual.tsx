import { useState } from 'react';
import { Flame } from 'lucide-react';
import { VisualVariant } from '../types';

interface ProductVisualProps {
  name: string;
  image?: string;
  visualVariant?: VisualVariant;
  className?: string;
  compact?: boolean;
}

/**
 * Renders either a generated high-res studio photo (with graceful fallback)
 * or a unique artisan smokehouse SVG composition tailored to the menu item.
 */
export function ProductVisual({
  name,
  image,
  visualVariant,
  className = '',
  compact = false,
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#141211] ${className}`}>
        <img
          src={image}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      aria-label={name}
      role="img"
    >
      <ArtisanSvgPlate
        variant={visualVariant ?? 'combo-classico'}
        compact={compact}
      />
    </div>
  );
}

const PLATE_PALETTE: Record<
  VisualVariant,
  { bg: string; glow: string; accent: string; secondary: string; label: string }
> = {
  'crispy-chicken': {
    bg: 'from-[#1f1812] via-[#171310] to-[#0f0d0b]',
    glow: 'rgba(217, 142, 58, 0.22)',
    accent: '#D98E3A',
    secondary: '#F4EDE2',
    label: 'FRANGO CROCANTE',
  },
  veggie: {
    bg: 'from-[#161c14] via-[#131612] to-[#0e0f0d]',
    glow: 'rgba(116, 152, 86, 0.20)',
    accent: '#84A964',
    secondary: '#F4EDE2',
    label: 'BLEND VEGETAL',
  },
  'combo-classico': {
    bg: 'from-[#231512] via-[#181311] to-[#100d0c]',
    glow: 'rgba(200, 62, 43, 0.26)',
    accent: '#C83E2B',
    secondary: '#D98E3A',
    label: 'COMBO COMPLETO',
  },
  'combo-supreme': {
    bg: 'from-[#261610] via-[#19120f] to-[#100d0c]',
    glow: 'rgba(214, 92, 40, 0.28)',
    accent: '#D65C28',
    secondary: '#EAB35E',
    label: 'EDIÇÃO BACON',
  },
  'combo-duplo': {
    bg: 'from-[#241312] via-[#171110] to-[#0f0c0c]',
    glow: 'rgba(200, 62, 43, 0.28)',
    accent: '#C83E2B',
    secondary: '#F4EDE2',
    label: 'PARA DIVIDIR',
  },
  'fries-p': {
    bg: 'from-[#221b11] via-[#181410] to-[#100e0c]',
    glow: 'rgba(222, 165, 65, 0.20)',
    accent: '#DEA541',
    secondary: '#F4EDE2',
    label: 'PORÇÃO INDIVIDUAL',
  },
  'fries-g': {
    bg: 'from-[#251c10] via-[#19140f] to-[#100e0c]',
    glow: 'rgba(222, 165, 65, 0.26)',
    accent: '#E8B24A',
    secondary: '#C83E2B',
    label: 'PORÇÃO GRANDE',
  },
  'onion-rings': {
    bg: 'from-[#241a11] via-[#18130f] to-[#0f0d0c]',
    glow: 'rgba(212, 130, 48, 0.22)',
    accent: '#D48230',
    secondary: '#F4EDE2',
    label: 'EMPANADO NA HORA',
  },
  'coca-cola': {
    bg: 'from-[#261112] via-[#181010] to-[#100c0c]',
    glow: 'rgba(200, 45, 45, 0.28)',
    accent: '#D03434',
    secondary: '#F4EDE2',
    label: '350ML GELADA',
  },
  guarana: {
    bg: 'from-[#131e14] via-[#111711] to-[#0d0f0d]',
    glow: 'rgba(92, 168, 82, 0.24)',
    accent: '#64B25A',
    secondary: '#E6B84D',
    label: '350ML GELADA',
  },
  'coca-zero': {
    bg: 'from-[#1e1214] via-[#141111] to-[#0e0c0c]',
    glow: 'rgba(200, 62, 43, 0.18)',
    accent: '#D64545',
    secondary: '#B8AEA2',
    label: 'ZERO AÇÚCAR',
  },
  agua: {
    bg: 'from-[#131a1f] via-[#111518] to-[#0d0f11]',
    glow: 'rgba(116, 174, 206, 0.20)',
    accent: '#7EB5D6',
    secondary: '#EBF4F8',
    label: '500ML NATURAL',
  },
  'milkshake-morango': {
    bg: 'from-[#261419] via-[#191113] to-[#100c0d]',
    glow: 'rgba(220, 102, 128, 0.26)',
    accent: '#E0758E',
    secondary: '#F7D9DF',
    label: 'COPO 400ML',
  },
};

function ArtisanSvgPlate({
  variant,
  compact,
}: {
  variant: VisualVariant;
  compact: boolean;
}) {
  const rawPalette = PLATE_PALETTE[variant];
  const label = variant === 'veggie' ? 'BLEND VEGETAL' : rawPalette.label;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${rawPalette.bg}`}
    >
      {/* Subtle radial ember glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${rawPalette.glow}, transparent 68%)`,
        }}
      />

      {/* Fine concentric smokehouse plate ring */}
      <svg
        viewBox="0 0 240 180"
        className="relative h-full w-full max-w-[260px] select-none transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle stone slate base line */}
        <ellipse
          cx="120"
          cy="132"
          rx="74"
          ry="10"
          fill="#070606"
          fillOpacity="0.65"
        />
        <ellipse
          cx="120"
          cy="130"
          rx="62"
          ry="6"
          stroke={rawPalette.accent}
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {(variant === 'crispy-chicken' || variant === 'veggie') && (
          <g>
            {/* Top brioche dome */}
            <path
              d="M72 86C72 58 93 46 120 46C147 46 168 58 168 86H72Z"
              fill={variant === 'crispy-chicken' ? '#B97837' : '#A66F3E'}
              stroke="#F4EDE2"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
            {/* Sesame specks */}
            <circle cx="96" cy="64" r="1.6" fill="#F4EDE2" fillOpacity="0.65" />
            <circle cx="114" cy="57" r="1.6" fill="#F4EDE2" fillOpacity="0.65" />
            <circle cx="132" cy="60" r="1.6" fill="#F4EDE2" fillOpacity="0.65" />
            <circle cx="146" cy="69" r="1.6" fill="#F4EDE2" fillOpacity="0.65" />
            <circle cx="108" cy="73" r="1.4" fill="#F4EDE2" fillOpacity="0.5" />
            {/* Lettuce wave */}
            <path
              d="M68 92C78 86 88 96 98 90C108 84 118 96 128 90C138 84 148 96 158 90C165 86 171 91 172 93"
              stroke={variant === 'veggie' ? '#84A964' : '#739856'}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Patty */}
            <rect
              x="70"
              y="95"
              width="100"
              height="16"
              rx="8"
              fill={variant === 'crispy-chicken' ? '#C98532' : '#584B3A'}
              stroke={rawPalette.accent}
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {/* Cheese drip */}
            <path
              d="M78 96H162L149 107L136 99L120 109L102 99L88 106L78 96Z"
              fill={variant === 'crispy-chicken' ? '#E9B44C' : '#DFC27D'}
            />
            {/* Tomato slice on veggie */}
            {variant === 'veggie' && (
              <rect x="78" y="111" width="84" height="5" rx="2.5" fill="#C83E2B" />
            )}
            {/* Bottom bun */}
            <path
              d="M74 116H166C166 125 157 129 144 129H96C83 129 74 125 74 116Z"
              fill={variant === 'crispy-chicken' ? '#9C622B' : '#8F5E34'}
            />
          </g>
        )}

        {(variant === 'combo-classico' ||
          variant === 'combo-supreme' ||
          variant === 'combo-duplo') && (
          <g>
            {/* Drink can back left */}
            <g>
              <rect
                x="56"
                y="46"
                width="34"
                height="72"
                rx="6"
                fill="#1D1A18"
                stroke={rawPalette.accent}
                strokeWidth="1.5"
              />
              <line
                x1="60"
                y1="56"
                x2="86"
                y2="56"
                stroke={rawPalette.accent}
                strokeOpacity="0.7"
                strokeWidth="2"
              />
              <rect
                x="62"
                y="72"
                width="22"
                height="24"
                rx="3"
                fill={rawPalette.accent}
                fillOpacity="0.24"
              />
              <circle cx="73" cy="84" r="5" fill={rawPalette.accent} />
            </g>

            {/* Second can or fries box */}
            {variant === 'combo-duplo' ? (
              <g>
                <rect
                  x="150"
                  y="46"
                  width="34"
                  height="72"
                  rx="6"
                  fill="#1D1A18"
                  stroke={rawPalette.accent}
                  strokeWidth="1.5"
                />
                <circle cx="167" cy="84" r="5" fill={rawPalette.accent} />
              </g>
            ) : (
              <g>
                <rect x="150" y="54" width="6" height="36" rx="2" fill="#E3AD47" transform="rotate(-10 150 54)" />
                <rect x="159" y="48" width="6" height="40" rx="2" fill="#D59A33" transform="rotate(-3 159 48)" />
                <rect x="168" y="52" width="6" height="38" rx="2" fill="#EBB956" transform="rotate(6 168 52)" />
                <rect x="176" y="58" width="6" height="32" rx="2" fill="#CF922D" transform="rotate(14 176 58)" />
                <path
                  d="M146 80H188L182 122H152L146 80Z"
                  fill={rawPalette.accent}
                  fillOpacity="0.9"
                />
                <line x1="154" y1="92" x2="180" y2="92" stroke="#F4EDE2" strokeOpacity="0.3" strokeWidth="1.5" />
              </g>
            )}

            {/* Main foreground burger(s) */}
            <g transform={variant === 'combo-duplo' ? 'translate(-14, 6) scale(0.92)' : 'translate(0, 8)'}>
              <path
                d="M84 90C84 68 100 58 120 58C140 58 156 68 156 90H84Z"
                fill="#B87638"
                stroke="#F4EDE2"
                strokeOpacity="0.2"
              />
              <rect x="82" y="92" width="76" height="12" rx="6" fill="#4D2D20" />
              <path d="M88 92H152L142 100L128 95L114 102L98 95L88 92Z" fill="#EAB348" />
              <path d="M86 107H154C154 114 147 118 136 118H104C93 118 86 114 86 107Z" fill="#995E2A" />
            </g>
            {variant === 'combo-duplo' && (
              <g transform="translate(36, 12) scale(0.84)">
                <path
                  d="M84 90C84 68 100 58 120 58C140 58 156 68 156 90H84Z"
                  fill="#B87638"
                  stroke="#F4EDE2"
                  strokeOpacity="0.2"
                />
                <rect x="82" y="92" width="76" height="12" rx="6" fill="#4D2D20" />
                <path d="M88 92H152L142 100L128 95L114 102L98 95L88 92Z" fill="#EAB348" />
                <path d="M86 107H154C154 114 147 118 136 118H104C93 118 86 114 86 107Z" fill="#995E2A" />
              </g>
            )}
          </g>
        )}

        {(variant === 'fries-p' || variant === 'fries-g') && (
          <g>
            {variant === 'fries-g' && (
              <>
                <rect x="78" y="48" width="9" height="46" rx="3" fill="#D99B35" transform="rotate(-16 78 48)" />
                <rect x="150" y="46" width="9" height="48" rx="3" fill="#E8B24A" transform="rotate(14 150 46)" />
              </>
            )}
            <rect x="90" y="42" width="9" height="52" rx="3" fill="#EAB854" transform="rotate(-8 90 42)" />
            <rect x="103" y="34" width="10" height="60" rx="3" fill="#D5952F" transform="rotate(-3 103 34)" />
            <rect x="116" y="32" width="10" height="62" rx="3" fill="#F0C264" />
            <rect x="129" y="38" width="9" height="56" rx="3" fill="#DCA038" transform="rotate(5 129 38)" />
            <rect x="140" y="44" width="9" height="50" rx="3" fill="#E6AE47" transform="rotate(11 140 44)" />
            <path
              d={
                variant === 'fries-g'
                  ? 'M72 78H168L158 128H82L72 78Z'
                  : 'M86 80H154L146 128H94L86 80Z'
              }
              fill="#1E1A18"
              stroke={rawPalette.accent}
              strokeWidth="1.6"
            />
            <path
              d={
                variant === 'fries-g'
                  ? 'M78 90H162L159 102H81L78 90Z'
                  : 'M91 92H149L147 102H93L91 92Z'
              }
              fill={rawPalette.accent}
              fillOpacity="0.85"
            />
            <text
              x="120"
              y="119"
              textAnchor="middle"
              fill="#F4EDE2"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.8"
            >
              {variant === 'fries-g' ? 'G · 320G' : 'P · 150G'}
            </text>
          </g>
        )}

        {variant === 'onion-rings' && (
          <g>
            {/* Stacked golden onion rings */}
            <ellipse
              cx="114"
              cy="108"
              rx="38"
              ry="13"
              stroke="#C97D2E"
              strokeWidth="10"
              fill="none"
            />
            <ellipse
              cx="126"
              cy="90"
              rx="34"
              ry="12"
              stroke="#E3A347"
              strokeWidth="10"
              fill="none"
            />
            <ellipse
              cx="118"
              cy="72"
              rx="28"
              ry="11"
              stroke="#D18832"
              strokeWidth="9"
              fill="none"
            />
            <ellipse
              cx="122"
              cy="56"
              rx="22"
              ry="9"
              stroke="#ECC067"
              strokeWidth="8"
              fill="none"
            />
            {/* Crispy crumb highlights */}
            <circle cx="96" cy="88" r="1.5" fill="#F4EDE2" fillOpacity="0.65" />
            <circle cx="144" cy="70" r="1.5" fill="#F4EDE2" fillOpacity="0.65" />
            <circle cx="128" cy="108" r="1.5" fill="#F4EDE2" fillOpacity="0.55" />
          </g>
        )}

        {(variant === 'coca-cola' ||
          variant === 'guarana' ||
          variant === 'coca-zero') && (
          <g>
            {/* Can body */}
            <rect
              x="88"
              y="36"
              width="64"
              height="92"
              rx="10"
              fill="#1C1918"
              stroke={rawPalette.accent}
              strokeWidth="2"
            />
            {/* Metallic rim top & bottom */}
            <rect x="92" y="34" width="56" height="5" rx="2.5" fill="#8C847B" />
            <rect x="94" y="125" width="52" height="4" rx="2" fill="#6F6860" />
            {/* Colored diagonal brand band */}
            <path
              d="M89 66C106 58 134 74 151 64V94C134 104 106 88 89 96V66Z"
              fill={rawPalette.accent}
              fillOpacity={variant === 'coca-zero' ? '0.68' : '0.92'}
            />
            {/* Label text */}
            <text
              x="120"
              y="84"
              textAnchor="middle"
              fill="#F4EDE2"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.4"
            >
              {variant === 'guarana'
                ? 'GUARANÁ'
                : variant === 'coca-zero'
                  ? 'ZERO'
                  : 'COLA'}
            </text>
            {/* Condensation droplets */}
            <circle cx="101" cy="52" r="1.8" fill="#F4EDE2" fillOpacity="0.55" />
            <circle cx="138" cy="108" r="2" fill="#F4EDE2" fillOpacity="0.45" />
            <circle cx="106" cy="112" r="1.3" fill="#F4EDE2" fillOpacity="0.4" />
          </g>
        )}

        {variant === 'agua' && (
          <g>
            {/* Bottle neck */}
            <rect x="110" y="28" width="20" height="10" rx="2" fill="#7EB5D6" />
            <rect x="112" y="38" width="16" height="12" fill="#1F2E36" stroke="#7EB5D6" strokeWidth="1.2" />
            {/* Bottle body */}
            <path
              d="M112 50L94 64V120C94 125 99 128 104 128H136C141 128 146 125 146 120V64L128 50H112Z"
              fill="#19252C"
              stroke="#7EB5D6"
              strokeWidth="1.6"
            />
            {/* Water level highlight */}
            <path
              d="M96 74C108 70 132 78 144 74V119C144 123 140 126 136 126H104C100 126 96 123 96 119V74Z"
              fill="#7EB5D6"
              fillOpacity="0.22"
            />
            <rect x="96" y="84" width="48" height="20" fill="#7EB5D6" fillOpacity="0.32" />
            <text
              x="120"
              y="98"
              textAnchor="middle"
              fill="#F4EDE2"
              fontSize="9"
              fontWeight="600"
              letterSpacing="1.6"
            >
              500ML
            </text>
          </g>
        )}

        {variant === 'milkshake-morango' && (
          <g>
            {/* Straw */}
            <rect
              x="128"
              y="22"
              width="5"
              height="38"
              rx="2"
              fill="#E0758E"
              transform="rotate(14 128 22)"
            />
            {/* Whipped cream swirl */}
            <path
              d="M94 58C94 46 106 42 120 42C134 42 146 46 146 58Z"
              fill="#F7EBEF"
            />
            <circle cx="120" cy="40" r="6" fill="#C83E5E" />
            {/* Glass */}
            <path
              d="M88 58H152L141 124C140 127 137 129 134 129H106C103 129 100 127 99 124L88 58Z"
              fill="#B95169"
              stroke="#F7D9DF"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            {/* Berry syrup drip */}
            <path
              d="M91 66C101 76 112 68 122 80C132 92 138 74 149 68"
              stroke="#8C233C"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Gloss reflection */}
            <line
              x1="101"
              y1="74"
              x2="108"
              y2="118"
              stroke="#FFFFFF"
              strokeOpacity="0.28"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      {!compact && (
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-[#F4EDE2]/65">
          <Flame className="h-3 w-3 text-[#C83E2B]" aria-hidden="true" />
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}
