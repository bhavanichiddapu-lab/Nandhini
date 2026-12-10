import React, { useState } from 'react';
import { SvgProductVariant } from '../types/store';

interface ProductMediaProps {
  image?: string;
  svgVariant: SvgProductVariant;
  name: string;
  className?: string;
  accentHex?: string;
}

function SvgStudioArtwork({
  variant,
  accentHex = '#EA580C',
}: {
  variant: SvgProductVariant;
  accentHex?: string;
}) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-[#F8F6F4] to-[#EFECE8] relative overflow-hidden select-none">
      <div
        className="absolute bottom-[18%] inset-x-0 h-px bg-stone-300/60"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 320 240"
        className="w-4/5 h-4/5 drop-shadow-[0_14px_18px_rgba(15,23,42,0.12)]"
        aria-hidden="true"
      >
        {variant === 'smartphone' && (
          <g>
            <rect x="112" y="34" width="96" height="172" rx="16" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <rect x="118" y="40" width="84" height="160" rx="12" fill="url(#phoneGrad)" />
            <defs>
              <linearGradient id="phoneGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F97316" />
                <stop offset="55%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>
            <rect x="148" y="46" width="24" height="5" rx="2.5" fill="#0F172A" />
            <circle cx="160" cy="188" r="4" fill="#FFFFFF" opacity="0.4" />
          </g>
        )}

        {variant === 'laptop' && (
          <g>
            <rect x="64" y="46" width="192" height="120" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <rect x="72" y="54" width="176" height="104" rx="4" fill="#334155" />
            <path d="M72 158 L190 54 L248 54 L248 158 Z" fill={accentHex} opacity="0.35" />
            <path d="M44 166 L276 166 L286 180 L34 180 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
            <rect x="136" y="168" width="48" height="6" rx="2" fill="#94A3B8" />
          </g>
        )}

        {variant === 'dress' && (
          <g>
            <path
              d="M126 42 L140 42 L144 62 L176 62 L180 42 L194 42 L202 82 L186 96 L226 196 L94 196 L134 96 L118 82 Z"
              fill={accentHex}
              stroke="#7C2D12"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect x="104" y="156" width="112" height="22" fill="#FEF3C7" opacity="0.85" />
            <path d="M134 96 L186 96" stroke="#7C2D12" strokeWidth="2" />
          </g>
        )}

        {(variant === 'jewellery' || variant === 'earrings') && (
          <g>
            <circle cx="160" cy="112" r="48" fill="none" stroke="#D97706" strokeWidth="3.5" />
            <circle cx="160" cy="160" r="14" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
            <circle cx="160" cy="160" r="6" fill="#FFFFFF" />
            <circle cx="96" cy="136" r="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
            <circle cx="224" cy="136" r="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          </g>
        )}

        {(variant === 'handbag' || variant === 'backpack') && (
          <g>
            <path
              d="M126 78 C126 46 194 46 194 78"
              fill="none"
              stroke="#7C2D12"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="82" y="78" width="156" height="114" rx="12" fill="#9A4D22" stroke="#572A15" strokeWidth="3" />
            <path d="M82 114 L238 114" stroke="#572A15" strokeWidth="2.5" />
            <rect x="150" y="106" width="20" height="18" rx="4" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
          </g>
        )}

        {variant === 'analog_watch' && (
          <g>
            <rect x="138" y="34" width="44" height="172" rx="6" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
            <circle cx="160" cy="120" r="46" fill="#E2E8F0" stroke="#475569" strokeWidth="4" />
            <circle cx="160" cy="120" r="38" fill="#1E3A8A" />
            <line x1="160" y1="120" x2="160" y2="94" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="160" y1="120" x2="178" y2="128" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="160" cy="120" r="3.5" fill="#FFFFFF" />
          </g>
        )}

        {variant === 'tshirt' && (
          <g>
            <path
              d="M96 48 L128 38 C142 50 178 50 192 38 L224 48 L254 88 L226 112 L210 92 L210 202 L110 202 L110 92 L94 112 L66 88 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M128 38 C142 56 178 56 192 38 C178 46 142 46 128 38 Z"
              fill="#E2E8F0"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <rect x="148" y="62" width="24" height="7" rx="1.5" fill={accentHex} opacity="0.85" />
          </g>
        )}

        {variant === 'denim' && (
          <g>
            <path
              d="M110 38 L210 38 L222 204 L176 204 L160 112 L144 204 L98 204 Z"
              fill="#1E3354"
              stroke="#14233C"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M110 52 L210 52" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x="155" y="40" width="10" height="9" rx="1" fill="#B45309" />
          </g>
        )}

        {variant === 'canvas_shoe' && (
          <g>
            <path
              d="M58 158 C62 126 98 118 122 92 L152 100 C172 118 208 130 256 138 C266 140 272 152 266 164 L56 164 Z"
              fill="#EAE5DA"
              stroke="#CBD5E1"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M52 162 L270 162 L268 180 C268 184 264 186 258 186 L62 186 C54 186 50 182 52 162 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2.5"
            />
            <path d="M54 170 L267 170" stroke="#EA580C" strokeWidth="2.5" />
          </g>
        )}

        {variant === 'keyboard' && (
          <g>
            <rect x="44" y="72" width="232" height="104" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <rect x="54" y="82" width="212" height="84" rx="5" fill="#0F172A" />
            {[0, 1, 2, 3].map((row) =>
              Array.from({ length: 11 }).map((_, col) => {
                if (row === 3 && col >= 3 && col <= 6) return null;
                const isAccent = (row === 0 && col === 0) || (row === 3 && col === 10);
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={60 + col * 18}
                    y={88 + row * 19}
                    width={15}
                    height={15}
                    rx="2.5"
                    fill={isAccent ? accentHex : '#E2E8F0'}
                  />
                );
              })
            )}
            <rect x="114" y="145" width="69" height="15" rx="2.5" fill="#CBD5E1" />
            <circle cx="250" cy="96" r="9" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
          </g>
        )}

        {variant === 'charger' && (
          <g>
            <rect x="104" y="56" width="112" height="128" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <rect x="138" y="92" width="44" height="14" rx="7" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
            <rect x="148" y="97" width="24" height="4" rx="2" fill={accentHex} />
            <rect x="138" y="116" width="44" height="14" rx="7" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
            <text x="160" y="82" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="700" fontFamily="monospace">
              65W GaN
            </text>
          </g>
        )}

        {(variant === 'wallet' ||
          variant === 'sunglasses' ||
          variant === 'overshirt' ||
          variant === 'sneakers' ||
          variant === 'headphones' ||
          variant === 'smartwatch' ||
          variant === 'boots') && (
          <g>
            <rect x="90" y="55" width="140" height="130" rx="16" fill="#E2E8F0" />
            <circle cx="160" cy="120" r="36" fill={accentHex} opacity="0.22" />
            <path
              d="M140 120 L155 135 L182 105"
              fill="none"
              stroke={accentHex}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  image,
  svgVariant,
  name,
  className = '',
  accentHex,
}) => {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative w-full h-full bg-[#F4F5F7] overflow-hidden ${className}`}>
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#F4F5F7] overflow-hidden ${className}`}>
      <SvgStudioArtwork variant={svgVariant} accentHex={accentHex} />
    </div>
  );
};
