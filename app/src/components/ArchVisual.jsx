import React from 'react';

export const PRESET_THEMES = [
  { id: 'modern-townhouse', label: 'Rumah Modern 2 Lantai' },
  { id: 'tropical-villa', label: 'Renovasi Tropis Minimalis' },
  { id: 'kost-modern', label: 'Bangun Kost / Townhouse' },
  { id: 'interior-luxury', label: 'Interior & Desain Arsitek' },
  { id: 'commercial-ruko', label: 'Ruko & Area Komersial' },
  { id: 'construction-site', label: 'Progres Konstruksi' },
];

export function ArchVisual({ theme = 'modern-townhouse', className = '', style = {} }) {
  const wrapStyle = {
    width: '100%',
    height: '100%',
    display: 'block',
    ...style,
  };

  if (theme === 'hero-dusk') {
    return (
      <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="hd-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26313d" />
            <stop offset="55%" stopColor="#4c5c69" />
            <stop offset="100%" stopColor="#77848c" />
          </linearGradient>
          <linearGradient id="hd-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe7aa" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#d99a3a" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="hd-wall-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e5e0d5" />
            <stop offset="100%" stopColor="#bfb8aa" />
          </linearGradient>
          <linearGradient id="hd-wall-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3c4246" />
            <stop offset="100%" stopColor="#22272a" />
          </linearGradient>
        </defs>
        <rect width="1440" height="860" fill="url(#hd-sky)" />
        {/* Soft horizon glow */}
        <ellipse cx="950" cy="540" rx="580" ry="200" fill="#a8b0ad" opacity="0.16" />
        {/* Ground & paving street */}
        <rect x="0" y="670" width="1440" height="190" fill="#2c312b" />
        <polygon points="0,730 1440,685 1440,860 0,860" fill="#3a3b38" />
        <line x1="0" y1="735" x2="1440" y2="690" stroke="#7d7b6f" strokeWidth="4" />
        {/* Lawn */}
        <polygon points="620,695 1440,650 1440,700 620,735" fill="#2d472b" />
        {/* Main modern townhouse complex */}
        <g transform="translate(260, 120)">
          {/* Roof crown */}
          <polygon points="210,75 490,75 520,125 180,125" fill="#1d2226" />
          <polygon points="560,115 790,115 820,160 530,160" fill="#24292e" />
          {/* Left wing upper */}
          <rect x="115" y="135" width="210" height="215" fill="url(#hd-wall-dark)" />
          <rect x="140" y="160" width="44" height="110" fill="url(#hd-glow)" opacity="0.82" />
          <rect x="200" y="160" width="44" height="110" fill="url(#hd-glow)" opacity="0.7" />
          <rect x="260" y="160" width="44" height="110" fill="url(#hd-glow)" opacity="0.55" />
          {/* Center main volume */}
          <rect x="310" y="125" width="330" height="240" fill="url(#hd-wall-dark)" />
          <rect x="345" y="155" width="165" height="145" fill="url(#hd-glow)" opacity="0.9" />
          <rect x="425" y="155" width="6" height="145" fill="#1b1f22" />
          <rect x="345" y="228" width="165" height="5" fill="#1b1f22" />
          {/* Right projecting frame */}
          <rect x="520" y="125" width="290" height="445" fill="url(#hd-wall-light)" />
          <rect x="550" y="165" width="190" height="175" fill="#1d2327" />
          <rect x="565" y="180" width="160" height="145" fill="url(#hd-glow)" opacity="0.75" />
          <rect x="642" y="180" width="6" height="145" fill="#1d2327" />
          {/* Side dark monolith */}
          <rect x="780" y="150" width="175" height="420" fill="url(#hd-wall-dark)" />
          <rect x="815" y="195" width="52" height="150" fill="url(#hd-glow)" opacity="0.65" />
          <rect x="815" y="385" width="52" height="125" fill="url(#hd-glow)" opacity="0.48" />
          {/* Second floor cream slab */}
          <rect x="85" y="340" width="540" height="28" fill="#dfd9cd" />
          {/* Lower level porch & carport */}
          <rect x="115" y="368" width="445" height="202" fill="#2d3234" />
          <rect x="180" y="395" width="175" height="130" fill="url(#hd-glow)" opacity="0.52" />
          <rect x="405" y="395" width="120" height="145" fill="#1b1f22" />
          {/* Carport canopy */}
          <rect x="5" y="455" width="560" height="22" fill="#e6e1d6" />
          <rect x="35" y="477" width="18" height="105" fill="#d4cec1" />
          <rect x="290" y="477" width="18" height="105" fill="#d4cec1" />
          <rect x="530" y="477" width="22" height="105" fill="#d4cec1" />
          {/* Balcony railings */}
          <line x1="125" y1="300" x2="515" y2="300" stroke="#1b1f22" strokeWidth="4" />
          <line x1="125" y1="322" x2="515" y2="322" stroke="#1b1f22" strokeWidth="2" />
          {/* Subtle sconce glow dots */}
          <circle cx="330" cy="215" r="5" fill="#fff0be" />
          <circle cx="525" cy="215" r="5" fill="#fff0be" />
          <circle cx="755" cy="400" r="5" fill="#fff0be" />
        </g>
        {/* Architectural trees */}
        <g opacity="0.9">
          <rect x="1190" y="460" width="10" height="220" fill="#252822" />
          <circle cx="1195" cy="420" r="68" fill="#1f3422" />
          <circle cx="1155" cy="445" r="46" fill="#28422a" />
          <circle cx="1235" cy="448" r="50" fill="#243a25" />
          <rect x="1310" y="510" width="8" height="165" fill="#252822" />
          <circle cx="1314" cy="480" r="48" fill="#1d2f1e" />
          <circle cx="1010" cy="655" r="34" fill="#2e4a2b" />
          <circle cx="1055" cy="648" r="42" fill="#223a21" />
          <circle cx="1105" cy="658" r="30" fill="#355530" />
        </g>
        {/* Subtle blueprint accent lines */}
        <line x1="0" y1="670" x2="1440" y2="670" stroke="#e4ed64" strokeWidth="1" opacity="0.2" />
      </svg>
    );
  }

  if (theme === 'footer-skyline') {
    return (
      <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c2a3a" />
            <stop offset="65%" stopColor="#26384a" />
            <stop offset="100%" stopColor="#121820" />
          </linearGradient>
        </defs>
        <rect width="1440" height="700" fill="url(#fs-sky)" />
        {/* Contemporary glass tower facade */}
        <g transform="translate(520, 0)">
          <rect x="0" y="0" width="420" height="700" fill="#1a2430" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i}>
              <line x1="0" y1={52 * i + 20} x2="420" y2={52 * i + 20} stroke="#4b5f73" strokeWidth="3" />
              <rect
                x={20 + (i % 3) * 110}
                y={52 * i + 26}
                width="95"
                height="40"
                fill={i % 2 === 0 ? '#d9a44b' : '#4a6b86'}
                opacity={i % 2 === 0 ? '0.45' : '0.32'}
              />
            </g>
          ))}
        </g>
        <g transform="translate(920, 60)">
          <rect x="0" y="0" width="520" height="640" fill="#16202b" />
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={i}>
              <line x1="0" y1={60 * i + 20} x2="520" y2={60 * i + 20} stroke="#3c4d5e" strokeWidth="2.5" />
              <rect
                x={40 + (i % 4) * 105}
                y={60 * i + 26}
                width="82"
                height="44"
                fill="#e2b45e"
                opacity={i % 3 === 0 ? '0.5' : '0.18'}
              />
            </g>
          ))}
        </g>
        {/* Foreground tree silhouette */}
        <circle cx="240" cy="480" r="110" fill="#0d1715" opacity="0.8" />
        <circle cx="150" cy="520" r="85" fill="#101c18" opacity="0.85" />
        <rect x="234" y="540" width="12" height="160" fill="#0c1211" />
      </svg>
    );
  }

  if (theme === 'interior-luxury') {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="il-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#efe9dc" />
            <stop offset="100%" stopColor="#d5cbb8" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#il-bg)" />
        {/* Floor */}
        <polygon points="0,420 800,420 800,600 0,600" fill="#cfc5b2" />
        {/* Back wall wood slats */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={40 + i * 22} y="60" width="14" height="360" fill="#8b6944" opacity="0.85" />
        ))}
        {/* Tall arched/modern window */}
        <rect x="430" y="70" width="290" height="330" fill="#c9dde6" stroke="#1b1f12" strokeWidth="8" />
        <line x1="575" y1="70" x2="575" y2="400" stroke="#1b1f12" strokeWidth="6" />
        <line x1="430" y1="235" x2="720" y2="235" stroke="#1b1f12" strokeWidth="5" />
        {/* Warm sunbeam */}
        <polygon points="430,400 720,400 580,600 180,600" fill="#fff4cf" opacity="0.35" />
        {/* Floating staircase */}
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <rect key={s} x={85 + s * 46} y={365 - s * 36} width="120" height="14" rx="3" fill="#5e452b" />
        ))}
        {/* Sofa silhouette */}
        <rect x="350" y="425" width="280" height="58" rx="16" fill="#2e3128" />
        <rect x="340" y="458" width="300" height="44" rx="12" fill="#3a3d33" />
        {/* Pendant light */}
        <line x1="520" y1="0" x2="520" y2="145" stroke="#1b1f12" strokeWidth="2.5" />
        <ellipse cx="520" cy="155" rx="54" ry="14" fill="#dfad06" />
        <circle cx="520" cy="164" r="10" fill="#fff5cc" />
        {/* Plant */}
        <rect x="705" y="440" width="42" height="52" rx="6" fill="#b8b0a1" />
        <circle cx="726" cy="410" r="34" fill="#3f5d38" />
      </svg>
    );
  }

  if (theme === 'tropical-villa') {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="tv-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6c96b2" />
            <stop offset="100%" stopColor="#cfe0e8" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#tv-sky)" />
        {/* Lawn */}
        <rect x="0" y="470" width="800" height="130" fill="#466b3c" />
        <polygon points="0,520 800,500 800,600 0,600" fill="#d7d2c7" />
        {/* Main white modern house */}
        <rect x="130" y="160" width="540" height="320" fill="#f4f1ea" />
        {/* Cantilevered roof slab */}
        <rect x="95" y="140" width="610" height="28" fill="#1e221b" />
        <rect x="105" y="305" width="590" height="22" fill="#8b6944" />
        {/* Stone accent column */}
        <rect x="130" y="168" width="115" height="312" fill="#a8a194" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="130" y1={185 + i * 24} x2="245" y2={185 + i * 24} stroke="#8c8578" strokeWidth="2" />
        ))}
        {/* Upper glass windows */}
        <rect x="285" y="190" width="335" height="115" fill="#23303a" />
        <rect x="295" y="200" width="150" height="95" fill="#8fb3c4" opacity="0.7" />
        <rect x="460" y="200" width="150" height="95" fill="#ffd991" opacity="0.65" />
        {/* Ground floor sliding glass */}
        <rect x="285" y="350" width="240" height="130" fill="#23303a" />
        <rect x="295" y="360" width="105" height="115" fill="#9bc0d1" opacity="0.65" />
        <rect x="410" y="360" width="105" height="115" fill="#ffdf9c" opacity="0.7" />
        {/* Teak wood door */}
        <rect x="550" y="355" width="75" height="125" fill="#7d532d" />
        {/* Balcony planters */}
        <rect x="275" y="294" width="355" height="14" fill="#2d4c29" />
        <circle cx="95" cy="430" r="55" fill="#2d4d27" />
        <circle cx="710" cy="420" r="65" fill="#254220" />
      </svg>
    );
  }

  if (theme === 'kost-modern') {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="km-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#35424f" />
            <stop offset="100%" stopColor="#7a8891" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#km-sky)" />
        <rect x="0" y="485" width="800" height="115" fill="#2e312d" />
        {/* Symmetrical 2-story Kost facade */}
        <rect x="85" y="135" width="630" height="360" fill="#e6dfd2" />
        <rect x="70" y="120" width="660" height="24" fill="#24292e" />
        {/* 3 Bays */}
        {[0, 1, 2].map((b) => (
          <g key={b} transform={`translate(${115 + b * 200}, 165)`}>
            <rect x="0" y="0" width="170" height="155" fill="#c9bfa9" />
            <rect x="18" y="22" width="134" height="115" fill="#1e2428" />
            <rect x="26" y="30" width="56" height="99" fill="#ffd98a" opacity={b === 1 ? '0.88' : '0.6'} />
            <rect x="88" y="30" width="56" height="99" fill="#89a5b3" opacity="0.55" />
            <rect x="0" y="138" width="170" height="14" fill="#3a403a" />
            {/* Lower doors */}
            <rect x="18" y="185" width="62" height="145" fill="#704e32" />
            <rect x="92" y="185" width="60" height="95" fill="#1e2428" />
            <rect x="100" y="193" width="44" height="79" fill="#ffe19e" opacity="0.6" />
          </g>
        ))}
        {/* Street edge */}
        <rect x="0" y="510" width="800" height="12" fill="#e4ed64" opacity="0.28" />
      </svg>
    );
  }

  if (theme === 'commercial-ruko') {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="cr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b1f12" />
            <stop offset="100%" stopColor="#3c4631" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#cr-sky)" />
        <rect x="0" y="495" width="800" height="105" fill="#232620" />
        {/* 3-story commercial block */}
        <rect x="120" y="85" width="560" height="420" fill="#272d22" />
        <rect x="110" y="75" width="580" height="22" fill="#dfad06" />
        {[0, 1].map((row) => (
          <g key={row}>
            <rect x="150" y={125 + row * 125} width="240" height="95" fill="#e6e0d4" />
            <rect x="165" y={138 + row * 125} width="210" height="70" fill="#ffe2a3" opacity="0.78" />
            <rect x="415" y={125 + row * 125} width="235" height="95" fill="#e6e0d4" />
            <rect x="430" y={138 + row * 125} width="205" height="70" fill="#a2c0cf" opacity="0.6" />
          </g>
        ))}
        {/* Ground storefront */}
        <rect x="150" y="385" width="500" height="120" fill="#181c15" />
        <rect x="170" y="400" width="220" height="105" fill="#ffd98a" opacity="0.65" />
        <rect x="410" y="400" width="220" height="105" fill="#ffd98a" opacity="0.52" />
        <rect x="120" y="375" width="560" height="14" fill="#e4ed64" opacity="0.85" />
      </svg>
    );
  }

  if (theme === 'construction-site') {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
        <defs>
          <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5d84a6" />
            <stop offset="100%" stopColor="#bdd1e0" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#cs-sky)" />
        {/* Ground */}
        <rect x="0" y="480" width="800" height="120" fill="#6b675c" />
        {/* Structural frame */}
        <rect x="150" y="160" width="500" height="325" fill="#d2ccc2" />
        <rect x="150" y="160" width="500" height="24" fill="#7c7a72" />
        <rect x="150" y="315" width="500" height="22" fill="#7c7a72" />
        <rect x="150" y="160" width="26" height="325" fill="#6f6d66" />
        <rect x="387" y="160" width="26" height="325" fill="#6f6d66" />
        <rect x="624" y="160" width="26" height="325" fill="#6f6d66" />
        {/* Blueprint grid overlay on right side */}
        <rect x="425" y="195" width="185" height="108" fill="#1b1f12" opacity="0.18" />
        <rect x="188" y="348" width="185" height="125" fill="#3a454d" opacity="0.3" />
        {/* Scaffolding lines */}
        {[130, 220, 560, 670].map((x) => (
          <line key={x} x1={x} y1="115" x2={x} y2="495" stroke="#dfad06" strokeWidth="5" />
        ))}
        {[155, 255, 360, 455].map((y) => (
          <line key={y} x1="120" y1={y} x2="680" y2={y} stroke="#dfad06" strokeWidth="3.5" opacity="0.85" />
        ))}
        {/* Roof truss */}
        <polygon points="130,160 400,60 670,160" fill="none" stroke="#2c3229" strokeWidth="8" />
        <line x1="400" y1="60" x2="400" y2="160" stroke="#2c3229" strokeWidth="5" />
        <line x1="265" y1="110" x2="400" y2="160" stroke="#2c3229" strokeWidth="4" />
        <line x1="535" y1="110" x2="400" y2="160" stroke="#2c3229" strokeWidth="4" />
      </svg>
    );
  }

  // Default: modern-townhouse
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} style={wrapStyle} aria-hidden="true">
      <defs>
        <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2730" />
          <stop offset="65%" stopColor="#465763" />
          <stop offset="100%" stopColor="#728087" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#mt-sky)" />
      <rect x="0" y="485" width="800" height="115" fill="#2c322a" />
      {/* Bold modern facade */}
      <rect x="115" y="115" width="570" height="380" fill="#262c30" />
      <rect x="370" y="100" width="320" height="395" fill="#e6e0d4" />
      {/* Glowing windows */}
      <rect x="150" y="155" width="185" height="145" fill="#ffe1a3" opacity="0.86" />
      <line x1="242" y1="155" x2="242" y2="300" stroke="#262c30" strokeWidth="6" />
      <rect x="405" y="145" width="245" height="160" fill="#1e2428" />
      <rect x="418" y="158" width="219" height="134" fill="#ffd98a" opacity="0.72" />
      <line x1="528" y1="158" x2="528" y2="292" stroke="#1e2428" strokeWidth="5" />
      {/* Horizontal slab */}
      <rect x="95" y="315" width="610" height="24" fill="#d4a506" />
      {/* Lower carport & living room */}
      <rect x="150" y="365" width="200" height="130" fill="#1a1f22" />
      <rect x="405" y="360" width="245" height="135" fill="#232825" />
      <rect x="425" y="378" width="140" height="115" fill="#ffe7b0" opacity="0.6" />
      {/* Trees */}
      <circle cx="85" cy="435" r="55" fill="#213823" />
      <circle cx="725" cy="445" r="60" fill="#1c301e" />
    </svg>
  );
}

export function ProjectMedia({ project, className = '', style = {} }) {
  if (project?.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title || 'Proyek MAZID KONTRAKTOR'}
        className={className}
        style={{ width: '100%', height: '100%', objectFit: 'cover', ...style }}
        loading="lazy"
      />
    );
  }
  return <ArchVisual theme={project?.theme || 'modern-townhouse'} className={className} style={style} />;
}
