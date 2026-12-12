'use client';

import { Plane } from './tsi-logo';

export function RouteMap({
  className = '',
  ariaLabel = "Route d'importation de la Chine au Cameroun",
}: {
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 520 300"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      {/* chart grid */}
      {[76, 132, 188, 244].map((y) => (
        <line key={y} x1="24" x2="496" y1={y} y2={y} stroke="#171717" strokeOpacity="0.05" />
      ))}
      {[116, 200, 284, 368, 452].map((x) => (
        <line key={x} y1="22" y2="278" x1={x} x2={x} stroke="#171717" strokeOpacity="0.05" />
      ))}

      {/* main curved dotted route */}
      <path
        d="M78 96 C 160 44, 296 34, 356 116 C 396 170, 424 216, 442 246"
        stroke="#16834A"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="route-dash"
      />

      {/* origin: China / Guangzhou */}
      <g>
        <circle cx="78" cy="96" r="16" stroke="#D63B35" strokeWidth="1.2" fill="none" opacity="0.35" />
        <circle cx="78" cy="96" r="6.5" fill="#D63B35" />
        <circle cx="78" cy="96" r="2.2" fill="#F7F6F2" />
        <text x="78" y="52" textAnchor="middle" fill="#171717" style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '2px' }}>
          CHINE
        </text>
        <text x="78" y="67" textAnchor="middle" fill="#171717" opacity="0.78" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px' }}>
          GUANGZHOU
        </text>
        <line x1="78" y1="74" x2="78" y2="84" stroke="#171717" strokeOpacity="0.3" strokeWidth="1" />
      </g>

      {/* transit stop */}
      <g>
        <circle cx="302" cy="52" r="4.5" fill="#D5AA42" stroke="#F7F6F2" strokeWidth="1.4" />
        <text x="302" y="34" textAnchor="middle" fill="#171717" opacity="0.8" style={{ fontSize: '8.5px', fontWeight: 600, letterSpacing: '2px' }}>
          TRANSIT
        </text>
        <line x1="302" y1="40" x2="302" y2="45" stroke="#171717" strokeOpacity="0.3" strokeWidth="1" />
      </g>

      {/* destination: Cameroon / Yaoundé */}
      <g>
        <circle cx="442" cy="246" r="16" stroke="#16834A" strokeWidth="1.2" fill="none" opacity="0.35" />
        <circle cx="442" cy="246" r="6.5" fill="#16834A" />
        <circle cx="442" cy="246" r="2.2" fill="#F7F6F2" />
        <text x="442" y="222" textAnchor="middle" fill="#171717" style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '2px' }}>
          CAMEROUN
        </text>
        <text x="442" y="237" textAnchor="middle" fill="#171717" opacity="0.78" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px' }}>
          YAOUNDÉ
        </text>
      </g>

      {/* plane riding the route */}
      <g className="plane-float">
        <g transform="translate(186 56) rotate(16)">
          <Plane size={38} />
        </g>
      </g>

      {/* small compass rose for chart authenticity */}
      <g opacity="0.5" transform="translate(478 44)">
        <circle r="12" stroke="#171717" strokeWidth="1" fill="none" />
        <path d="M0 -9 L2.5 0 L0 9 L-2.5 0 Z" fill="#171717" />
        <text y="-16" textAnchor="middle" fill="#171717" style={{ fontSize: '7px', letterSpacing: '1px' }}>
          N
        </text>
      </g>

      {/* coordinates annotation, anchored bottom-left inside chart */}
      <text x="24" y="270" fill="#171717" opacity="0.65" style={{ fontSize: '8px', letterSpacing: '1.8px' }}>
        23.13° N — 113.26° E → 3.87° N — 11.52° E
      </text>
    </svg>
  );
}

export function SquiggleArrow({ className = '' }: { className?: string }) {
  return (
    <svg width="90" height="46" viewBox="0 0 90 46" fill="none" role="presentation" className={className}>
      <path
        d="M4 6 C 26 2, 30 26, 52 24 C 68 22, 74 30, 80 38"
        stroke="#D63B35"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="route-dash-slow"
      />
      <path d="M72 36 L82 40 L78 30" stroke="#D63B35" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function PackageSketch({ size = 64, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="presentation" className={className}>
      <rect x="8" y="18" width="48" height="38" rx="2" stroke="#171717" strokeWidth="2.4" fill="#F7F6F2" />
      <path d="M8 30 H56" stroke="#171717" strokeWidth="2" />
      <path d="M32 18 V30" stroke="#171717" strokeWidth="2" />
      <path d="M24 8 L32 18 L40 8" stroke="#171717" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
      <path d="M14 40 h10 M14 46 h16" stroke="#D5AA42" strokeWidth="2" strokeLinecap="round" />
      <circle cx="48" cy="44" r="7" stroke="#D63B35" strokeWidth="2" fill="none" />
      <path d="M53 49 L59 55" stroke="#D63B35" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
