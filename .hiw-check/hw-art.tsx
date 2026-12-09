// Premium soft-3D workflow illustrations (one per step). Same 240×220 canvas, platform, orbit ring and float animation as
// before; each step has its own palette (ivory/silver/champagne · white/lavender/blue · ivory/sage/champagne ·
// champagne/emerald/ivory). Colours are fixed so the objects keep their identity in both themes; only shadows and rim
// light adapt via CSS variables.
const HIW_ART_EDGES: Record<number, { light: string; mid: string; deep: string; glow: string }> = {
  1: { light: '#F1DFB8', mid: '#D9BC85', deep: '#B8955E', glow: '#E7C98F' }, // champagne gold
  2: { light: '#E3E9F3', mid: '#B9C6DA', deep: '#8E9FBA', glow: '#B8C7E6' }, // silver-blue
  3: { light: '#DCE7D6', mid: '#AFC5A7', deep: '#839F7B', glow: '#A9C6A0' }, // sage
  4: { light: '#D4E5D9', mid: '#9DBFA8', deep: '#6F967D', glow: '#6DB38A' }, // emerald / sage
};

const WorkflowIsometricArt = ({ stage }: { stage: number }) => {
  const id = `hiw-iso-${stage}`;
  const edge = HIW_ART_EDGES[stage];
  const ring = 'rotate(-7 120 111)';
  return (
    <svg className={`hiw-flow-art hiw-flow-art--${stage}`} viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        {/* platform */}
        <linearGradient id={`${id}-top`} x1="60" y1="124" x2="170" y2="192" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" /><stop offset=".55" stopColor="#FBF8F1" /><stop offset="1" stopColor="#EEE8DC" /></linearGradient>
        <linearGradient id={`${id}-inset`} x1="80" y1="132" x2="150" y2="184" gradientUnits="userSpaceOnUse"><stop stopColor="#F6F2EA" /><stop offset="1" stopColor="#FFFFFF" /></linearGradient>
        <linearGradient id={`${id}-side-a`} x1="30" y1="160" x2="120" y2="205" gradientUnits="userSpaceOnUse"><stop stopColor={edge.light} /><stop offset=".6" stopColor={edge.mid} /><stop offset="1" stopColor={edge.deep} /></linearGradient>
        <linearGradient id={`${id}-side-b`} x1="120" y1="200" x2="210" y2="160" gradientUnits="userSpaceOnUse"><stop stopColor={edge.deep} /><stop offset=".45" stopColor={edge.mid} /><stop offset="1" stopColor={edge.light} /></linearGradient>
        {/* orbit + beads */}
        <linearGradient id={`${id}-orbit`} x1="24" y1="90" x2="216" y2="130" gradientUnits="userSpaceOnUse"><stop stopColor="var(--hiw-orbit-a)" /><stop offset=".5" stopColor="var(--hiw-orbit-b)" /><stop offset="1" stopColor="var(--hiw-orbit-a)" /></linearGradient>
        <radialGradient id={`${id}-bead`} cx=".35" cy=".3" r=".75"><stop stopColor="#FFFBEF" /><stop offset=".45" stopColor="#EBD3A2" /><stop offset="1" stopColor="#B38B52" /></radialGradient>
        <clipPath id={`${id}-front`}><rect x="-20" y="111" width="280" height="80" transform={ring} /></clipPath>
        {/* materials */}
        <linearGradient id={`${id}-ivory`} x1="80" y1="52" x2="150" y2="132" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" /><stop offset=".6" stopColor="#FBF8F2" /><stop offset="1" stopColor="#ECE6DA" /></linearGradient>
        <linearGradient id={`${id}-silver`} x1="90" y1="64" x2="140" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#EEF0F4" /><stop offset="1" stopColor="#BCC2CE" /></linearGradient>
        <linearGradient id={`${id}-silver-low`} x1="90" y1="90" x2="150" y2="122" gradientUnits="userSpaceOnUse"><stop stopColor="#F4F5F8" /><stop offset="1" stopColor="#D8DCE4" /></linearGradient>
        <linearGradient id={`${id}-champ`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FAEBC6" /><stop offset=".5" stopColor="#DFBF83" /><stop offset="1" stopColor="#B68E56" /></linearGradient>
        <linearGradient id={`${id}-lav`} x1="124" y1="82" x2="166" y2="122" gradientUnits="userSpaceOnUse"><stop stopColor="#F3EEFC" /><stop offset=".55" stopColor="#D9CCF4" /><stop offset="1" stopColor="#B7A2E4" /></linearGradient>
        <linearGradient id={`${id}-violet`} x1="134" y1="92" x2="156" y2="112" gradientUnits="userSpaceOnUse"><stop stopColor="#8B6AD6" /><stop offset="1" stopColor="#5B3FA6" /></linearGradient>
        <linearGradient id={`${id}-sage`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#B9D1B1" /><stop offset="1" stopColor="#6F946A" /></linearGradient>
        <linearGradient id={`${id}-emerald`} x1="100" y1="58" x2="142" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#4FA578" /><stop offset=".55" stopColor="#2C7A53" /><stop offset="1" stopColor="#175538" /></linearGradient>
        <linearGradient id={`${id}-shield`} x1="78" y1="44" x2="164" y2="160" gradientUnits="userSpaceOnUse"><stop stopColor="#FBEFCF" /><stop offset=".45" stopColor="#E2C387" /><stop offset="1" stopColor="#B08750" /></linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFFFFF" stopOpacity=".75" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
        <radialGradient id={`${id}-glow`} cx=".5" cy=".5" r=".5"><stop stopColor={edge.glow} stopOpacity=".55" /><stop offset="1" stopColor={edge.glow} stopOpacity="0" /></radialGradient>
        <filter id={`${id}-shadow`} x="20" y="20" width="200" height="190" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="var(--hiw-shadow)" floodOpacity=".24" /><feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="var(--hiw-shadow)" floodOpacity=".16" /></filter>
        <filter id={`${id}-soft`} x="0" y="100" width="240" height="120" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id={`${id}-ao`} x="40" y="120" width="160" height="60" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>

      {/* ground shadow + platform */}
      <ellipse cx="120" cy="190" rx="86" ry="15" fill="var(--hiw-shadow)" opacity=".2" filter={`url(#${id}-soft)`} />
      <ellipse cx="120" cy="188" rx="74" ry="11" fill={edge.glow} opacity=".16" filter={`url(#${id}-soft)`} />
      <path d="m30 157 90 35v13l-90-35z" fill={`url(#${id}-side-a)`} />
      <path d="m120 192 90-35v13l-90 35z" fill={`url(#${id}-side-b)`} />
      <path d="m30 157 90 35 90-35" stroke="#FFFFFF" strokeOpacity=".85" strokeWidth="1.1" />
      <path d="m30 170 90 35 90-35" stroke={edge.deep} strokeOpacity=".5" strokeWidth=".8" />
      <path d="m30 157 90-35 90 35-90 35z" fill={`url(#${id}-top)`} stroke={edge.mid} strokeOpacity=".7" strokeWidth=".9" />
      <path d="m46 157 74-28.8 74 28.8-74 28.8z" fill={`url(#${id}-inset)`} stroke="#FFFFFF" strokeWidth="1" />
      <path d="m46 157 74-28.8 74 28.8" stroke={edge.mid} strokeOpacity=".32" strokeWidth=".7" />
      <path d="m32 157 88-34" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="120" cy="153" rx="40" ry="9" fill="var(--hiw-shadow)" opacity=".2" filter={`url(#${id}-ao)`} />
      {stage === 4 && <ellipse cx="120" cy="150" rx="56" ry="16" fill={`url(#${id}-glow)`} />}

      {/* orbit — back half (behind the object) */}
      <ellipse cx="120" cy="111" rx="96" ry="35" stroke={`url(#${id}-orbit)`} strokeOpacity="var(--hiw-orbit-back)" strokeWidth="1.15" transform={ring} />

      {stage === 1 && (
        <g className="hiw-flow-object" filter={`url(#${id}-shadow)`}>
          {/* thickness */}
          <path d="M86 70c0-5 4-9 9-9h62c5 0 9 4 9 9v48c0 5-4 9-9 9H95c-5 0-9-4-9-9V70Z" fill="#C9CED8" />
          {/* body */}
          <path d="M80 66c0-5 4-9 9-9h62c5 0 9 4 9 9v48c0 5-4 9-9 9H89c-5 0-9-4-9-9V66Z" fill={`url(#${id}-ivory)`} stroke="#E3DCCB" strokeWidth=".8" />
          {/* lower folds */}
          <path d="M81.5 119.5 113 93.5c4-3.3 10-3.3 14 0l31.5 26" fill={`url(#${id}-silver-low)`} stroke="#CDD2DC" strokeWidth=".8" strokeLinejoin="round" />
          {/* top flap */}
          <path d="M82 62.5 115.2 91c2.8 2.4 6.8 2.4 9.6 0L158 62.5c-1.4-3.4-4.6-5.5-8.4-5.5H90.4c-3.8 0-7 2.1-8.4 5.5Z" fill={`url(#${id}-silver)`} />
          <path d="M82 62.5 115.2 91c2.8 2.4 6.8 2.4 9.6 0L158 62.5" stroke="#C9A467" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M88 59.5h62" stroke="#FFFFFF" strokeOpacity=".9" strokeWidth="1.2" strokeLinecap="round" />
          {/* notification badge */}
          <circle cx="157" cy="58" r="12.5" fill="#B68E56" opacity=".35" transform="translate(1.5 2)" />
          <circle cx="157" cy="58" r="12" fill={`url(#${id}-champ)`} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M151.5 58h11m-5.5-5.5v11" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="153" cy="52.5" rx="4.5" ry="2.2" fill="#FFFFFF" opacity=".55" />
        </g>
      )}

      {stage === 2 && (
        <g className="hiw-flow-object" filter={`url(#${id}-shadow)`}>
          {/* back page */}
          <g transform="rotate(-7 98 92)">
            <rect x="72" y="60" width="52" height="64" rx="6" fill="#C7CEDB" transform="translate(3 3)" />
            <rect x="72" y="60" width="52" height="64" rx="6" fill={`url(#${id}-silver-low)`} stroke="#D3D9E3" strokeWidth=".8" />
          </g>
          {/* front page */}
          <rect x="88" y="54" width="56" height="70" rx="6.5" fill="#CBD2DE" transform="translate(3.5 3.5)" />
          <rect x="88" y="54" width="56" height="70" rx="6.5" fill={`url(#${id}-ivory)`} stroke="#DCE1EA" strokeWidth=".8" />
          <path d="M97 66h30m-30 9h38m-38 9h26m-26 9h33m-33 9h20" stroke="#C6D3E8" strokeWidth="3" strokeLinecap="round" />
          <path d="M97 66h18" stroke="#A9BCDD" strokeWidth="3" strokeLinecap="round" />
          <path d="M91 56.5h50" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          {/* AI tile */}
          <rect x="125" y="86" width="42" height="38" rx="10" fill="#A28CD6" transform="translate(2.5 3.5)" />
          <rect x="125" y="86" width="42" height="38" rx="10" fill={`url(#${id}-lav)`} stroke="#B7A3E5" strokeWidth="1" />
          <rect x="127" y="88" width="38" height="14" rx="7" fill={`url(#${id}-gloss)`} opacity=".7" />
          <text x="146" y="111.5" textAnchor="middle" fontFamily="'Plus Jakarta Sans', Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="-.5" fill={`url(#${id}-violet)`}>AI</text>
          {/* sparkles */}
          <path d="m168 58 2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2 6.3-2.2 2.2-6.3Z" fill="#C9D7EE" stroke="#FFFFFF" strokeWidth=".8" />
          <path d="m178 78 1.3 3.7 3.7 1.3-3.7 1.3-1.3 3.7-1.3-3.7-3.7-1.3 3.7-1.3 1.3-3.7Z" fill="#B7C3D6" />
          <path d="m172 104 1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1 1.1-3Z" fill="#C8B9EC" />
        </g>
      )}

      {stage === 3 && (
        <g className="hiw-flow-object" filter={`url(#${id}-shadow)`}>
          {/* checklist card */}
          <rect x="76" y="54" width="64" height="72" rx="8" fill="#D8D2C4" transform="translate(4 4)" />
          <rect x="76" y="54" width="64" height="72" rx="8" fill={`url(#${id}-ivory)`} stroke="#E2DBCB" strokeWidth=".8" />
          <path d="M80 56.5h56" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          {[66, 85, 104].map((y) => (
            <g key={y}>
              <rect x="85" y={y} width="13" height="13" rx="3.4" fill="#5F8459" opacity=".35" transform="translate(.8 1.2)" />
              <rect x="85" y={y} width="13" height="13" rx="3.4" fill={`url(#${id}-sage)`} />
              <path d={`m88.3 ${y + 6.8} 2.4 2.4 4.6-5`} stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M104 ${y + 4.5}h26m-26 5.5h17`} stroke="#D3D5D9" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          ))}
          {/* calendar */}
          <rect x="124" y="82" width="44" height="42" rx="8" fill="#B89660" opacity=".45" transform="translate(3 3.5)" />
          <rect x="124" y="82" width="44" height="42" rx="8" fill={`url(#${id}-ivory)`} stroke="#E0D4BC" strokeWidth=".8" />
          <path d="M124 90c0-4.4 3.6-8 8-8h28c4.4 0 8 3.6 8 8v6h-44v-6Z" fill={`url(#${id}-champ)`} />
          <path d="M128 84.5h36" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="1.1" strokeLinecap="round" />
          <rect x="133" y="77" width="4.4" height="10" rx="2.2" fill="#B08750" /><rect x="154.6" y="77" width="4.4" height="10" rx="2.2" fill="#B08750" />
          {[[134, 103], [146, 103], [158, 103], [134, 114], [146, 114]].map(([cx, cy]) => <rect key={`${cx}-${cy}`} x={cx - 3} y={cy - 3} width="6" height="6" rx="1.6" fill="#D7CDBB" />)}
          <rect x="155" y="111" width="6" height="6" rx="1.6" fill="#D2AC6A" />
        </g>
      )}

      {stage === 4 && (
        <g className="hiw-flow-object" filter={`url(#${id}-shadow)`}>
          {/* green ambient */}
          <ellipse cx="120" cy="100" rx="44" ry="48" fill={`url(#${id}-glow)`} opacity=".7" />
          {/* shield: champagne rim */}
          <path d="m120 42 45 16.5v34.5c0 30-18 50.5-45 68-27-17.5-45-38-45-68V58.5L120 42Z" fill="#9E7845" transform="translate(2.5 3)" />
          <path d="m120 42 45 16.5v34.5c0 30-18 50.5-45 68-27-17.5-45-38-45-68V58.5L120 42Z" fill={`url(#${id}-shield)`} stroke="#F6E6C2" strokeWidth="1" />
          {/* emerald interior */}
          <path d="m120 53.5 34.5 12.6v27.5c0 23.4-13.6 39.6-34.5 53.6-20.9-14-34.5-30.2-34.5-53.6V66.1L120 53.5Z" fill={`url(#${id}-emerald)`} stroke="#1D5E3E" strokeOpacity=".55" strokeWidth="1" />
          <path d="m120 53.5 34.5 12.6v14c-11-6-24-8.5-34.5-8.5S96.5 74 85.5 80.1v-14L120 53.5Z" fill="#FFFFFF" opacity=".14" />
          {/* check */}
          <path d="m104 98.5 11 11 22-25" stroke="#123F29" strokeOpacity=".45" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)" />
          <path d="m104 98.5 11 11 22-25" stroke="#FBF7EC" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* accent dashes */}
          <path d="m167 44 3-6m3.5 12 6-3m-4 11.5 6.5.5" stroke="#5FA47D" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}

      {/* orbit — front half (passes in front of the object) */}
      <ellipse cx="120" cy="111" rx="96" ry="35" stroke={`url(#${id}-orbit)`} strokeOpacity="var(--hiw-orbit-front)" strokeWidth="1.3" transform={ring} clipPath={`url(#${id}-front)`} />
      <circle cx="24" cy="100" r="4.4" fill={`url(#${id}-bead)`} />
      <circle cx="22.8" cy="98.6" r="1.2" fill="#FFFFFF" opacity=".85" />
      <circle cx="216" cy="122" r="4.4" fill={`url(#${id}-bead)`} />
      <circle cx="214.8" cy="120.6" r="1.2" fill="#FFFFFF" opacity=".85" />
    </svg>
  );
};
