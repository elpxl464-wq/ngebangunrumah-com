import React from 'react';
import { BRAND } from '../data/siteData';

export default function BrandLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const markSize = size === 'sm' ? 32 : size === 'lg' ? 44 : 38;
  const textColor = isLight ? '#ffffff' : '#000000';
  const subColor = isLight ? '#e4ed64' : '#d4a506';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="44"
          height="44"
          rx="12"
          fill={isLight ? '#e4ed64' : '#1b1f12'}
        />
        <path
          d="M9 21.5L22 10L35 21.5"
          stroke={isLight ? '#1b1f12' : '#e4ed64'}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 20.5V33H30V20.5"
          stroke={isLight ? '#1b1f12' : '#ffffff'}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 33V25.5H24.5V33"
          fill={isLight ? '#1b1f12' : '#dfad06'}
        />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
        <span
          style={{
            fontSize: size === 'sm' ? 15 : 17,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: textColor,
            whiteSpace: 'nowrap',
          }}
        >
          {BRAND.shortName}
        </span>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: subColor,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          KONTRAKTOR
        </span>
      </span>
    </span>
  );
}
