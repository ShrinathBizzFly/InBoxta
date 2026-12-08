// Re-themes App.tsx to the black / cream / signature-yellow palette.
// Every replacement states how many matches it expects; any mismatch aborts without writing.
const fs = require('fs');
const file = process.argv[2];
let src = fs.readFileSync(file, 'utf8');
const eol = src.includes('\r\n') ? '\r\n' : '\n';
src = src.replace(/\r\n/g, '\n');

const rep = (from, to, expected = 1) => {
  const n = src.split(from).length - 1;
  if (n !== expected) throw new Error(`Expected ${expected} match(es), found ${n}:\n${from.slice(0, 160)}`);
  src = src.split(from).join(to);
};

// ---------------------------------------------------------------- fonts + tokens
rep(
  `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');`,
  `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');`
);

rep(
  `    :root, [data-theme="light"] {
      --bg-canvas: #FFFFFF;
      --surface-primary: #FFFFFF;
      --surface-secondary: #F4F8F7;
      --accent-primary: #0D8577;
      --accent-primary-hover: #0B6F63;
      --accent-secondary: #14B8A6;
      --accent-soft: #8FD8CC;
      --text-primary: #14201F;
      --text-secondary: #5B6B69;
      --border-subtle: #E2EAE8;
      --shadow-sm: 0 2px 8px -2px rgba(20, 32, 31, 0.06), 0 1px 3px -1px rgba(20, 32, 31, 0.04);
      --shadow-md: 0 12px 28px -6px rgba(20, 32, 31, 0.1), 0 4px 12px -2px rgba(20, 32, 31, 0.05);
      --shadow-lg: 0 24px 48px -12px rgba(20, 32, 31, 0.14), 0 8px 20px -4px rgba(13, 133, 119, 0.1);
      --nav-bg: rgba(24, 24, 26, 0.9);
      --accent-tint: rgba(13, 133, 119, 0.08);
      --accent-tint-strong: rgba(13, 133, 119, 0.14);
      --grid-line: rgba(20, 32, 31, 0.04);
    }

    [data-theme="dark"] {
      --bg-canvas: #18181A;
      --surface-primary: #202123;
      --surface-secondary: #26282A;
      --accent-primary: #0F9F8F;
      --accent-primary-hover: #14B8A6;
      --accent-secondary: #2DD4BF;
      --accent-soft: #3BBFAE;
      --text-primary: #F3F5F4;
      --text-secondary: #A3ADAB;
      --border-subtle: #33363A;
      --shadow-sm: 0 2px 8px -2px rgba(0, 0, 0, 0.25), 0 1px 3px -1px rgba(0, 0, 0, 0.2);
      --shadow-md: 0 14px 32px -6px rgba(0, 0, 0, 0.35), 0 4px 12px -2px rgba(0, 0, 0, 0.25);
      --shadow-lg: 0 28px 56px -12px rgba(0, 0, 0, 0.5), 0 8px 24px -4px rgba(45, 212, 191, 0.1);
      --nav-bg: rgba(24, 24, 26, 0.9);
      --accent-tint: rgba(45, 212, 191, 0.12);
      --accent-tint-strong: rgba(45, 212, 191, 0.2);
      --grid-line: rgba(232, 234, 243, 0.035);
    }`,
  `    /* Ink black, warm cream and one signature yellow.
       --accent-fill is the yellow used for surfaces (buttons, badges, highlights) and always carries
       --on-accent (ink) text; --accent-primary is the accent for text and icons, which on cream is a
       deep gold so it stays readable, and on black is the yellow itself. */
    :root, [data-theme="light"] {
      --bg-canvas: #FAF8F2;
      --surface-primary: #FFFFFF;
      --surface-secondary: #F5F1E6;
      --accent-primary: #8A6500;
      --accent-primary-hover: #6B4E00;
      --accent-secondary: #F5B800;
      --accent-soft: #EFCB4F;
      --accent-fill: #FFD21F;
      --accent-fill-hover: #F5C400;
      --on-accent: #0A0A0A;
      --text-primary: #0B0B0A;
      --text-secondary: #5C584E;
      --border-subtle: #EAE4D3;
      --shadow-sm: 0 2px 8px -2px rgba(28, 24, 12, 0.06), 0 1px 3px -1px rgba(28, 24, 12, 0.04);
      --shadow-md: 0 12px 28px -6px rgba(28, 24, 12, 0.1), 0 4px 12px -2px rgba(28, 24, 12, 0.05);
      --shadow-lg: 0 24px 48px -12px rgba(28, 24, 12, 0.14), 0 8px 20px -4px rgba(245, 184, 0, 0.12);
      --nav-bg: rgba(10, 10, 10, 0.86);
      --accent-tint: rgba(255, 210, 31, 0.14);
      --accent-tint-strong: rgba(255, 200, 0, 0.24);
      --accent-glow: rgba(255, 200, 0, 0.42);
      --grid-line: rgba(28, 24, 12, 0.045);
    }

    [data-theme="dark"] {
      --bg-canvas: #0A0A0A;
      --surface-primary: #141414;
      --surface-secondary: #1C1C1B;
      --accent-primary: #FFD21F;
      --accent-primary-hover: #FFE066;
      --accent-secondary: #FFE680;
      --accent-soft: #C9A227;
      --accent-fill: #FFD21F;
      --accent-fill-hover: #FFDF4D;
      --on-accent: #0A0A0A;
      --text-primary: #F7F5EE;
      --text-secondary: #A9A496;
      --border-subtle: #2B2A26;
      --shadow-sm: 0 2px 8px -2px rgba(0, 0, 0, 0.3), 0 1px 3px -1px rgba(0, 0, 0, 0.25);
      --shadow-md: 0 14px 32px -6px rgba(0, 0, 0, 0.45), 0 4px 12px -2px rgba(0, 0, 0, 0.3);
      --shadow-lg: 0 28px 56px -12px rgba(0, 0, 0, 0.6), 0 8px 24px -4px rgba(255, 210, 31, 0.08);
      --nav-bg: rgba(10, 10, 10, 0.86);
      --accent-tint: rgba(255, 210, 31, 0.1);
      --accent-tint-strong: rgba(255, 210, 31, 0.18);
      --accent-glow: rgba(255, 210, 31, 0.5);
      --grid-line: rgba(255, 248, 220, 0.04);
    }`
);

// Typography: editorial serif for section headlines, geometric sans for UI headings, Inter for body.
rep(
  `    .font-display {
      font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
      letter-spacing: -0.025em;
    }`,
  `    .font-display {
      font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
      letter-spacing: -0.025em;
    }

    /* Headlines (h1/h2) use a high-contrast serif, like an editorial SaaS brand. */
    h1.font-display,
    h2.font-display {
      font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
      font-weight: 600;
      letter-spacing: -0.015em;
      font-feature-settings: 'lnum' 1, 'kern' 1;
    }
    h1.font-display { font-weight: 700; letter-spacing: -0.02em; }

    ::selection { background-color: var(--accent-fill); color: var(--on-accent); }

    /* Signature highlight: a yellow marker sweeps behind a key word as it scrolls into view. */
    .hl-mark {
      color: var(--on-accent);
      background-image: linear-gradient(var(--accent-fill), var(--accent-fill));
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: 0 0;
      border-radius: 0.18em;
      padding: 0 0.16em;
      margin: 0 -0.04em;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }
    @supports (animation-timeline: view()) {
      .hl-mark {
        animation: hl-sweep linear both;
        animation-timeline: view();
        animation-range: entry 60% cover 42%;
      }
    }
    @keyframes hl-sweep {
      0% { background-size: 0% 100%; color: var(--text-primary); }
      55% { color: var(--text-primary); }
      100% { background-size: 100% 100%; color: var(--on-accent); }
    }

    /* Hero headline: a slow gold sheen travels across the accent line. */
    .hero-gold {
      background-image: linear-gradient(100deg, var(--accent-fill) 0%, var(--accent-fill) 38%, #FFF3B0 50%, var(--accent-fill) 62%, var(--accent-fill) 100%);
      background-size: 250% 100%;
      background-position: 100% 0;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: hero-gold 6s ease-in-out 1s infinite;
    }
    @keyframes hero-gold {
      0% { background-position: 100% 0; }
      45%, 100% { background-position: 0% 0; }
    }

    /* Primary yellow buttons: soft glow, light sheen on hover. */
    .btn-accent {
      position: relative;
      overflow: hidden;
      isolation: isolate;
      background-color: var(--accent-fill);
      color: var(--on-accent);
      box-shadow: 0 10px 24px -12px var(--accent-glow);
      transition: transform 0.2s ease, box-shadow 0.25s ease, background-color 0.2s ease;
    }
    .btn-accent::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.55) 50%, transparent 70%);
      transform: translateX(-120%);
    }
    .btn-accent:hover {
      background-color: var(--accent-fill-hover);
      box-shadow: 0 16px 32px -12px var(--accent-glow);
    }
    .btn-accent:hover::after { transition: transform 0.7s ease; transform: translateX(120%); }

    /* The hero's primary CTA breathes a yellow ring every few seconds. */
    .btn-pulse { animation: btn-pulse 3.2s ease-out 1.5s infinite; }
    @keyframes btn-pulse {
      0% { box-shadow: 0 10px 24px -12px var(--accent-glow), 0 0 0 0 rgba(255, 210, 31, 0.55); }
      45%, 100% { box-shadow: 0 10px 24px -12px var(--accent-glow), 0 0 0 14px rgba(255, 210, 31, 0); }
    }

    /* Concentric rings in the hero corner, echoing the brand's circular motif. */
    .hero-rings {
      position: absolute;
      top: -9rem;
      right: -9rem;
      width: 26rem;
      height: 26rem;
      border-radius: 9999px;
      pointer-events: none;
      background:
        radial-gradient(circle, transparent 0 34%, rgba(255, 210, 31, 0.9) 34% 40%, transparent 40% 52%, rgba(255, 210, 31, 0.55) 52% 56%, transparent 56% 68%, rgba(255, 210, 31, 0.28) 68% 70%, transparent 70%);
      opacity: 0.55;
      animation: rings-breathe 9s ease-in-out infinite;
    }
    .hero-rings::after {
      content: '';
      position: absolute;
      inset: -6%;
      border-radius: inherit;
      border: 1.5px dashed rgba(255, 210, 31, 0.35);
      animation: rings-spin 40s linear infinite;
    }
    @media (max-width: 767px) {
      .hero-rings { width: 15rem; height: 15rem; top: -6rem; right: -6rem; opacity: 0.4; }
    }
    @keyframes rings-breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes rings-spin { to { transform: rotate(360deg); } }`
);

// Feature icons become the brand's yellow chips with ink glyphs.
rep(
  `    .capability-icon {
      background-color: var(--accent-tint);
      color: var(--accent-primary);
      transition: background-color 0.24s ease, transform 0.24s ease;
    }`,
  `    .capability-icon {
      background-color: var(--accent-fill);
      color: var(--on-accent);
      transition: background-color 0.24s ease, transform 0.24s ease, box-shadow 0.24s ease;
    }`
);
rep(
  `    .capability-card:hover .capability-icon {
      background-color: var(--accent-tint-strong);
      transform: translateY(-2px);
    }`,
  `    .capability-card:hover .capability-icon {
      background-color: var(--accent-fill-hover);
      box-shadow: 0 8px 18px -8px var(--accent-glow);
      transform: translateY(-2px) rotate(-4deg);
    }`
);

// Problem section shadows
rep(`box-shadow: 0 20px 44px -20px rgba(13, 133, 119, 0.3), 0 6px 16px -8px rgba(37, 42, 58, 0.1);`,
    `box-shadow: 0 20px 44px -20px rgba(180, 140, 0, 0.3), 0 6px 16px -8px rgba(28, 24, 12, 0.1);`);
rep(`box-shadow: 0 30px 56px -22px rgba(13, 133, 119, 0.4), 0 12px 26px -14px rgba(37, 42, 58, 0.18);`,
    `box-shadow: 0 30px 56px -22px rgba(200, 150, 0, 0.42), 0 12px 26px -14px rgba(28, 24, 12, 0.18);`);
rep(`box-shadow: 0 30px 56px -20px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(45, 212, 191, 0.14);`,
    `box-shadow: 0 30px 56px -20px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 210, 31, 0.22);`);
rep(`box-shadow: 0 18px 36px -16px rgba(13, 133, 119, 0.36), 0 4px 12px -6px rgba(37, 42, 58, 0.12);`,
    `box-shadow: 0 18px 36px -16px rgba(200, 150, 0, 0.38), 0 4px 12px -6px rgba(28, 24, 12, 0.12);`);

// Problem heading's "stay on top" becomes the yellow marker; it sweeps in with the existing reveal.
rep(
  `    .pj-sheen {
      background-image: linear-gradient(100deg, var(--accent-primary) 0 40%, var(--accent-secondary) 50%, var(--accent-primary) 60% 100%);
      background-size: 260% 100%;
      background-position: 0% 0;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }`,
  `    .pj-sheen {
      color: var(--on-accent);
      background-image: linear-gradient(var(--accent-fill), var(--accent-fill));
      background-repeat: no-repeat;
      background-size: 100% 100%;
      border-radius: 0.18em;
      padding: 0 0.16em;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }`
);
rep(`    @keyframes pj-sheen { from { background-position: 100% 0; } }`,
    `    @keyframes pj-sheen { from { background-size: 0% 100%; color: var(--text-primary); } 50% { color: var(--text-primary); } }`);

// ---------------------------------------------------------------- final CTA
rep(`      background: linear-gradient(100deg, #FBFDFD 0%, #F5FAF9 38%, #E1F3EF 58%, #C4E8E1 78%, #A9DDD4 100%);`,
    `      background: linear-gradient(100deg, #FFFDF6 0%, #FBF6E4 38%, #F9ECB8 58%, #F8DE7C 78%, #F6CF45 100%);`);
rep(`      background: radial-gradient(ellipse 85% 48% at 50% 30%, rgba(251, 253, 253, 0.9) 0%, rgba(251, 253, 253, 0.55) 55%, transparent 85%);`,
    `      background: radial-gradient(ellipse 85% 48% at 50% 30%, rgba(255, 253, 246, 0.9) 0%, rgba(255, 253, 246, 0.55) 55%, transparent 85%);`);
rep(`      background: radial-gradient(circle at 70% 70%, rgba(13, 133, 119, 0.09), rgba(13, 133, 119, 0.03) 70%);`,
    `      background: radial-gradient(circle at 70% 70%, rgba(255, 200, 0, 0.22), rgba(255, 200, 0, 0.05) 70%);
      animation: rings-breathe 9s ease-in-out infinite;`);
rep(`      border: 1.5px solid rgba(13, 133, 119, 0.26);`,
    `      border: 1.5px solid rgba(220, 170, 0, 0.5);`);
rep(`      --cta-ink: #14201F;
      --cta-body: #2C3B39;
      --cta-chip: #0B6F63;`,
    `      --cta-ink: #0B0B0A;
      --cta-body: #3A372F;
      --cta-chip: #0A0A0A;`);
rep(`    .cta-chip { background-color: rgba(13, 133, 119, 0.13); color: var(--cta-chip); }`,
    `    .cta-chip { background-color: var(--accent-fill); color: var(--cta-chip); box-shadow: 0 8px 20px -10px var(--accent-glow); }`);
rep(`      background-image: linear-gradient(180deg, #0F9384 0%, #0B7468 100%);
      box-shadow: 0 16px 32px -12px rgba(11, 116, 104, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.18);`,
    `      background-color: #0A0A0A;
      color: #FFD21F;
      box-shadow: 0 16px 32px -12px rgba(10, 10, 10, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);`);
rep(`    .cta-button:hover { transform: translateY(-1px); filter: brightness(1.05); box-shadow: 0 20px 38px -12px rgba(11, 116, 104, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.18); }`,
    `    .cta-button:hover { transform: translateY(-2px); box-shadow: 0 22px 40px -12px rgba(10, 10, 10, 0.6), 0 0 0 4px rgba(255, 210, 31, 0.45); }
    .cta-button svg { transition: transform 0.25s ease; }
    .cta-button:hover svg { transform: translateX(4px); }`);
rep(`    .cta-footer-glass { position: relative; background-color: rgba(255, 255, 255, 0.7) !important; }`,
    `    .cta-footer-glass { position: relative; background-color: rgba(255, 253, 246, 0.72) !important; }`);
rep(`    [data-theme="dark"] .cta-section { --cta-ink: var(--text-primary); --cta-body: #C2CBC9; --cta-chip: #5EEAD4; }
    [data-theme="dark"] .cta-base { background: linear-gradient(100deg, #18181A 0%, #191B1C 40%, #132826 62%, #0F2F2C 82%, #0F3531 100%); }`,
    `    [data-theme="dark"] .cta-section { --cta-ink: var(--text-primary); --cta-body: #CFC9B8; --cta-chip: #0A0A0A; }
    [data-theme="dark"] .cta-base { background: linear-gradient(100deg, #0A0A0A 0%, #0D0C0A 40%, #17140A 62%, #231C07 82%, #2E2406 100%); }
    [data-theme="dark"] .cta-button { background-color: var(--accent-fill); color: var(--on-accent); box-shadow: 0 16px 32px -12px var(--accent-glow); }
    [data-theme="dark"] .cta-button:hover { box-shadow: 0 22px 40px -12px var(--accent-glow), 0 0 0 4px rgba(255, 210, 31, 0.25); }`);
rep(`rgba(24, 24, 26, 0.88) 0%, rgba(24, 24, 26, 0.5) 55%`, `rgba(10, 10, 10, 0.88) 0%, rgba(10, 10, 10, 0.5) 55%`);
rep(`    [data-theme="dark"] .cta-ring { background: radial-gradient(circle at 70% 70%, rgba(45, 212, 191, 0.08), rgba(45, 212, 191, 0.02) 70%); }
    [data-theme="dark"] .cta-ring::after { border-color: rgba(45, 212, 191, 0.22); }
    [data-theme="dark"] .cta-chip { background-color: rgba(45, 212, 191, 0.14); }
    [data-theme="dark"] .cta-footer-glass { background-color: rgba(27, 34, 50, 0.78) !important; }`,
    `    [data-theme="dark"] .cta-ring { background: radial-gradient(circle at 70% 70%, rgba(255, 210, 31, 0.1), rgba(255, 210, 31, 0.02) 70%); }
    [data-theme="dark"] .cta-ring::after { border-color: rgba(255, 210, 31, 0.3); }
    [data-theme="dark"] .cta-footer-glass { background-color: rgba(14, 13, 10, 0.8) !important; }`);
rep(`rgba(251, 253, 253, 0.92) 0%, rgba(251, 253, 253, 0.5) 60%`, `rgba(255, 253, 246, 0.92) 0%, rgba(255, 253, 246, 0.5) 60%`);
rep(`rgba(24, 24, 26, 0.9) 0%, rgba(24, 24, 26, 0.45) 60%`, `rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.45) 60%`);
rep(`rgba(251, 253, 253, 0.88) 0%, rgba(251, 253, 253, 0.35) 60%`, `rgba(255, 253, 246, 0.88) 0%, rgba(255, 253, 246, 0.35) 60%`);
rep(`rgba(24, 24, 26, 0.9) 0%, rgba(24, 24, 26, 0.4) 60%`, `rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.4) 60%`);

// ---------------------------------------------------------------- How It Works step hues
rep(
  `    .hiw-t1, .hiw-t2, .hiw-t3, .hiw-t4 { --hc-lav: #0D8577; }
    .hiw-t1 { --hc: #56B8F5; --hc-ink: #1B72AD; --hc-tint: rgba(86, 184, 245, 0.16); }
    .hiw-t2 {
      --hc: #3CC4DD; --hc-ink: #0E7F93; --hc-tint: rgba(60, 196, 221, 0.16);
      --hc2: #56B8F5; --hc2-ink: #1B72AD; --hc2-tint: rgba(86, 184, 245, 0.16);
    }
    .hiw-t3 {
      --hc: #35C6B0; --hc-ink: #1A8574; --hc-tint: rgba(53, 198, 176, 0.16);
      --hc2: #F4B45F; --hc2-ink: #A9600B; --hc2-tint: rgba(244, 180, 95, 0.2);
    }
    .hiw-t4 { --hc: #55BD83; --hc-ink: #2B7F50; --hc-solid: #2E8A57; --hc-tint: rgba(85, 189, 131, 0.16); }

    [data-theme="dark"] .hiw-t1 { --hc-lav: #2DD4BF; --hc-ink: #8FCFF8; --hc-tint: rgba(86, 184, 245, 0.2); }
    [data-theme="dark"] .hiw-t2 { --hc-lav: #2DD4BF; --hc-ink: #7FDCEB; --hc-tint: rgba(60, 196, 221, 0.2); --hc2-ink: #8FCFF8; --hc2-tint: rgba(86, 184, 245, 0.2); }
    [data-theme="dark"] .hiw-t3 { --hc-lav: #2DD4BF; --hc-ink: #7EDCCD; --hc-tint: rgba(53, 198, 176, 0.2); --hc2-ink: #F8CD92; --hc2-tint: rgba(244, 180, 95, 0.2); }
    [data-theme="dark"] .hiw-t4 { --hc-lav: #2DD4BF; --hc-ink: #93D9B1; --hc-tint: rgba(85, 189, 131, 0.2); }

    .hiw-card-icon {
      background-image: linear-gradient(135deg, var(--hc-lav), var(--hc));
      color: #FFFFFF;
    }`,
  `    .hiw-t1, .hiw-t2, .hiw-t3, .hiw-t4 { --hc-lav: #FFD21F; }
    .hiw-t1 { --hc: #FFC21A; --hc-ink: #8A6500; --hc-tint: rgba(255, 200, 0, 0.18); }
    .hiw-t2 {
      --hc: #FFB81C; --hc-ink: #855A00; --hc-tint: rgba(255, 184, 28, 0.18);
      --hc2: #1F1F1C; --hc2-ink: #3A372F; --hc2-tint: rgba(31, 31, 28, 0.08);
    }
    .hiw-t3 {
      --hc: #FFC933; --hc-ink: #8A6500; --hc-tint: rgba(255, 201, 51, 0.2);
      --hc2: #F59E0B; --hc2-ink: #92400E; --hc2-tint: rgba(245, 158, 11, 0.16);
    }
    .hiw-t4 { --hc: #FFC21A; --hc-ink: #8A6500; --hc-solid: #1F8A4C; --hc-tint: rgba(255, 200, 0, 0.18); }

    [data-theme="dark"] .hiw-t1 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 210, 31, 0.16); }
    [data-theme="dark"] .hiw-t2 { --hc-ink: #FFD66B; --hc-tint: rgba(255, 184, 28, 0.16); --hc2: #E9E4D4; --hc2-ink: #D6D0BE; --hc2-tint: rgba(233, 228, 212, 0.12); }
    [data-theme="dark"] .hiw-t3 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 201, 51, 0.16); --hc2-ink: #FCD34D; --hc2-tint: rgba(245, 158, 11, 0.2); }
    [data-theme="dark"] .hiw-t4 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 210, 31, 0.16); }

    .hiw-card-icon {
      background-image: linear-gradient(135deg, var(--hc-lav), var(--hc));
      color: var(--on-accent);
    }`
);
rep(`    .hiw-approve {
      background-color: var(--hc-lav);
      color: #FFFFFF;`,
    `    .hiw-approve {
      background-color: var(--hc-lav);
      color: var(--on-accent);`);
rep(`background-color: var(--accent-primary-hover); }`, `background-color: var(--accent-fill-hover); }`);
rep(`    .hiw-approve.is-approved { background-color: var(--hc-solid); cursor: default; }`,
    `    .hiw-approve.is-approved { background-color: var(--hc-solid); color: #FFFFFF; cursor: default; }`);

// Active step marker: a yellow dot with an ink core.
rep(`    .hiw-step.is-active .hiw-dot {
      background-color: var(--accent-primary);
      border-color: var(--accent-primary);`,
    `    .hiw-step.is-active .hiw-dot {
      background-color: var(--accent-fill);
      border-color: var(--on-accent);`);
rep(`    .hiw-step.is-active .hiw-step-num {
      color: var(--accent-primary);
      background-color: var(--accent-tint-strong);
    }`,
    `    .hiw-step.is-active .hiw-step-num {
      color: var(--on-accent);
      background-color: var(--accent-fill);
    }`);

// ---------------------------------------------------------------- hero + footer backgrounds
rep(`    /* Charcoal + deep teal theme: charcoal hero with a teal glow rising from the bottom, charcoal footer. */
    .tb-hero.subtle-grid-bg {
      background-color: #18181A;
      background-image:
        radial-gradient(ellipse 75% 60% at 50% 100%, rgba(15, 159, 143, 0.34), rgba(15, 42, 42, 0.5) 45%, transparent 75%),`,
    `    /* Ink black hero with a warm yellow glow rising from the bottom; ink black footer. */
    .tb-hero { overflow: hidden; }
    .tb-hero.subtle-grid-bg {
      background-color: #0A0A0A;
      background-image:
        radial-gradient(ellipse 75% 60% at 50% 100%, rgba(255, 200, 0, 0.2), rgba(60, 46, 0, 0.35) 45%, transparent 75%),`);
rep(`      background-color: #18181A !important;
      background-image: linear-gradient(to top, #0F2A2A 0%, #18181A 70%);`,
    `      background-color: #0A0A0A !important;
      background-image: linear-gradient(to top, #1C1707 0%, #0A0A0A 70%);`);

// Reduced motion: stop the new ambient animations too.
rep(`      .capability-icon,
      .capability-chevron,
      .advanced-capabilities-panel {
        transition: none !important;
      }
    }`,
    `      .capability-icon,
      .capability-chevron,
      .advanced-capabilities-panel {
        transition: none !important;
      }
      .hl-mark,
      .hero-gold,
      .btn-pulse,
      .hero-rings,
      .hero-rings::after,
      .cta-ring {
        animation: none !important;
      }
      .btn-accent::after { display: none; }
    }`);

// ---------------------------------------------------------------- JSX: yellow fills carry ink text
const accentBtn = (cls) => cls.replace(' text-white', '');
for (const [from, n] of [
  [`className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-sm transition-all cursor-pointer hover:opacity-95 focus:outline-none focus-visible:ring-2"
            style={{
              backgroundColor: 'var(--accent-primary)',
            }}`, 1],
]) {
  rep(from, `className="btn-accent px-4 py-2 text-sm font-semibold rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2"`, n);
}
rep(`className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white text-center cursor-pointer focus:outline-none focus-visible:ring-2"
              style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="btn-accent w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-center cursor-pointer focus:outline-none focus-visible:ring-2"`);
rep(`className="flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base"
                style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="btn-accent btn-pulse flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base"`);
rep(`className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="btn-accent px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"`);
rep(`className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{ backgroundColor: 'var(--accent-fill)', color: 'var(--on-accent)' }}`);
rep(`className="mt-6 w-full py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="btn-accent mt-6 w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer"`);
rep(`className="mt-3 px-5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="btn-accent mt-3 px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"`);
rep(`className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-primary)' }}`,
    `className="btn-accent w-full py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer"`);
rep(`className="cta-button w-full sm:w-auto px-9 py-3.5 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold text-white flex`,
    `className="cta-button w-full sm:w-auto px-9 py-3.5 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold flex`);

// Product showcase: active nav, filters, approve, pricing
rep(`                        backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                        color: active ? '#FFFFFF' : 'var(--text-secondary)',`,
    `                        backgroundColor: active ? 'var(--accent-fill)' : 'transparent',
                        color: active ? 'var(--on-accent)' : 'var(--text-secondary)',`);
rep(`                            backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'var(--surface-primary)',
                            color: active ? '#FFFFFF' : 'var(--text-primary)',`,
    `                            backgroundColor: active ? 'rgba(10,10,10,0.12)' : 'var(--surface-primary)',
                            color: active ? 'var(--on-accent)' : 'var(--text-primary)',`);
rep(`priorityFilter === f ? 'var(--accent-primary)' : 'var(--surface-secondary)',`, `priorityFilter === f ? 'var(--accent-fill)' : 'var(--surface-secondary)',`);
rep(`priorityFilter === f ? 'var(--accent-primary)' : 'var(--border-subtle)',`, `priorityFilter === f ? 'var(--accent-fill)' : 'var(--border-subtle)',`);
rep(`color: priorityFilter === f ? '#FFFFFF' : 'var(--text-secondary)',`, `color: priorityFilter === f ? 'var(--on-accent)' : 'var(--text-secondary)',`);
rep(`className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer transition-all"
                          style={{
                            backgroundColor: approvedDraftIds.includes(selectedItem.id)
                              ? '#10B981'
                              : 'var(--accent-primary)',`,
    `className="px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
                          style={{
                            color: approvedDraftIds.includes(selectedItem.id) ? '#FFFFFF' : 'var(--on-accent)',
                            backgroundColor: approvedDraftIds.includes(selectedItem.id)
                              ? '#15803D'
                              : 'var(--accent-fill)',`);
rep(`                  backgroundColor: plan.highlighted ? 'var(--accent-primary)' : 'var(--surface-secondary)',
                  borderColor: plan.highlighted ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: plan.highlighted ? '#FFFFFF' : 'var(--text-primary)',`,
    `                  backgroundColor: plan.highlighted ? 'var(--accent-fill)' : 'var(--surface-secondary)',
                  borderColor: plan.highlighted ? 'var(--accent-fill)' : 'var(--border-subtle)',
                  color: plan.highlighted ? 'var(--on-accent)' : 'var(--text-primary)',`);

// How It Works scenes: yellow gradients carry ink
rep(`      backgroundImage: 'linear-gradient(135deg, var(--hc-lav), var(--hc))',
      color: '#FFFFFF',`, `      backgroundImage: 'linear-gradient(135deg, var(--hc-lav), var(--hc))',
      color: 'var(--on-accent)',`);
rep(`            backgroundImage: 'linear-gradient(135deg, var(--hc), var(--hc-lav))',
            color: '#FFFFFF',`, `            backgroundImage: 'linear-gradient(135deg, var(--hc), var(--hc-lav))',
            color: 'var(--on-accent)',`);
rep(`                backgroundColor: i === 1 ? 'var(--hc-lav)' : 'var(--hc)',
                color: '#FFFFFF',`, `                backgroundColor: i === 1 ? 'var(--hc-lav)' : 'var(--hc)',
                color: 'var(--on-accent)',`);
rep(`              backgroundImage: 'linear-gradient(90deg, var(--hc-lav), var(--hc))',
              color: '#FFFFFF',`, `              backgroundImage: 'linear-gradient(90deg, var(--hc-lav), var(--hc))',
              color: 'var(--on-accent)',`);
rep(`          backgroundImage: 'linear-gradient(135deg, var(--hc-lav), var(--accent-primary-hover))',
          color: '#FFFFFF',`, `          backgroundImage: 'linear-gradient(135deg, var(--hc-lav), var(--accent-fill-hover))',
          color: 'var(--on-accent)',`);

// Problem section avatar
rep(`          backgroundImage: 'linear-gradient(135deg, var(--accent-soft), var(--accent-primary))',
          color: 'var(--surface-primary)',`,
    `          backgroundImage: 'linear-gradient(135deg, var(--accent-fill), var(--accent-secondary))',
          color: 'var(--on-accent)',`);

// Hero: gold sheen headline, yellow-rimmed video, ring motif
rep(`              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                Your work shouldn’t be.
              </span>`,
    `              <span className="hero-gold">Your work shouldn’t be.</span>`);
rep(`borderColor: 'rgba(45, 212, 191, 0.3)',`, `borderColor: 'rgba(255, 210, 31, 0.35)',`);
rep(`                boxShadow: 'var(--shadow-md)',
              }}
            >
              <video`,
    `                boxShadow: '0 30px 70px -30px rgba(255, 200, 0, 0.35), var(--shadow-md)',
              }}
            >
              <video`);
rep(`      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">`,
    `      <span aria-hidden="true" className="hero-rings" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">`);

// Section headlines: yellow marker on the key phrase (text unchanged).
rep(`From inbox overload to organized action in four steps.`,
    `From inbox overload to <span className="hl-mark">organized action</span> in four steps.`);
rep(`Manage pending work, not unread counts.`,
    `Manage <span className="hl-mark">pending work</span>, not unread counts.`);
rep(`More than an inbox. Your intelligent work assistant.`,
    `More than an inbox. Your <span className="hl-mark">intelligent</span> work assistant.`);
rep(`Your inbox. Your data. Your control.`,
    `Your inbox. Your data. Your <span className="hl-mark">control</span>.`);
rep(`Flexible plans for individuals and teams`,
    `<span className="hl-mark">Flexible plans</span> for individuals and teams`);
rep(`Make every email move work forward.`,
    `Make every email move <span className="hl-mark">work forward</span>.`);

rep(`selection:bg-teal-500/20`, ``);
rep(`<div className="min-h-screen flex flex-col ">`, `<div className="min-h-screen flex flex-col">`);

fs.writeFileSync(file, eol === '\r\n' ? src.replace(/\n/g, '\r\n') : src);
console.log('applied OK');
