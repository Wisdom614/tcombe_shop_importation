'use client';

import { useId } from 'react';

export function TsiLogo({
  size = 44,
  tone = 'dark',
  className = '',
}: {
  size?: number;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const ring = tone === 'dark' ? '#171717' : '#F7F6F2';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="TSI logo"
      className={className}
    >
      <circle cx="32" cy="32" r="30.5" stroke={ring} strokeWidth="2" />
      <circle cx="32" cy="32" r="25" stroke={ring} strokeWidth="1" opacity="0.55" />
      <path
        id="tsi-logo-arc-top"
        d="M 10.5 32 A 21.5 21.5 0 0 1 53.5 32"
        fill="none"
      />
      <text
        fill={ring}
        style={{ fontSize: '6.4px', letterSpacing: '2.6px', fontWeight: 700 }}
      >
        <textPath href="#tsi-logo-arc-top" startOffset="50%" textAnchor="middle">
          TCHOMBÉ
        </textPath>
      </text>
      <path
        id="tsi-logo-arc-bottom"
        d="M 12 34 A 20.5 20.5 0 0 0 52 34"
        fill="none"
      />
      <text
        fill={ring}
        style={{ fontSize: '5px', letterSpacing: '2.2px', fontWeight: 600 }}
      >
        <textPath href="#tsi-logo-arc-bottom" startOffset="50%" textAnchor="middle">
          SHOP · IMPORT
        </textPath>
      </text>
      {/* monogram TSI */}
      <text
        x="32"
        y="37.5"
        textAnchor="middle"
        fill="#16834A"
        style={{
          fontFamily: 'var(--font-display), Georgia, serif',
          fontSize: '15px',
          fontWeight: 800,
          letterSpacing: '0.5px',
        }}
      >
        TSI
      </text>
      {/* small red/gold marks echoing the logo */}
      <circle cx="32" cy="18.5" r="1.6" fill="#D63B35" />
      <circle cx="32" cy="45.5" r="1.6" fill="#D5AA42" />
      {/* plane accents left and right */}
      <path d="M14.5 30.5 l4 1.5 -4 1.5 1 -1.5 z" fill="#16834A" />
      <path d="M49.5 30.5 l-4 1.5 4 1.5 -1 -1.5 z" fill="#16834A" />
    </svg>
  );
}

export function TsiStamp({
  text = 'TSI · CHINE → CAMEROUN · ',
  size = 130,
  className = '',
  tone = 'dark',
}: {
  text?: string;
  size?: number;
  className?: string;
  tone?: 'dark' | 'light';
}) {
  const id = useId().replace(/:/g, '');
  const color = tone === 'dark' ? '#171717' : '#F7F6F2';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      role="presentation"
      className={`${className} stamp-spin`}
    >
      <defs>
        <path
          id={`${id}-circ`}
          d="M 70,70 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
        />
      </defs>
      <circle
        cx="70"
        cy="70"
        r="64"
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray="3 5"
        opacity="0.9"
      />
      <circle cx="70" cy="70" r="32" stroke={color} strokeWidth="1.5" opacity="0.75" />
      <text fill={color} style={{ fontSize: '9.3px', letterSpacing: '1.65px', fontWeight: 700 }}>
        <textPath href={`#${id}-circ`}>{text}</textPath>
      </text>
      <path
        transform="translate(10 10)"
        d="M47 66 c4-8 9-12 13-13 -3 4-4 7-3 9 3-4 7-6 11-6 -4 3-6 6-6 9"
        stroke="#D63B35"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Plane({
  size = 46,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="presentation"
      className={className}
    >
      <path
        d="M6 34 L58 18 L40 40 L34 36 L24 46 L22 36 Z"
        stroke="#171717"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="#F7F6F2"
      />
      <path d="M34 36 L58 18" stroke="#171717" strokeWidth="2" />
      <circle cx="58" cy="18" r="2.6" fill="#D63B35" />
    </svg>
  );
}
