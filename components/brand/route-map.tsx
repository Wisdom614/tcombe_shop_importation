'use client';

import { useId } from 'react';
import { Plane } from './tsi-logo';

export function RouteMap({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 520 300"
      fill="none"
      role="img"
      aria-label="Route d'importation de la Chine au Cameroun"
      className={className}
    >
      {/* latitude / longitude grid */}
      {[70, 130, 190, 250].map((y) => (
        <line key={y} x1="20" x2="500" y1={y} y2={y} stroke="#171717" strokeOpacity="0.06" />
      ))}
      {[110, 200, 290, 380, 470].map((x) => (
        <line key={x} y1="20" y2="280" x1={x} x2={x} stroke="#171717" strokeOpacity="0.06" />
      ))}

      {/* main curved dotted route */}
      <path
        id={`${id}-route`}
        d="M70 88 C 150 40, 300 30, 360 110 S 470 230, 430 258"
        stroke="#16834A"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="route-dash"
      />

      {/* origin marker: Guangzhou */}
      <circle cx="70" cy="88" r="7" fill="#D63B35" />
      <circle cx="70" cy="88" r="13" stroke="#D63B35" strokeWidth="1.4" fill="none" opacity="0.4" />
      <text x="70" y="62" textAnchor="middle" fill="#171717" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px' }}>
        CHINE
      </text>
      <text x="70" y="76" textAnchor="middle" fill="#171717" opacity="0.6" style={{ fontSize: '9px', letterSpacing: '1px' }}>
        GUANGZHOU
      </text>

      {/* destination marker: Yaoundé */}
      <circle cx="430" cy="258" r="7" fill="#16834A" />
      <circle cx="430" cy="258" r="13" stroke="#16834A" strokeWidth="1.4" fill="none" opacity="0.4" />
      <text x="430" y="240" textAnchor="middle" fill="#171717" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px' }}>
        CAMEROUN
      </text>
      <text x="430" y="254" textAnchor="middle" fill="#171717" opacity="0.6" style={{ fontSize: '9px', letterSpacing: '1px' }}>
        YAOUNDÉ
      </text>

      {/* midway stop dot */}
      <circle cx="300" cy="55" r="4" fill="#D5AA42" />
      <text x="300" y="40" textAnchor="middle" fill="#171717" opacity="0.55" style={{ fontSize: '8.5px', letterSpacing: '1.4px' }}>
        TRANSIT
      </text>

      {/* plane riding the route */}
      <g className="plane-float">
        <g transform="translate(196 52) rotate(18)">
          <Plane size={40} />
        </g>
      </g>

      {/* coordinates annotations */}
      <text x="24" y="272" fill="#171717" opacity="0.45" style={{ fontSize: '8px', letterSpacing: '2px' }}>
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
