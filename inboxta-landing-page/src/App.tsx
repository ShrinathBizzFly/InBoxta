import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Mail,
  ListChecks,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Shield,
  Lock,
  EyeOff,
  UserCheck,
  Building2,
  Key,
  Layers,
  Calendar,
  Send,
  Search,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Sun,
  Moon,
  Menu,
  MessageSquare,
  GitBranch,
  FileCheck2,
  BellRing,
  Bell,
  BookmarkCheck,
  FolderKanban,
  AlertTriangle,
  Bot,
  SlidersHorizontal,
  ExternalLink,
  RefreshCw,
  Inbox,
  ShieldCheck,
  Terminal,
  FileText
} from 'lucide-react';
import InBoxtaLogo from './InBoxtaLogo';

/**
 * InBoxta — Premium Interactive 3D SaaS Landing Page
 * Core Philosophy: "Pending Work Zero, not Inbox Zero."
 *
 * Architecture:
 * - Complete CSS Custom Property Token System (Light & Dark themes)
 * - Persistent Theme Toggle with smooth transitions & prefers-reduced-motion support
 * - Modular sections: Navbar, HeroSection (with Demo Video),
 *   ProblemSection (Problem-to-Solution Journey), HowItWorks,
 *   ProductShowcase (Interactive Pending Work Dashboard), FeaturesSection (10 AI Features),
 *   SecuritySection (Privacy & Human-in-the-Loop), PricingSection (Configurable Plan Matrix),
 *   FinalCTA, Footer, and Interactive Auth/Docs Modals.
 */

// --- DESIGN TOKENS & GLOBAL STYLES ---

/** Resting pose of a How It Works card at a given depth (0 = foreground). */
const HIW_CARD_POSE = (d: string) =>
  `translate3d(0, calc(${d} * var(--peek) * -1), calc(${d} * -60px)) scale(calc(1 - ${d} * 0.04))`;

/**
 * Depth transition for the card coming forward (enter) and the card going back (leave): the
 * leaving card lifts and recedes while the selected card slides up into the front, swapping
 * stacking order at the midpoint so the selected card always ends on top. No rotation. Emitted twice (-a / -b) so consecutive flips restart cleanly.
 */
const HIW_CARD_KEYFRAMES = ['a', 'b']
  .map(
    (v) => `
    @keyframes hiw-card-enter-${v} {
      0% { transform: ${HIW_CARD_POSE('var(--d-from)')}; z-index: calc(10 - var(--d-from)); }
      49% { z-index: calc(10 - var(--d-from)); }
      50% { transform: translate3d(0, 26px, 0) scale(0.975); z-index: 12; }
      100% { transform: translate3d(0, 0, 0) scale(1); z-index: 12; }
    }
    @keyframes hiw-card-leave-${v} {
      0% { transform: translate3d(0, 0, 0) scale(1); z-index: 12; }
      49% { z-index: 12; }
      50% { transform: translate3d(0, -14px, -70px) scale(0.95); z-index: calc(10 - var(--d)); }
      100% { transform: ${HIW_CARD_POSE('var(--d)')}; z-index: calc(10 - var(--d)); }
    }`
  )
  .join('\n');

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');

    /* Ink black, warm cream and one signature yellow.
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
      --nav-bg: rgba(10, 10, 10, 0.95);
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
      --nav-bg: rgba(10, 10, 10, 0.95);
      --accent-tint: rgba(255, 210, 31, 0.1);
      --accent-tint-strong: rgba(255, 210, 31, 0.18);
      --accent-glow: rgba(255, 210, 31, 0.5);
      --grid-line: rgba(255, 248, 220, 0.04);
    }

    html {
      scroll-behavior: smooth;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg-canvas);
      color: var(--text-primary);
    }

    body {
      background-color: var(--bg-canvas);
      color: var(--text-primary);
      transition: background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1), color 0.28s cubic-bezier(0.16, 1, 0.3, 1);
      overflow-x: hidden;
      margin: 0;
    }

    .font-display {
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
    h2.font-display { line-height: 1.22; }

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
      opacity: 0.32;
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
    @keyframes rings-spin { to { transform: rotate(360deg); } }

    .font-mono-code {
      font-family: 'JetBrains Mono', monospace;
    }

    .surface-transition {
      transition: background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  border-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .capability-card {
      background-color: var(--surface-primary);
      border-color: var(--border-subtle);
      box-shadow: var(--shadow-sm);
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.45s ease, transform 0.28s ease, border-color 0.24s ease, box-shadow 0.24s ease;
    }

    .capability-card.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .capability-card.is-visible:hover {
      border-color: var(--accent-soft);
      box-shadow: var(--shadow-md);
      transform: translateY(-3px);
    }

    .capability-icon {
      background-color: var(--accent-fill);
      color: var(--on-accent);
      transition: background-color 0.24s ease, transform 0.24s ease, box-shadow 0.24s ease;
    }

    /* Problem section — three connected problem demonstrations + benefits row (no cards) */
    .pj-bg {
      background-image: linear-gradient(180deg, var(--surface-primary) 0%, var(--bg-canvas) 55%, var(--accent-tint) 100%);
    }

    .pj-shape {
      position: absolute;
      border-radius: 9999px;
    }

    .pj-shape::after {
      content: '';
      position: absolute;
      inset: 14%;
      border-radius: inherit;
      border: 1px solid var(--accent-tint-strong);
    }

    .pj-shape-tl {
      width: 30rem;
      height: 30rem;
      left: -15rem;
      top: -15rem;
      background: radial-gradient(circle at 65% 65%, var(--accent-tint-strong), transparent 62%);
    }

    .pj-shape-br {
      width: 36rem;
      height: 36rem;
      right: -18rem;
      bottom: -18rem;
      background: radial-gradient(circle at 35% 35%, var(--accent-tint-strong), transparent 62%);
    }

    .pj-dots {
      position: absolute;
      top: 2.5rem;
      right: 2.5rem;
      width: 9rem;
      height: 6.5rem;
      background-image: radial-gradient(var(--accent-soft) 1.2px, transparent 1.7px);
      background-size: 14px 14px;
      opacity: 0.55;
      -webkit-mask-image: linear-gradient(225deg, #000 30%, transparent 85%);
      mask-image: linear-gradient(225deg, #000 30%, transparent 85%);
    }

    .pj-list {
      --pj-gap: 3rem;
      display: flex;
      flex-direction: column;
      list-style: none;
      padding: 0;
    }

    .pj-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.25rem;
      text-align: center;
    }

    .pj-text {
      max-width: 26rem;
    }

    .pj-visual {
      position: relative;
      display: flex;
      justify-content: center;
      width: 100%;
      padding: 0.5rem 0;
    }

    .pj-float {
      max-width: 19rem;
    }

    .pj-window {
      text-align: left;
      box-shadow: 0 20px 44px -20px rgba(180, 140, 0, 0.3), 0 6px 16px -8px rgba(28, 24, 12, 0.1);
    }

    [data-theme="dark"] .pj-window {
      box-shadow: var(--shadow-lg);
    }

    .pj-mark {
      color: var(--accent-primary);
      font-weight: 600;
      background-color: var(--accent-tint-strong);
      border-radius: 4px;
      padding: 0 3px;
    }

    .pj-tag-important { background-color: rgba(249, 115, 22, 0.12); color: #EA580C; }
    .pj-tag-followup { background-color: rgba(244, 63, 94, 0.1); color: #E11D48; }
    [data-theme="dark"] .pj-tag-important { background-color: rgba(251, 146, 60, 0.16); color: #FDBA74; }
    [data-theme="dark"] .pj-tag-followup { background-color: rgba(251, 113, 133, 0.16); color: #FDA4AF; }
    .pj-tag-accent { background-color: var(--accent-tint-strong); color: var(--accent-primary); }

    /* Hover / tap detail: the preview lifts and a popup emerges from its top edge. --pj-out is how
       far the popup reaches above the preview's resting top; it stays inside the free space between
       the problem text and its preview at every breakpoint, so no other content is covered. */
    .pj-stage { --pj-out: 16px; --pj-lift: 4px; }
    .pj-lift {
      position: relative;
      transition: transform 0.55s cubic-bezier(0.34, 1.4, 0.64, 1);
    }
    .pj-stage[data-active] .pj-lift { transform: translateY(calc(-1 * var(--pj-lift))); }
    .pj-lift .pj-window {
      transition: box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.45s ease;
    }
    .pj-stage[data-active] .pj-lift .pj-window {
      border-color: var(--accent-soft) !important;
      box-shadow: 0 30px 56px -22px rgba(200, 150, 0, 0.42), 0 12px 26px -14px rgba(28, 24, 12, 0.18);
    }
    [data-theme="dark"] .pj-stage[data-active] .pj-lift .pj-window {
      box-shadow: 0 30px 56px -20px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 210, 31, 0.22);
    }
    .pj-popup {
      position: absolute;
      z-index: 2;
      left: 50%;
      top: calc(var(--pj-lift) - var(--pj-out));
      width: max-content;
      max-width: calc(100% - 12px);
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, 10px) scale(0.9);
      transform-origin: 50% 100%;
      box-shadow: 0 18px 36px -16px rgba(200, 150, 0, 0.38), 0 4px 12px -6px rgba(28, 24, 12, 0.12);
      transition: opacity 0.22s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    [data-theme="dark"] .pj-popup { box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.7); }
    .pj-stage[data-active] .pj-popup {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
      transition: opacity 0.3s ease 0.06s, transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.06s;
    }
    .pj-connector-h { pointer-events: none; }

    @media (min-width: 768px) { .pj-stage { --pj-out: 24px; --pj-lift: 6px; } }
    /* Wide screens have room for the popup to sit fully above the lifted preview. */
    @media (min-width: 1280px) { .pj-stage { --pj-out: 56px; } }

    .pj-twinkle {
      position: absolute;
      z-index: 1;
      color: var(--accent-soft);
      opacity: 0.7;
    }

    .pj-twinkle-a { top: -0.35rem; left: 8%; }
    .pj-twinkle-b { bottom: 0.25rem; right: 6%; }

    .pj-vconnector {
      display: flex;
      justify-content: center;
      padding: 0.25rem 0 1rem;
    }

    .pj-connector-v { width: 28px; height: 48px; }
    .pj-connector-h { display: none; }

    .pj-benefits {
      display: grid;
      gap: 1rem;
      list-style: none;
      margin-left: auto;
      margin-right: auto;
      padding: 0;
      max-width: 20rem;
    }

    .pj-benefit {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    @media (min-width: 640px) {
      .pj-benefits {
        max-width: none;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0;
      }
      .pj-benefit {
        flex-direction: column;
        justify-content: flex-start;
        text-align: center;
        padding: 0 1.25rem;
      }
      .pj-benefit + .pj-benefit {
        border-left: 1px solid var(--border-subtle);
      }
    }

    @media (min-width: 1024px) {
      .pj-benefit {
        flex-direction: row;
        justify-content: center;
        text-align: left;
      }
    }

    /* Tablet: each problem sits beside its demonstration, linked by vertical connectors. */
    @media (min-width: 768px) and (max-width: 1023px) {
      .pj-stage {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 19rem);
        grid-template-areas: "text visual" "conn conn";
        column-gap: 3rem;
        row-gap: 0.75rem;
        align-items: center;
        text-align: left;
        width: 100%;
        max-width: 46rem;
        margin: 0 auto;
      }
      .pj-text { grid-area: text; max-width: none; }
      .pj-visual { grid-area: visual; }
      .pj-vconnector { grid-area: conn; }
    }

    /* Desktop: three columns joined by horizontal arrows. */
    @media (min-width: 1024px) {
      .pj-list {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        column-gap: var(--pj-gap);
        row-gap: 1.75rem;
      }
      .pj-stage {
        display: grid;
        grid-row: span 2;
        grid-template-rows: subgrid;
        grid-template-columns: minmax(0, 1fr);
        row-gap: inherit;
        align-items: start;
        justify-items: center;
      }
      .pj-visual {
        align-self: center;
      }
      .pj-float {
        max-width: 16.5rem;
      }
      .pj-vconnector {
        display: none;
      }
      .pj-connector-h {
        display: block;
        position: absolute;
        top: 50%;
        right: calc(var(--pj-gap) / -2);
        width: 3rem;
        height: auto;
        transform: translate(50%, -50%);
      }
    }

    @media (min-width: 1280px) {
      .pj-float { max-width: 19rem; }
      .pj-connector-h { width: 4.5rem; }
    }

    @media (max-width: 639px) {
      .pj-dots { width: 6rem; height: 4.5rem; right: 1rem; top: 1.5rem; }
    }

    /* Entrance — each [data-pj-reveal] zone (header, each column, benefits) plays once when it
       scrolls into view. Only opacity and transform change, so nothing shifts the layout; resting
       styles are the final state, which is what reduced motion shows. */
    .pj-pop { transform-box: fill-box; transform-origin: center; }
    .pj-draw { stroke-dasharray: 1; stroke-dashoffset: 0; }
    .pj-ping { opacity: 0; }
    .pj-trail {
      stroke-dasharray: 0.16 1.2;
      stroke-dashoffset: -1;
      opacity: 0;
      filter: drop-shadow(0 0 3px var(--accent-soft));
    }

    /* Heading lines rise out of a mask; the padding keeps descenders from being clipped. */
    .pj-mask { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
    .pj-line-in { display: block; }
    .pj-sheen {
      color: var(--on-accent);
      background-image: linear-gradient(var(--accent-fill), var(--accent-fill));
      background-repeat: no-repeat;
      background-size: 100% 100%;
      border-radius: 0.18em;
      padding: 0 0.16em;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }
    .pj-grow-l { transform-origin: right center; }
    .pj-grow-r { transform-origin: left center; }

    .pj-zone:not(.is-in) .pj-in,
    .pj-zone:not(.is-in) .pj-pop,
    .pj-zone:not(.is-in) .pj-spin-in {
      opacity: 0;
    }
    .pj-zone:not(.is-in) .pj-draw { stroke-dashoffset: 1; }
    .pj-zone:not(.is-in) .pj-line-in { transform: translateY(105%); }
    .pj-zone:not(.is-in) .pj-grow-l,
    .pj-zone:not(.is-in) .pj-grow-r { transform: scaleX(0); }

    .pj-zone.is-in .pj-in {
      animation: pj-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-window.pj-in {
      animation-name: pj-scale-in;
      animation-duration: 0.8s;
    }
    .pj-zone.is-in .pj-hl {
      animation:
        pj-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both,
        pj-hl 0.7s ease calc(var(--pj-base, 0s) + 1s) both;
    }
    .pj-zone.is-in .pj-pop {
      animation: pj-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-draw {
      animation: pj-draw 1s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-trail {
      animation: pj-trail 0.9s cubic-bezier(0.4, 0, 0.2, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-line-in {
      animation: pj-line 0.8s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0s) both;
    }
    .pj-zone.is-in .pj-sheen {
      animation: pj-sheen 1.6s cubic-bezier(0.4, 0, 0.2, 1) var(--d, 0s) both;
    }
    .pj-zone.is-in .pj-grow-l,
    .pj-zone.is-in .pj-grow-r {
      animation: pj-grow 0.9s cubic-bezier(0.65, 0, 0.35, 1) var(--d, 0s) both;
    }
    .pj-zone.is-in .pj-spin-in {
      animation: pj-spin-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) var(--d, 0s) both;
    }

    /* Ambient motion — only while the section is on screen. */
    .pj.is-playing .pj-float {
      animation: pj-float 7s ease-in-out infinite;
      animation-delay: calc(var(--pj-base, 0s) * -6);
    }

    .pj.is-playing .pj-twinkle {
      animation: pj-twinkle 3.2s ease-in-out infinite;
    }

    .pj.is-playing .pj-twinkle-b {
      animation-delay: 1.6s;
    }

    .pj.is-playing .pj-ping {
      animation: pj-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    @keyframes pj-rise {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-hl {
      from { border-color: transparent; background-color: transparent; }
    }

    @keyframes pj-scale-in {
      from { opacity: 0; transform: translateY(14px) scale(0.94); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-line { from { transform: translateY(105%); } }
    @keyframes pj-sheen { from { background-size: 0% 100%; color: var(--text-primary); } 50% { color: var(--text-primary); } }
    @keyframes pj-grow { from { transform: scaleX(0); } }
    @keyframes pj-spin-in { from { opacity: 0; transform: scale(0.4) rotate(-120deg); } }

    /* A short bright segment runs along a finished arrow: information moving to the next step. */
    @keyframes pj-trail {
      0% { stroke-dashoffset: 0.16; opacity: 0; }
      12%, 85% { opacity: 1; }
      100% { stroke-dashoffset: -1; opacity: 0; }
    }

    @keyframes pj-pop {
      from { opacity: 0; transform: scale(0.7); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-draw {
      from { stroke-dashoffset: 1; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes pj-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    @keyframes pj-twinkle {
      0%, 100% { opacity: 0.3; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1); }
    }

    @keyframes pj-ping {
      0% { opacity: 0.6; transform: scale(1); }
      80%, 100% { opacity: 0; transform: scale(2.6); }
    }

    /* Final CTA — open layout over a lavender backdrop. The monitor photo is screen-blended onto a
       white-to-lavender gradient, so its dark surroundings turn lavender while the screen stays bright;
       the art runs down behind the (translucent) footer and fades out. */
    .cta-section { --cta-bleed: 140px; }
    .cta-art {
      position: absolute;
      inset: 0 0 calc(-1 * var(--cta-bleed)) 0;
      overflow: hidden;
      isolation: isolate;
      pointer-events: none;
      -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%);
      mask-image: linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%);
    }
    .cta-base {
      position: absolute;
      inset: 0;
      background: linear-gradient(100deg, #FFFDF6 0%, #FBF6E4 38%, #F9ECB8 58%, #F8DE7C 78%, #F6CF45 100%);
    }
    .cta-monitor {
      position: absolute;
      left: 8%;
      top: 52%;
      width: 125%;
      aspect-ratio: 4 / 3;
      background: url('/assets/inboxta-monitor.webp') center / cover no-repeat;
      mix-blend-mode: screen;
      opacity: 0.95;
      /* Feather the photo's edges so no seam shows against the gradient. */
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 22%), linear-gradient(to bottom, #000 80%, transparent 100%);
      -webkit-mask-composite: source-in;
      mask-image: linear-gradient(to right, transparent 0%, #000 22%), linear-gradient(to bottom, #000 80%, transparent 100%);
      mask-composite: intersect;
    }
    .cta-veil {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 85% 48% at 50% 30%, rgba(255, 253, 246, 0.9) 0%, rgba(255, 253, 246, 0.55) 55%, transparent 85%);
    }
    .cta-ring {
      position: absolute;
      width: 34rem;
      height: 34rem;
      left: -20rem;
      top: -22rem;
      border-radius: 9999px;
      background: radial-gradient(circle at 70% 70%, rgba(255, 200, 0, 0.22), rgba(255, 200, 0, 0.05) 70%);
      animation: rings-breathe 9s ease-in-out infinite;
    }
    .cta-ring::after {
      content: '';
      position: absolute;
      inset: 9%;
      border-radius: inherit;
      border: 1.5px solid rgba(220, 170, 0, 0.5);
    }
    .cta-section {
      --cta-ink: #0B0B0A;
      --cta-body: #3A372F;
      --cta-chip: #0A0A0A;
    }
    .cta-chip { background-color: var(--accent-fill); color: var(--cta-chip); box-shadow: 0 8px 20px -10px var(--accent-glow); }
    .cta-button {
      background-color: #0A0A0A;
      color: #FFD21F;
      box-shadow: 0 16px 32px -12px rgba(10, 10, 10, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .cta-button:hover { transform: translateY(-2px); box-shadow: 0 22px 40px -12px rgba(10, 10, 10, 0.6), 0 0 0 4px rgba(255, 210, 31, 0.45); }
    .cta-button svg { transition: transform 0.25s ease; }
    .cta-button:hover svg { transform: translateX(4px); }
    .cta-footer-glass { position: relative; background-color: rgba(255, 253, 246, 0.72) !important; }

    [data-theme="dark"] .cta-section { --cta-ink: var(--text-primary); --cta-body: #CFC9B8; --cta-chip: #0A0A0A; }
    [data-theme="dark"] .cta-base { background: linear-gradient(100deg, #0A0A0A 0%, #0D0C0A 40%, #17140A 62%, #231C07 82%, #2E2406 100%); }
    [data-theme="dark"] .cta-button { background-color: var(--accent-fill); color: var(--on-accent); box-shadow: 0 16px 32px -12px var(--accent-glow); }
    [data-theme="dark"] .cta-button:hover { box-shadow: 0 22px 40px -12px var(--accent-glow), 0 0 0 4px rgba(255, 210, 31, 0.25); }
    [data-theme="dark"] .cta-monitor { opacity: 0.32; }
    [data-theme="dark"] .cta-veil { background: radial-gradient(ellipse 85% 48% at 50% 30%, rgba(10, 10, 10, 0.88) 0%, rgba(10, 10, 10, 0.5) 55%, transparent 85%); }
    [data-theme="dark"] .cta-ring { background: radial-gradient(circle at 70% 70%, rgba(255, 210, 31, 0.1), rgba(255, 210, 31, 0.02) 70%); }
    [data-theme="dark"] .cta-ring::after { border-color: rgba(255, 210, 31, 0.3); }
    [data-theme="dark"] .cta-footer-glass { background-color: rgba(14, 13, 10, 0.8) !important; }

    /* Tablet+: the monitor moves to the right-hand side, as in the reference composition. */
    @media (min-width: 768px) {
      .cta-section { --cta-bleed: 200px; }
      .cta-monitor { left: 50%; top: -4%; width: 78%; }
      .cta-veil { background: radial-gradient(ellipse 52% 60% at 42% 42%, rgba(255, 253, 246, 0.92) 0%, rgba(255, 253, 246, 0.5) 60%, transparent 90%); }
      [data-theme="dark"] .cta-veil { background: radial-gradient(ellipse 52% 60% at 42% 42%, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.45) 60%, transparent 90%); }
    }
    @media (min-width: 1024px) {
      .cta-section { --cta-bleed: 260px; }
      .cta-monitor { left: 54%; top: -8%; width: 56%; }
      .cta-veil { background: radial-gradient(ellipse 40% 58% at 46% 44%, rgba(255, 253, 246, 0.88) 0%, rgba(255, 253, 246, 0.35) 60%, transparent 90%); }
      [data-theme="dark"] .cta-veil { background: radial-gradient(ellipse 42% 62% at 46% 44%, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.4) 60%, transparent 92%); }
    }
    @media (min-width: 1536px) {
      .cta-monitor { width: 52%; left: 58%; }
    }

    /* How It Works — minimal navigation + open presentation area */
    .hiw-reveal {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .hiw-reveal.is-visible {
      opacity: 1;
      transform: none;
    }

    .hiw-reveal-delay-1 { transition-delay: 0.12s; }
    .hiw-reveal-delay-2 { transition-delay: 0.22s; }

    .hiw-step-label {
      transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .hiw-step:hover:not(.is-active) .hiw-step-label {
      transform: translateX(4px);
    }


    .hiw-step-title {
      color: var(--text-secondary);
      transition: color 0.24s ease;
    }

    .hiw-step:hover .hiw-step-title {
      color: var(--text-primary);
    }

    .hiw-step-num {
      color: var(--text-secondary);
      border-radius: 6px;
      padding: 2px 6px;
      transition: color 0.24s ease, background-color 0.24s ease;
    }

    .hiw-step.is-active .hiw-step-num {
      color: var(--on-accent);
      background-color: var(--accent-fill);
    }

    .hiw-step.is-active .hiw-step-title {
      color: var(--text-primary);
    }

    .hiw-dot {
      background-color: var(--surface-secondary);
      border-color: var(--border-subtle);
      transition: background-color 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease, transform 0.28s ease;
    }

    .hiw-step:hover .hiw-dot {
      border-color: var(--accent-soft);
    }

    .hiw-step.is-active .hiw-dot {
      background-color: var(--accent-fill);
      border-color: var(--on-accent);
      box-shadow: 0 0 0 5px var(--accent-tint-strong);
      transform: scale(1.05);
    }

    .hiw-progress-fill {
      width: var(--hiw-ph);
      height: 100%;
      transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1), height 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @media (min-width: 768px) {
      .hiw-progress-fill {
        width: 100%;
        height: var(--hiw-pv);
      }
    }

    /* How It Works — stacked 3D cards. --d is a card's depth (0 = foreground). */
    .hiw-stack {
      --peek: 9px;
      display: grid;
      padding-top: calc(var(--peek) * 3);
      perspective: 1800px;
      perspective-origin: 50% 0%;
    }

    @media (min-width: 768px) {
      .hiw-stack { --peek: 14px; }
    }

    .hiw-card {
      grid-area: 1 / 1;
      transform-origin: 50% 0%;
      transform: ${HIW_CARD_POSE('var(--d)')};
      filter: blur(calc(var(--d) * 1.2px));
      opacity: calc(1 - var(--d) * 0.2);
      z-index: calc(10 - var(--d));
      pointer-events: none;
      user-select: none;
      box-shadow: var(--shadow-sm);
      backface-visibility: hidden;
      will-change: transform;
      transition:
        transform 0.7s cubic-bezier(0.65, 0, 0.35, 1),
        filter 0.7s ease-in-out,
        opacity 0.7s ease-in-out,
        box-shadow 0.7s ease-in-out;
      animation-duration: 0.72s;
      animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
      animation-fill-mode: both;
    }

    /* A card going back stays solid while it swings out, then softens into the stack. */
    .hiw-card:not(.is-active) {
      transition-delay: 0s, 0.25s, 0.25s, 0s;
    }

    .hiw-card.is-active {
      transform: none;
      filter: none;
      opacity: 1;
      pointer-events: auto;
      user-select: auto;
      box-shadow: var(--shadow-md);
      /* The card coming forward turns solid and sharp early, so nothing shows through it. */
      transition:
        transform 0.7s cubic-bezier(0.65, 0, 0.35, 1),
        filter 0.3s ease-out,
        opacity 0.25s ease-out,
        box-shadow 0.7s ease-in-out;
    }

    /* Background cards show their scene's finished frame; only the foreground card animates. */
    .hiw-static .hiw-anim {
      animation: none !important;
    }

    .hiw-stage {
      background-color: var(--surface-primary);
    }

    /* How It Works — step animations. Each element's resting style is its final state;
       keyframes only describe how it gets there, so disabling animation shows the end result. */
    .hiw-anim {
      animation-duration: 0.6s;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      animation-fill-mode: both;
    }
    .hiw-a-fade { animation-name: hiw-fade; }
    .hiw-a-fade-up { animation-name: hiw-fade-up; }
    .hiw-a-pop { animation-name: hiw-pop; }
    .hiw-a-extract { animation-name: hiw-extract; }
    .hiw-a-mark { animation-name: hiw-mark; background-size: 100% 100%; }
    .hiw-a-type { animation-name: hiw-type; animation-timing-function: steps(32, end); }
    .hiw-a-out { animation-name: hiw-out; animation-timing-function: ease; opacity: 0; }
    .hiw-a-draw { animation-name: hiw-draw; stroke-dasharray: 16; stroke-dashoffset: 0; }
    .hiw-a-glow {
      animation-name: hiw-pop, hiw-glow;
      animation-duration: 0.6s, 1.6s;
      animation-iteration-count: 1, 2;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1), ease-out;
    }

    /* How It Works — per-step accent colours, applied only inside each demonstration card.
       --hc-lav is the brand accent (signature yellow); --hc the step's accent hue (fills and glows);
       --hc-ink a text-safe shade of it; --hc2 an optional second accent; --hc-solid a solid
       shade that white text can sit on. */
    .hiw-t1, .hiw-t2, .hiw-t3, .hiw-t4 { --hc-lav: #FFD21F; }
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

    [data-theme="dark"] .hiw-t1 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 210, 31, 0.08); }
    [data-theme="dark"] .hiw-t2 { --hc-ink: #FFD66B; --hc-tint: rgba(255, 184, 28, 0.08); --hc2: #E9E4D4; --hc2-ink: #D6D0BE; --hc2-tint: rgba(233, 228, 212, 0.12); }
    [data-theme="dark"] .hiw-t3 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 201, 51, 0.08); --hc2-ink: #FCD34D; --hc2-tint: rgba(245, 158, 11, 0.2); }
    [data-theme="dark"] .hiw-t4 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 210, 31, 0.08); }

    .hiw-card-icon {
      background-image: linear-gradient(135deg, var(--hc-lav), var(--hc));
      color: var(--on-accent);
    }

    /* The foreground card's demonstration fades and slides in as the card settles, and its
       sequence starts once the card is in front (--hiw-t0 offsets every scene delay). */
    .hiw-scene:not(.hiw-static) { --hiw-t0: 360ms; }
    .hiw-card.is-active .hiw-scene:not(.hiw-static) {
      animation: hiw-scene-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s both;
    }

    .hiw-a-fly { animation-name: hiw-fly; animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); opacity: 0; top: 50%; left: 100%; }
    .hiw-a-sweep { animation-name: hiw-sweep; animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); opacity: 0; }
    .hiw-a-slide-l { animation-name: hiw-slide-l; }
    .hiw-a-slide-r { animation-name: hiw-slide-r; }
    /* Short, finite loops: they support the sequence, then come to rest. */
    .hiw-loop-dash { animation: hiw-dash 0.9s linear 3; animation-delay: calc(var(--hiw-t0, 0ms) + 500ms); }
    .hiw-loop-spin { animation: hiw-spin 0.9s linear 3; }
    .hiw-loop-pulse { animation-name: hiw-dot-pulse; animation-duration: 1.6s; animation-timing-function: ease-out; animation-iteration-count: 3; }
    .hiw-loop-halo { animation: hiw-halo 2s ease-out 4; animation-delay: calc(var(--hiw-t0, 0ms) + 1200ms); }

    .hiw-approve {
      background-color: var(--hc-lav);
      color: var(--on-accent);
      cursor: pointer;
      transition: background-color 0.35s ease, box-shadow 0.35s ease, transform 0.2s ease;
    }
    .hiw-approve:not(.is-approved):hover { transform: translateY(-1px); background-color: var(--accent-fill-hover); }
    .hiw-approve:not(.is-approved):active { transform: scale(0.96); }
    .hiw-approve.is-approved { background-color: var(--hc-solid); color: #FFFFFF; cursor: default; }
    .hiw-approval { transition: border-color 0.4s ease, box-shadow 0.4s ease; }

    @keyframes hiw-scene-in { from { opacity: 0; transform: translateY(14px); } }
    /* Messages wait beside the mailbox (staggered by --y0), then glide into the inbox. */
    @keyframes hiw-fly {
      0% { left: 14px; top: var(--y0, 50%); opacity: 1; transform: translateY(-50%) scale(1); }
      55% { top: 30%; opacity: 1; }
      85% { opacity: 1; }
      100% { left: 100%; top: 50%; opacity: 0; transform: translateY(-50%) scale(0.6); }
    }
    @keyframes hiw-sweep {
      0% { left: 0; opacity: 0; }
      8% { opacity: 1; }
      92% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }
    @keyframes hiw-slide-l { from { opacity: 0; transform: translateX(-18px); } }
    @keyframes hiw-slide-r { from { opacity: 0; transform: translateX(18px); } }
    @keyframes hiw-dash { to { background-position-x: 8px; } }
    @keyframes hiw-spin { to { transform: rotate(360deg); } }
    @keyframes hiw-dot-pulse {
      0% { box-shadow: 0 0 0 0 var(--hc2-tint); }
      100% { box-shadow: 0 0 0 6px rgba(0, 0, 0, 0); }
    }
    @keyframes hiw-halo {
      0% { box-shadow: 0 0 0 0 var(--accent-tint-strong); }
      70%, 100% { box-shadow: 0 0 0 10px rgba(0, 0, 0, 0); }
    }

    /* Scenes are sized for the desktop media area; when the tablet layout makes that area
       narrow, scale the whole scene down proportionally instead of letting it reflow. */
    .hiw-media {
      container: hiw-media / size;
    }
    @media (min-width: 640px) {
      @container hiw-media (max-width: 500px) {
        .hiw-scene > * { zoom: 0.76; }
      }
    }
    @container hiw-media (max-width: 300px) {
      .hiw-scene > * { zoom: 0.84; }
    }
    /* On short screens the media area is height-capped; shrink desktop-sized scenes to match. */
    @container hiw-media (min-width: 501px) and (max-height: 300px) {
      .hiw-scene > * { zoom: 0.88; }
    }
    @container hiw-media (min-width: 501px) and (max-height: 266px) {
      .hiw-scene > * { zoom: 0.78; }
    }
    @container hiw-media (min-width: 501px) and (max-height: 240px) {
      .hiw-scene > * { zoom: 0.68; }
    }
    @container hiw-media (min-width: 501px) and (max-height: 214px) {
      .hiw-scene > * { zoom: 0.6; }
    }

    @keyframes hiw-fade { from { opacity: 0; } }
    @keyframes hiw-fade-up { from { opacity: 0; transform: translateY(10px); } }
    @keyframes hiw-pop {
      0% { opacity: 0; transform: scale(0.7); }
      70% { opacity: 1; transform: scale(1.04); }
    }
    @keyframes hiw-extract { from { opacity: 0; transform: translateY(-12px) scale(0.97); } }
    @keyframes hiw-mark { from { background-size: 0% 100%; } }
    @keyframes hiw-type { from { clip-path: inset(0 100% 0 0); } }
    @keyframes hiw-out { from { opacity: 1; } to { opacity: 0; } }
    @keyframes hiw-draw { from { stroke-dashoffset: 16; } }
    @keyframes hiw-glow {
      0% { box-shadow: 0 0 0 0 var(--accent-tint-strong); }
      100% { box-shadow: 0 0 0 12px rgba(0, 0, 0, 0); }
    }

    ${HIW_CARD_KEYFRAMES}

    .security-card {
      transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
    }

    .security-card:hover {
      border-color: var(--accent-soft) !important;
      box-shadow: var(--shadow-md) !important;
      transform: translateY(-2px);
    }

    .capability-card:hover .capability-icon {
      background-color: var(--accent-fill-hover);
      box-shadow: 0 8px 18px -8px var(--accent-glow);
      transform: translateY(-2px) rotate(-4deg);
    }

    .advanced-capabilities-panel {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      visibility: hidden;
      transition: grid-template-rows 0.4s ease, opacity 0.28s ease, visibility 0s linear 0.4s;
    }

    .advanced-capabilities-panel.is-open {
      grid-template-rows: 1fr;
      opacity: 1;
      visibility: visible;
      transition: grid-template-rows 0.4s ease, opacity 0.28s ease, visibility 0s;
    }

    .advanced-capabilities-inner {
      min-height: 0;
      overflow: hidden;
    }

    .capability-chevron {
      transition: transform 0.24s ease;
    }

    .subtle-grid-bg {
      background-image: 
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 44px 44px;
    }

    /* Ink black hero with a warm yellow glow rising from the bottom; ink black footer. */
    .tb-hero { overflow: hidden; }
    /* Hero video without a frame: its edges fade into the hero background, so no rectangle shows. */
    .hero-video-blend {
      mix-blend-mode: lighten;
      -webkit-mask-image:
        linear-gradient(to right, transparent, #000 2.5%, #000 97.5%, transparent),
        linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent);
      -webkit-mask-composite: source-in;
      mask-image:
        linear-gradient(to right, transparent, #000 2.5%, #000 97.5%, transparent),
        linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent);
      mask-composite: intersect;
    }
    /* Desktop: the video grows past its column toward the page edge, never beyond the viewport. */
    @media (min-width: 1024px) {
      .tb-hero .hero-video-wrap { width: calc(100% + min(5.5rem, max(1.5rem, (100vw - 80rem) / 2 + 1.5rem))); max-width: none; margin: 0; }
    }
    .tb-hero.subtle-grid-bg {
      background-color: #0A0A0A;
      background-image:
        radial-gradient(ellipse 75% 60% at 50% 100%, rgba(255, 200, 0, 0.2), rgba(60, 46, 0, 0.35) 45%, transparent 75%),
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 100% 100%, 44px 44px, 44px 44px;
    }
    .tb-footer {
      background-color: #0A0A0A !important;
      background-image: linear-gradient(to top, #1C1707 0%, #0A0A0A 70%);
    }

    /* Hero flow animation. Sequenced pieces (.hf-seq) all run on one 6.5s cycle, offset by --d.
       Travel, flash and highlight happen early in each piece's own cycle; the rest is rest. */
    .hf-overlay { pointer-events: none; overflow: visible; }
    .hf-overlay * { transform-box: fill-box; }
    .hf-seq { animation-duration: 6.5s; animation-iteration-count: infinite; animation-delay: var(--d, 0s); animation-fill-mode: both; }

    .hf-pulse { fill: none; stroke-linecap: round; stroke-dasharray: 0.16 1.3; stroke-dashoffset: 0.16; opacity: 0; }
    .hf-pulse-glow { stroke: #FFE680; stroke-width: 26; stroke-opacity: 0.45; }
    .hf-pulse-core { stroke: #FFFFFF; stroke-width: 8; }
    .hf-seq .hf-pulse { animation: hf-travel 6.5s cubic-bezier(0.45, 0, 0.35, 1) var(--d, 0s) infinite both; }
    .hf-slow .hf-pulse { stroke-dasharray: 0.12 1.3; animation-name: hf-travel-long; }
    @keyframes hf-travel {
      0% { stroke-dashoffset: 0.16; opacity: 0; }
      2% { opacity: 1; }
      13% { opacity: 1; }
      16%, 100% { stroke-dashoffset: -1; opacity: 0; }
    }
    @keyframes hf-travel-long {
      0% { stroke-dashoffset: 0.12; opacity: 0; }
      2% { opacity: 1; }
      19% { opacity: 1; }
      22%, 100% { stroke-dashoffset: -1; opacity: 0; }
    }

    .hf-flash { animation-name: hf-flash; animation-timing-function: ease-out; transform-origin: center; opacity: 0; }
    @keyframes hf-flash {
      0% { opacity: 0; transform: scale(0.6); }
      5% { opacity: 1; transform: scale(1); }
      18%, 100% { opacity: 0; transform: scale(1.15); }
    }

    .hf-core-breathe { transform-origin: center; animation: hf-breathe 3.25s ease-in-out infinite; opacity: 0.35; }
    @keyframes hf-breathe {
      0%, 100% { opacity: 0.28; transform: scale(0.94); }
      50% { opacity: 0.5; transform: scale(1.04); }
    }

    .hf-card { animation-name: hf-card; animation-timing-function: ease-out; opacity: 0; }
    .hf-card-halo { fill: rgba(255, 210, 31, 0.06); stroke: #FFD21F; stroke-width: 10; stroke-opacity: 0.22; }
    .hf-card-line { fill: none; stroke: #FFD21F; stroke-width: 2.5; }
    @keyframes hf-card {
      0% { opacity: 0; }
      4% { opacity: 1; }
      22% { opacity: 0.85; }
      34%, 100% { opacity: 0; }
    }

    .hf-ring { fill: none; stroke: #4ADE80; stroke-width: 3; transform-origin: center; animation-name: hf-ring; animation-timing-function: ease-out; opacity: 0; }
    @keyframes hf-ring {
      0% { opacity: 0.9; transform: scale(1); }
      14%, 100% { opacity: 0; transform: scale(1.18, 1.5); }
    }

    .hf-shine { animation-name: hf-shine; animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); opacity: 0; }
    @keyframes hf-shine {
      0% { transform: translateX(0); opacity: 1; }
      16% { transform: translateX(520px); opacity: 1; }
      17%, 100% { transform: translateX(520px); opacity: 0; }
    }

    .hf-env { opacity: 0; animation: hf-env 3.3s cubic-bezier(0.45, 0, 0.55, 1) var(--d, 0s) infinite both; }
    @keyframes hf-env {
      0% { opacity: 0; transform: translate(-50px, 335px) rotate(-18deg) scale(1); }
      15% { opacity: 1; }
      65% { opacity: 1; transform: translate(130px, 340px) rotate(6deg) scale(0.8); }
      85%, 100% { opacity: 0; transform: translate(200px, 395px) rotate(0deg) scale(0.35); }
    }

    .hf-stream { opacity: 0; animation: hf-stream 1.2s linear var(--d, 0s) infinite both; }
    @keyframes hf-stream {
      0% { opacity: 0; transform: translateX(0); }
      20% { opacity: 1; }
      80% { opacity: 1; }
      100% { opacity: 0; transform: translateX(72px); }
    }

    .hf-sparkle { transform-box: view-box; transform-origin: 0 0; opacity: 0; animation: hf-twinkle 2.6s ease-in-out var(--d, 0s) infinite both; }
    @keyframes hf-twinkle {
      0%, 100% { opacity: 0; }
      50% { opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }
      .surface-transition {
        transition: none !important;
      }
      .capability-card {
        opacity: 1;
        transform: none;
        transition: none !important;
      }
      .pj-in,
      .pj-hl,
      .pj-pop,
      .pj-draw,
      .pj-trail,
      .pj-line-in,
      .pj-sheen,
      .pj-grow-l,
      .pj-grow-r,
      .pj-spin-in,
      .pj-float,
      .pj-twinkle,
      .pj-ping {
        animation: none !important;
      }
      .pj-lift,
      .pj-lift .pj-window,
      .pj-popup {
        transition: none !important;
      }
      .pj-stage[data-active] .pj-lift {
        transform: none;
      }
      .hiw-reveal {
        opacity: 1;
        transform: none !important;
        transition: none !important;
      }
      .hiw-step-label,
      .hiw-step-num,
      .hiw-step-title,
      .hiw-dot,
      .hiw-progress-fill {
        transition: none !important;
      }
      .hiw-step:hover:not(.is-active) .hiw-step-label,
      .hiw-step.is-active .hiw-dot {
        transform: none !important;
      }
      .hiw-anim,
      .hiw-card,
      .hiw-scene {
        animation: none !important;
      }
      .hiw-approve,
      .hiw-approval {
        transition: none !important;
      }
      .hiw-card {
        transition: none !important;
      }
      .hiw-replay {
        display: none;
      }
      .security-card {
        transition: none !important;
      }
      .security-card:hover {
        transform: none !important;
      }
      .capability-icon,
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
      .hf-overlay { display: none; }
    }
  `}</style>
);

// --- THEME TOGGLE COMPONENT ---
const ThemeToggle = ({ theme, toggleTheme }) => (
  <button
    type="button"
    onClick={toggleTheme}
    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
    className="surface-transition relative inline-flex items-center justify-center w-9 h-9 rounded-lg border cursor-pointer focus:outline-none focus-visible:ring-2"
    style={{
      backgroundColor: 'var(--surface-primary)',
      borderColor: 'var(--border-subtle)',
      color: 'var(--text-primary)',
    }}
  >
    {theme === 'light' ? (
      <Moon className="w-4 h-4" style={{ color: 'var(--text-primary)' }} />
    ) : (
      <Sun className="w-4 h-4" style={{ color: 'var(--accent-soft)' }} />
    )}
  </button>
);

// --- NAVBAR COMPONENT ---
const Navbar = ({ theme, toggleTheme, onOpenModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Product', href: '#product' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'Security', href: '#security' },
    { label: 'Pricing', href: '#pricing' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      data-theme="dark"
      className="sticky top-0 z-50 border-b backdrop-blur-md surface-transition"
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Logo + Wordmark */}
        <a
          href="#"
          className="flex items-center rounded-md focus:outline-none focus-visible:ring-2"
          aria-label="InBoxta Home"
        >
          <InBoxtaLogo size={30} />
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions + Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2"
            style={{ color: 'var(--text-primary)' }}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('signup')}
            className="btn-accent px-4 py-2 text-sm font-semibold rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2"
          >
            Start Free
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-lg border cursor-pointer focus:outline-none focus-visible:ring-2"
            style={{
              backgroundColor: 'var(--surface-primary)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-b px-4 pt-3 pb-5 space-y-3"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--surface-secondary)] focus:outline-none focus-visible:ring-2"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div
            className="pt-3 border-t flex flex-col sm:flex-row gap-2.5"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('login');
              }}
              className="w-full py-2.5 px-4 rounded-lg border text-sm font-medium text-center cursor-pointer focus:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('signup');
              }}
              className="btn-accent w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-center cursor-pointer focus:outline-none focus-visible:ring-2"
            >
              Start Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

// --- HERO FLOW ANIMATION ---
// The illustration is a still image (sharp text); an SVG overlay in the same 1620×872 coordinate
// space animates the flow on top of it. Every sequenced element shares one 6.5s cycle and is
// offset by --d, so the whole story stays in step: emails → funnel → pipe → AI core → outputs.
const HF_W = 1620;
const HF_H = 872;
const hfDelay = (d: number) => ({ '--d': `${d}s` } as React.CSSProperties);

const HF_PIPE_IN = 'M205 575 V625 Q205 660 240 660 H310 Q345 660 345 625 V495 Q345 462 378 462 H440';
const HF_CHIP_TO_CORE = 'M530 463 H634';
const HF_OUTPUTS = [
  { d: 'M712 548 Q632 570 625 628', delay: 1.9 },
  { d: 'M958 388 Q1005 372 1005 330 V285 Q1005 253 1037 253 H1082', delay: 2.0 },
  { d: 'M905 528 Q960 560 1010 572 H1088', delay: 2.15 },
  { d: 'M948 590 Q975 600 975 630 V680 Q975 707 1002 707 H1078', delay: 2.3 },
];
const HF_CARDS = [
  { x: 425, y: 643, w: 442, h: 197, r: 16, delay: 2.5 },
  { x: 1096, y: 194, w: 508, h: 134, r: 14, delay: 2.65 },
  { x: 1119, y: 438, w: 465, h: 60, r: 10, delay: 2.85 },
  { x: 1119, y: 511, w: 465, h: 58, r: 10, delay: 3.05 },
  { x: 1119, y: 582, w: 465, h: 60, r: 10, delay: 3.25 },
  { x: 1096, y: 663, w: 507, h: 87, r: 14, delay: 3.55 },
];
const HF_SPARKLES = [
  { x: 708, y: 272, s: 1, delay: 0 },
  { x: 895, y: 345, s: 0.8, delay: 0.9 },
  { x: 748, y: 184, s: 0.6, delay: 1.6 },
  { x: 834, y: 190, s: 0.55, delay: 0.4 },
  { x: 925, y: 220, s: 0.6, delay: 2.1 },
  { x: 640, y: 255, s: 0.5, delay: 1.2 },
];
const HF_STREAMS = [427, 447, 478, 496];

const HfPulse = ({ d, delay, className = '' }: { d: string; delay: number; className?: string }) => (
  <g className={`hf-seq ${className}`} style={hfDelay(delay)}>
    <path className="hf-pulse hf-pulse-glow" d={d} pathLength={1} />
    <path className="hf-pulse hf-pulse-core" d={d} pathLength={1} />
  </g>
);

const HeroFlowAnimation = () => (
  <div className="hf relative w-full" style={{ aspectRatio: `${HF_W} / ${HF_H}` }}>
    <img
      src="/assets/inboxta-hero-flow.webp"
      width={HF_W}
      height={HF_H}
      alt="InBoxta workflow: Gmail and Outlook emails flow through AI into drafts ready to approve, prioritized tasks, and Pending Work Zero achieved."
      className="absolute inset-0 block h-full w-full"
      fetchPriority="high"
      decoding="async"
    />
    <svg
      aria-hidden="true"
      className="hf-overlay absolute inset-0 h-full w-full"
      viewBox={`0 0 ${HF_W} ${HF_H}`}
      preserveAspectRatio="none"
    >
      <defs>
        <radialGradient id="hf-core-glow">
          <stop offset="0%" stopColor="#FFE680" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFD21F" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFD21F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hf-chip-glow">
          <stop offset="0%" stopColor="#9BE7FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9BE7FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hf-shine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hf-bar-clip">
          <rect x="1187" y="719" width="396" height="13" rx="6.5" />
        </clipPath>
      </defs>

      {/* Emails drift into the funnel */}
      {[0, 1.1, 2.2].map((delay) => (
        <g key={delay} className="hf-env" style={hfDelay(delay)}>
          <rect x="-30" y="-21" width="60" height="42" rx="5" fill="#F2F4F7" stroke="#C9CED6" strokeWidth="1.5" />
          <path d="M-28 -18 L0 5 L28 -18" fill="none" stroke="#AEB5BF" strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}

      {/* Funnel → U-pipe → chip, then chip → AI core */}
      <HfPulse d={HF_PIPE_IN} delay={0} className="hf-slow" />
      <circle className="hf-seq hf-flash" style={hfDelay(1.05)} cx="483" cy="463" r="62" fill="url(#hf-chip-glow)" />
      <HfPulse d={HF_CHIP_TO_CORE} delay={1.15} />
      {HF_STREAMS.map((y, i) => (
        <circle key={y} className="hf-stream" style={hfDelay(i * 0.3)} cx="540" cy={y} r="3.5" fill="#C4B5FD" />
      ))}

      {/* AI core: steady glow, plus a bright flash when the pulse arrives */}
      <circle className="hf-core-breathe" cx="808" cy="410" r="150" fill="url(#hf-core-glow)" />
      <circle className="hf-seq hf-flash" style={hfDelay(1.45)} cx="808" cy="410" r="210" fill="url(#hf-core-glow)" />

      {/* Outputs branch to the cards, which light up in turn */}
      {HF_OUTPUTS.map((o) => (
        <HfPulse key={o.d} d={o.d} delay={o.delay} />
      ))}
      {HF_CARDS.map((c) => (
        <g key={`${c.x}-${c.y}`} className="hf-seq hf-card" style={hfDelay(c.delay)}>
          <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={c.r} className="hf-card-halo" />
          <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={c.r} className="hf-card-line" />
        </g>
      ))}

      {/* Approve button invites a click; the 100% bar gets a shine */}
      <rect className="hf-seq hf-ring" style={hfDelay(3.0)} x="1193" y="258" width="188" height="49" rx="7" />
      <g clipPath="url(#hf-bar-clip)">
        <rect className="hf-seq hf-shine" style={hfDelay(3.8)} x="1100" y="716" width="90" height="19" fill="url(#hf-shine)" />
      </g>

      {/* Ambient sparkles around the core */}
      {HF_SPARKLES.map((s) => (
        <path
          key={`${s.x}-${s.y}`}
          className="hf-sparkle"
          style={hfDelay(s.delay)}
          transform={`translate(${s.x} ${s.y}) scale(${s.s})`}
          d="M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14 Z"
          fill="#FFF3B0"
        />
      ))}
    </svg>
  </div>
);

// --- HERO VIDEO ---
// Product workflow video (email → AI → drafts and tasks → Pending Work Zero), 1800×1080. Muted autoplay loop; with reduced
// motion it stays paused on its poster. If the video can't play, the animated still takes its place.
const HERO_VIDEO_W = 1800;
const HERO_VIDEO_H = 1080;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches
  );

  useEffect(() => {
    const query = window.matchMedia(reducedMotionQuery);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    video.play().catch((error: unknown) => {
      // Autoplay refused (e.g. data saver): the poster simply stays.
      if (error instanceof DOMException && error.name === 'NotAllowedError') return;
    });
  }, [reducedMotion]);

  if (failed) return <HeroFlowAnimation />;

  return (
    <video
      ref={videoRef}
      src="/assets/inboxta-hero-flow-video.mp4"
      poster="/assets/inboxta-hero-flow-video-poster.jpg"
      width={HERO_VIDEO_W}
      height={HERO_VIDEO_H}
      autoPlay={!reducedMotion}
      loop
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload={reducedMotion ? 'none' : 'auto'}
      onError={() => setFailed(true)}
      aria-label="InBoxta workflow: Gmail and Outlook emails flow through AI into drafts ready to approve or edit, prioritized tasks, and Pending Work Zero achieved."
      className="hero-video-blend block h-auto w-full object-contain"
      style={{ aspectRatio: `${HERO_VIDEO_W} / ${HERO_VIDEO_H}` }}
    />
  );
};

// --- HERO SECTION ---
const HeroSection = ({ onOpenModal }) => {
  return (
    <section
      data-theme="dark"
      className="tb-hero relative border-b subtle-grid-bg pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <span aria-hidden="true" className="hero-rings" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 text-left">
            {/* Gmail & Philosophy Pill */}
            <div
              className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent-primary)' }}>
                <Mail className="w-3.5 h-3.5" />
                Works with Gmail
              </span>
              <span>•</span>
              <span>Outlook coming soon</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline font-mono-code text-[11px]" style={{ color: 'var(--text-primary)' }}>
                Pending Work Zero
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] sm:leading-[1.08] lg:leading-[1.05] tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Your inbox is full.
              <br />
              <span className="hero-gold">Your work shouldn’t be.</span>
            </h1>

            {/* Supporting Text */}
            <p
              className="mt-5 max-w-lg text-base leading-relaxed sm:mt-6 sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              InBoxta turns your emails into organized actions, intelligent follow-ups, and clear
              priorities — so you always know what needs to get done.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onOpenModal('signup')}
                className="btn-accent btn-pulse flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base"
              >
                Start Free
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#how-it-works"
                className="flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                Explore How It Works
              </a>
            </div>

            {/* Trust Microcopy */}
            <p
              className="mt-4 text-xs flex items-center gap-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <span>AI prepares. You approve. Nothing is sent without your explicit click.</span>
            </p>

            {/* Credibility Indicators */}
            <div
              className="mt-8 grid grid-cols-1 gap-0 border-t pt-6 sm:grid-cols-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="pb-3 sm:pr-4 sm:pb-0">
                <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Pending Work Zero
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Tracks commitments, not unread badges
                </div>
              </div>
              <div
                className="border-t py-3 sm:border-l sm:border-t-0 sm:px-4 sm:py-0"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Strict Mailbox Privacy
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Admins never see user email content
                </div>
              </div>
              <div
                className="border-t pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Human-in-the-Loop AI
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Full control over every outgoing reply
                </div>
              </div>
            </div>
          </div>

          {/* Right: animated product workflow */}
          <div className="lg:col-span-6">
            {/* No frame: the video blends into the hero. Slightly larger than the column on desktop (extends toward the page edge). */}
            <div className="hero-video-wrap -mx-4 w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-3xl">
              <HeroVideo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- PROBLEM SECTION ---
// Three connected problem demonstrations + a benefits row. Interface previews are illustrative only.

type PjDelay = { d?: number };

const pjDelay = (d = 0) => ({ '--d': `${d}s` } as React.CSSProperties);

const PjWindow = ({ children, className = '', d = 0 }: { children: React.ReactNode; className?: string } & PjDelay) => (
  <div
    className={`pj-window pj-in rounded-2xl border ${className}`}
    style={{
      ...pjDelay(d),
      backgroundColor: 'var(--surface-primary)',
      borderColor: 'var(--border-subtle)',
    }}
  >
    {children}
  </div>
);

const PjIconTile = ({ icon: Icon, tone = 'neutral' }: { icon: React.ElementType; tone?: 'neutral' | 'accent' }) => (
  <span
    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
    style={
      tone === 'accent'
        ? { backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }
        : { backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }
    }
  >
    <Icon className="h-3.5 w-3.5" />
  </span>
);

const PJ_INBOX = [
  { icon: FileText, from: 'Weekly Newsletter', subject: 'Your product updates', time: '9:12' },
  { icon: FileCheck2, from: 'Approval Request', subject: 'Q4 budget sign-off', time: '10:05', important: true },
  { icon: BellRing, from: 'Automated Notification', subject: 'Payment processed', time: '10:21' },
];

const PjInboxVisual = () => (
  <PjWindow className="w-full p-3.5">
    <div className="flex items-center justify-between gap-2 px-1">
      <span className="flex items-center gap-2 text-[13px] font-bold" style={{ color: 'var(--text-primary)' }}>
        <Inbox className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
        Inbox
      </span>
      <span
        className="rounded-full px-2 py-0.5 font-mono-code text-[10px] font-semibold"
        style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }}
      >
        128 messages
      </span>
    </div>
    <ul className="mt-3 space-y-1.5">
      {PJ_INBOX.map((message, i) => (
        <li
          key={message.from}
          className={`pj-in flex items-center gap-2.5 rounded-xl border px-2.5 py-2 ${message.important ? 'pj-hl' : ''}`}
          style={{
            ...pjDelay(0.25 + i * 0.14),
            borderColor: message.important ? 'var(--accent-soft)' : 'transparent',
            backgroundColor: message.important ? 'var(--accent-tint)' : 'transparent',
          }}
        >
          <PjIconTile icon={message.icon} tone={message.important ? 'accent' : 'neutral'} />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5">
              <span className="truncate text-[11px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {message.from}
              </span>
            </span>
            <span className="block truncate text-[10px]" style={{ color: 'var(--text-secondary)' }}>
              {message.subject}
            </span>
          </span>
          {message.important ? (
            <span
              className="pj-pop pj-tag-important inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
              style={pjDelay(1.35)}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Important
            </span>
          ) : (
            <span className="shrink-0 font-mono-code text-[9px]" style={{ color: 'var(--text-secondary)' }}>
              {message.time}
            </span>
          )}
        </li>
      ))}
    </ul>
  </PjWindow>
);

const PjFollowUpVisual = () => (
  <PjWindow className="w-full p-4" d={0.1}>
    <div className="flex items-center gap-2.5">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
        style={{
          backgroundImage: 'linear-gradient(135deg, var(--accent-fill), var(--accent-secondary))',
          color: 'var(--on-accent)',
        }}
      >
        JD
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12px] font-bold" style={{ color: 'var(--text-primary)' }}>
          John Developer
        </span>
        <span className="block truncate text-[10px]" style={{ color: 'var(--text-secondary)' }}>
          to me
        </span>
      </span>
      <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--text-secondary)' }} />
    </div>

    <p className="mt-3 text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
      Re: Project Update
    </p>
    <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
      Can you share the latest version?
    </p>

    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
      <span className="flex items-center gap-1.5 text-[10px]" style={{ color: 'var(--text-secondary)' }}>
        <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
        Sent 3 days ago
      </span>
      <span
        className="pj-pop pj-tag-followup inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold"
        style={pjDelay(1.1)}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="pj-ping absolute inset-0 rounded-full bg-current" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-current" />
        </span>
        Follow-up needed
      </span>
    </div>
  </PjWindow>
);

const PjTaskVisual = () => (
  <div className="flex w-full flex-col">
    <PjWindow className="w-[90%] self-start p-3.5" d={0.1}>
      <div className="flex items-center gap-2.5">
        <PjIconTile icon={Mail} />
        <span className="text-[12px] font-bold" style={{ color: 'var(--text-primary)' }}>
          Project discussion
        </span>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        Please send the <span className="pj-mark">revised proposal</span> by{' '}
        <span className="pj-mark">Friday</span>.
      </p>
    </PjWindow>

    <svg className="pj-curve -my-1 ml-[22%] h-11 w-20" viewBox="0 0 80 44" fill="none" aria-hidden="true">
      <path
        className="pj-draw"
        style={pjDelay(0.75)}
        pathLength={1}
        d="M6 3 C 6 26, 40 34, 68 36"
        stroke="var(--accent-soft)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="pj-pop"
        style={pjDelay(1.15)}
        d="M62 30 L69 36 L61 41"
        stroke="var(--accent-primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

    <PjWindow className="w-[82%] self-end px-3 py-2.5" d={1.2}>
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
        >
          <ListChecks className="h-3.5 w-3.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>
            Task to review
          </span>
          <span className="flex items-center gap-1 text-[10px]" style={{ color: 'var(--text-secondary)' }}>
            <Calendar className="h-3 w-3" />
            Due: Friday
          </span>
        </span>
        <CheckCircle2 className="pj-pop h-4 w-4 shrink-0" style={{ ...pjDelay(1.6), color: 'var(--accent-primary)' }} />
      </div>
    </PjWindow>
  </div>
);

const PJ_CONNECTOR_PATHS = {
  right: { viewBox: '0 0 72 28', line: 'M3 18 C 22 4, 46 4, 64 15', head: 'M58 9 L65 15.5 L57 19' },
  down: { viewBox: '0 0 28 48', line: 'M14 3 C 4 16, 24 28, 14 42', head: 'M9 37 L14 43 L19 37' },
};

/**
 * Thin curved arrow joining two demonstrations (horizontal on desktop, vertical on smaller
 * screens). The line draws itself, the arrowhead lands, then a short highlight runs along it.
 * `absolute` times it from the row's reveal rather than its own column's stagger, so the
 * desktop arrows draw strictly one after the other.
 */
const PjConnector = ({ direction, d = 0, absolute = false }: { direction: 'right' | 'down'; d?: number; absolute?: boolean }) => {
  const { viewBox, line, head } = PJ_CONNECTOR_PATHS[direction];
  return (
    <svg
      className={direction === 'right' ? 'pj-connector-h' : 'pj-connector-v'}
      style={absolute ? ({ '--pj-base': '0s' } as React.CSSProperties) : undefined}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
    >
      <path className="pj-draw" style={pjDelay(d)} pathLength={1} d={line} stroke="var(--accent-soft)" strokeWidth="1.5" strokeLinecap="round" />
      <path className="pj-trail" style={pjDelay(d + 0.9)} pathLength={1} d={line} stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" />
      <path className="pj-pop" style={pjDelay(d + 0.85)} d={head} stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const PROBLEM_STAGES = [
  {
    num: '01',
    title: 'Important Emails Get Lost',
    desc: 'Important messages get buried under newsletters, notifications, and everyday emails.',
    Visual: PjInboxVisual,
    popup: { icon: FileCheck2, tone: 'pj-tag-important', title: 'Important email buried', detail: 'Q4 budget sign-off · 1 of 128 messages' },
  },
  {
    num: '02',
    title: 'Replies Get Forgotten',
    desc: 'You wait for responses, forget to follow up, and lose track of conversations that need attention.',
    Visual: PjFollowUpVisual,
    popup: { icon: Clock, tone: 'pj-tag-followup', title: 'No reply for 3 days', detail: 'Re: Project Update · John Developer' },
  },
  {
    num: '03',
    title: 'Tasks Hide Inside Emails',
    desc: 'Deadlines, requests, and commitments stay buried in email conversations instead of becoming actionable work.',
    Visual: PjTaskVisual,
    popup: { icon: ListChecks, tone: 'pj-tag-accent', title: 'Request hidden in a thread', detail: 'Revised proposal · due Friday' },
  },
];

/** Floating detail card revealed above a problem's preview while that problem is hovered / tapped. */
const PjPopup = ({ icon: Icon, tone, title, detail }: (typeof PROBLEM_STAGES)[number]['popup']) => (
  <div className="pj-popup rounded-xl border px-3 py-2" style={{ backgroundColor: 'var(--surface-primary)', borderColor: 'var(--border-subtle)' }}>
    <div className="flex items-center gap-2.5">
      <span className={`${tone} flex h-7 w-7 shrink-0 items-center justify-center rounded-lg`}>
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="min-w-0 text-left">
        <span className="block truncate text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>
          {title}
        </span>
        <span className="block truncate text-[10px]" style={{ color: 'var(--text-secondary)' }}>
          {detail}
        </span>
      </span>
    </div>
  </div>
);

const PROBLEM_BENEFITS = [
  { icon: Search, text: 'Find Important Conversations Faster' },
  { icon: Bell, text: 'Keep Pending Conversations Visible' },
  { icon: CheckCircle2, text: 'Turn Requests Into Trackable Work' },
];

const ProblemSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  // The one problem whose preview is lifted with its popup (hover on mouse, tap on touch).
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const pointerTypeRef = useRef('mouse');

  useEffect(() => {
    if (activeStage === null) return;
    // Touch: tapping anywhere outside the open problem closes it; Escape closes it for everyone.
    const onPointerDown = (event: PointerEvent) => {
      const stage = (event.target as Element | null)?.closest?.('[data-pj-stage]');
      if (!stage || Number(stage.getAttribute('data-pj-stage')) !== activeStage) setActiveStage(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveStage(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStage]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const zones = Array.from(section.querySelectorAll<HTMLElement>('[data-pj-reveal]'));

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // Reduced motion: everything is shown in its final state, without entrance or ambient motion.
      zones.forEach((zone) => zone.classList.add('is-in'));
      return;
    }

    // Each zone animates once, as it scrolls into view, and is then left alone (no replays).
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
    );
    zones.forEach((zone) => revealObserver.observe(zone));

    // The gentle ambient motion only runs while the section is on screen.
    const ambientObserver = new IntersectionObserver((entries) => {
      setIsPlaying(entries.some((entry) => entry.isIntersecting));
    });
    ambientObserver.observe(section);

    return () => {
      revealObserver.disconnect();
      ambientObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="product"
      ref={sectionRef}
      className={`pj relative isolate overflow-hidden border-b py-14 lg:py-20 ${isPlaying ? 'is-playing' : ''}`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Decorative background: soft corner shapes and a dot pattern. */}
      <div aria-hidden="true" className="pj-bg pointer-events-none absolute inset-0 -z-10">
        <span className="pj-shape pj-shape-tl" />
        <span className="pj-shape pj-shape-br" />
        <span className="pj-dots" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pj-zone mx-auto max-w-3xl text-center" data-pj-reveal>
          <span
            className="pj-in inline-block text-xs font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >
            THE PROBLEM WITH EMAIL
          </span>
          <h2
            className="font-display mt-3 text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="pj-mask">
              <span className="pj-line-in" style={pjDelay(0.12)}>Your inbox creates work.</span>
            </span>
            <span className="pj-mask">
              <span className="pj-line-in" style={pjDelay(0.26)}>
                InBoxta helps you <span className="pj-sheen" style={pjDelay(0.75)}>stay on top</span> of it.
              </span>
            </span>
          </h2>
          <p
            className="pj-in mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed sm:text-base"
            style={{ ...pjDelay(0.5), color: 'var(--text-secondary)' }}
          >
            Important emails, pending replies, and hidden tasks shouldn't get lost in your inbox.
          </p>
        </div>

        <ol className="pj-list mt-10 lg:mt-14">
          {PROBLEM_STAGES.map((stage, index) => {
            const Visual = stage.Visual;
            const isLast = index === PROBLEM_STAGES.length - 1;
            return (
              <li
                key={stage.num}
                className="pj-stage pj-zone"
                // An attribute, not a class: the reveal observer owns this element's class list.
                data-active={activeStage === index ? '' : undefined}
                data-pj-reveal
                data-pj-stage={index}
                style={{ '--pj-base': `${index * 0.15}s` } as React.CSSProperties}
                onPointerEnter={(event) => {
                  pointerTypeRef.current = event.pointerType;
                  if (event.pointerType !== 'touch') setActiveStage(index);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== 'touch') setActiveStage((current) => (current === index ? null : current));
                }}
                onPointerDown={(event) => {
                  pointerTypeRef.current = event.pointerType;
                }}
                onClick={() => {
                  // Mouse already opened it on hover; a tap toggles it.
                  if (pointerTypeRef.current === 'touch') setActiveStage((current) => (current === index ? null : index));
                }}
              >
                <div className="pj-text pj-in">
                  <span
                    className="font-mono-code text-[11px] font-semibold tracking-[0.18em]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span className="sr-only">Problem </span>
                    {stage.num}
                  </span>
                  <h3
                    className="font-display mt-1.5 text-lg font-bold sm:text-xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {stage.desc}
                  </p>
                </div>

                <div className="pj-visual" aria-hidden="true">
                  <Sparkles className="pj-twinkle pj-twinkle-a h-3.5 w-3.5" />
                  <Sparkles className="pj-twinkle pj-twinkle-b h-2.5 w-2.5" />
                  <div className="pj-float w-full">
                    <div className="pj-lift">
                      <PjPopup {...stage.popup} />
                      <Visual />
                    </div>
                  </div>
                  {!isLast && <PjConnector direction="right" d={1.1 + index * 1.15} absolute />}
                </div>

                {!isLast && (
                  <div className="pj-vconnector" aria-hidden="true">
                    <PjConnector direction="down" d={0.9} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="pj-zone mx-auto mt-12 max-w-4xl lg:mt-16" data-pj-reveal>
          <div className="flex items-center gap-4" aria-hidden="true">
            <span className="pj-grow-l h-px flex-1" style={{ backgroundImage: 'linear-gradient(90deg, transparent, var(--accent-soft))' }} />
            <span
              className="pj-spin-in flex h-8 w-8 items-center justify-center rounded-full"
              style={{ ...pjDelay(0.3), backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="pj-grow-r h-px flex-1" style={{ backgroundImage: 'linear-gradient(90deg, var(--accent-soft), transparent)' }} />
          </div>

          <h3
            className="pj-in font-display mt-5 text-balance text-center text-lg font-bold sm:text-xl"
            style={{ ...pjDelay(0.45), color: 'var(--text-primary)' }}
          >
            A more organized way to manage email work
          </h3>

          <ul className="pj-benefits mt-6">
            {PROBLEM_BENEFITS.map(({ icon: Icon, text }, i) => (
              <li key={text} className="pj-benefit pj-in" style={pjDelay(0.65 + i * 0.14)}>
                <span
                  className="pj-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ ...pjDelay(0.75 + i * 0.14), backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {text}
                </span>
              </li>
            ))}
          </ul>

          <p className="pj-in mt-8 text-center text-xs" style={{ ...pjDelay(1.1), color: 'var(--text-secondary)' }}>
            Interface previews are illustrative examples of the intended experience.
          </p>
        </div>
      </div>
    </section>
  );
};

// --- HOW IT WORKS SECTION ---
type WorkflowVisual = {
  /** Path to a product screenshot or illustration, e.g. '/screenshots/connect-inbox.png'. */
  src: string;
  alt: string;
};

type WorkflowStep = {
  num: string;
  title: string;
  status: string;
  desc: string;
  icon: React.ElementType;
  points: string[];
  visualDirection: string;
  /** Add a screenshot here once the product is available; the reserved frame is used until then. */
  visual?: WorkflowVisual;
};

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    num: '01',
    title: 'Connect Your Inbox',
    status: 'Setup',
    desc: 'Bring your email conversations into one organized workspace. Connect your mailbox and bring your email communication together in one place.',
    icon: Mail,
    points: ['One organized workspace', 'Communication in one place', 'Your mailbox stays under your control'],
    visualDirection: 'Email connection interface',
  },
  {
    num: '02',
    title: 'AI Understands Your Emails',
    status: 'AI analysis',
    desc: 'Inboxta AI analyzes your email conversations to identify important messages, requests, deadlines and follow-up opportunities.',
    icon: Sparkles,
    points: ['Important messages', 'Requests and deadlines', 'Follow-up opportunities'],
    visualDirection: 'AI email analysis and insights',
  },
  {
    num: '03',
    title: 'Review Suggested Actions',
    status: 'Your review',
    desc: 'Review AI-generated task suggestions, contextual reply drafts and follow-up recommendations before taking action.',
    icon: ListChecks,
    points: ['Suggested tasks', 'Contextual reply drafts', 'Follow-up recommendations'],
    visualDirection: 'Suggested tasks and reply drafts',
  },
  {
    num: '04',
    title: 'Stay in Control',
    status: 'Human approval',
    desc: 'You remain in control of your inbox. Review and approve suggested actions before anything proceeds.',
    icon: ShieldCheck,
    points: ['Approve before anything proceeds', 'Human-in-the-loop by design', 'Nothing is sent automatically'],
    visualDirection: 'Approval and human-review workflow',
  },
];

// --- How It Works: step animations ---
// Conceptual, illustrative scenes only — nothing here connects to, reads or sends real email.
// Each scene is mounted only while its step is active, so switching steps restarts the
// new scene and fully stops the previous one. Timing is driven by CSS animation delays.

/**
 * Animation timing helper: delay (and optional duration) in ms, counted from the moment the
 * scene starts. --hiw-t0 holds the scene back until its card has finished coming forward.
 */
const at = (delay: number, duration?: number): React.CSSProperties => ({
  animationDelay: `calc(var(--hiw-t0, 0ms) + ${delay}ms)`,
  ...(duration ? { animationDuration: `${duration}ms` } : {}),
});

/** Like `at`, but starts immediately — for feedback that answers a click. */
const atNow = (delay: number, duration?: number): React.CSSProperties => ({
  animationDelay: `${delay}ms`,
  ...(duration ? { animationDuration: `${duration}ms` } : {}),
});

const sceneSurface: React.CSSProperties = {
  backgroundColor: 'var(--surface-primary)',
  borderColor: 'var(--border-subtle)',
  boxShadow: 'var(--shadow-sm)',
};

const SceneAvatar = ({ initials }: { initials: string }) => (
  <span
    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
    style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
  >
    {initials}
  </span>
);

const SceneHighlight = ({ children, delay, tone = 'primary' }: { children: React.ReactNode; delay: number; tone?: 'primary' | 'secondary' }) => {
  const tint = tone === 'primary' ? 'var(--accent-tint-strong)' : 'var(--hc-tint)';
  return (
    <span
      className="hiw-anim hiw-a-mark rounded px-0.5 font-medium"
      style={{
        backgroundImage: `linear-gradient(${tint}, ${tint})`,
        backgroundRepeat: 'no-repeat',
        color: 'var(--text-primary)',
        ...at(delay, 700),
      }}
    >
      {children}
    </span>
  );
};

/** Small square icon tile used inside the scenes; `tone` picks the step's accent colour. */
const SceneTile = ({
  icon: Icon,
  tone = 'brand',
  className = '',
}: {
  icon: React.ElementType;
  tone?: 'brand' | 'hue' | 'hue2' | 'gradient';
  className?: string;
}) => {
  const tones: Record<string, React.CSSProperties> = {
    brand: { backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' },
    hue: { backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)' },
    hue2: { backgroundColor: 'var(--hc2-tint)', color: 'var(--hc2-ink)' },
    gradient: {
      backgroundImage: 'linear-gradient(135deg, var(--hc-lav), var(--hc))',
      color: 'var(--on-accent)',
    },
  };
  return (
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg sm:h-8 sm:w-8 ${className}`}
      style={tones[tone]}
    >
      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
    </span>
  );
};

const SceneSpinner = ({ className = '', style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} style={style} fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
    <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CONNECT_ROWS = [
  { from: 'Alex Lee', subject: 'Re: Q3 proposal', time: '9:41', tone: 'var(--hc)' },
  { from: 'Priya Nair', subject: 'Contract review', time: '9:58', tone: 'var(--hc-lav)' },
  { from: 'Team updates', subject: 'Weekly sync notes', time: '10:12', tone: 'var(--hc)' },
];

/** Step 01 (lavender + sky) — messages flow from the mailbox into an inbox that fills in, then connects. */
const ConnectInboxScene = () => (
  <div className="flex w-full max-w-[520px] flex-col items-center gap-3 sm:gap-5">
    <div className="flex w-full items-center">
      <div className="hiw-anim hiw-a-pop flex w-14 shrink-0 flex-col items-center gap-1.5 sm:w-24" style={at(0)}>
        <span
          className="relative flex h-11 w-11 items-center justify-center rounded-2xl sm:h-16 sm:w-16"
          style={{
            backgroundImage: 'linear-gradient(135deg, var(--hc), var(--hc-lav))',
            color: 'var(--on-accent)',
          }}
        >
          <Mail className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span className="text-[10px] font-medium sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
          Your mailbox
        </span>
      </div>

      {/* Flow lane: messages travel along an arc into the inbox. */}
      <div className="relative mx-1.5 h-16 min-w-0 flex-1 sm:mx-4 sm:h-24">
        <span
          className="hiw-anim hiw-loop-dash absolute inset-x-0 top-1/2 h-px"
          style={{
            backgroundImage: 'linear-gradient(90deg, var(--hc) 50%, transparent 50%)',
            backgroundSize: '8px 1px',
            opacity: 0.7,
          }}
        />
        {[700, 1050, 1400].map((delay, i) => (
          <span
            key={delay}
            className="hiw-anim hiw-a-fly absolute -ml-3 flex h-6 w-6 items-center justify-center rounded-lg sm:-ml-3.5 sm:h-7 sm:w-7"
            style={
              {
                '--y0': `${22 + i * 28}%`,
                backgroundColor: i === 1 ? 'var(--hc-lav)' : 'var(--hc)',
                color: 'var(--on-accent)',
                ...at(delay, 900),
              } as React.CSSProperties
            }
          >
            <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
        ))}
      </div>

      <div
        className="hiw-anim hiw-a-fade-up w-[56%] shrink-0 overflow-hidden rounded-xl border sm:w-[54%]"
        style={{ ...sceneSurface, ...at(150) }}
      >
        <div className="flex items-center gap-2 border-b px-2.5 py-2 sm:px-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
          <Inbox className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" style={{ color: 'var(--hc-ink)' }} aria-hidden="true" />
          <span className="truncate text-[10px] font-semibold sm:text-xs" style={{ color: 'var(--text-primary)' }}>
            InBoxta inbox
          </span>
          <span className="relative ml-auto flex h-4 w-4 shrink-0 items-center justify-center" style={{ color: 'var(--hc-ink)' }}>
            <span className="hiw-anim hiw-a-out absolute flex" style={at(2350, 250)}>
              <SceneSpinner className="hiw-anim hiw-loop-spin" />
            </span>
            <span
              className="hiw-anim hiw-a-pop flex h-4 w-4 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--hc-ink)', color: 'var(--surface-primary)', ...at(2450) }}
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
            </span>
          </span>
        </div>
        <ul className="space-y-0.5 p-1.5 sm:space-y-1 sm:p-2">
          {CONNECT_ROWS.map((row, i) => (
            <li
              key={row.from}
              className="hiw-anim hiw-a-slide-r flex items-center gap-2 rounded-md px-1.5 py-1 sm:px-2 sm:py-1.5"
              style={at(1450 + i * 350)}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: row.tone }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[10px] font-semibold sm:text-[11px]" style={{ color: 'var(--text-primary)' }}>
                  {row.from}
                </span>
                <span className="block truncate text-[9px] sm:text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                  {row.subject}
                </span>
              </span>
              <span className="hidden shrink-0 font-mono-code text-[9px] sm:inline" style={{ color: 'var(--text-secondary)' }}>
                {row.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <span
      className="hiw-anim hiw-a-pop inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
      style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)', ...at(2600) }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--hc-ink)' }} />
      Inbox connected
    </span>
  </div>
);

/** Step 02 (purple + cyan) — a scanning beam passes over the email, highlights key details, then lists what it found. */
const AnalyzeEmailScene = () => (
  <div className="flex w-full max-w-[520px] flex-col items-center gap-3 sm:gap-4">
    <div
      className="hiw-anim hiw-a-fade-up relative w-full overflow-hidden rounded-xl border px-3.5 py-3 sm:px-5 sm:py-4"
      style={{ ...sceneSurface, ...at(0) }}
    >
      <div className="flex items-center gap-2.5">
        <SceneAvatar initials="AL" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11px] font-semibold sm:text-xs" style={{ color: 'var(--text-primary)' }}>Alex Lee</div>
          <div className="truncate text-[10px] sm:text-[11px]" style={{ color: 'var(--text-secondary)' }}>Re: Q3 proposal</div>
        </div>
        <span className="relative inline-flex h-5 shrink-0 items-center">
          <span
            className="hiw-anim hiw-a-out inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)', ...at(2050, 250) }}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Analyzing
          </span>
          <span
            className="hiw-anim hiw-a-pop absolute right-0 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{
              backgroundImage: 'linear-gradient(90deg, var(--hc-lav), var(--hc))',
              color: 'var(--on-accent)',
              ...at(2200),
            }}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />3 insights
          </span>
        </span>
      </div>
      <p className="mt-2.5 text-[11px] leading-relaxed sm:mt-3 sm:text-[13px]" style={{ color: 'var(--text-secondary)' }}>
        Thanks for the call today.{' '}
        <SceneHighlight delay={900}>Could you send the revised proposal</SceneHighlight>{' '}
        <SceneHighlight delay={1350} tone="secondary">by Friday at 4 PM</SceneHighlight>?{' '}
        <SceneHighlight delay={1750}>Happy to review it together after.</SceneHighlight>
      </p>
      <div className="mt-2.5 hidden space-y-1.5 sm:block" aria-hidden="true">
        <span className="block h-1.5 w-11/12 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
        <span className="block h-1.5 w-7/12 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
      </div>

      {/* Scanning line with a light trail. */}
      <span
        className="hiw-anim hiw-a-sweep pointer-events-none absolute inset-y-0 w-0.5"
        style={{
          backgroundImage: 'linear-gradient(180deg, transparent, var(--hc), transparent)',
          ...at(300, 1700),
        }}
      >
        <span
          className="absolute inset-y-0 right-full w-16"
          style={{ backgroundImage: 'linear-gradient(90deg, transparent, var(--hc-tint))' }}
        />
      </span>
    </div>

    <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
      {[
        { icon: MessageSquare, text: 'Request: revised proposal', tone: 'brand' as const, delay: 2350 },
        { icon: Clock, text: 'Deadline: Fri, 4 PM', tone: 'hue' as const, delay: 2600 },
        { icon: BellRing, text: 'Follow-up suggested', tone: 'hue2' as const, delay: 2850 },
      ].map(({ icon: Icon, text, tone, delay }) => (
        <span
          key={text}
          className="hiw-anim hiw-a-extract inline-flex items-center gap-1.5 rounded-full border py-0.5 pl-0.5 pr-2.5 text-[10px] font-medium sm:text-xs"
          style={{ ...sceneSurface, color: 'var(--text-primary)', ...at(delay) }}
        >
          <SceneTile icon={Icon} tone={tone} className="!h-5 !w-5 rounded-full sm:!h-6 sm:!w-6" />
          {text}
        </span>
      ))}
    </div>
  </div>
);

const SuggestionRow = ({
  icon: Icon,
  label,
  tone,
  motion,
  delay,
  trailing,
  children,
}: {
  icon: React.ElementType;
  label: string;
  tone: 'brand' | 'hue' | 'hue2';
  motion: 'l' | 'r';
  delay: number;
  trailing?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className={`hiw-anim hiw-a-slide-${motion} flex items-center gap-2.5 sm:gap-3`} style={at(delay)}>
    <SceneTile icon={Icon} tone={tone} />
    <div className="min-w-0 flex-1">
      <div className="text-[9px] font-mono-code font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </div>
      <div className="truncate text-[11px] sm:text-[13px]" style={{ color: 'var(--text-primary)' }}>{children}</div>
    </div>
    {trailing}
  </div>
);

/** Step 03 (yellow + amber) — task, reply draft and follow-up slide in for review. */
const SuggestedActionsScene = () => (
  <div
    className="hiw-anim hiw-a-fade-up w-full max-w-[520px] overflow-hidden rounded-xl border"
    style={{ ...sceneSurface, ...at(0) }}
  >
    <div className="flex items-center gap-2.5 border-b px-3.5 py-2 sm:px-5 sm:py-3" style={{ borderColor: 'var(--border-subtle)' }}>
      <SceneAvatar initials="AL" />
      <p className="min-w-0 flex-1 truncate text-[11px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Alex Lee</span> · Could you send the revised proposal by Friday?
      </p>
      <span
        className="hiw-anim hiw-a-pop inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold"
        style={{ backgroundColor: 'var(--hc2-tint)', color: 'var(--hc2-ink)', ...at(2900) }}
      >
        <span className="hiw-anim hiw-loop-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--hc2)', ...at(3000) }} />
        3 to review
      </span>
    </div>

    <div className="space-y-1.5 px-3.5 py-2 sm:space-y-3 sm:px-5 sm:py-4">
      <SuggestionRow
        icon={ListChecks}
        label="Suggested task"
        tone="hue"
        motion="l"
        delay={650}
        trailing={
          <span
            className="hiw-anim hiw-a-pop shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)', ...at(1000) }}
          >
            Due Fri
          </span>
        }
      >
        Send the revised proposal
      </SuggestionRow>
      <SuggestionRow icon={Send} label="Reply draft" tone="brand" motion="r" delay={1150}>
        <span className="hiw-anim hiw-a-type inline-block" style={at(1350, 1200)}>
          Hi Alex, I'll share the revised proposal by Friday.
        </span>
      </SuggestionRow>
      <SuggestionRow
        icon={BellRing}
        label="Follow-up"
        tone="hue2"
        motion="l"
        delay={2350}
        trailing={
          <span
            className="hiw-anim hiw-a-pop inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--hc2-tint)', color: 'var(--hc2-ink)', ...at(2700) }}
          >
            <Clock className="h-3 w-3" aria-hidden="true" />
            Thu
          </span>
        }
      >
        Check in Thursday if there's no reply
      </SuggestionRow>
    </div>

    <div className="flex items-center justify-between gap-3 border-t px-3.5 py-2 sm:px-5 sm:py-3" style={{ borderColor: 'var(--border-subtle)' }}>
      <span className="hiw-anim hiw-a-fade truncate text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)', ...at(2950) }}>
        Suggestions only · nothing happens until you review
      </span>
      <span
        className="hiw-anim hiw-a-pop hiw-a-glow inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold sm:text-xs"
        style={{
          backgroundImage: 'linear-gradient(135deg, var(--hc-lav), var(--accent-fill-hover))',
          color: 'var(--on-accent)',
          ...at(3100),
        }}
      >
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        Review
      </span>
    </div>
  </div>
);

/**
 * Step 04 (purple + soft green) — an approval request. The Approve control is a real button that
 * plays a confirmation animation; it is a demo only and nothing is sent.
 */
const ApprovalScene = ({ interactive = false }: { interactive?: boolean }) => {
  const [approved, setApproved] = useState(false);

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center">
      <div
        className="hiw-anim hiw-a-fade-up hiw-approval relative w-full rounded-xl border px-3.5 py-3 sm:px-5 sm:py-4"
        style={{
          ...sceneSurface,
          borderColor: approved ? 'var(--hc)' : 'var(--border-subtle)',
          ...at(0),
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[9px] font-mono-code font-semibold uppercase tracking-wider sm:text-[10px]" style={{ color: 'var(--text-secondary)' }}>
            Approval request
          </span>
          {approved ? (
            <span
              className="hiw-anim hiw-a-pop inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)' }}
            >
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              Approved
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }}
            >
              <Clock className="h-3 w-3" aria-hidden="true" />
              Pending
            </span>
          )}
        </div>
        <div className="mt-1.5 text-xs font-semibold sm:mt-2 sm:text-sm" style={{ color: 'var(--text-primary)' }}>
          Send reply draft to Alex Lee
        </div>
        <p
          className="hiw-anim hiw-a-fade mt-1.5 truncate border-l-2 pl-2 text-[10px] sm:mt-2 sm:text-xs"
          style={{ borderColor: 'var(--accent-soft)', color: 'var(--text-secondary)', ...at(350) }}
        >
          “Hi Alex, I'll share the revised proposal by Friday.”
        </p>

        <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4">
          <span className="min-w-0" aria-live="polite">
          {approved ? (
            <span className="hiw-anim hiw-a-fade-up inline-flex min-w-0 items-center gap-2 text-[10px] font-medium sm:text-xs" style={{ color: 'var(--hc-ink)' }}>
              <span
                className="hiw-anim hiw-a-pop flex h-6 w-6 shrink-0 items-center justify-center rounded-full sm:h-7 sm:w-7"
                style={{ backgroundColor: 'var(--hc-solid)', color: '#FFFFFF' }}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                Approved by you
                <span className="block text-[9px] font-normal sm:text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Demo only · nothing was sent
                </span>
              </span>
            </span>
          ) : (
            <span className="hiw-anim hiw-a-fade inline-flex items-center gap-2 text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)', ...at(600) }}>
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7"
                style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
              >
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              You're reviewing
            </span>
          )}
          </span>

          <span className="flex items-center gap-2">
            <span
              className="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold sm:px-3 sm:text-xs"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)', opacity: approved ? 0.5 : 1 }}
            >
              Decline
            </span>
            <button
              type="button"
              onClick={() => setApproved(true)}
              disabled={approved}
              tabIndex={interactive ? 0 : -1}
              aria-label={approved ? 'Approved (demo)' : 'Approve (demo — nothing is sent)'}
              className={`hiw-approve relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] focus-visible:ring-offset-2 sm:px-3 sm:text-xs ${
                approved ? 'is-approved' : ''
              }`}
            >
              {!approved && <span className="hiw-anim hiw-loop-halo pointer-events-none absolute inset-0 rounded-lg" aria-hidden="true" />}
              {approved ? (
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="hiw-anim hiw-a-draw"
                    style={atNow(100, 450)}
                  />
                </svg>
              ) : (
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              )}
              {approved ? 'Approved' : 'Approve'}
            </button>
          </span>
        </div>
      </div>

    </div>
  );
};

const WORKFLOW_SCENES: Record<string, React.ComponentType<{ interactive?: boolean }>> = {
  '01': ConnectInboxScene,
  '02': AnalyzeEmailScene,
  '03': SuggestedActionsScene,
  '04': ApprovalScene,
};

/**
 * Media area at the top of the presentation container. Keeps a fixed aspect ratio so
 * future screenshots or animations drop in without shifting the layout. Plays the
 * step's illustrative animation until `step.visual` (a real screenshot) is provided.
 */
const WorkflowStepMedia = ({ step, isActive, isPlaying }: { step: WorkflowStep; isActive: boolean; isPlaying: boolean }) => {
  const [runId, setRunId] = useState(0);
  // The foreground scene plays once the section is on screen; until then it shows its finished frame.
  const plays = isActive && isPlaying;
  const Scene = WORKFLOW_SCENES[step.num];

  return (
    <div className="hiw-media relative aspect-[4/3] max-h-[max(200px,calc(100svh_-_440px))] w-full sm:aspect-[16/9] xl:aspect-[2/1]">
      {step.visual ? (
        <img
          src={step.visual.src}
          alt={step.visual.alt}
          className="absolute inset-0 h-full w-full rounded-2xl object-cover object-top"
          style={{ boxShadow: 'var(--shadow-md)' }}
          loading="lazy"
        />
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 rounded-2xl" style={{ backgroundColor: 'var(--accent-tint)' }} />
          <div
            key={plays ? `play-${runId}` : 'static'}
            role="group"
            aria-label={`Illustrative demo: ${step.visualDirection}`}
            className={`hiw-scene absolute inset-0 flex items-center justify-center px-1 pb-7 sm:px-8 sm:pb-8 ${plays ? '' : 'hiw-static'}`}
          >
            {Scene && <Scene interactive={isActive} />}
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 px-1">
            <span className="text-[10px] font-mono-code uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Illustrative demo
            </span>
            {isActive && (
              <button
                type="button"
                onClick={() => setRunId((id) => id + 1)}
                className="hiw-replay flex h-6 w-6 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)]"
                style={{ color: 'var(--text-secondary)' }}
                aria-label="Replay animation"
                title="Replay animation"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

type CardMotion = 'enter' | 'leave' | null;

/**
 * One step as a card in the 3D stack. `depth` 0 is the foreground card; higher depths sit
 * further back. Resting poses come from CSS (driven by --d); the card that comes forward
 * and the one that goes back additionally run a one-off 3D keyframe flip.
 */
const WorkflowCard = ({
  step,
  depth,
  fromDepth,
  motion,
  flip,
  isPlaying,
}: {
  step: WorkflowStep;
  depth: number;
  fromDepth: number;
  motion: CardMotion;
  flip: number;
  isPlaying: boolean;
}) => {
  const isActive = depth === 0;
  const Icon = step.icon;

  return (
    <article
      id={isActive ? 'hiw-panel' : undefined}
      role={isActive ? 'tabpanel' : undefined}
      aria-labelledby={isActive ? `hiw-tab-${step.num}` : undefined}
      aria-hidden={isActive ? undefined : true}
      className={`hiw-card hiw-stage hiw-t${Number(step.num)} overflow-hidden rounded-3xl border ${isActive ? 'is-active' : ''}`}
      style={
        {
          '--d': depth,
          '--d-from': fromDepth,
          borderColor: 'var(--border-subtle)',
          // Alternate between two identical keyframe sets so a new flip always restarts.
          animationName: motion ? `hiw-card-${motion}-${flip % 2 ? 'b' : 'a'}` : undefined,
        } as React.CSSProperties
      }
    >
      <div className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-6">
        <div className="flex items-center gap-3">
          <div className="hiw-card-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            className="text-[11px] font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >
            Step {step.num} · {step.status}
          </span>
        </div>
        <span className="text-xs font-mono-code" style={{ color: 'var(--text-secondary)' }}>
          {step.num} / {String(WORKFLOW_STEPS.length).padStart(2, '0')}
        </span>
      </div>

      {/* TOP — media area */}
      <div className="mt-4 px-5 sm:mt-5 sm:px-8">
        <WorkflowStepMedia step={step} isActive={isActive} isPlaying={isPlaying} />
      </div>

      {/* BOTTOM — step information */}
      <div className="hiw-card-info px-5 pb-7 pt-6 sm:px-8 sm:pb-8 sm:pt-6">
        <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
          {step.title}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
          {step.desc}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {step.points.map((point) => (
            <li key={point} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--hc-ink)' }} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

const HowItWorks = () => {
  const [stack, setStack] = useState({ active: 0, prev: -1, flips: 0 });
  const activeStep = stack.active;
  const [isRevealed, setIsRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsRevealed(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      // Viewport-based so the taller scroll-driven section reveals at the same point as before.
      { threshold: 0, rootMargin: '0px 0px -20% 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven steps: the grid stays sticky while the track scrolls past, and each
  // quarter of the extra scroll distance activates one step. Only used when the sticky
  // content fits in the viewport; otherwise the section keeps its click-only layout.
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [scrollLayout, setScrollLayout] = useState({ fits: false, top: 0, span: 0 });
  const scrollLayoutRef = useRef(scrollLayout);
  scrollLayoutRef.current = scrollLayout;
  const lockRef = useRef<{ step: number; until: number } | null>(null);

  const activateStep = (next: number) => {
    setStack((current) =>
      current.active === next ? current : { active: next, prev: current.active, flips: current.flips + 1 }
    );
  };

  const stepFromScroll = () => {
    const track = trackRef.current;
    const { fits, top, span } = scrollLayoutRef.current;
    if (!track || !fits || !span) return null;
    const scrolled = top - track.getBoundingClientRect().top;
    return Math.min(WORKFLOW_STEPS.length - 1, Math.max(0, Math.floor(scrolled / span)));
  };

  useEffect(() => {
    const sticky = stickyRef.current;
    if (!sticky) return;

    const measure = () => {
      const nav = document.querySelector('header')?.getBoundingClientRect().height ?? 64;
      const vh = window.innerHeight;
      const height = sticky.offsetHeight;
      const fits = height + nav + 24 <= vh;
      const top = fits ? Math.round(nav + Math.max(12, (vh - nav - height) / 2)) : 0;
      const span = fits ? Math.round(vh * 0.55) : 0;
      setScrollLayout((prev) =>
        prev.fits === fits && prev.top === top && prev.span === span ? prev : { fits, top, span }
      );
    };

    measure();
    window.addEventListener('resize', measure);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(sticky);
    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!scrollLayout.fits) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const step = stepFromScroll();
      if (step === null) return;
      const lock = lockRef.current;
      if (lock) {
        // A click-initiated scroll is in flight: ignore the steps it passes through.
        if (step !== lock.step && performance.now() < lock.until) return;
        lockRef.current = null;
      }
      activateStep(step);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scrollLayout]);

  const selectStep = (index: number, moveFocus = false) => {
    const count = WORKFLOW_STEPS.length;
    const next = (index + count) % count;
    activateStep(next);
    if (moveFocus) tabRefs.current[next]?.focus({ preventScroll: true });

    const track = trackRef.current;
    const { fits, top, span } = scrollLayoutRef.current;
    if (!track || !fits) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const target = Math.round(trackTop - top + (next + 0.25) * span);
    if (Math.abs(target - window.scrollY) < 2) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    lockRef.current = { step: next, until: performance.now() + 1400 };
    window.scrollTo({ top: target, behavior: (reduce ? 'instant' : 'smooth') as ScrollBehavior });
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      selectStep(index + 1, true);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      selectStep(index - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectStep(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectStep(WORKFLOW_STEPS.length - 1, true);
    }
  };

  // Fill reaches the centre of the active step's marker.
  const progress = `${((activeStep + 0.5) / WORKFLOW_STEPS.length) * 100}%`;
  // Horizontal (mobile) rail runs between the first and last markers.
  const progressX = `${(activeStep / (WORKFLOW_STEPS.length - 1)) * 100}%`;
  const { fits: scrollDriven, top: stickyTop, span: stepSpan } = scrollLayout;

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="overflow-x-clip border-t border-b py-14 lg:py-20"
      style={{
        backgroundColor: 'var(--surface-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`hiw-reveal mx-auto max-w-3xl text-center ${isRevealed ? 'is-visible' : ''}`}>
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >
            HOW IT WORKS
          </span>
          <h2
            className="font-display mt-2 text-balance text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            From inbox overload to <span className="hl-mark">organized action</span> in four steps.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Discover how InBoxta is designed to transform everyday email conversations into organized priorities, actionable work, and smarter follow-ups.
          </p>
          <p className="mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Conceptual workflow preview - this page does not connect to an email account.
          </p>
        </div>

        <div ref={trackRef} className="mt-8 md:mt-12">
        <div
          ref={stickyRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] md:gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-14"
          style={scrollDriven ? { position: 'sticky', top: stickyTop } : undefined}
        >
          {/* LEFT — minimal step navigation */}
          <div
            className={`hiw-reveal hiw-reveal-delay-1 md:self-start md:pt-2 ${scrollDriven ? '' : 'md:sticky md:top-28'} ${
              isRevealed ? 'is-visible' : ''
            }`}
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[15px] h-px md:bottom-0 md:left-[7px] md:right-auto md:top-0 md:h-auto md:w-px"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              >
                <span
                  className="hiw-progress-fill block"
                  style={
                    {
                      '--hiw-pv': progress,
                      '--hiw-ph': progressX,
                      backgroundColor: 'var(--accent-primary)',
                    } as React.CSSProperties
                  }
                />
              </div>

              <div role="tablist" aria-orientation="vertical" aria-label="How InBoxta works" className="relative grid grid-cols-4 md:flex md:flex-col">
                {WORKFLOW_STEPS.map((step, index) => {
                  const isActive = activeStep === index;

                  return (
                    <button
                      key={step.num}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`hiw-tab-${step.num}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="hiw-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectStep(index)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      aria-label={`Step ${step.num}: ${step.title}`}
                      className={`hiw-step group flex min-w-0 flex-col items-center gap-2 rounded-lg py-2 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] md:flex-row md:gap-5 md:py-5 md:text-left ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <span aria-hidden="true" className="hiw-dot relative z-10 h-[15px] w-[15px] shrink-0 rounded-full border-2" />
                      <span className="hiw-step-label flex min-w-0 items-baseline gap-4">
                        <span className="hiw-step-num text-xs font-mono-code font-semibold tracking-wider">
                          {step.num}
                        </span>
                        <span className="hiw-step-title hidden font-display text-base font-semibold leading-snug md:inline lg:text-lg">
                          {step.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT — stacked 3D cards, one per step; the selected step is the foreground card */}
          <div className={`hiw-reveal hiw-reveal-delay-2 min-w-0 ${isRevealed ? 'is-visible' : ''}`}>
            <div className="hiw-stack">
              {WORKFLOW_STEPS.map((step, index) => {
                const count = WORKFLOW_STEPS.length;
                const depth = (index - stack.active + count) % count;
                const fromDepth = stack.prev < 0 ? depth : (index - stack.prev + count) % count;
                const motion: CardMotion =
                  stack.prev < 0 ? null : depth === 0 && fromDepth !== 0 ? 'enter' : fromDepth === 0 && depth !== 0 ? 'leave' : null;

                return (
                  <WorkflowCard
                    key={step.num}
                    step={step}
                    depth={depth}
                    fromDepth={fromDepth}
                    motion={motion}
                    flip={stack.flips}
                    isPlaying={isRevealed}
                  />
                );
              })}
            </div>
          </div>
        </div>
        {/* Scroll distance the sticky grid travels through: one span per step, then it releases. */}
        {scrollDriven && (
          <div aria-hidden="true" style={{ height: Math.round(stepSpan * (WORKFLOW_STEPS.length - 0.4)) }} />
        )}
        </div>
      </div>
    </section>
  );
};

// --- INTERACTIVE PRODUCT SHOWCASE (REALISTIC WORK DASHBOARD) ---
const ProductShowcase = () => {
  const [activeNav, setActiveNav] = useState('overview');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [selectedItemId, setSelectedItemId] = useState('w-1');
  const [approvedDraftIds, setApprovedDraftIds] = useState([]);
  const [completedWorkIds, setCompletedWorkIds] = useState([]);
  const [askAiQuery, setAskAiQuery] = useState('What commitments did I make to Elena Chen this week?');
  const [askAiResponse, setAskAiResponse] = useState(
    'You made 2 commitments to Elena Chen (VP Finance): (1) Confirm Q4 ARR retention figures by Thursday 4:00 PM, and (2) Loop in Legal prior to locking the board deck.'
  );

  const workItems = [
    {
      id: 'w-1',
      category: 'critical',
      title: 'Confirm final Q4 ARR retention metrics & loop in Legal',
      sender: 'Elena Chen',
      senderRole: 'VP Finance',
      subject: 'Q4 Board Deck & Security Review Sign-off',
      project: 'Q4 Board Prep',
      dueLabel: 'Due Today, 4:00 PM',
      urgency: 'Critical',
      bucket: 'Due Today',
      hasDraft: true,
      blocker: 'Waiting on Legal review sign-off before final lock',
      questionsDetected: [
        'Confirmed Q4 net ARR retention metric (118.4%)',
        'Confirmed Legal team CC’d for board packet sign-off',
      ],
      aiDraft:
        'Hi Elena,\n\nConfirmed — our final Q4 net ARR retention stands at 118.4%, verified against the finance ledger. I have also looped in Legal on this thread so they can complete their sign-off ahead of Thursday’s 4:00 PM board packet lock.\n\nBest,\nAlex',
    },
    {
      id: 'w-2',
      category: 'overdue',
      title: 'Complete Section 4 of Enterprise Security Questionnaire',
      sender: 'Priya Nair',
      senderRole: 'Enterprise Solutions',
      subject: 'Fwd: Acme Corp Security Review — Urgent',
      project: 'Acme Corp Deal',
      dueLabel: 'Overdue by 3h',
      urgency: 'Overdue',
      bucket: 'Overdue',
      hasDraft: true,
      blocker: 'Blocks Acme Corp procurement approval',
      questionsDetected: [
        'Clarified OAuth token encryption & tenant isolation',
        'Confirmed human-in-the-loop sending guarantee',
      ],
      aiDraft:
        'Hi Priya,\n\nI’ve completed Section 4 of the Acme Corp security questionnaire. Each connected mailbox remains strictly isolated to its owner, credentials are encrypted at rest and in transit, and no outbound messages are ever triggered without explicit user approval.\n\nBest,\nAlex',
    },
    {
      id: 'w-3',
      category: 'followup',
      title: 'Follow up with Marcus Vance on vendor MSA redlines',
      sender: 'Marcus Vance',
      senderRole: 'Procurement Counsel',
      subject: 'Re: Annual Infrastructure MSA Redlines',
      project: 'Vendor Operations',
      dueLabel: 'Follow-up Due Today',
      urgency: 'High',
      bucket: 'Follow-ups',
      hasDraft: true,
      blocker: 'No reply received in 48 hours after your last email',
      questionsDetected: [
        'Referenced Section 7.2 liability cap update sent Tuesday',
        'Requested confirmation before Friday billing cycle',
      ],
      aiDraft:
        'Hi Marcus,\n\nFollowing up on the updated Section 7.2 redlines sent on Tuesday. Could you confirm if the revised language works on your end so we can finalize prior to Friday’s billing cycle?\n\nBest,\nAlex',
    },
    {
      id: 'w-4',
      category: 'waiting',
      title: 'Awaiting staging environment sign-off from David Kim',
      sender: 'David Kim',
      senderRole: 'Product Lead',
      subject: 'Client Staging Link & QA Checklist',
      project: 'Client Launch',
      dueLabel: 'Waiting • Due Tomorrow',
      urgency: 'Medium',
      bucket: 'Waiting',
      hasDraft: false,
      blocker: 'External response pending from David Kim',
      questionsDetected: ['Commitment tracked: Staging link delivered Oct 18'],
      aiDraft: '',
    },
  ];

  const recentDecisions = [
    {
      decision: 'Adopted human-only send approval policy across all Workspace roles',
      source: 'Thread: "Security Architecture Sign-off" • Yesterday',
      project: 'Governance',
    },
    {
      decision: 'Locked Thursday 4:00 PM cutoff for Q4 Board Deck metrics',
      source: 'Thread: "Q4 Board Deck & Security Review" • Today',
      project: 'Q4 Board Prep',
    },
  ];

  const timelineMilestones = [
    { time: '11:30 AM', label: 'Acme Security Sec. 4', status: 'Overdue' },
    { time: '04:00 PM', label: 'Q4 ARR Board Metrics', status: 'Due Today' },
    { time: '05:30 PM', label: 'Marcus MSA Follow-up', status: 'Follow-up' },
    { time: 'Tomorrow', label: 'Client Staging Sign-off', status: 'Scheduled' },
  ];

  // Dynamic counters based on user interactions inside preview
  const stats = useMemo(() => {
    const activeItems = workItems.filter((w) => !completedWorkIds.includes(w.id));
    const overdueCount = activeItems.filter((w) => w.urgency === 'Overdue').length;
    const dueTodayCount = activeItems.filter((w) => w.bucket === 'Due Today' || w.urgency === 'Critical').length;
    const draftsReadyCount = activeItems.filter(
      (w) => w.hasDraft && !approvedDraftIds.includes(w.id)
    ).length;
    const waitingCount = activeItems.filter((w) => w.bucket === 'Waiting' || w.bucket === 'Follow-ups').length;

    return {
      pendingActions: 10 + activeItems.length,
      overdue: 1 + overdueCount,
      dueToday: 4 + dueTodayCount,
      draftsReady: 1 + draftsReadyCount,
      waitingResponse: 5 + waitingCount,
    };
  }, [completedWorkIds, approvedDraftIds]);

  const filteredItems = useMemo(() => {
    return workItems.filter((item) => {
      if (activeNav === 'critical' && item.urgency !== 'Critical' && item.urgency !== 'Overdue') return false;
      if (activeNav === 'overdue' && item.urgency !== 'Overdue' && item.bucket !== 'Due Today') return false;
      if (activeNav === 'drafts' && !item.hasDraft) return false;
      if (activeNav === 'followups' && item.bucket !== 'Follow-ups' && item.bucket !== 'Waiting') return false;
      if (priorityFilter !== 'ALL' && item.urgency.toUpperCase() !== priorityFilter) return false;
      return true;
    });
  }, [activeNav, priorityFilter]);

  const selectedItem =
    workItems.find((w) => w.id === selectedItemId) || filteredItems[0] || workItems[0];

  const handleToggleComplete = (id) => {
    setCompletedWorkIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApproveDraft = (id) => {
    if (!approvedDraftIds.includes(id)) {
      setApprovedDraftIds((prev) => [...prev, id]);
    }
  };

  const handleAskAiSubmit = (e) => {
    e.preventDefault();
    if (!askAiQuery.trim()) return;
    const q = askAiQuery.toLowerCase();
    if (q.includes('overdue') || q.includes('blocker')) {
      setAskAiResponse(
        'You have 1 urgent overdue action: "Complete Section 4 of Enterprise Security Questionnaire" for Priya Nair, which is currently blocking Acme Corp procurement.'
      );
    } else if (q.includes('marcus') || q.includes('follow')) {
      setAskAiResponse(
        'Marcus Vance has not replied in 48 hours regarding Section 7.2 of the Annual Infrastructure MSA. A follow-up draft is ready for your approval.'
      );
    } else {
      setAskAiResponse(
        'Based on your connected Gmail workspace, you have 14 total pending actions, 2 overdue items, and 4 AI reply drafts verified complete and awaiting your approval.'
      );
    }
  };

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: Layers, badge: stats.pendingActions },
    { id: 'critical', label: 'Critical Emails', icon: AlertCircle, badge: 2 },
    { id: 'overdue', label: 'Overdue & Due Today', icon: Clock, badge: stats.overdue + stats.dueToday },
    { id: 'drafts', label: 'AI Drafts Ready', icon: FileCheck2, badge: stats.draftsReady },
    { id: 'followups', label: 'Follow-ups & Waiting', icon: BellRing, badge: stats.waitingResponse },
    { id: 'projects', label: 'Projects & Decisions', icon: FolderKanban, badge: 4 },
    { id: 'askai', label: 'Ask AI Assistant', icon: Bot },
  ];

  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="max-w-3xl mb-8">
          <span
            className="text-xs font-mono-code uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent-primary)' }}
          >
            Interactive Product Preview
          </span>
          <h2
            className="font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2"
            style={{ color: 'var(--text-primary)' }}
          >
            Manage <span className="hl-mark">pending work</span>, not unread counts.
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Explore a live interactive preview of the InBoxta workspace. Switch views, inspect
            extracted deadlines, verify AI reply completeness, and approve drafts.
          </p>
        </div>

        {/* Full App Window Frame */}
        <div
          className="rounded-2xl border overflow-hidden surface-transition"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {/* App Top Bar */}
          <div
            className="px-4 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--surface-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-3">
              <InBoxtaLogo size={24} wordmark={false} decorative />
              <span className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                InBoxta Command Center
              </span>
              <span
                className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono-code px-2 py-0.5 rounded-md border"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                alex@company.com (Gmail Synced)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs hidden md:inline" style={{ color: 'var(--text-secondary)' }}>
                Interactive Demo Mode
              </span>
              <button
                type="button"
                onClick={() => {
                  setCompletedWorkIds([]);
                  setApprovedDraftIds([]);
                  setActiveNav('overview');
                  setPriorityFilter('ALL');
                }}
                className="px-2.5 py-1 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RefreshCw className="w-3 h-3" />
                Reset Demo
              </button>
            </div>
          </div>

          {/* Main Dashboard Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar Navigation */}
            <aside
              className="lg:col-span-3 border-b lg:border-b-0 lg:border-r p-3 sm:p-4 lg:max-h-[calc(100svh_-_140px)] lg:overflow-y-auto"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-[11px] font-mono-code uppercase tracking-wider px-2.5 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Work Queues
              </div>
              <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0" aria-label="Dashboard Preview Navigation">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent-fill)' : 'transparent',
                        color: active ? 'var(--on-accent)' : 'var(--text-secondary)',
                      }}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span
                          className="text-[10px] font-mono-code px-1.5 py-0.5 rounded-md"
                          style={{
                            backgroundColor: active ? 'rgba(10,10,10,0.12)' : 'var(--surface-primary)',
                            color: active ? 'var(--on-accent)' : 'var(--text-primary)',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Recent Important Decisions Mini-Widget */}
              <div
                className="hidden lg:block mt-5 pt-4 border-t"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-[11px] font-mono-code uppercase tracking-wider px-1 mb-2.5 flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                  <BookmarkCheck className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  Recent Decisions
                </div>
                <div className="space-y-2.5">
                  {recentDecisions.map((d, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl border text-xs"
                      style={{
                        backgroundColor: 'var(--surface-primary)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <p className="font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                        {d.decision}
                      </p>
                      <p className="text-[10px] mt-1" style={{ color: 'var(--text-secondary)' }}>
                        {d.source}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Workspace Content */}
            <div className="lg:col-span-9 p-4 sm:p-5 space-y-4 lg:max-h-[calc(100svh_-_140px)] lg:overflow-y-auto">
              {/* Top Pending Work Statistics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { label: 'Pending Actions', value: stats.pendingActions, accent: 'var(--accent-primary)' },
                  { label: 'Overdue', value: stats.overdue, accent: '#EF4444' },
                  { label: 'Due Today', value: stats.dueToday, accent: '#D97706' },
                  { label: 'AI Drafts Ready', value: stats.draftsReady, accent: 'var(--accent-secondary)' },
                  { label: 'Waiting Response', value: stats.waitingResponse, accent: 'var(--text-primary)' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--surface-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {stat.label}
                    </div>
                    <div
                      className="font-display font-bold text-xl mt-0.5"
                      style={{ color: stat.accent }}
                    >
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Deadline Timeline Strip */}
              <div
                className="p-3 rounded-xl border"
                style={{
                  backgroundColor: 'var(--surface-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    Extracted Deadline Timeline
                  </span>
                  <span className="text-[11px] font-mono-code" style={{ color: 'var(--text-secondary)' }}>
                    Synced from email commitments
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {timelineMilestones.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-lg border flex flex-col justify-between"
                      style={{
                        backgroundColor: 'var(--surface-primary)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono-code">
                        <span style={{ color: 'var(--accent-primary)' }}>{m.time}</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{m.status}</span>
                      </div>
                      <div className="text-xs font-medium mt-1 truncate" style={{ color: 'var(--text-primary)' }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conditional Ask AI View or Work Queue + Draft Inspector */}
              {activeNav === 'askai' ? (
                <div
                  className="rounded-xl border p-5 space-y-4"
                  style={{
                    backgroundColor: 'var(--surface-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                    <h3 className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                      Ask AI Assistant — Scoped to Your Mailbox
                    </h3>
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Query commitments, deadlines, blockers, or decisions across your email threads.
                  </p>
                  <form onSubmit={handleAskAiSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={askAiQuery}
                      onChange={(e) => setAskAiQuery(e.target.value)}
                      aria-label="Ask AI about your inbox commitments"
                      className="flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--surface-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                    <button
                      type="submit"
                      className="btn-accent px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Ask InBoxta
                    </button>
                  </form>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'What commitments did I make to Elena Chen this week?',
                      'Which overdue items are blocking deals?',
                      'Summarize Marcus Vance MSA follow-up status',
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAskAiQuery(preset)}
                        className="text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--surface-primary)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <div
                    className="p-4 rounded-xl border text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--surface-primary)',
                      borderColor: 'var(--accent-primary)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div className="font-semibold mb-1 flex items-center gap-1.5" style={{ color: 'var(--accent-primary)' }}>
                      <Sparkles className="w-3.5 h-3.5" />
                      Workspace Answer
                    </div>
                    {askAiResponse}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                  {/* Left: Actionable Work Queue */}
                  <div className="xl:col-span-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Actionable Queue ({filteredItems.length})
                      </span>
                      <div className="flex items-center gap-1">
                        {['ALL', 'CRITICAL', 'OVERDUE'].map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setPriorityFilter(f)}
                            className="px-2 py-1 rounded-md text-[10px] font-mono-code cursor-pointer border"
                            style={{
                              backgroundColor:
                                priorityFilter === f ? 'var(--accent-fill)' : 'var(--surface-secondary)',
                              borderColor:
                                priorityFilter === f ? 'var(--accent-fill)' : 'var(--border-subtle)',
                              color: priorityFilter === f ? 'var(--on-accent)' : 'var(--text-secondary)',
                            }}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {filteredItems.map((item) => {
                        const isSelected = selectedItem?.id === item.id;
                        const isDone = completedWorkIds.includes(item.id);
                        return (
                          <div
                            key={item.id}
                            onClick={() => setSelectedItemId(item.id)}
                            className="p-3 rounded-xl border transition-all cursor-pointer"
                            style={{
                              backgroundColor: isSelected
                                ? 'var(--accent-tint)'
                                : 'var(--surface-secondary)',
                              borderColor: isSelected
                                ? 'var(--accent-primary)'
                                : 'var(--border-subtle)',
                              opacity: isDone ? 0.6 : 1,
                            }}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5">
                                <button
                                  type="button"
                                  aria-label={`Mark "${item.title}" complete`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleComplete(item.id);
                                  }}
                                  className="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer"
                                  style={{
                                    backgroundColor: isDone ? '#10B981' : 'var(--surface-primary)',
                                    borderColor: isDone ? '#10B981' : 'var(--border-subtle)',
                                    color: '#FFFFFF',
                                  }}
                                >
                                  {isDone && <Check className="w-3 h-3" />}
                                </button>
                                <div>
                                  <p
                                    className={`text-xs font-semibold leading-snug ${
                                      isDone ? 'line-through' : ''
                                    }`}
                                    style={{ color: 'var(--text-primary)' }}
                                  >
                                    {item.title}
                                  </p>
                                  <p className="text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
                                    From {item.sender} • {item.project}
                                  </p>
                                </div>
                              </div>
                              <span
                                className="text-[10px] font-mono-code px-2 py-0.5 rounded shrink-0"
                                style={{
                                  backgroundColor:
                                    item.urgency === 'Overdue'
                                      ? 'rgba(239, 68, 68, 0.14)'
                                      : 'var(--surface-primary)',
                                  color:
                                    item.urgency === 'Overdue'
                                      ? '#EF4444'
                                      : 'var(--accent-primary)',
                                }}
                              >
                                {item.dueLabel}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Selected Work & Reply Completeness Inspector */}
                  <div
                    className="xl:col-span-6 rounded-xl border p-3.5 flex flex-col justify-between"
                    style={{
                      backgroundColor: 'var(--surface-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                        <div>
                          <span className="text-[10px] font-mono-code uppercase" style={{ color: 'var(--accent-primary)' }}>
                            Selected Work Item • {selectedItem.project}
                          </span>
                          <h4 className="text-sm font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                            {selectedItem.subject}
                          </h4>
                        </div>
                      </div>

                      {/* Blocker / Context Pill */}
                      <div
                        className="mt-3 p-2.5 rounded-lg border text-xs flex items-center gap-2"
                        style={{
                          backgroundColor: 'var(--surface-primary)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                        <span>{selectedItem.blocker}</span>
                      </div>

                      {/* Reply Completeness Checker */}
                      <div className="mt-3.5">
                        <div className="text-[11px] font-semibold mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                          <FileCheck2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                          Reply Completeness Checker
                        </div>
                        <div className="space-y-1">
                          {selectedItem.questionsDetected.map((q, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{q}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* AI Reply Draft Box */}
                      {selectedItem.hasDraft ? (
                        <div className="mt-3.5">
                          <div className="flex items-center justify-between text-[11px] mb-1.5">
                            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                              AI Prepared Reply Draft
                            </span>
                            <span style={{ color: 'var(--text-secondary)' }}>
                              Human approval required
                            </span>
                          </div>
                          <pre
                            className="p-3 rounded-lg border text-[11px] font-sans whitespace-pre-wrap leading-relaxed"
                            style={{
                              backgroundColor: 'var(--surface-primary)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {selectedItem.aiDraft}
                          </pre>
                        </div>
                      ) : (
                        <div
                          className="mt-4 p-3 rounded-lg border text-xs"
                          style={{
                            backgroundColor: 'var(--surface-primary)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          No outbound reply needed right now — InBoxta is monitoring for David Kim’s
                          response and will alert you if overdue.
                        </div>
                      )}
                    </div>

                    {/* Action Footer */}
                    {selectedItem.hasDraft && (
                      <div className="mt-4 pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
                        <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          Sends via your connected Gmail
                        </span>
                        <button
                          type="button"
                          onClick={() => handleApproveDraft(selectedItem.id)}
                          className="px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
                          style={{
                            color: approvedDraftIds.includes(selectedItem.id) ? '#FFFFFF' : 'var(--on-accent)',
                            backgroundColor: approvedDraftIds.includes(selectedItem.id)
                              ? '#15803D'
                              : 'var(--accent-fill)',
                          }}
                        >
                          {approvedDraftIds.includes(selectedItem.id) ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Approved & Sent
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              Approve & Send Reply
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- AI WORK CAPABILITIES SECTION ---
type CapabilityFeature = {
  num: string;
  title: string;
  desc: string;
  badge: string;
  icon: typeof Layers;
};

const FeaturesSection = () => {
  const primaryFeatures: CapabilityFeature[] = [
    {
      num: '01',
      title: 'Smart Email Categorization',
      desc: 'Automatically organize important emails, approvals, and decisions so you can focus on what matters.',
      badge: 'Signal vs. Noise',
      icon: Layers,
    },
    {
      num: '02',
      title: 'Request and Action Detection',
      desc: 'Turn requests and commitments hidden in emails into structured, trackable actions.',
      badge: 'Core Intelligence',
      icon: CheckCircle2,
    },
    {
      num: '03',
      title: 'Intelligent Deadline Detection',
      desc: 'Recognize deadlines and convert relative dates into actionable timelines.',
      badge: 'Time Intelligence',
      icon: Calendar,
    },
    {
      num: '04',
      title: 'AI Reply Drafts',
      desc: 'Generate contextual email responses tailored to conversations, ready for your review and approval.',
      badge: 'Human-in-the-Loop',
      icon: Sparkles,
    },
    {
      num: '05',
      title: 'Follow-up Intelligence',
      desc: 'Track pending replies and surface conversations that need your attention.',
      badge: 'Follow-up Tracking',
      icon: BellRing,
    },
    {
      num: '06',
      title: 'Ask AI Assistant',
      desc: 'Ask questions about your mailbox and quickly find relevant information.',
      badge: 'Private Assistant',
      icon: Bot,
    },
  ];

  const advancedFeatures: CapabilityFeature[] = [
    {
      num: '07',
      title: 'Reply Completeness Checker',
      desc: 'Verifies that AI drafts address every question and request.',
      badge: 'Zero Missed Asks',
      icon: FileCheck2,
    },
    {
      num: '08',
      title: 'Commitment Tracker',
      desc: 'Captures promises made in outgoing emails and helps track them.',
      badge: 'Accountability',
      icon: BookmarkCheck,
    },
    {
      num: '09',
      title: 'Related Projects and Decisions',
      desc: 'Connects related email conversations and important decisions.',
      badge: 'Context Graph',
      icon: FolderKanban,
    },
    {
      num: '10',
      title: 'Blocker and Dependency Detection',
      desc: 'Highlights approvals, reviews, and missing inputs that could delay work.',
      badge: 'Risk Radar',
      icon: AlertTriangle,
    },
  ];

  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsRevealed(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const renderCapabilityCard = (
    feature: CapabilityFeature,
    isVisible: boolean
  ) => {
    const Icon = feature.icon;

    return (
      <article
        key={feature.num}
        className={`capability-card rounded-2xl border p-5 sm:p-6 flex h-full min-h-[190px] flex-col ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="capability-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            className="rounded-full border px-2.5 py-1 text-[10px] font-mono-code sm:text-[11px]"
            style={{
              backgroundColor: 'var(--surface-secondary)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {feature.badge}
          </span>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-mono-code" style={{ color: 'var(--accent-primary)' }}>
              {feature.num}
            </span>
            <h3 className="font-display text-base font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
              {feature.title}
            </h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {feature.desc}
          </p>
        </div>
      </article>
    );
  };

  return (
    <section
      id="features"
      ref={sectionRef}
      className="border-t py-14 lg:py-20"
      style={{
        backgroundColor: 'var(--surface-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span
            className="text-xs font-mono-code uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent-primary)' }}
          >
            INTELLIGENCE THAT GETS WORK DONE
          </span>
          <h2
            className="font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2"
            style={{ color: 'var(--text-primary)' }}
          >
            More than an inbox. Your <span className="hl-mark">intelligent</span> work assistant.
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            From understanding conversations to tracking commitments, InBoxta turns email
            intelligence into organized action — with you always in control.
          </p>
        </div>

        <div className="mt-8 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {primaryFeatures.map((feature) => renderCapabilityCard(feature, isRevealed))}
        </div>

        <div
          className="mt-6 rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Advanced Intelligence
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Go deeper with intelligent capabilities that help you manage complex email workflows.
              </p>
            </div>
            <button
              type="button"
              aria-expanded={isAdvancedOpen}
              aria-controls="advanced-capabilities"
              onClick={() => setIsAdvancedOpen((open) => !open)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold cursor-pointer surface-transition hover:opacity-90 focus:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {isAdvancedOpen ? 'Show fewer capabilities' : 'Explore all 10 capabilities'}
              <ChevronDown
                className="capability-chevron h-4 w-4"
                aria-hidden="true"
                style={{
                  color: 'var(--accent-primary)',
                  transform: isAdvancedOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            </button>
          </div>

          <div
            id="advanced-capabilities"
            className={`advanced-capabilities-panel ${isAdvancedOpen ? 'is-open' : ''}`}
            aria-hidden={!isAdvancedOpen}
          >
            <div className="advanced-capabilities-inner">
              <div className="grid auto-rows-fr grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
                {advancedFeatures.map((feature) =>
                  renderCapabilityCard(feature, isRevealed && isAdvancedOpen)
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- PRIVACY & SECURITY SECTION ---
const SecuritySection = () => {
  // Design principles for a product that is still being built. Copy describes intent, not
  // implemented or verified controls — the section header and panel make that explicit.
  const pillars = [
    {
      title: 'Mailbox Ownership',
      desc: 'Your connected inbox remains under your control, with access governed by the permissions you grant.',
      icon: UserCheck,
    },
    {
      title: 'Human-Approved Sending',
      desc: 'Review AI-generated replies and suggested actions before approving anything to be sent or executed.',
      icon: Send,
    },
    {
      title: 'Role-Based Access',
      desc: 'Define access permissions by user role, keeping private mailbox information separate from workspace administration.',
      icon: EyeOff,
    },
    {
      title: 'Organization Isolation',
      desc: 'Keep workspace settings, projects, and organizational data separated across workspaces.',
      icon: Building2,
    },
    {
      title: 'Protected Credentials',
      desc: 'Protect email connection credentials and API keys with appropriate security safeguards.',
      icon: Lock,
    },
    {
      title: 'Privacy-Conscious AI',
      desc: 'Use relevant email context to generate actionable suggestions while respecting defined data-access boundaries.',
      icon: Shield,
    },
  ];

  const accessRoles = [
    { role: 'Mailbox Owner', access: 'Personal mailbox and approval authority.', icon: UserCheck },
    { role: 'Workspace Admin', access: 'Workspace configuration and team administration.', icon: SlidersHorizontal },
    { role: 'Super Admin', access: 'Platform-level administration.', icon: Layers },
    { role: 'InBoxta AI', access: 'Processes permitted email context to prepare suggestions and drafts.', icon: Sparkles },
  ];

  return (
    <section
      id="security"
      className="py-14 lg:py-20 border-t"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Banner */}
        <div
          className="rounded-2xl border p-5 sm:p-8 mb-8 surface-transition"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{
                  backgroundColor: 'var(--accent-tint)',
                  color: 'var(--accent-primary)',
                }}
              >
                <ShieldCheck className="w-4 h-4" />
                PRIVACY & CONTROL
              </div>
              <h2
                className="font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem]"
                style={{ color: 'var(--text-primary)' }}
              >
                Your inbox. Your data. Your <span className="hl-mark">control</span>.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Email conversations contain important information. InBoxta is designed around clear
                access boundaries, human oversight, and responsible handling of email data.
              </p>
            </div>

            {/* Data Visibility Boundary — conceptual access model (dashed outline = illustrative) */}
            <div
              className="lg:col-span-6 rounded-xl border border-dashed p-4 sm:p-5"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--accent-soft)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-[10px] font-semibold font-mono-code uppercase tracking-widest"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Conceptual access model
                </span>
                <span
                  className="inline-flex items-center rounded-full border border-dashed px-2 py-0.5 text-[10px] font-semibold"
                  style={{ borderColor: 'var(--accent-soft)', color: 'var(--text-secondary)' }}
                >
                  Illustrative · Not yet live
                </span>
              </div>
              <h3 className="font-display mt-2 text-base font-bold sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                Data Visibility Boundary
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Who is intended to access what in InBoxta.
              </p>

              <ul
                className="mt-4 divide-y rounded-lg border"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {accessRoles.map(({ role, access, icon: RoleIcon }) => (
                  <li
                    key={role}
                    className="flex items-center gap-3 px-3.5 py-2.5"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
                    >
                      <RoleIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                        {role}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                        {access}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span>
                  Illustrates the intended permission design. InBoxta is still being built, so these are
                  not verified, live security controls.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Design principles — six cards */}
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div>
            <span
              className="text-[11px] font-semibold font-mono-code uppercase tracking-widest"
              style={{ color: 'var(--accent-primary)' }}
            >
              Design principles
            </span>
            <h3 className="font-display mt-1 text-lg font-bold sm:text-xl" style={{ color: 'var(--text-primary)' }}>
              How InBoxta is being built to protect your inbox
            </h3>
          </div>
          <p className="text-xs leading-relaxed sm:max-w-xs sm:text-right" style={{ color: 'var(--text-secondary)' }}>
            Principles that guide the product design, not certified or independently verified controls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-4 lg:gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="security-card surface-transition flex h-full flex-col rounded-2xl border p-5 sm:p-6"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--accent-tint)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold font-mono-code tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display mt-4 font-bold text-base leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pillar.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- PRICING SECTION ---
const PricingSection = ({ onOpenModal }) => {
  const plans = [
    {
      name: 'Individual Free',
      tagline: 'Start moving from inbox noise to structured actions.',
      pricePlaceholder: '$0 / Free Tier',
      priceNote: 'Configurable starter allowance',
      highlighted: false,
      cta: 'Start Free',
      specs: [
        { label: 'Mailbox limits', value: '1 Gmail mailbox' },
        { label: 'AI analysis limits', value: 'Starter monthly quota' },
        { label: 'AI reply drafts', value: 'Standard reply drafts' },
        { label: 'AI capabilities', value: 'Categorization, Action & Deadline detection' },
        { label: 'Team features', value: 'Individual workspace' },
        { label: 'BYOK availability', value: 'Not included' },
      ],
    },
    {
      name: 'Individual Pro',
      tagline: 'Full Pending Work Zero intelligence for busy professionals.',
      pricePlaceholder: '$[Configurable] / mo',
      priceNote: 'Managed AI quota included',
      highlighted: true,
      badge: 'Most Popular',
      cta: 'Start Pro Trial',
      specs: [
        { label: 'Mailbox limits', value: '1 Gmail mailbox' },
        { label: 'AI analysis limits', value: 'Expanded high-volume quota' },
        { label: 'AI reply drafts', value: 'Full drafts + Reply Completeness Checker' },
        { label: 'AI capabilities', value: 'Full suite: Follow-ups, Commitments, Ask AI' },
        { label: 'Team features', value: 'Individual workspace' },
        { label: 'BYOK availability', value: 'Not included (Managed AI)' },
      ],
    },
    {
      name: 'Individual BYOK',
      tagline: 'Bring Your Own API Key for direct model billing & control.',
      pricePlaceholder: '$[Configurable] / mo',
      priceNote: 'Platform license + your API key',
      highlighted: false,
      cta: 'Select BYOK',
      specs: [
        { label: 'Mailbox limits', value: '1 Gmail mailbox' },
        { label: 'AI analysis limits', value: 'Governed by your own API key limits' },
        { label: 'AI reply drafts', value: 'Full drafts + Reply Completeness Checker' },
        { label: 'AI capabilities', value: 'Full AI work & project suite' },
        { label: 'Team features', value: 'Individual workspace' },
        { label: 'BYOK availability', value: 'Included (Encrypted key storage)' },
      ],
    },
    {
      name: 'Business',
      tagline: 'Shared project alignment with strict private mailbox isolation.',
      pricePlaceholder: 'Custom / Per Seat',
      priceNote: 'Configurable workspace limits',
      highlighted: false,
      cta: 'Contact Sales',
      specs: [
        { label: 'Mailbox limits', value: 'Multi-mailbox team seats' },
        { label: 'AI analysis limits', value: 'Organization-wide configurable pools' },
        { label: 'AI reply drafts', value: 'Full drafts + Completeness Checker' },
        { label: 'AI capabilities', value: 'Full suite + Blocker & Decision tracking' },
        { label: 'Team features', value: 'Role-based admin controls (zero email reading)' },
        { label: 'BYOK availability', value: 'Optional (Managed or Org BYOK)' },
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="py-14 lg:py-20 border-t"
      style={{
        backgroundColor: 'var(--surface-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span
            className="text-xs font-mono-code uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent-primary)' }}
          >
            Plans & Architecture
          </span>
          <h2
            className="font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="hl-mark">Flexible plans</span> for individuals and teams
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Choose managed AI quotas or bring your own API key. Commercial pricing tiers are
            configurable per workspace deployment.
          </p>
        </div>

        {/* 4 Plan Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="surface-transition rounded-2xl border p-5 flex flex-col justify-between relative"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: plan.highlighted ? 'var(--accent-primary)' : 'var(--border-subtle)',
                boxShadow: plan.highlighted ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
              }}
            >
              {plan.badge && (
                <span
                  className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{ backgroundColor: 'var(--accent-fill)', color: 'var(--on-accent)' }}
                >
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                  {plan.name}
                </h3>
                <p className="text-xs mt-1.5 leading-relaxed min-h-[36px]" style={{ color: 'var(--text-secondary)' }}>
                  {plan.tagline}
                </p>

                {/* Configurable Pricing Placeholder */}
                <div
                  className="mt-4 pt-4 pb-4 border-t border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
                    {plan.pricePlaceholder}
                  </div>
                  <div className="text-[11px] font-mono-code mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {plan.priceNote}
                  </div>
                </div>

                {/* Spec Comparison List */}
                <ul className="mt-4 space-y-2.5">
                  {plan.specs.map((spec, idx) => (
                    <li key={idx} className="text-xs">
                      <div className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {spec.label}
                      </div>
                      <div className="font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                        {spec.value}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(plan.name === 'Business' ? 'contact' : 'signup', plan.name)}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer border"
                style={{
                  backgroundColor: plan.highlighted ? 'var(--accent-fill)' : 'var(--surface-secondary)',
                  borderColor: plan.highlighted ? 'var(--accent-fill)' : 'var(--border-subtle)',
                  color: plan.highlighted ? 'var(--on-accent)' : 'var(--text-primary)',
                }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FINAL CTA SECTION ---
const FinalCTA = ({ onOpenModal }) => (
  <section className="cta-section relative isolate overflow-x-clip py-16 sm:py-20 lg:py-24">
    {/* Backdrop art (decorative): lavender gradient, screen-blended product monitor, a soft veil behind the copy. */}
    <div aria-hidden="true" className="cta-art -z-10">
      <div className="cta-base" />
      <div className="cta-monitor" />
      <div className="cta-veil" />
      <span className="cta-ring" />
    </div>

    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="cta-chip inline-flex items-center rounded-full px-4 py-1.5 text-xs sm:text-sm font-mono-code font-semibold uppercase tracking-wide">
        Pending Work Zero, not Inbox Zero
      </div>

      <h2
        className="font-display mt-5 font-extrabold text-balance text-3xl leading-[1.1] sm:text-5xl lg:text-[3.25rem] tracking-tight max-w-3xl lg:max-w-none mx-auto"
        style={{ color: 'var(--cta-ink)' }}
      >
        Make every email move <span className="hl-mark">work forward</span>.
      </h2>

      <p className="mt-5 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto text-balance" style={{ color: 'var(--cta-body)' }}>
        Connect your Gmail inbox in seconds, extract your real commitments, and stay in complete
        control of every reply.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => onOpenModal('signup')}
          className="cta-button w-full sm:w-auto px-9 py-3.5 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold flex items-center justify-center gap-2.5 cursor-pointer"
        >
          Start Free
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <p className="mt-6 text-xs sm:text-sm" style={{ color: 'var(--cta-body)' }}>
        Gmail supported today • Outlook coming soon • AI never sends without your approval
      </p>
    </div>
  </section>
);

// --- FOOTER COMPONENT ---
const Footer = ({ onOpenInfoModal }) => {
  const footerLinks = {
    Product: [
      { label: 'Product', href: '#product' },
      { label: 'Features', href: '#features' },
      { label: 'Security', href: '#security' },
      { label: 'Pricing', href: '#pricing' },
    ],
    Resources: [
      { label: 'Documentation', modalKey: 'documentation' },
      { label: 'Contact', modalKey: 'contact' },
    ],
    Legal: [
      { label: 'Privacy Policy', modalKey: 'privacy' },
      { label: 'Terms of Service', modalKey: 'terms' },
    ],
  };

  return (
    <footer
      data-theme="dark"
      className="tb-footer relative border-t py-10"
      style={{
        backgroundColor: 'var(--surface-primary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <InBoxtaLogo size={26} />
            </div>
            <p className="mt-3 text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              AI-powered email and work management built for Pending Work Zero. Turn inbox
              conversations into clear actions while keeping complete human control.
            </p>
            <div className="mt-4 text-xs font-mono-code" style={{ color: 'var(--text-secondary)' }}>
              Gmail Integration Available • Outlook Planned
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h3
                  className="text-xs font-mono-code uppercase tracking-wider font-semibold mb-3.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {heading}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          className="text-sm transition-opacity hover:opacity-80"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenInfoModal(link.modalKey)}
                          className="text-sm transition-opacity hover:opacity-80 cursor-pointer text-left"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {link.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
          <div>© {new Date().getFullYear()} InBoxta. All rights reserved.</div>
          <div>Pending Work Zero • Human-Approved AI Execution</div>
        </div>
      </div>
    </footer>
  );
};

// --- INTERACTIVE ONBOARDING / AUTH / INFO MODAL ---
const InteractiveModal = ({ modalState, onClose }) => {
  const [emailInput, setEmailInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setEmailInput('');
  }, [modalState]);

  if (!modalState.open) return null;

  const { type, plan } = modalState;

  const infoContent = {
    documentation: {
      title: 'InBoxta Product Documentation',
      subtitle: 'Architecture & Workspace Guide',
      body: [
        '1. Connecting Gmail: Authenticate via scoped Google OAuth 2.0. InBoxta indexes incoming threads to extract actionable requests, deadlines, and follow-up obligations.',
        '2. Pending Work Zero Workflow: Instead of archiving messages prematurely, work items remain visible in your dashboard until resolved or marked complete.',
        '3. Reply Completeness & Approval: AI prepares draft replies and checks them against every question asked in the thread. Outgoing mail is only sent when you click Approve & Send.',
        '4. BYOK Configuration: Individual BYOK and Business workspaces can configure encrypted model provider keys directly in Workspace Settings.',
      ],
    },
    privacy: {
      title: 'Privacy Policy Overview',
      subtitle: 'Mailbox Ownership & Data Isolation',
      body: [
        'Mailbox Ownership: Every connected mailbox belongs exclusively to its individual account owner.',
        'Strict Access Controls: Organization Admins cannot read other users’ email content. Super Admins only access platform-level operational metadata, never user email bodies.',
        'Credential Protection: OAuth tokens and optional BYOK API keys are encrypted at rest and in transit.',
      ],
    },
    terms: {
      title: 'Terms of Service Overview',
      subtitle: 'Human-in-the-Loop Responsibility',
      body: [
        'User Control: InBoxta acts as an AI preparation and organization assistant. You retain full responsibility and approval authority over all outgoing communications.',
        'Workspace Usage: Accounts are governed by fair-use AI analysis quotas corresponding to your selected plan (Individual Free, Pro, BYOK, or Business).',
      ],
    },
  };

  const isInfo = type === 'documentation' || type === 'privacy' || type === 'terms';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border p-6 sm:p-7 relative surface-transition"
        style={{
          backgroundColor: 'var(--surface-primary)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg border cursor-pointer"
          style={{
            backgroundColor: 'var(--surface-secondary)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <X className="w-4 h-4" />
        </button>

        {isInfo ? (
          <div>
            <div className="text-xs font-mono-code uppercase" style={{ color: 'var(--accent-primary)' }}>
              {infoContent[type].subtitle}
            </div>
            <h3 className="font-display font-bold text-xl mt-1" style={{ color: 'var(--text-primary)' }}>
              {infoContent[type].title}
            </h3>
            <div className="mt-4 space-y-3">
              {infoContent[type].body.map((paragraph, idx) => (
                <p key={idx} className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn-accent mt-6 w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <InBoxtaLogo size={28} wordmark={false} decorative />
              <span className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                {type === 'login'
                  ? 'Log in to InBoxta'
                  : type === 'contact'
                  ? 'Contact InBoxta Business'
                  : `Start Free${plan ? ` — ${plan}` : ''}`}
              </span>
            </div>

            {submitted ? (
              <div
                className="p-4 rounded-xl border text-center space-y-2"
                style={{
                  backgroundColor: 'var(--surface-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {type === 'contact' ? 'Inquiry Received' : 'Workspace Session Ready'}
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {type === 'contact'
                    ? 'Our team will reach out regarding multi-mailbox Business workspace setup and custom quotas.'
                    : 'Your Gmail OAuth connection preview is verified. Your mailbox remains private and human-approved.'}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-accent mt-3 px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Return to Page
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {type === 'login'
                    ? 'Sign in with your connected Google Workspace or Gmail account.'
                    : type === 'contact'
                    ? 'Tell us about your team size and workspace requirements.'
                    : 'Connect your Gmail account to transform buried requests into Pending Work Zero.'}
                </p>

                {type !== 'contact' && (
                  <button
                    type="button"
                    onClick={() => setSubmitted(true)}
                    className="w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all"
                    style={{
                      backgroundColor: 'var(--surface-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Mail className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    Continue with Google (Gmail OAuth)
                  </button>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-medium block" style={{ color: 'var(--text-primary)' }}>
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none"
                    style={{
                      backgroundColor: 'var(--surface-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-accent w-full py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  {type === 'login'
                    ? 'Continue'
                    : type === 'contact'
                    ? 'Request Business Access'
                    : 'Create Free Workspace'}
                </button>

                <p className="text-[11px] text-center" style={{ color: 'var(--text-secondary)' }}>
                  AI never sends an email without your explicit approval.
                </p>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('inboxta-theme');
      if (saved === 'light' || saved === 'dark') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // fallback to light
    }
    return 'light';
  });

  const [modalState, setModalState] = useState({ open: false, type: 'signup', plan: null });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('inboxta-theme', theme);
    } catch {
      // ignore storage restriction
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenModal = (type, plan = null) => {
    setModalState({ open: true, type, plan });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <GlobalStyles />
      <Navbar theme={theme} toggleTheme={toggleTheme} onOpenModal={handleOpenModal} />

      <main className="flex-1">
        <HeroSection onOpenModal={handleOpenModal} />
        <ProblemSection />
        <HowItWorks />
        <ProductShowcase />
        <FeaturesSection />
        <SecuritySection />
        <PricingSection onOpenModal={handleOpenModal} />
        <FinalCTA onOpenModal={handleOpenModal} />
      </main>

      <Footer onOpenInfoModal={(modalKey) => handleOpenModal(modalKey)} />
      <InteractiveModal modalState={modalState} onClose={handleCloseModal} />
    </div>
  );
}