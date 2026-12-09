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
  Pencil,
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

const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Connect Your Inbox', desc: 'Bring your email conversations into one organized workspace.' },
    { num: '02', title: 'AI Understands Your Emails', desc: 'Identify important requests, deadlines, and commitments.' },
    { num: '03', title: 'Review Suggested Actions', desc: 'Check suggested tasks, deadlines, and reply drafts.' },
    { num: '04', title: 'Stay in Control', desc: 'Approve suggested actions before anything proceeds.' },
  ];
  const [isRevealed, setIsRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsRevealed(true);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className={`hiw-isometric-section border-t border-b py-12 lg:py-16 ${isRevealed ? 'is-revealed' : ''}`}
      style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border-subtle)' }}
    >
      <style>{`
        .hiw-isometric-section { --hiw-orbit-a: #D8BF8E; --hiw-orbit-b: #A98450; --hiw-orbit-back: .55; --hiw-orbit-front: .9; --hiw-connector: #B38D57; --hiw-platform-face: #FFFDF7; --hiw-platform-side: #D8BD7D; --hiw-platform-deep: #B18A3B; --hiw-paper-shade: #F4EEDF; --hiw-shadow: rgba(65, 47, 15, .3); position: relative; overflow: hidden; background-image: radial-gradient(ellipse at 50% 42%, rgba(255,255,255,.92) 0%, rgba(255,252,244,.76) 50%, transparent 78%), radial-gradient(ellipse at 3% 3%, rgba(255,222,159,.36), transparent 33%), radial-gradient(ellipse at 98% 92%, rgba(255,222,159,.32), transparent 34%); }
        [data-theme='dark'] .hiw-isometric-section { --hiw-orbit-a: #EAD3A0; --hiw-orbit-b: #C9A466; --hiw-orbit-back: .6; --hiw-orbit-front: .95; --hiw-connector: #D4B37A; --hiw-platform-face: #FFFDF7; --hiw-platform-side: #D8BD7D; --hiw-platform-deep: #B18A3B; --hiw-paper-shade: #F4EEDF; --hiw-shadow: rgba(0, 0, 0, .36); background-color: #1C1C1B; background-image: radial-gradient(ellipse 52% 38% at 50% 42%, rgba(194, 145, 54, .075), transparent 76%), radial-gradient(ellipse 28% 25% at 2% 4%, rgba(194, 145, 54, .045), transparent 78%); }
        [data-theme='dark'] .hiw-isometric-section::before, [data-theme='dark'] .hiw-isometric-section::after { background: none; }
        [data-theme='dark'] .hiw-isometric-section .hiw-isometric-title, [data-theme='dark'] .hiw-isometric-section .hiw-flow-title { color: #F7F5EE; }
        [data-theme='dark'] .hiw-isometric-section .hiw-isometric-intro, [data-theme='dark'] .hiw-isometric-section .hiw-flow-desc { color: #CFC9B8; }
        .hiw-isometric-section::before, .hiw-isometric-section::after { content: ''; position: absolute; z-index: 0; pointer-events: none; }
        .hiw-isometric-section::before { inset: -14% -8% auto; height: 39%; border-radius: 0 0 50% 44%; background: linear-gradient(160deg, rgba(255,255,255,.62), rgba(255,238,203,.2)); transform: rotate(-4deg); }
        .hiw-isometric-section::after { inset: auto -7% -26%; height: 37%; border-radius: 48% 52% 0 0; background: linear-gradient(2deg, rgba(255,225,170,.33), rgba(255,255,255,0)); transform: rotate(-2deg); }
        .hiw-isometric-section > .mx-auto { position: relative; z-index: 1; }
        .hiw-isometric-header { max-width: 1440px; margin: 0 auto; text-align: center; }
        .hiw-isometric-kicker { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 48px; padding: 0 24px; border: 1px solid transparent; border-radius: 999px; color: var(--text-primary); background: transparent; /* typography = THE PROBLEM WITH EMAIL label */ font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; font-weight: 600; line-height: 1rem; letter-spacing: 0.1em; text-transform: uppercase; }
        .hiw-isometric-kicker::before { content: '✦'; color: var(--accent-primary); font-size: 25px; }
        .hiw-isometric-title { margin: 22px 0 0; color: var(--text-primary); white-space: nowrap; }
        .hiw-isometric-title .hl-mark { padding: 0 .12em .04em; border-radius: .16em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
        .hiw-isometric-intro { margin: 15px auto 0; color: var(--text-secondary); font-size: 14px; line-height: 1.625; }
        .hiw-flow-canvas { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(8px, 1.6vw, 22px); margin: 20px auto 0; max-width: 1480px; isolation: isolate; }
        .hiw-flow-connectors { position: absolute; z-index: 0; inset: 0 auto auto 0; width: 100%; height: 328px; overflow: visible; pointer-events: none; opacity: 0; transition: opacity .3s ease; }
        .is-revealed .hiw-flow-connectors { opacity: 1; }
        .hiw-flow-connectors--tablet, .hiw-flow-connectors--mobile { display: none; }
        .hiw-flow-connector { fill: none; stroke: var(--hiw-connector); stroke-width: 2.2; stroke-linecap: round; stroke-dasharray: 1 0; stroke-dashoffset: 36; opacity: .82; filter: drop-shadow(0 1px 3px rgba(179,141,87,.3)); }
        .hiw-flow-arrow { fill: var(--hiw-connector); opacity: 0; }
        .is-revealed .hiw-flow-connector { animation: hiw-isometric-connect .75s ease var(--connector-delay) both; }
        .is-revealed .hiw-flow-arrow { animation: hiw-isometric-arrow .25s ease var(--connector-delay) both; }
        .hiw-flow-stage { position: relative; z-index: 1; display: flex; min-width: 0; flex-direction: column; align-items: center; text-align: center; opacity: 0; translate: 0 10px; }
        .is-revealed .hiw-flow-stage { animation: hiw-isometric-stage .55s cubic-bezier(.2,.75,.25,1) var(--stage-delay) both; }
        .hiw-flow-copy { width: 100%; text-align: center; }
        .hiw-flow-art-wrap { display: grid; width: min(100%, 340px); height: 328px; place-items: center; }
        .hiw-flow-art { width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 8px 12px color-mix(in srgb, var(--text-primary) 8%, transparent)); transition: filter .25s ease, translate .25s ease; }
        [data-theme='dark'] .hiw-isometric-section .hiw-flow-art { filter: drop-shadow(0 10px 16px rgba(0,0,0,.45)) drop-shadow(0 0 10px rgba(255, 240, 210, .06)); }
        .hiw-flow-object { transform-box: fill-box; transform-origin: center; animation: hiw-isometric-float 6s ease-in-out infinite; animation-delay: var(--float-delay, 0s); }
        .hiw-flow-stage:hover .hiw-flow-art { translate: 0 -3px; filter: drop-shadow(0 12px 14px color-mix(in srgb, var(--accent-primary) 18%, transparent)); }
        .hiw-flow-meta { display: flex; align-items: center; justify-content: center; gap: 9px; margin-top: 1px; }
        .hiw-flow-num { display: grid; width: 28px; height: 28px; place-items: center; border-radius: 50%; color: #151515; background: linear-gradient(145deg, #FFE9A4, #FFD66A); font: 600 12px/1 Inter, sans-serif; letter-spacing: -.02em; box-shadow: 0 2px 9px rgba(231,168,41,.16); }
        .hiw-flow-title { max-width: 340px; margin: 11px 0 0; color: var(--text-primary); font-size: 18px; font-weight: 700; line-height: 1.3; letter-spacing: -.02em; }
        .hiw-flow-desc { max-width: 320px; margin: 11px auto 0; color: var(--text-secondary); font-size: 14px; line-height: 1.625; }
        .hiw-flow-copy::after { content: ''; display: block; width: 92px; height: 4px; margin: 15px auto 0; border-radius: 999px; background: var(--accent-fill); opacity: .86; }
        @keyframes hiw-isometric-stage { from { opacity: 0; translate: 0 10px; } to { opacity: 1; translate: 0 0; } }
        @keyframes hiw-isometric-connect { from { stroke-dashoffset: 36; opacity: 0; } to { stroke-dashoffset: 0; opacity: .78; } }
        @keyframes hiw-isometric-arrow { from { opacity: 0; scale: .7; } to { opacity: .9; scale: 1; } }
        @keyframes hiw-isometric-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -2px; } }
        @media (min-width: 768px) and (max-width: 1023px) {
          .hiw-isometric-title { white-space: normal; }
          .hiw-flow-canvas { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 24px; max-width: 820px; margin-top: 22px; }
          .hiw-flow-connectors--desktop { display: none; }
          .hiw-flow-connectors--tablet { display: block; height: 100%; }
          .hiw-flow-stage { min-height: 330px; }
          .hiw-flow-stage:nth-of-type(3) { grid-column: 2; grid-row: 2; }
          .hiw-flow-stage:nth-of-type(4) { grid-column: 1; grid-row: 2; }
          .hiw-flow-art-wrap { height: 270px; width: min(100%, 290px); }
          .hiw-flow-title, .hiw-flow-desc { max-width: 290px; }
        }
        @media (min-width: 640px) {
          .hiw-isometric-intro { font-size: 16px; }
          .hiw-flow-title { font-size: 20px; }
        }
        @media (min-width: 1024px) {
          .hiw-isometric-title { line-height: 1.15; }
        }
        @media (max-width: 767px) {
          .hiw-isometric-section { padding-top: 36px; padding-bottom: 38px; }
          .hiw-isometric-kicker { min-height: 38px; padding: 0 18px; }
          .hiw-isometric-kicker::before { font-size: 19px; }
          .hiw-isometric-title { margin-top: 15px; white-space: normal; }
          .hiw-isometric-intro { font-size: 14px; }
          .hiw-flow-canvas { display: flex; flex-direction: column; gap: 0; margin-top: 14px; padding: 0; }
          .hiw-flow-connectors--desktop, .hiw-flow-connectors--tablet { display: none; }
          .hiw-flow-connectors--mobile { display: block; left: 0; width: 142px; height: 100%; }
          .hiw-flow-stage { display: grid; grid-template-columns: 142px minmax(0, 1fr); min-height: 180px; align-items: center; gap: 12px; text-align: left; }
          .hiw-flow-art-wrap { width: 142px; height: 160px; }
          .hiw-flow-copy { min-width: 0; text-align: left; }
          .hiw-flow-meta { justify-content: flex-start; margin-top: 0; }
          .hiw-flow-num { width: 26px; height: 26px; font-size: 11px; }
          .hiw-flow-title { max-width: none; margin-top: 7px; font-size: 15px; }
          .hiw-flow-desc { max-width: none; margin: 6px 0 0; font-size: 12px; line-height: 1.55; }
          .hiw-flow-copy::after { width: 55px; height: 3px; margin: 9px 0 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hiw-isometric-section *, .hiw-isometric-section *::before, .hiw-isometric-section *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
          .hiw-isometric-section .hiw-flow-stage, .hiw-isometric-section .hiw-flow-connectors { opacity: 1 !important; translate: none !important; }
          .hiw-isometric-section .hiw-flow-connector { stroke-dashoffset: 0 !important; }
          .hiw-isometric-section .hiw-flow-arrow { opacity: .9 !important; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="hiw-isometric-header">
          <span className="hiw-isometric-kicker">How It Works</span>
          <h2 className="font-display hiw-isometric-title text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]">From inbox to <span className="hl-mark">organized</span> work – in just a few steps.</h2>
          <p className="hiw-isometric-intro">Let InBoxta turn email chaos into focused productivity.</p>
        </header>

        <div className={`hiw-flow-canvas ${isRevealed ? 'is-revealed' : ''}`}>
          <svg className="hiw-flow-connectors hiw-flow-connectors--desktop" viewBox="0 0 1480 328" preserveAspectRatio="none" aria-hidden="true">
            <path className="hiw-flow-connector" style={{ '--connector-delay': '420ms' } as React.CSSProperties} d="M300 166 C330 127 395 127 425 166" />
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '980ms' } as React.CSSProperties} d="m417 160 10 6-10 6z" />
            <path className="hiw-flow-connector" style={{ '--connector-delay': '650ms' } as React.CSSProperties} d="M670 166 C700 127 765 127 795 166" />
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '1210ms' } as React.CSSProperties} d="m787 160 10 6-10 6z" />
            <path className="hiw-flow-connector" style={{ '--connector-delay': '880ms' } as React.CSSProperties} d="M1040 166 C1070 127 1135 127 1165 166" />
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '1440ms' } as React.CSSProperties} d="m1157 160 10 6-10 6z" />
          </svg>
          <svg className="hiw-flow-connectors hiw-flow-connectors--tablet" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
            <path className="hiw-flow-connector" style={{ '--connector-delay': '420ms' } as React.CSSProperties} d="M340 143 C430 112 570 112 660 143" />
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '980ms' } as React.CSSProperties} d="m652 137 10 6-10 6z" />
            <path className="hiw-flow-connector" style={{ '--connector-delay': '680ms' } as React.CSSProperties} d="M750 205 C800 255 800 325 750 375" />
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '1240ms' } as React.CSSProperties} d="m744 367 6 10 6-10z" />
            <path className="hiw-flow-connector" style={{ '--connector-delay': '920ms' } as React.CSSProperties} d="M660 417 C570 448 430 448 340 417" />
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '1480ms' } as React.CSSProperties} d="m348 411-10 6 10 6z" />
          </svg>
          <svg className="hiw-flow-connectors hiw-flow-connectors--mobile" viewBox="0 0 142 704" preserveAspectRatio="none" aria-hidden="true">
            <path className="hiw-flow-connector" style={{ '--connector-delay': '350ms' } as React.CSSProperties} d="M71 126 C92 158 50 270 71 302 C92 334 50 446 71 478 C92 510 50 622 71 654" />
            {[126, 302, 478, 654].map((y, index) => <circle key={y} cx="71" cy={y} r="3.5" fill="var(--accent-fill)" style={{ opacity: isRevealed ? 1 : 0, transition: `opacity .3s ease ${index * 180}ms` }} />)}
            <path className="hiw-flow-arrow" style={{ '--connector-delay': '760ms' } as React.CSSProperties} d="m65 646 6 10 6-10z" />
          </svg>

          {steps.map((step, index) => (
            <article className="hiw-flow-stage" key={step.num} style={{ '--stage-delay': `${index * 140}ms`, '--float-delay': `${-index * 1.1}s` } as React.CSSProperties}>
              <div className="hiw-flow-art-wrap"><WorkflowIsometricArt stage={index + 1} /></div>
              <div className="hiw-flow-copy">
                <div className="hiw-flow-meta"><span className="hiw-flow-num">{step.num}</span></div>
                <h3 className="font-display hiw-flow-title">{step.title}</h3>
                <p className="hiw-flow-desc">{step.desc}</p>
              </div>
            </article>
          ))}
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
  const features = [
    { num: '01', title: 'Smart Email Categorization', desc: 'Organize important emails automatically.', icon: Layers },
    { num: '02', title: 'Request and Action Detection', desc: 'Turn email requests into trackable actions.', icon: CheckCircle2 },
    { num: '03', title: 'Intelligent Deadline Detection', desc: 'Identify deadlines and important dates.', icon: Calendar },
    { num: '04', title: 'AI Reply Drafts', desc: 'Generate replies for your approval.', icon: Pencil },
    { num: '05', title: 'Follow-up Intelligence', desc: 'Track pending replies and follow-ups.', icon: ShieldCheck },
    { num: '06', title: 'Ask AI Assistant', desc: 'Find answers from your mailbox.', icon: Sparkles },
    { num: '07', title: 'Reply Completeness Checker', desc: 'Check drafts for unanswered questions.', icon: FileCheck2 },
    { num: '08', title: 'Commitment Tracker', desc: 'Track promises made in emails.', icon: RefreshCw },
  ];
  const desktopPoints = [
    [120, 145], [400, 125], [680, 145], [960, 125],
    [1080, 300], [800, 320], [520, 300], [240, 320],
  ];
  const tabletPoints = [
    [110, 145], [370, 125], [630, 145], [890, 125],
    [890, 300], [630, 320], [370, 300], [110, 320],
  ];
  // Per-item downward nudge (px) of each text block toward its circle: ~12px text→circle gap, capped where the gold line
  // curves close under the text (measured across each layout's width range).
  const desktopInfoShift = [30, 12, 30, 12, 4, 21, 4, 35];
  const tabletInfoShift = [30, 12, 28, 12, 4, 17, 4, 35];
  const mobilePoints = [44, 132, 220, 308, 396, 484, 572, 660];
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsRevealed(true);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const renderDesktopItems = () => features.map((feature, index) => {
    const Icon = feature.icon;
    const [x, y] = desktopPoints[index];
    const [tabletX, tabletY] = tabletPoints[index];
    return (
      <article
        className={`feature-ribbon-item ${index < 4 ? 'feature-ribbon-item--top' : 'feature-ribbon-item--bottom'}`}
        key={feature.num}
        style={{ '--point-x': `${(x / 1200) * 100}%`, '--point-y': `${(y / 390) * 100}%`, '--tablet-point-x': `${(tabletX / 1000) * 100}%`, '--tablet-point-y': `${(tabletY / 390) * 100}%`, '--info-dy': `${desktopInfoShift[index]}px`, '--tablet-info-dy': `${tabletInfoShift[index]}px`, '--feature-delay': `${index * 110}ms` } as React.CSSProperties}
        onMouseEnter={() => setActiveFeature(feature.num)}
        onMouseLeave={() => setActiveFeature(null)}
        onFocus={() => setActiveFeature(feature.num)}
        onBlur={() => setActiveFeature(null)}
        tabIndex={0}
        aria-label={`${feature.num}. ${feature.title}. ${feature.desc}`}
      >
        <div className="feature-ribbon-info">
          <span className="feature-ribbon-number">{feature.num}</span>
          <h3 className="font-display feature-ribbon-title">{feature.title}</h3>
          <p className="feature-ribbon-desc">{feature.desc}</p>
        </div>
        <span className="feature-ribbon-icon-surface" aria-hidden="true"><Icon className="feature-ribbon-icon" strokeWidth={2.1} /></span>
      </article>
    );
  });

  return (
    <section
      id="features"
      ref={sectionRef}
      className={`features-ribbon-section border-t py-7 lg:py-9 ${isRevealed ? 'is-revealed' : ''}`}
      style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border-subtle)' }}
    >
      <style>{`
        .features-ribbon-section { --features-ribbon-start: #C9933D; --features-ribbon-mid: #F3B539; --features-ribbon-end: #B78638; overflow: hidden; background-image: radial-gradient(ellipse 52% 40% at 9% 3%, rgba(255, 212, 133, .21), transparent 74%), radial-gradient(ellipse 45% 38% at 94% 96%, rgba(250, 190, 115, .15), transparent 74%); }
        [data-theme='dark'] .features-ribbon-section { --features-ribbon-start: #A0792D; --features-ribbon-mid: #D5AC4D; --features-ribbon-end: #8F6A2B; background-image: radial-gradient(ellipse 50% 38% at 8% 0%, rgba(181, 128, 48, .09), transparent 74%), radial-gradient(ellipse 44% 38% at 96% 100%, rgba(181, 128, 48, .06), transparent 74%); }
        .features-ribbon-shell { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
        .features-ribbon-heading { max-width: 1180px; margin: 0 auto; text-align: center; }
        .features-ribbon-eyebrow { display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border: 1px solid transparent; border-radius: 999px; background: transparent; color: var(--text-primary); /* typography = THE PROBLEM WITH EMAIL label */ font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; font-weight: 600; line-height: 1rem; letter-spacing: 0.1em; text-transform: uppercase; box-shadow: none; }
        .features-ribbon-eyebrow svg { color: var(--accent-primary); }
        .features-ribbon-title { margin: 8px 0 0; color: var(--text-primary); white-space: nowrap; }
        .features-ribbon-title .hl-mark { box-shadow: inset 0 -.76em 0 color-mix(in srgb, var(--accent-fill) 72%, transparent); }
        .features-ribbon-intro { margin: 6px auto 0; color: var(--text-secondary); font-size: 13px; line-height: 1.45; }
        .features-ribbon-canvas { position: relative; height: 350px; margin: 3px auto 0; }
        .features-ribbon-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
        .features-ribbon--tablet, .features-ribbon-mobile { display: none; }
        .features-ribbon-mobile-list { display: none; }
        .features-ribbon-underlay { fill: none; stroke: var(--border-subtle); stroke-width: 8; stroke-linecap: round; opacity: .7; }
        .features-ribbon-glow { fill: none; stroke: url(#featureRibbonGradient); stroke-width: 9; stroke-linecap: round; opacity: .16; filter: url(#featureRibbonBlur); }
        .features-ribbon--tablet .features-ribbon-glow, .features-ribbon--tablet .features-ribbon-stroke { stroke: url(#featureRibbonGradientTablet); }
        .features-ribbon-mobile .features-ribbon-glow, .features-ribbon-mobile .features-ribbon-stroke { stroke: url(#featureRibbonGradientMobile); }
        .features-ribbon-stroke { fill: none; stroke: url(#featureRibbonGradient); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 2600; stroke-dashoffset: 2600; transition: stroke-dashoffset 1.8s cubic-bezier(.22,.7,.25,1); }
        .features-ribbon-highlight { fill: none; stroke: #FFFDF8; stroke-width: .7; stroke-linecap: round; opacity: .8; }
        [data-theme='dark'] .features-ribbon-highlight { stroke: #FFF3D6; opacity: .22; }
        .features-ribbon-section.is-revealed .features-ribbon-stroke { stroke-dashoffset: 0; }
        .feature-ribbon-dot { fill: var(--accent-secondary); stroke: var(--surface-primary); stroke-width: 2; opacity: 0; transform: scale(.55); transform-origin: center; filter: drop-shadow(0 0 4px rgba(238, 171, 47, .45)); }
        .features-ribbon-section.is-revealed .feature-ribbon-dot { animation: feature-dot-in .36s ease var(--feature-delay, 0ms) both; }
        .feature-ribbon-dot.is-active { r: 8; fill: var(--accent-fill); filter: drop-shadow(0 0 8px color-mix(in srgb, var(--accent-primary) 56%, transparent)); }
        .feature-ribbon-item { position: absolute; z-index: 1; top: 0; left: var(--point-x); width: 0; height: 100%; text-align: center; outline: none; opacity: 0; translate: 0 7px; }
        .features-ribbon-section.is-revealed .feature-ribbon-item { animation: feature-milestone-in .42s cubic-bezier(.2,.75,.25,1) var(--feature-delay) both; }
        .feature-ribbon-info { position: absolute; left: 0; width: 168px; transform: translateX(-50%); translate: 0 var(--info-dy, 0px); }
        .feature-ribbon-item--top .feature-ribbon-info { top: 0; }
        .feature-ribbon-item--bottom .feature-ribbon-info { top: 47%; }
        .feature-ribbon-number { display: block; color: #C78108; font: 600 12px/1.15 'JetBrains Mono', monospace; letter-spacing: .06em; }
        [data-theme='dark'] .feature-ribbon-number { color: var(--accent-primary); }
        .feature-ribbon-title { margin: 3px 0 0; color: var(--text-primary); font-size: 12px; font-weight: 700; line-height: 1.25; }
        .feature-ribbon-desc { margin: 3px 0 0; color: var(--text-secondary); font-size: 11px; line-height: 1.38; }
        .feature-ribbon-icon-surface { position: absolute; z-index: 2; left: 0; top: var(--point-y); display: grid; width: 48px; height: 48px; place-items: center; border: 1px solid color-mix(in srgb, var(--accent-secondary) 58%, white); border-radius: 50%; background: color-mix(in srgb, var(--surface-primary) 94%, white); color: #C78108; box-shadow: 0 7px 16px rgba(94, 64, 16, .13), 0 3px 7px rgba(233, 170, 61, .13), inset 0 1px 0 rgba(255,255,255,.9); transform: translate(-50%, -50%); translate: 0 0; animation: feature-icon-float 6s ease-in-out infinite; animation-delay: calc(var(--feature-delay) * -1); transition: box-shadow .25s ease, color .25s ease, translate .25s ease, scale .25s ease; }
        [data-theme='dark'] .feature-ribbon-icon-surface { border-color: color-mix(in srgb, var(--accent-soft) 42%, transparent); background: color-mix(in srgb, var(--surface-primary) 94%, #9B722C); color: var(--accent-primary); box-shadow: 0 7px 18px rgba(0,0,0,.35), 0 0 15px rgba(212, 165, 67, .08), inset 0 1px 0 rgba(255,255,255,.06); }
        .feature-ribbon-icon { width: 21px; height: 21px; }
        .feature-ribbon-item:hover .feature-ribbon-icon-surface, .feature-ribbon-item:focus-visible .feature-ribbon-icon-surface { color: var(--accent-primary); box-shadow: 0 11px 24px rgba(94, 64, 16, .17), 0 0 18px color-mix(in srgb, var(--accent-primary) 30%, transparent); translate: 0 -4px; scale: 1.045; }
        .feature-ribbon-item:hover .feature-ribbon-title, .feature-ribbon-item:focus-visible .feature-ribbon-title { color: var(--accent-primary); }
        @keyframes feature-milestone-in { from { opacity: 0; translate: 0 7px; } to { opacity: 1; translate: 0 0; } }
        @keyframes feature-dot-in { from { opacity: 0; transform: scale(.55); } to { opacity: .95; transform: scale(1); } }
        @keyframes feature-icon-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -2.5px; } }
        @media (min-width: 768px) and (max-width: 1023px) {
          .features-ribbon-canvas { height: 350px; margin-top: 10px; }
          .features-ribbon-title { white-space: normal; }
          .features-ribbon--desktop { display: none; }
          .features-ribbon--tablet { display: block; }
          .feature-ribbon-item { --point-x: var(--tablet-point-x); --point-y: var(--tablet-point-y); }
          .feature-ribbon-info { translate: 0 var(--tablet-info-dy, 0px); }
          .feature-ribbon-item:nth-of-type(1) { left: 11%; }
          .feature-ribbon-item:nth-of-type(2) { left: 37%; }
          .feature-ribbon-item:nth-of-type(3) { left: 63%; }
          .feature-ribbon-item:nth-of-type(4) { left: 89%; }
          .feature-ribbon-item:nth-of-type(5) { left: 89%; }
          .feature-ribbon-item:nth-of-type(6) { left: 63%; }
          .feature-ribbon-item:nth-of-type(7) { left: 37%; }
          .feature-ribbon-item:nth-of-type(8) { left: 11%; }
        }
        @media (max-width: 767px) {
          .features-ribbon-shell { padding: 0 20px; }
          .features-ribbon-title { white-space: normal; }
          .features-ribbon-intro { font-size: 12px; }
          .features-ribbon-canvas { height: auto; margin-top: 20px; }
          .features-ribbon--desktop, .features-ribbon--tablet, .feature-ribbon-item { display: none; }
          .features-ribbon-mobile { position: absolute; inset: 0 auto 0 0; display: block; width: 42px; height: 100%; overflow: visible; }
          .features-ribbon-mobile .features-ribbon-underlay { stroke-width: 8; }
          .features-ribbon-mobile .features-ribbon-glow { stroke-width: 8; }
          .features-ribbon-mobile .features-ribbon-stroke { stroke-width: 2.5; }
          .features-ribbon-mobile-list { position: relative; display: flex; flex-direction: column; }
          .features-ribbon-mobile-item { position: relative; min-height: 88px; display: grid; grid-template-columns: 42px minmax(0, 1fr); align-items: center; gap: 8px; padding: 8px 0; opacity: 0; translate: 0 6px; }
          .features-ribbon-section.is-revealed .features-ribbon-mobile-item { animation: feature-milestone-in .4s ease var(--feature-delay) both; }
          .features-ribbon-mobile-icon { position: relative; z-index: 2; display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid color-mix(in srgb, var(--accent-secondary) 58%, white); border-radius: 50%; background: var(--surface-primary); color: #C78108; box-shadow: 0 5px 13px rgba(94,64,16,.13), 0 0 9px rgba(233,170,61,.1); transition: box-shadow .2s ease, transform .2s ease; }
          [data-theme='dark'] .features-ribbon-mobile-icon { border-color: color-mix(in srgb, var(--accent-soft) 42%, transparent); background: var(--surface-primary); color: var(--accent-primary); box-shadow: 0 5px 13px rgba(0,0,0,.35); }
          .features-ribbon-mobile-item:hover .features-ribbon-mobile-icon, .features-ribbon-mobile-item:focus-visible .features-ribbon-mobile-icon { transform: translateY(-2px); box-shadow: 0 8px 17px rgba(94,64,16,.18), 0 0 14px color-mix(in srgb, var(--accent-primary) 30%, transparent); }
          .features-ribbon-mobile-icon svg { width: 20px; height: 20px; }
          .features-ribbon-mobile-meta { display: flex; align-items: center; gap: 7px; color: #C78108; font: 600 10px/1.2 'JetBrains Mono', monospace; }
          [data-theme='dark'] .features-ribbon-mobile-meta { color: var(--accent-primary); }
          .features-ribbon-mobile-title { margin: 3px 0 0; color: var(--text-primary); font: 700 13px/1.3 'Plus Jakarta Sans', sans-serif; }
          .features-ribbon-mobile-desc { margin: 3px 0 0; color: var(--text-secondary); font-size: 11px; line-height: 1.4; }
        }
        @media (prefers-reduced-motion: reduce) {
          .features-ribbon-section *, .features-ribbon-section *::before, .features-ribbon-section *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
          .features-ribbon-section .features-ribbon-stroke { stroke-dashoffset: 0 !important; }
          .features-ribbon-section .feature-ribbon-item, .features-ribbon-section .features-ribbon-mobile-item { opacity: 1 !important; translate: none !important; }
          .features-ribbon-section .feature-ribbon-dot { opacity: 1 !important; transform: none !important; }
        }
      `}</style>
      <div className="features-ribbon-shell">
        <header className="features-ribbon-heading">
          <span className="features-ribbon-eyebrow"><Sparkles size={13} strokeWidth={2} aria-hidden="true" />InBoxta Capabilities</span>
          <h2 className="font-display features-ribbon-title text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]">More than an inbox. Your <span className="hl-mark">intelligent</span> work assistant.</h2>
          <p className="features-ribbon-intro">Turn email into organized action with AI.</p>
        </header>

        <div className="features-ribbon-canvas">
          <svg className="features-ribbon-svg features-ribbon--desktop" viewBox="0 0 1200 390" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="featureRibbonGradient" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="var(--features-ribbon-start)" /><stop offset=".52" stopColor="var(--features-ribbon-mid)" /><stop offset="1" stopColor="var(--features-ribbon-end)" /></linearGradient>
              <filter id="featureRibbonBlur"><feGaussianBlur stdDeviation="3.2" /></filter>
            </defs>
            <path className="features-ribbon-underlay" d="M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300" />
            <path className="features-ribbon-glow" d="M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300" />
            <path className="features-ribbon-stroke" d="M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300" />
            <path className="features-ribbon-highlight" d="M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300" />
            {desktopPoints.map(([x, y], index) => <circle className={`feature-ribbon-dot ${activeFeature === features[index].num ? 'is-active' : ''}`} key={features[index].num} cx={x} cy={y} r="4.5" style={{ '--feature-delay': `${index * 90}ms` } as React.CSSProperties} />)}
          </svg>

          <svg className="features-ribbon-svg features-ribbon--tablet" viewBox="0 0 1000 390" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="featureRibbonGradientTablet" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="var(--features-ribbon-start)" /><stop offset=".52" stopColor="var(--features-ribbon-mid)" /><stop offset="1" stopColor="var(--features-ribbon-end)" /></linearGradient>
              <filter id="featureRibbonBlurTablet"><feGaussianBlur stdDeviation="3.2" /></filter>
            </defs>
            <path className="features-ribbon-underlay" d="M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300" />
            <path className="features-ribbon-glow" d="M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300" />
            <path className="features-ribbon-stroke" d="M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300" />
            <path className="features-ribbon-highlight" d="M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300" />
            {tabletPoints.map(([x, y], index) => <circle className={`feature-ribbon-dot ${activeFeature === features[index].num ? 'is-active' : ''}`} key={features[index].num} cx={x} cy={y} r="4.5" style={{ '--feature-delay': `${index * 90}ms` } as React.CSSProperties} />)}
          </svg>

          <div className="features-ribbon-mobile">
            <svg className="features-ribbon-svg" viewBox="0 0 42 704" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="featureRibbonGradientMobile" x1="0" y1="0" x2="0" y2="704" gradientUnits="userSpaceOnUse"><stop stopColor="var(--features-ribbon-start)" /><stop offset=".52" stopColor="var(--features-ribbon-mid)" /><stop offset="1" stopColor="var(--features-ribbon-end)" /></linearGradient>
                <filter id="featureRibbonBlurMobile"><feGaussianBlur stdDeviation="2.5" /></filter>
              </defs>
              <path className="features-ribbon-underlay" d="M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660" />
              <path className="features-ribbon-glow" d="M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660" />
              <path className="features-ribbon-stroke" d="M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660" />
              {mobilePoints.map((y, index) => <circle className={`feature-ribbon-dot ${activeFeature === features[index].num ? 'is-active' : ''}`} key={features[index].num} cx="21" cy={y} r="4.5" style={{ '--feature-delay': `${index * 90}ms` } as React.CSSProperties} />)}
            </svg>
          </div>

          {renderDesktopItems()}
          <div className="features-ribbon-mobile-list">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article className="features-ribbon-mobile-item" key={feature.num} style={{ '--feature-delay': `${index * 90}ms` } as React.CSSProperties} onMouseEnter={() => setActiveFeature(feature.num)} onMouseLeave={() => setActiveFeature(null)} onFocus={() => setActiveFeature(feature.num)} onBlur={() => setActiveFeature(null)} tabIndex={0}>
                  <span className="features-ribbon-mobile-icon" aria-hidden="true"><Icon strokeWidth={2.1} /></span>
                  <div><div className="features-ribbon-mobile-meta"><span>{feature.num}</span><span className="features-ribbon-mobile-dot" /></div><h3 className="font-display features-ribbon-mobile-title">{feature.title}</h3><p className="features-ribbon-mobile-desc">{feature.desc}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
// --- PRIVACY & SECURITY SECTION ---
const SecuritySection = () => {
  const pillars = [
    { number: '01', title: 'Ownership & Control', desc: 'You control your mailbox and approvals.', note: 'Your mailbox and approval decisions remain yours.', icon: UserCheck },
    { number: '02', title: 'Secure Workspace', desc: 'Role-based access and organization isolation.', note: 'A guiding principle for workspace boundaries.', icon: ShieldCheck },
    { number: '03', title: 'Privacy-Conscious AI', desc: 'Responsible use of email context for AI suggestions.', note: 'AI suggestions are intended to use permitted email context.', icon: Sparkles },
  ];
  const accessRoles = [
    { role: 'Mailbox Owner', access: 'Personal mailbox & approvals.', icon: UserCheck },
    { role: 'Workspace Admin', access: 'Workspace administration.', icon: SlidersHorizontal },
    { role: 'Super Admin', access: 'Platform administration.', icon: Layers },
    { role: 'InBoxta AI', access: 'Permitted email context.', icon: Sparkles },
  ];

  return (
    <section id="security" className="privacy-orbit-section border-t py-14 lg:py-20" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
      <style>{`
        .privacy-orbit-section { overflow: hidden; }
        .privacy-orbit-shell { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .privacy-orbit-header { max-width: 760px; margin: 0 auto; text-align: center; }
        .privacy-orbit-eyebrow { display: inline-flex; align-items: center; gap: 8px; color: var(--accent-primary); font: 600 11px/1.4 'JetBrains Mono', monospace; letter-spacing: .16em; text-transform: uppercase; }
        .privacy-orbit-eyebrow::before, .privacy-orbit-eyebrow::after { content: ''; width: 18px; height: 1px; background: var(--accent-soft); }
        .privacy-orbit-heading { margin: 14px 0 0; color: var(--text-primary); /* typography = "Your inbox creates work" heading (24 / 30 / 40px, lh 1.22, -0.015em) */ font-size: 1.5rem; line-height: 1.22; letter-spacing: -0.015em; }
        @media (min-width: 640px) { .privacy-orbit-heading { font-size: 1.875rem; } }
        @media (min-width: 1024px) { .privacy-orbit-heading { font-size: 2.5rem; } }
        .privacy-orbit-intro { max-width: 590px; margin: 16px auto 0; color: var(--text-secondary); font-size: 15px; line-height: 1.7; }
        .privacy-orbit-stage { position: relative; height: 450px; max-width: 980px; margin: 18px auto 0; isolation: isolate; }
        .privacy-orbit-ring { position: absolute; top: 48%; left: 50%; border: 1.25px solid color-mix(in srgb, var(--accent-primary) 30%, transparent); border-radius: 50%; pointer-events: none; filter: drop-shadow(0 0 3px color-mix(in srgb, var(--accent-primary) 16%, transparent)); }
        .privacy-orbit-ring::after { content: ''; position: absolute; top: 50%; left: 50%; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-primary); box-shadow: 0 0 14px color-mix(in srgb, var(--accent-primary) 68%, transparent); offset-path: ellipse(50% 50% at 50% 50%); offset-distance: 0%; }
        .privacy-orbit-ring--outer { width: 690px; height: 300px; margin: -150px 0 0 -345px; transform: rotate(-12deg); }
        .privacy-orbit-ring--inner { width: 555px; height: 226px; margin: -113px 0 0 -277px; border-color: color-mix(in srgb, var(--accent-primary) 22%, transparent); transform: rotate(12deg); }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-ring--outer { border-color: rgba(242, 197, 96, .48); filter: drop-shadow(0 0 6px rgba(222, 171, 63, .16)); }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-ring--inner { border-color: rgba(242, 197, 96, .32); filter: drop-shadow(0 0 5px rgba(222, 171, 63, .12)); }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-ring::after { background: #F2C560; box-shadow: 0 0 10px rgba(242, 197, 96, .58), 0 0 19px rgba(222, 171, 63, .28); }
        .privacy-orbit-ring--outer::after { animation: privacy-orbit-glide 19s linear infinite; }
        .privacy-orbit-ring--inner::after { width: 5px; height: 5px; background: var(--accent-soft); box-shadow: 0 0 10px color-mix(in srgb, var(--accent-primary) 48%, transparent); animation: privacy-orbit-glide 26s linear infinite reverse; }
        .privacy-orbit-center { position: absolute; top: 48%; left: 50%; z-index: 1; width: 236px; height: 250px; margin: -125px 0 0 -118px; display: grid; place-items: center; }
        .privacy-orbit-halo { position: absolute; inset: 20px -10px 0; border-radius: 50%; background: radial-gradient(ellipse, color-mix(in srgb, var(--accent-primary) 19%, transparent), transparent 68%); filter: blur(20px); animation: privacy-halo-breathe 7s ease-in-out infinite; }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-halo { background: radial-gradient(ellipse, rgba(222, 171, 63, .27), rgba(222, 171, 63, .08) 42%, transparent 72%); }
        .privacy-orbit-shadow { position: absolute; bottom: 22px; width: 128px; height: 23px; border-radius: 50%; background: color-mix(in srgb, var(--accent-primary) 20%, transparent); filter: blur(13px); }
        .privacy-orbit-shield { position: relative; width: 176px; height: 202px; overflow: visible; filter: drop-shadow(0 18px 20px rgba(0,0,0,.16)); animation: privacy-shield-float 6.5s ease-in-out infinite; }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-shield { filter: brightness(1.12) saturate(1.06) drop-shadow(0 0 12px rgba(222, 171, 63, .3)) drop-shadow(0 18px 20px rgba(0,0,0,.3)); }
        .privacy-orbit-pillar { position: absolute; z-index: 2; width: 250px; outline: none; }
        .privacy-orbit-pillar--owner { top: 12%; left: 1%; text-align: right; }
        .privacy-orbit-pillar--workspace { top: 12%; right: 1%; text-align: left; }
        .privacy-orbit-pillar--ai { bottom: 0; left: 50%; width: 330px; transform: translateX(-50%); text-align: center; }
        .privacy-orbit-pillar-top { display: flex; align-items: center; gap: 11px; }
        .privacy-orbit-pillar--owner .privacy-orbit-pillar-top { justify-content: flex-end; }
        .privacy-orbit-pillar--ai .privacy-orbit-pillar-top { justify-content: center; }
        .privacy-orbit-icon { display: inline-grid; width: 34px; height: 34px; flex: 0 0 34px; place-items: center; color: var(--accent-primary); animation: privacy-icon-drift 5s ease-in-out infinite; }
        .privacy-orbit-pillar--workspace .privacy-orbit-icon { animation-delay: -1.6s; }
        .privacy-orbit-pillar--ai .privacy-orbit-icon { animation-delay: -3.1s; }
        .privacy-orbit-number { color: var(--accent-primary); font: 600 11px/1 'JetBrains Mono', monospace; letter-spacing: .12em; }
        .privacy-orbit-title { margin: 0; color: var(--text-primary); font-size: 15px; font-weight: 700; line-height: 1.35; }
        .privacy-orbit-desc { margin: 7px 0 0; color: var(--text-secondary); font-size: 13px; line-height: 1.6; }
        .privacy-orbit-tooltip { position: absolute; z-index: 5; top: calc(100% + 10px); right: 0; width: max-content; max-width: 230px; padding: 8px 11px; border: 1px solid var(--border-subtle); border-radius: 9px; background: var(--surface-primary); color: var(--text-secondary); box-shadow: var(--shadow-sm); font-size: 11px; line-height: 1.45; text-align: left; opacity: 0; visibility: hidden; transform: translateY(-3px); transition: opacity .2s ease, transform .2s ease, visibility .2s; }
        .privacy-orbit-pillar--workspace .privacy-orbit-tooltip { left: 0; right: auto; }
        .privacy-orbit-pillar--ai .privacy-orbit-tooltip { left: 50%; right: auto; transform: translate(-50%, -3px); }
        .privacy-orbit-pillar:hover .privacy-orbit-tooltip, .privacy-orbit-pillar:focus-visible .privacy-orbit-tooltip { opacity: 1; visibility: visible; transform: translateY(0); }
        .privacy-orbit-pillar--ai:hover .privacy-orbit-tooltip, .privacy-orbit-pillar--ai:focus-visible .privacy-orbit-tooltip { transform: translate(-50%, 0); }
        .privacy-boundary { margin: 0 auto; max-width: 1020px; }
        .privacy-boundary-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 14px; border-bottom: 1px solid var(--border-subtle); }
        .privacy-boundary-title { margin: 0; color: var(--text-primary); font: 700 14px/1.3 'Plus Jakarta Sans', sans-serif; }
        .privacy-boundary-indicator { display: inline-flex; align-items: center; gap: 6px; color: var(--text-secondary); font-size: 10px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
        .privacy-boundary-indicator span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent-primary); box-shadow: 0 0 8px color-mix(in srgb, var(--accent-primary) 50%, transparent); }
        .privacy-boundary-roles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 15px 0 10px; }
        .privacy-boundary-role { min-width: 0; padding: 0 18px; display: flex; align-items: flex-start; gap: 10px; }
        .privacy-boundary-role:first-child { padding-left: 0; }
        .privacy-boundary-role + .privacy-boundary-role { border-left: 1px solid var(--border-subtle); }
        .privacy-boundary-icon { flex: 0 0 auto; margin-top: 1px; color: var(--accent-primary); }
        .privacy-boundary-name { color: var(--text-primary); font-size: 11px; font-weight: 700; line-height: 1.4; }
        .privacy-boundary-access { margin-top: 3px; color: var(--text-secondary); font-size: 11px; line-height: 1.45; }
        @keyframes privacy-shield-float { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-8px) rotate(1deg); } }
        @keyframes privacy-icon-drift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @keyframes privacy-halo-breathe { 0%,100% { opacity: .62; transform: scale(.94); } 50% { opacity: .95; transform: scale(1.04); } }
        @keyframes privacy-orbit-glide { to { offset-distance: 100%; } }
        @media (max-width: 767px) {
          .privacy-orbit-shell { padding: 0 20px; }
          .privacy-orbit-intro { margin-top: 12px; font-size: 14px; }
          .privacy-orbit-stage { display: flex; height: auto; min-height: 0; flex-direction: column; align-items: center; margin-top: 20px; padding-bottom: 8px; }
          .privacy-orbit-ring { display: none; }
          .privacy-orbit-center { position: relative; top: auto; left: auto; width: 190px; height: 206px; margin: 0 auto 4px; }
          .privacy-orbit-shield { width: 150px; height: 174px; }
          .privacy-orbit-shadow { bottom: 17px; }
          .privacy-orbit-pillar, .privacy-orbit-pillar--owner, .privacy-orbit-pillar--workspace, .privacy-orbit-pillar--ai { position: relative; top: auto; right: auto; bottom: auto; left: auto; width: min(100%, 390px); margin: 0; padding: 13px 0; transform: none; text-align: left; border-top: 1px solid var(--border-subtle); }
          .privacy-orbit-pillar-top, .privacy-orbit-pillar--owner .privacy-orbit-pillar-top, .privacy-orbit-pillar--ai .privacy-orbit-pillar-top { justify-content: flex-start; }
          .privacy-orbit-pillar-desc { margin-left: 45px; margin-top: -2px; }
          .privacy-orbit-tooltip { display: none; }
          .privacy-boundary { margin-top: 24px; }
          .privacy-boundary-head { align-items: flex-start; flex-direction: column; gap: 7px; }
          .privacy-boundary-roles { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 16px; }
          .privacy-boundary-role { padding: 0 10px; }
          .privacy-boundary-role:nth-child(odd) { padding-left: 0; }
          .privacy-boundary-role:nth-child(even) { border-left: 1px solid var(--border-subtle); }
        }
        @media (max-width: 380px) { .privacy-boundary-roles { grid-template-columns: 1fr; row-gap: 13px; } .privacy-boundary-role { padding: 0 !important; border-left: 0 !important; } }
        @media (prefers-reduced-motion: reduce) {
          .privacy-orbit-section *, .privacy-orbit-section *::before, .privacy-orbit-section *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
        }
      `}</style>
      <div className="privacy-orbit-shell">
        <header className="privacy-orbit-header">
          <div className="privacy-orbit-eyebrow">Privacy &amp; Control</div>
          <h2 className="font-display privacy-orbit-heading">Your inbox. Your data. Your <span className="hl-mark">control.</span></h2>
          <p className="privacy-orbit-intro">Privacy-focused principles designed to keep email access clear and controlled.</p>
        </header>

        <div className="privacy-orbit-stage">
          <div className="privacy-orbit-ring privacy-orbit-ring--outer" aria-hidden="true" />
          <div className="privacy-orbit-ring privacy-orbit-ring--inner" aria-hidden="true" />
          <div className="privacy-orbit-center" aria-hidden="true">
            <div className="privacy-orbit-halo" />
            <div className="privacy-orbit-shadow" />
            <svg className="privacy-orbit-shield" viewBox="0 0 220 250" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="privacyShieldFace" x1="30" y1="20" x2="195" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#FFF3C4" /><stop offset=".42" stopColor="#E8B84F" /><stop offset="1" stopColor="#9B6822" /></linearGradient>
                <linearGradient id="privacyShieldSide" x1="110" y1="28" x2="190" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#F7D77F" /><stop offset="1" stopColor="#6F4A1D" /></linearGradient>
                <linearGradient id="privacyLockFace" x1="75" y1="115" x2="146" y2="190" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFDF4" /><stop offset="1" stopColor="#D9CDAE" /></linearGradient>
                <filter id="privacyShieldBlur" x="25" y="22" width="170" height="205" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="8" /></filter>
              </defs>
              <path d="M110 24 180 52v58c0 47-29 83-70 108-41-25-70-61-70-108V52l70-28Z" fill="#DFAF47" opacity=".26" filter="url(#privacyShieldBlur)" />
              <path d="m110 20 68 27v60c0 45-26 79-68 104-42-25-68-59-68-104V47l68-27Z" fill="#65491F" opacity=".6" transform="translate(0 7)" />
              <path d="m110 14 68 27v60c0 45-26 79-68 104-42-25-68-59-68-104V41l68-27Z" fill="url(#privacyShieldFace)" stroke="#FFE6A0" strokeWidth="2.5" />
              <path d="m110 14 68 27v60c0 45-26 79-68 104V14Z" fill="url(#privacyShieldSide)" opacity=".48" />
              <path d="m110 29 54 21v51c0 36-20 64-54 86-34-22-54-50-54-86V50l54-21Z" stroke="#FFF3CF" strokeOpacity=".68" strokeWidth="1.5" />
              <path d="M86 105V91a24 24 0 0 1 48 0v14" stroke="#71511F" strokeWidth="11" strokeLinecap="round" />
              <path d="M86 105V91a24 24 0 0 1 48 0v14" stroke="#FFF9E9" strokeWidth="7" strokeLinecap="round" />
              <rect x="72" y="106" width="76" height="64" rx="14" fill="#9B702C" opacity=".34" transform="translate(0 5)" />
              <rect x="72" y="101" width="76" height="64" rx="14" fill="url(#privacyLockFace)" stroke="#FFF8E6" strokeWidth="2" />
              <circle cx="110" cy="127" r="7" fill="#8B6429" /><path d="M110 133v13" stroke="#8B6429" strokeWidth="5" strokeLinecap="round" />
              <path d="m88 157 22 7 22-7" stroke="#B98A3C" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          {pillars.map(({ number, title, desc, note, icon: PillarIcon }, index) => (
            <article className={`privacy-orbit-pillar ${index === 0 ? 'privacy-orbit-pillar--owner' : index === 1 ? 'privacy-orbit-pillar--workspace' : 'privacy-orbit-pillar--ai'}`} key={number} tabIndex={0} aria-label={`${number}. ${title}. ${desc}`}>
              <div className="privacy-orbit-pillar-top"><span className="privacy-orbit-icon"><PillarIcon size={21} strokeWidth={1.6} aria-hidden="true" /></span><span className="privacy-orbit-number">{number}</span></div>
              <h3 className="font-display privacy-orbit-title">{title}</h3>
              <p className="privacy-orbit-desc">{desc}</p>
              <span className="privacy-orbit-tooltip" role="tooltip">{note} Illustrative, not a verified live control.</span>
            </article>
          ))}
        </div>

        <div className="privacy-boundary">
          <div className="privacy-boundary-head">
            <h3 className="privacy-boundary-title">Data Visibility Boundary</h3>
            <span className="privacy-boundary-indicator"><span aria-hidden="true" />Illustrative – Not Yet Live</span>
          </div>
          <div className="privacy-boundary-roles" role="list" aria-label="Conceptual data visibility roles">
            {accessRoles.map(({ role, access, icon: RoleIcon }) => (
              <div className="privacy-boundary-role" role="listitem" key={role}>
                <RoleIcon className="privacy-boundary-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
                <div><div className="privacy-boundary-name">{role}</div><p className="privacy-boundary-access">{access}</p></div>
              </div>
            ))}
          </div>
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
