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
  `translate3d(0, calc(${d} * var(--peek) * -1), calc(${d} * -60px)) rotateY(0deg) scale(calc(1 - ${d} * 0.04))`;

/**
 * 3D flip for the card coming forward (enter) and the card going back (leave). The two
 * swing apart around the Y axis and swap stacking order at the midpoint, so the selected
 * card always ends on top. Emitted twice (-a / -b) so consecutive flips restart cleanly.
 */
const HIW_CARD_KEYFRAMES = ['a', 'b']
  .map(
    (v) => `
    @keyframes hiw-card-enter-${v} {
      0% { transform: ${HIW_CARD_POSE('var(--d-from)')}; z-index: calc(10 - var(--d-from)); }
      49% { z-index: calc(10 - var(--d-from)); }
      50% { transform: translate3d(10%, -8px, 60px) rotateY(-26deg) scale(0.98); z-index: 12; }
      100% { transform: translate3d(0, 0, 0) rotateY(0deg) scale(1); z-index: 12; }
    }
    @keyframes hiw-card-leave-${v} {
      0% { transform: translate3d(0, 0, 0) rotateY(0deg) scale(1); z-index: 12; }
      49% { z-index: 12; }
      50% { transform: translate3d(-10%, 4px, -90px) rotateY(24deg) scale(0.95); z-index: calc(10 - var(--d)); }
      100% { transform: ${HIW_CARD_POSE('var(--d)')}; z-index: calc(10 - var(--d)); }
    }`
  )
  .join('\n');

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

    :root, [data-theme="light"] {
      --bg-canvas: #F7F8FC;
      --surface-primary: #FFFFFF;
      --surface-secondary: #F0F2F8;
      --accent-primary: #7775D8;
      --accent-primary-hover: #6563C7;
      --accent-secondary: #83A9D9;
      --accent-soft: #A9A1E8;
      --text-primary: #252A3A;
      --text-secondary: #85899A;
      --border-subtle: #E7E9F1;
      --shadow-sm: 0 2px 8px -2px rgba(37, 42, 58, 0.05), 0 1px 3px -1px rgba(37, 42, 58, 0.03);
      --shadow-md: 0 12px 28px -6px rgba(37, 42, 58, 0.08), 0 4px 12px -2px rgba(37, 42, 58, 0.04);
      --shadow-lg: 0 24px 48px -12px rgba(37, 42, 58, 0.12), 0 8px 20px -4px rgba(119, 117, 216, 0.08);
      --nav-bg: rgba(247, 248, 252, 0.85);
      --accent-tint: rgba(119, 117, 216, 0.09);
      --accent-tint-strong: rgba(119, 117, 216, 0.16);
      --grid-line: rgba(37, 42, 58, 0.04);
    }

    [data-theme="dark"] {
      --bg-canvas: #111522;
      --surface-primary: #1B2232;
      --surface-secondary: #222B3E;
      --accent-primary: #9693F0;
      --accent-primary-hover: #A6A3F5;
      --accent-secondary: #83A9D9;
      --accent-soft: #B5A9F2;
      --text-primary: #E8EAF3;
      --text-secondary: #A0A7BA;
      --border-subtle: #30394B;
      --shadow-sm: 0 2px 8px -2px rgba(0, 0, 0, 0.25), 0 1px 3px -1px rgba(0, 0, 0, 0.2);
      --shadow-md: 0 14px 32px -6px rgba(0, 0, 0, 0.35), 0 4px 12px -2px rgba(0, 0, 0, 0.25);
      --shadow-lg: 0 28px 56px -12px rgba(0, 0, 0, 0.5), 0 8px 24px -4px rgba(150, 147, 240, 0.12);
      --nav-bg: rgba(17, 21, 34, 0.85);
      --accent-tint: rgba(150, 147, 240, 0.12);
      --accent-tint-strong: rgba(150, 147, 240, 0.2);
      --grid-line: rgba(232, 234, 243, 0.035);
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
      background-color: var(--accent-tint);
      color: var(--accent-primary);
      transition: background-color 0.24s ease, transform 0.24s ease;
    }

    /* Problem section — three connected problem → solution stages (no cards) */
    .pj-list {
      --pj-gap: 2.75rem;
      display: flex;
      flex-direction: column;
      gap: var(--pj-gap);
      list-style: none;
      margin-left: 0;
      margin-right: 0;
      padding: 0;
    }

    .pj-stage {
      position: relative;
      display: grid;
      grid-template-columns: 2.5rem minmax(0, 1fr);
      column-gap: 1rem;
      opacity: 0;
      transform: translateY(14px);
      transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
      transition-delay: calc(var(--pj-i, 0) * 0.12s);
    }

    .pj.is-revealed .pj-stage {
      opacity: 1;
      transform: none;
    }

    .pj-rail {
      position: relative;
    }

    .pj-marker {
      position: relative;
      z-index: 1;
      box-shadow: 0 0 0 5px var(--accent-tint);
    }

    /* Connector: vertical timeline on small screens, horizontal flow on desktop. */
    .pj-line {
      position: absolute;
      left: calc(1.25rem - 0.5px);
      top: 3.25rem;
      bottom: calc(-1 * var(--pj-gap) + 0.5rem);
      width: 1px;
      background-image: linear-gradient(180deg, var(--accent-soft) 55%, transparent 55%);
      background-size: 1px 7px;
    }

    .pj-stage:last-child .pj-line {
      display: none;
    }

    .pj-line-arrow {
      position: absolute;
      left: 50%;
      bottom: -7px;
      color: var(--accent-soft);
      transform: translateX(-50%) rotate(90deg);
    }

    .pj-line-dot {
      position: absolute;
      left: 50%;
      top: 0;
      width: 5px;
      height: 5px;
      margin-left: -2.5px;
      border-radius: 9999px;
      background-color: var(--accent-primary);
      box-shadow: 0 0 0 3px var(--accent-tint-strong);
      opacity: 0;
    }

    .pj-body {
      display: grid;
      grid-template-areas: "text" "visual" "sol";
      row-gap: 1.25rem;
      min-width: 0;
    }

    .pj-text { grid-area: text; padding-top: 0.45rem; }
    .pj-visual { grid-area: visual; }
    .pj-sol { grid-area: sol; }

    .pj-sol {
      position: relative;
      padding-left: 1rem;
    }

    .pj-sol::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.15rem;
      bottom: 0.15rem;
      width: 2px;
      border-radius: 2px;
      background-image: linear-gradient(180deg, var(--accent-primary), var(--accent-soft) 70%, transparent);
    }

    /* Open illustration area: a soft, edgeless backdrop with a different texture per stage. */
    .pj-visual {
      position: relative;
      isolation: isolate;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem 0.25rem;
    }

    .pj-visual::before,
    .pj-visual::after {
      content: '';
      position: absolute;
      inset: -0.5rem -0.75rem;
      z-index: -1;
      pointer-events: none;
      -webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 35%, transparent 100%);
      mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 35%, transparent 100%);
    }

    .pj-visual::after {
      background: radial-gradient(ellipse 60% 55% at 50% 50%, var(--accent-tint-strong), transparent 75%);
    }

    .pj-v1::before {
      background-image: radial-gradient(var(--accent-soft) 1px, transparent 1.4px);
      background-size: 14px 14px;
      opacity: 0.55;
    }

    .pj-v2::before {
      background-image: repeating-radial-gradient(circle at 50% 50%, transparent 0 21px, var(--accent-tint-strong) 21px 22px);
    }

    .pj-v3::before {
      background-image: repeating-linear-gradient(135deg, var(--accent-tint-strong) 0 1px, transparent 1px 11px);
    }

    .pj-window {
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .pj-stage:hover .pj-window {
      transform: translateY(-3px);
    }

    /* Resting styles are the final, "solved" state; reduced motion simply keeps them. */
    .pj-row-important {
      background-color: var(--accent-tint-strong);
      box-shadow: inset 2px 0 0 var(--accent-primary);
    }

    .pj-row-dim {
      opacity: 0.55;
    }

    .pj-mark {
      color: var(--accent-primary);
      font-weight: 600;
      border-radius: 3px;
      padding: 0 2px;
      background-color: transparent;
      background-image: linear-gradient(var(--accent-tint-strong), var(--accent-tint-strong));
      background-repeat: no-repeat;
      background-size: 100% 100%;
    }

    .pj-a-fill {
      transform-origin: left center;
    }

    .pj-ring {
      opacity: 0;
    }

    .pj.is-playing .pj-a {
      animation-duration: 8s;
      animation-iteration-count: infinite;
      animation-fill-mode: both;
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      animation-delay: var(--pj-delay, 0s);
    }

    .pj.is-playing .pj-a-hl { animation-name: pj-hl; }
    .pj.is-playing .pj-a-dim { animation-name: pj-dim; }
    .pj.is-playing .pj-a-pop { animation-name: pj-pop; }
    .pj.is-playing .pj-a-pop-late { animation-name: pj-pop-late; }
    .pj.is-playing .pj-a-fill { animation-name: pj-fill; }
    .pj.is-playing .pj-a-bell { animation-name: pj-bell; }
    .pj.is-playing .pj-a-mark { animation-name: pj-mark; }
    .pj.is-playing .pj-a-mark-2 { animation-name: pj-mark-2; }
    .pj.is-playing .pj-a-arrow { animation-name: pj-arrow; }
    .pj.is-playing .pj-a-task { animation-name: pj-task; }

    .pj.is-playing .pj-ring {
      animation: pj-ring 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }

    .pj.is-playing .pj-line-dot {
      animation: pj-travel-y 3.6s ease-in-out infinite;
      animation-delay: calc(var(--pj-i, 0) * 1.2s);
    }

    @keyframes pj-hl {
      0%, 14% { background-color: transparent; box-shadow: inset 0 0 0 transparent; }
      24%, 86% { background-color: var(--accent-tint-strong); box-shadow: inset 2px 0 0 var(--accent-primary); }
      96%, 100% { background-color: transparent; box-shadow: inset 0 0 0 transparent; }
    }

    @keyframes pj-dim {
      0%, 14% { opacity: 1; }
      24%, 86% { opacity: 0.55; }
      96%, 100% { opacity: 1; }
    }

    @keyframes pj-pop {
      0%, 24% { opacity: 0; transform: scale(0.8); }
      32%, 86% { opacity: 1; transform: scale(1); }
      96%, 100% { opacity: 0; transform: scale(0.8); }
    }

    @keyframes pj-pop-late {
      0%, 52% { opacity: 0; transform: translateY(4px); }
      60%, 88% { opacity: 1; transform: none; }
      97%, 100% { opacity: 0; transform: translateY(4px); }
    }

    @keyframes pj-fill {
      0%, 6% { transform: scaleX(0); }
      50%, 88% { transform: scaleX(1); }
      97%, 100% { transform: scaleX(0); }
    }

    @keyframes pj-bell {
      0%, 60% { transform: rotate(0); }
      63% { transform: rotate(14deg); }
      66% { transform: rotate(-12deg); }
      69% { transform: rotate(8deg); }
      72%, 100% { transform: rotate(0); }
    }

    @keyframes pj-ring {
      0% { opacity: 0.45; transform: scale(0.6); }
      75%, 100% { opacity: 0; transform: scale(2.2); }
    }

    @keyframes pj-mark {
      0%, 6% { background-size: 0% 100%; }
      20%, 88% { background-size: 100% 100%; }
      97%, 100% { background-size: 0% 100%; }
    }

    @keyframes pj-mark-2 {
      0%, 16% { background-size: 0% 100%; }
      30%, 88% { background-size: 100% 100%; }
      97%, 100% { background-size: 0% 100%; }
    }

    @keyframes pj-arrow {
      0%, 32% { opacity: 0; transform: translateY(-4px); }
      40%, 88% { opacity: 1; transform: none; }
      97%, 100% { opacity: 0; transform: translateY(-4px); }
    }

    @keyframes pj-task {
      0%, 40% { opacity: 0; transform: translateY(-12px) scale(0.96); }
      52%, 88% { opacity: 1; transform: none; }
      97%, 100% { opacity: 0; transform: translateY(-12px) scale(0.96); }
    }

    @keyframes pj-travel-y {
      0% { top: 0; opacity: 0; }
      15%, 80% { opacity: 1; }
      100% { top: 100%; opacity: 0; }
    }

    @keyframes pj-travel-x {
      0% { left: 0; opacity: 0; }
      15%, 80% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }

    /* Tablet: keep the vertical timeline, put each illustration beside its text. */
    @media (min-width: 768px) and (max-width: 1023px) {
      .pj-body {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
        grid-template-areas: "text visual" "sol visual";
        column-gap: 2rem;
        align-content: start;
      }
      .pj-visual {
        align-self: center;
      }
    }

    /* Desktop: three stages side by side, connected left to right. */
    @media (min-width: 1024px) {
      .pj-list {
        --pj-gap: 2.5rem;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        column-gap: var(--pj-gap);
        row-gap: 1.25rem;
      }
      .pj-stage {
        grid-template-columns: minmax(0, 1fr);
        grid-row: span 4;
        grid-template-rows: subgrid;
        row-gap: inherit;
      }
      .pj-body {
        display: contents;
      }
      .pj-text,
      .pj-visual,
      .pj-sol {
        grid-area: auto;
      }
      .pj-text {
        padding-top: 0;
      }
      .pj-rail {
        display: flex;
        align-items: center;
        height: 2.5rem;
      }
      .pj-line {
        top: 50%;
        bottom: auto;
        left: 3.5rem;
        right: calc(-1 * var(--pj-gap) + 0.75rem);
        width: auto;
        height: 1px;
        background-image: linear-gradient(90deg, var(--accent-soft) 55%, transparent 55%);
        background-size: 7px 1px;
      }
      .pj-line-arrow {
        left: auto;
        right: -7px;
        bottom: auto;
        top: 50%;
        transform: translateY(-50%);
      }
      .pj-line-dot {
        left: 0;
        top: 50%;
        margin-left: 0;
        margin-top: -2.5px;
      }
      .pj.is-playing .pj-line-dot {
        animation-name: pj-travel-x;
      }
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

    .hiw-step-num {
      color: var(--text-secondary);
      transition: color 0.24s ease;
    }

    .hiw-step-title {
      color: var(--text-secondary);
      transition: color 0.24s ease;
    }

    .hiw-step:hover .hiw-step-title {
      color: var(--text-primary);
    }

    .hiw-step.is-active .hiw-step-num {
      color: var(--accent-primary);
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
      background-color: var(--accent-primary);
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 5px var(--accent-tint-strong);
      transform: scale(1.05);
    }

    .hiw-progress-fill {
      transition: height 0.5s cubic-bezier(0.16, 1, 0.3, 1);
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
      background:
        radial-gradient(ellipse 70% 45% at 25% 10%, var(--accent-tint-strong), transparent 70%),
        radial-gradient(ellipse 60% 40% at 85% 55%, var(--accent-tint), transparent 70%),
        var(--surface-primary);
    }

    .hiw-visual-grid {
      -webkit-mask-image: radial-gradient(ellipse at 50% 55%, #000 25%, transparent 70%);
      mask-image: radial-gradient(ellipse at 50% 55%, #000 25%, transparent 70%);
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
    .hiw-a-grow-x { animation-name: hiw-grow-x; animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); }
    .hiw-a-travel { animation-name: hiw-travel; animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); opacity: 0; }
    .hiw-a-ring { animation-name: hiw-ring; animation-timing-function: ease-out; opacity: 0; }
    .hiw-a-scan { animation-name: hiw-scan; animation-timing-function: ease-in-out; opacity: 0; }
    .hiw-a-mark { animation-name: hiw-mark; background-size: 100% 100%; }
    .hiw-a-type { animation-name: hiw-type; animation-timing-function: steps(32, end); }
    .hiw-a-out { animation-name: hiw-out; animation-timing-function: ease; opacity: 0; }
    .hiw-a-press { animation-name: hiw-press; animation-timing-function: ease-in-out; }
    .hiw-a-draw { animation-name: hiw-draw; stroke-dasharray: 16; stroke-dashoffset: 0; }
    .hiw-a-cursor { animation-name: hiw-cursor; animation-timing-function: cubic-bezier(0.45, 0, 0.2, 1); opacity: 0; }
    .hiw-a-glow {
      animation-name: hiw-pop, hiw-glow;
      animation-duration: 0.6s, 1.6s;
      animation-iteration-count: 1, 2;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1), ease-out;
    }
    .hiw-a-shield { animation-name: hiw-glow; animation-timing-function: ease-out; animation-iteration-count: 3; }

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
    @keyframes hiw-grow-x { from { transform: scaleX(0); } }
    @keyframes hiw-travel {
      0% { left: 0; opacity: 1; }
      85% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }
    @keyframes hiw-ring {
      from { opacity: 0.8; transform: scale(1); }
      to { opacity: 0; transform: scale(1.35); }
    }
    @keyframes hiw-scan {
      0% { top: 0; opacity: 0; }
      12% { opacity: 1; }
      88% { opacity: 1; }
      100% { top: 100%; opacity: 0; }
    }
    @keyframes hiw-mark { from { background-size: 0% 100%; } }
    @keyframes hiw-type { from { clip-path: inset(0 100% 0 0); } }
    @keyframes hiw-out { from { opacity: 1; } to { opacity: 0; } }
    @keyframes hiw-press { 50% { transform: scale(0.92); } }
    @keyframes hiw-draw { from { stroke-dashoffset: 16; } }
    @keyframes hiw-cursor {
      0% { opacity: 0; transform: translate(56px, 34px); }
      20% { opacity: 1; }
      70% { opacity: 1; transform: translate(0, 0) scale(1); }
      78% { transform: translate(0, 0) scale(0.85); }
      86% { opacity: 1; transform: translate(0, 0) scale(1); }
      100% { opacity: 0; transform: translate(0, 0); }
    }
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
      background-color: var(--accent-tint-strong);
      transform: translateY(-2px);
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
      .pj-stage {
        opacity: 1;
        transform: none !important;
        transition: none !important;
      }
      .pj-a,
      .pj-ring,
      .pj-line-dot {
        animation: none !important;
      }
      .pj-window {
        transition: none !important;
      }
      .pj-stage:hover .pj-window {
        transform: none !important;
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
      .hiw-card {
        animation: none !important;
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
            className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-sm transition-all cursor-pointer hover:opacity-95 focus:outline-none focus-visible:ring-2"
            style={{
              backgroundColor: 'var(--accent-primary)',
            }}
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
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white text-center cursor-pointer focus:outline-none focus-visible:ring-2"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Start Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

// --- HERO SECTION ---
const HeroSection = ({ onOpenModal }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => motionPreference.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    if (video.paused) {
      video.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'NotAllowedError') return;
        console.error('Unable to play the InBoxta hero demo video.', error);
      });
    }
  }, [prefersReducedMotion]);

  return (
    <section
      className="relative border-b subtle-grid-bg pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                Your work shouldn’t be.
              </span>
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
                className="flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base"
                style={{ backgroundColor: 'var(--accent-primary)' }}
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

          {/* Right Product Demo Video */}
          <div className="lg:col-span-6">
            <div
              className="w-full max-w-2xl mx-auto rounded-2xl overflow-hidden border surface-transition"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'rgba(169, 161, 232, 0.35)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <video
                ref={videoRef}
                src="/assets/inboxta-demo.mp4"
                poster="/assets/inboxta-hero-poster.jpg"
                width={1280}
                height={720}
                autoPlay={!prefersReducedMotion}
                loop
                muted
                playsInline
                preload={prefersReducedMotion ? 'none' : 'metadata'}
                aria-label="InBoxta product demo"
                className="block aspect-video h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- PROBLEM SECTION ---
// A three-stage problem → solution journey. Interface previews are illustrative only.

const PjWindow = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div
    className="pj-window w-full max-w-[18.5rem] overflow-hidden rounded-xl border"
    style={{
      backgroundColor: 'var(--surface-primary)',
      borderColor: 'var(--border-subtle)',
      boxShadow: 'var(--shadow-lg)',
    }}
  >
    <div className="flex items-center gap-2 border-b px-3 py-2" style={{ borderColor: 'var(--border-subtle)' }}>
      <span className="flex gap-1">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
        ))}
      </span>
      <span className="truncate text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
        {title}
      </span>
      <span
        className="ml-auto font-mono-code text-[8px] uppercase tracking-wider"
        style={{ color: 'var(--text-secondary)' }}
      >
        Example
      </span>
    </div>
    <div className="p-2.5">{children}</div>
  </div>
);

const PJ_INBOX = [
  { from: 'Product Weekly', subject: 'This week in product news', time: '9:12', initials: 'PW' },
  { from: 'Notifications', subject: '3 new comments on your doc', time: '9:40', initials: 'N' },
  { from: 'Priya Nair', subject: 'Approval needed: Q4 budget', time: '10:05', initials: 'PN', important: true },
  { from: 'Offers', subject: 'Your weekly deals are here', time: '10:21', initials: 'O' },
  { from: 'Calendar', subject: 'Reminder: team standup', time: '10:30', initials: 'C' },
];

const PjInboxVisual = () => (
  <PjWindow title="Inbox · 128 unread">
    <ul className="space-y-0.5">
      {PJ_INBOX.map((message) => (
        <li
          key={message.from}
          className={`flex items-center gap-2 rounded-md px-2 py-1 ${
            message.important ? 'pj-row-important pj-a pj-a-hl' : 'pj-row-dim pj-a pj-a-dim'
          }`}
        >
          <span
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7.5px] font-bold"
            style={
              message.important
                ? { backgroundColor: 'var(--accent-primary)', color: 'var(--surface-primary)' }
                : { backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }
            }
          >
            {message.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5">
              <span className="truncate text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {message.from}
              </span>
              {message.important && (
                <span
                  className="pj-a pj-a-pop shrink-0 rounded-full px-1.5 py-px text-[7.5px] font-semibold"
                  style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--surface-primary)' }}
                >
                  Needs approval
                </span>
              )}
            </span>
            <span className="block truncate text-[9.5px]" style={{ color: 'var(--text-secondary)' }}>
              {message.subject}
            </span>
          </span>
          <span className="shrink-0 font-mono-code text-[8.5px]" style={{ color: 'var(--text-secondary)' }}>
            {message.time}
          </span>
        </li>
      ))}
    </ul>
  </PjWindow>
);

const PjFollowUpVisual = () => (
  <PjWindow title="Re: Contract redlines">
    <div className="flex items-start gap-2">
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7.5px] font-bold"
        style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
      >
        You
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            To: Marcus Vance
          </span>
          <span className="shrink-0 font-mono-code text-[8.5px]" style={{ color: 'var(--text-secondary)' }}>
            Sent Mon 9:14
          </span>
        </div>
        <p className="mt-0.5 text-[9.5px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
          Sharing the redlines. Could you confirm the changes by Wednesday?
        </p>
      </div>
    </div>

    <div className="mt-2.5 rounded-lg px-2.5 py-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
      <div className="flex items-center gap-2">
        <span className="relative flex h-4 w-4 items-center justify-center">
          <span className="pj-ring absolute inset-0 rounded-full" style={{ backgroundColor: 'var(--accent-primary)' }} />
          <Clock className="relative h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
        </span>
        <span className="text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
          Awaiting reply
        </span>
        <span className="ml-auto font-mono-code text-[8.5px]" style={{ color: 'var(--text-secondary)' }}>
          3 days
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }}>
        <div
          className="pj-a pj-a-fill h-full w-[80%] rounded-full"
          style={{ backgroundImage: 'linear-gradient(90deg, var(--accent-soft), var(--accent-primary))' }}
        />
      </div>
      <div className="mt-1 flex justify-between font-mono-code text-[8px]" style={{ color: 'var(--text-secondary)' }}>
        {['Mon', 'Tue', 'Wed', 'Thu'].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    </div>

    <div
      className="pj-a pj-a-pop-late mt-2.5 inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[9.5px] font-semibold"
      style={{ backgroundColor: 'var(--accent-tint)', borderColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
    >
      <BellRing className="pj-a pj-a-bell h-3 w-3" />
      Follow-up due today
    </div>
  </PjWindow>
);

const PjTaskVisual = () => (
  <div className="flex w-full max-w-[18.5rem] flex-col items-center">
    <PjWindow title="Elena Chen · Q4 proposal">
      <p className="text-[10px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
        Hi Alex, could you send the <mark className="pj-mark pj-a pj-a-mark">revised proposal</mark> by{' '}
        <mark className="pj-mark pj-a pj-a-mark-2">Friday, 4 PM</mark>? Thanks!
      </p>
    </PjWindow>
    <ChevronDown className="pj-a pj-a-arrow my-1 h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
    <div
      className="pj-a pj-a-task flex w-[90%] items-center gap-2 rounded-lg border px-2.5 py-2"
      style={{
        backgroundColor: 'var(--surface-primary)',
        borderColor: 'var(--accent-soft)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <span className="h-3.5 w-3.5 shrink-0 rounded border-[1.5px]" style={{ borderColor: 'var(--accent-primary)' }} />
      <span className="min-w-0 flex-1 truncate text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
        Send revised proposal
      </span>
      <span
        className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[8.5px] font-semibold"
        style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
      >
        <Calendar className="h-2.5 w-2.5" />
        Fri · 4 PM
      </span>
    </div>
  </div>
);

const PjEm = ({ children }: { children: React.ReactNode }) => (
  <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
    {children}
  </span>
);

const PROBLEM_STAGES = [
  {
    num: '01',
    title: 'Important Emails Get Lost',
    desc: (
      <>
        <PjEm>Important messages</PjEm> get buried under newsletters, notifications, and everyday emails.
      </>
    ),
    solutionTitle: 'Find Important Conversations Faster',
    solutionDesc: 'Keep important requests and conversations easier to identify and review.',
    tone: 'pj-v1',
    Visual: PjInboxVisual,
  },
  {
    num: '02',
    title: 'Replies Get Forgotten',
    desc: (
      <>
        You wait for responses, <PjEm>forget to follow up</PjEm>, and lose track of conversations that need
        attention.
      </>
    ),
    solutionTitle: 'Keep Pending Conversations Visible',
    solutionDesc: 'See which conversations still need a reply or follow-up.',
    tone: 'pj-v2',
    Visual: PjFollowUpVisual,
  },
  {
    num: '03',
    title: 'Tasks Hide Inside Emails',
    desc: (
      <>
        <PjEm>Deadlines, requests, and commitments</PjEm> stay buried in email conversations instead of becoming
        trackable work.
      </>
    ),
    solutionTitle: 'Turn Requests Into Trackable Work',
    solutionDesc: 'Organize important requests and commitments into actionable tasks.',
    tone: 'pj-v3',
    Visual: PjTaskVisual,
  },
];

const ProblemSection = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // Reduced motion: show every stage in its final, highlighted state with no looping animation.
      setIsRevealed(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    // Animations only run while the section is on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) setIsRevealed(true);
        setIsPlaying(visible);
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="product"
      ref={sectionRef}
      className={`pj border-b py-14 lg:py-20 ${isRevealed ? 'is-revealed' : ''} ${isPlaying ? 'is-playing' : ''}`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >
            THE PROBLEM WITH EMAIL
          </span>
          <h2
            className="font-display mt-2 text-balance text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            Your inbox creates work.{' '}
            <span style={{ color: 'var(--accent-primary)' }}>InBoxta helps you stay on top of it.</span>
          </h2>
          <p
            className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            Important emails, pending replies, and hidden tasks shouldn't get lost in your inbox.
          </p>
        </div>

        <ol className="pj-list mt-10 lg:mt-14">
          {PROBLEM_STAGES.map((stage, index) => {
            const Visual = stage.Visual;
            return (
              <li
                key={stage.num}
                className="pj-stage"
                style={{ '--pj-i': index, '--pj-delay': `${index * 1.1}s` } as React.CSSProperties}
              >
                <div className="pj-rail" aria-hidden="true">
                  <span
                    className="pj-marker flex h-10 w-10 items-center justify-center rounded-full border font-mono-code text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {stage.num}
                  </span>
                  <span className="pj-line">
                    <span className="pj-line-dot" />
                    <ChevronRight className="pj-line-arrow h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="pj-body">
                  <div className="pj-text">
                    <p
                      className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span className="sr-only">Stage {stage.num}: </span>The problem
                    </p>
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

                  <div className={`pj-visual ${stage.tone}`} aria-hidden="true">
                    <Visual />
                  </div>

                  <div className="pj-sol">
                    <p
                      className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      How InBoxta helps
                    </p>
                    <h4 className="font-display mt-1.5 text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {stage.solutionTitle}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {stage.solutionDesc}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-10 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
          Interface previews are illustrative examples.
        </p>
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

/** Animation timing helper: delay (and optional duration) in ms. */
const at = (delay: number, duration?: number): React.CSSProperties => ({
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

const SceneChip = ({ icon: Icon, children, delay }: { icon: React.ElementType; children: React.ReactNode; delay: number }) => (
  <span
    className="hiw-anim hiw-a-pop inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium sm:text-xs"
    style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--text-primary)', ...at(delay) }}
  >
    <Icon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
    {children}
  </span>
);

const SceneHighlight = ({ children, delay, tone = 'primary' }: { children: React.ReactNode; delay: number; tone?: 'primary' | 'secondary' }) => {
  const tint = tone === 'primary' ? 'var(--accent-tint-strong)' : 'rgba(131, 169, 217, 0.24)';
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

/** Step 01 — email → connection line → inbox → connected state. */
const ConnectInboxScene = () => (
  <div className="flex w-full max-w-[500px] flex-col items-center gap-5 sm:gap-8">
    <div className="flex w-full items-start justify-center">
      <div className="hiw-anim hiw-a-pop flex w-20 flex-col items-center gap-2 sm:w-28" style={at(0)}>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border sm:h-20 sm:w-20" style={sceneSurface}>
          <Mail className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: 'var(--accent-primary)' }} strokeWidth={1.7} aria-hidden="true" />
        </div>
        <span className="text-[10px] font-medium sm:text-xs" style={{ color: 'var(--text-secondary)' }}>Your email</span>
      </div>

      <div className="relative mx-1 mt-7 h-0.5 flex-1 rounded-full sm:mx-3 sm:mt-10" style={{ backgroundColor: 'var(--border-subtle)' }}>
        <span
          className="hiw-anim hiw-a-grow-x absolute inset-0 origin-left rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--accent-soft), var(--accent-primary))', ...at(500, 900) }}
        />
        <span
          className="hiw-anim hiw-a-travel absolute top-1/2 -ml-1.5 h-3 w-3 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: 'var(--accent-primary)', boxShadow: '0 0 0 4px var(--accent-tint-strong)', ...at(500, 900) }}
        />
      </div>

      <div className="hiw-anim hiw-a-pop flex w-20 flex-col items-center gap-2 sm:w-28" style={at(250)}>
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border sm:h-20 sm:w-20" style={sceneSurface}>
          <Inbox className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: 'var(--accent-primary)' }} strokeWidth={1.7} aria-hidden="true" />
          <span
            className="hiw-anim hiw-a-fade absolute -inset-px rounded-2xl border-2"
            style={{ borderColor: 'var(--accent-primary)', ...at(1400, 300) }}
          />
          <span
            className="hiw-anim hiw-a-ring absolute -inset-px rounded-2xl border-2"
            style={{ borderColor: 'var(--accent-primary)', ...at(1400, 900) }}
          />
          <span
            className="hiw-anim hiw-a-pop absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full sm:h-6 sm:w-6"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF', ...at(1550) }}
          >
            <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
        </div>
        <span className="text-[10px] font-medium sm:text-xs" style={{ color: 'var(--text-secondary)' }}>InBoxta inbox</span>
      </div>
    </div>

    <span
      className="hiw-anim hiw-a-fade-up inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
      style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)', ...at(1800) }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-primary)' }} />
      Inbox connected
    </span>
  </div>
);

/** Step 02 — sample email → scan → highlights → priority → insights. */
const AnalyzeEmailScene = () => (
  <div className="flex w-full max-w-[540px] flex-col items-center gap-3 sm:gap-4">
    <div className="hiw-anim hiw-a-fade-up relative w-full overflow-hidden rounded-xl border px-3.5 py-3 sm:px-5 sm:py-4" style={{ ...sceneSurface, ...at(0) }}>
      <div className="flex items-center gap-2.5">
        <SceneAvatar initials="AL" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11px] font-semibold sm:text-xs" style={{ color: 'var(--text-primary)' }}>Alex Lee</div>
          <div className="truncate text-[10px] sm:text-[11px]" style={{ color: 'var(--text-secondary)' }}>Re: Q3 proposal</div>
        </div>
        <span
          className="hiw-anim hiw-a-pop inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
          style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF', ...at(1900) }}
        >
          <AlertCircle className="h-3 w-3" aria-hidden="true" />
          High priority
        </span>
      </div>
      <p className="mt-2.5 text-[11px] leading-relaxed sm:mt-3 sm:text-[13px]" style={{ color: 'var(--text-secondary)' }}>
        Thanks for the call today.{' '}
        <SceneHighlight delay={950}>Could you send the revised proposal</SceneHighlight>{' '}
        <SceneHighlight delay={1350} tone="secondary">by Friday at 4 PM</SceneHighlight>? Happy to review it together after.
      </p>
      <div className="mt-2.5 hidden space-y-1.5 sm:block" aria-hidden="true">
        <span className="block h-1.5 w-11/12 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
        <span className="block h-1.5 w-7/12 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
      </div>
      <span
        className="hiw-anim hiw-a-scan pointer-events-none absolute inset-x-0 h-10 -translate-y-full"
        style={{
          background: 'linear-gradient(180deg, transparent, var(--accent-tint-strong))',
          borderBottom: '2px solid var(--accent-primary)',
          ...at(350, 1500),
        }}
      />
    </div>
    <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
      <SceneChip icon={MessageSquare} delay={2150}>Request: revised proposal</SceneChip>
      <SceneChip icon={Clock} delay={2400}>Deadline: Fri, 4 PM</SceneChip>
      <SceneChip icon={BellRing} delay={2650}>Follow-up suggested</SceneChip>
    </div>
  </div>
);

const SuggestionRow = ({
  icon: Icon,
  label,
  delay,
  children,
}: {
  icon: React.ElementType;
  label: string;
  delay: number;
  children: React.ReactNode;
}) => (
  <div className="hiw-anim hiw-a-extract flex items-center gap-2.5 sm:gap-3" style={at(delay)}>
    <span
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg sm:h-8 sm:w-8"
      style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
    >
      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
    </span>
    <div className="min-w-0 flex-1">
      <div className="text-[9px] font-mono-code font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </div>
      <div className="truncate text-[11px] sm:text-[13px]" style={{ color: 'var(--text-primary)' }}>{children}</div>
    </div>
  </div>
);

/** Step 03 — analyzed email → task → typed reply draft → follow-up → review. */
const SuggestedActionsScene = () => (
  <div className="hiw-anim hiw-a-fade-up w-full max-w-[540px] overflow-hidden rounded-xl border" style={{ ...sceneSurface, ...at(0) }}>
    <div className="flex items-center gap-2.5 border-b px-3.5 py-2 sm:px-5 sm:py-3" style={{ borderColor: 'var(--border-subtle)' }}>
      <SceneAvatar initials="AL" />
      <p className="min-w-0 flex-1 truncate text-[11px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Alex Lee</span> · Could you send the revised proposal by Friday?
      </p>
      <span
        className="hiw-anim hiw-a-pop inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
        style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)', ...at(400) }}
      >
        <Sparkles className="h-3 w-3" aria-hidden="true" />
        <span className="hidden sm:inline">Analyzed</span>
      </span>
    </div>

    <div className="space-y-1.5 px-3.5 py-2 sm:space-y-3 sm:px-5 sm:py-4">
      <SuggestionRow icon={ListChecks} label="Suggested task" delay={750}>
        Send the revised proposal · <span style={{ color: 'var(--text-secondary)' }}>due Fri</span>
      </SuggestionRow>
      <SuggestionRow icon={Send} label="Reply draft" delay={1300}>
        <span className="hiw-anim hiw-a-type inline-block" style={at(1500, 1300)}>
          Hi Alex, I'll share the revised proposal by Friday.
        </span>
      </SuggestionRow>
      <SuggestionRow icon={BellRing} label="Follow-up" delay={2400}>
        Check in Thursday if there's no reply
      </SuggestionRow>
    </div>

    <div className="flex items-center justify-between gap-3 border-t px-3.5 py-2 sm:px-5 sm:py-3" style={{ borderColor: 'var(--border-subtle)' }}>
      <span className="hiw-anim hiw-a-fade truncate text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)', ...at(2800) }}>
        3 suggestions · awaiting your review
      </span>
      <span
        className="hiw-anim hiw-a-pop hiw-a-glow inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold sm:text-xs"
        style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF', ...at(2950) }}
      >
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        Review
      </span>
    </div>
  </div>
);

/** Step 04 — pending request → human review → approve click → checkmark → approved. */
const ApprovalScene = () => (
  <div className="flex w-full max-w-[460px] flex-col items-center gap-3 sm:gap-5">
    <span
      className="hiw-anim hiw-a-pop flex h-11 w-11 items-center justify-center rounded-2xl sm:h-14 sm:w-14"
      style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)', ...at(0) }}
    >
      <span className="hiw-anim hiw-a-shield flex h-full w-full items-center justify-center rounded-2xl" style={at(2500, 1600)}>
        <ShieldCheck className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={1.8} aria-hidden="true" />
      </span>
    </span>

    <div className="hiw-anim hiw-a-fade-up w-full rounded-xl border px-3.5 py-3 sm:px-5 sm:py-4" style={{ ...sceneSurface, ...at(200) }}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[9px] font-mono-code font-semibold uppercase tracking-wider sm:text-[10px]" style={{ color: 'var(--text-secondary)' }}>
          Approval request
        </span>
        <span className="relative inline-flex h-5 items-center">
          <span
            className="hiw-anim hiw-a-out inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)', ...at(1950, 250) }}
          >
            <Clock className="h-3 w-3" aria-hidden="true" />
            Pending
          </span>
          <span
            className="hiw-anim hiw-a-pop absolute right-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)', ...at(2100) }}
          >
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            Approved
          </span>
        </span>
      </div>
      <div className="mt-1.5 text-xs font-semibold sm:mt-2 sm:text-sm" style={{ color: 'var(--text-primary)' }}>
        Send reply draft to Alex Lee
      </div>
      <div className="mt-0.5 text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
        Nothing proceeds until you approve it.
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4">
        <span className="hiw-anim hiw-a-fade inline-flex items-center gap-2 text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)', ...at(650) }}>
          <span
            className="relative flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7"
            style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
          >
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          You're reviewing
        </span>

        <span className="flex items-center gap-2">
          <span
            className="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold sm:px-3 sm:text-xs"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            Decline
          </span>
          <span className="hiw-anim hiw-a-press relative inline-flex" style={at(1650, 300)}>
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold sm:px-3 sm:text-xs"
              style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              Approve
            </span>
            <span
              className="hiw-anim hiw-a-fade absolute inset-0 inline-flex items-center justify-center gap-1.5 rounded-lg text-[11px] font-semibold sm:text-xs"
              style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF', ...at(1800, 250) }}
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8.5l3 3 6-7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hiw-anim hiw-a-draw"
                  style={at(1900, 450)}
                />
              </svg>
              Done
            </span>
            <svg
              viewBox="0 0 20 20"
              className="hiw-anim hiw-a-cursor pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 sm:h-5 sm:w-5"
              style={at(800, 1100)}
              aria-hidden="true"
            >
              <path d="M3 2l13 7-6 1.5L7 17z" fill="var(--text-primary)" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </div>
    </div>
  </div>
);

const WORKFLOW_SCENES: Record<string, React.ComponentType> = {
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
const WorkflowStepMedia = ({ step, isActive }: { step: WorkflowStep; isActive: boolean }) => {
  const [runId, setRunId] = useState(0);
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
          <div aria-hidden="true" className="hiw-visual-grid subtle-grid-bg absolute inset-0" />
          <div
            key={isActive ? `play-${runId}` : 'static'}
            role="img"
            aria-label={`Illustrative animation: ${step.visualDirection}`}
            className={`hiw-scene absolute inset-0 flex items-center justify-center px-1 pb-7 sm:px-8 sm:pb-8 ${isActive ? '' : 'hiw-static'}`}
          >
            {Scene && <Scene />}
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
}: {
  step: WorkflowStep;
  depth: number;
  fromDepth: number;
  motion: CardMotion;
  flip: number;
}) => {
  const isActive = depth === 0;
  const Icon = step.icon;

  return (
    <article
      id={isActive ? 'hiw-panel' : undefined}
      role={isActive ? 'tabpanel' : undefined}
      aria-labelledby={isActive ? `hiw-tab-${step.num}` : undefined}
      aria-hidden={isActive ? undefined : true}
      className={`hiw-card hiw-stage overflow-hidden rounded-3xl border ${isActive ? 'is-active' : ''}`}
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
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
          >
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
        <WorkflowStepMedia step={step} isActive={isActive} />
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
              <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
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
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const selectStep = (index: number, moveFocus = false) => {
    const count = WORKFLOW_STEPS.length;
    const next = (index + count) % count;
    setStack((current) =>
      current.active === next ? current : { active: next, prev: current.active, flips: current.flips + 1 }
    );
    if (moveFocus) tabRefs.current[next]?.focus();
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
            From inbox overload to organized action in four steps.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Discover how InBoxta is designed to transform everyday email conversations into organized priorities, actionable work, and smarter follow-ups.
          </p>
          <p className="mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Conceptual workflow preview - this page does not connect to an email account.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] md:gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-14">
          {/* LEFT — minimal step navigation */}
          <div className={`hiw-reveal hiw-reveal-delay-1 md:sticky md:top-28 md:self-start md:pt-2 ${isRevealed ? 'is-visible' : ''}`}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-[7px] top-0 w-px"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              >
                <span
                  className="hiw-progress-fill block w-full"
                  style={{ height: progress, backgroundColor: 'var(--accent-primary)' }}
                />
              </div>

              <div role="tablist" aria-orientation="vertical" aria-label="How InBoxta works" className="relative flex flex-col">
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
                      className={`hiw-step group flex items-center gap-5 rounded-lg py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] md:py-5 ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <span aria-hidden="true" className="hiw-dot relative z-10 h-[15px] w-[15px] shrink-0 rounded-full border-2" />
                      <span className="hiw-step-label flex min-w-0 items-baseline gap-4">
                        <span className="hiw-step-num text-xs font-mono-code font-semibold tracking-wider">
                          {step.num}
                        </span>
                        <span className="hiw-step-title font-display text-base font-semibold leading-snug lg:text-lg">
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
                  />
                );
              })}
            </div>
          </div>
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
            Manage pending work, not unread counts.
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
                        backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                        color: active ? '#FFFFFF' : 'var(--text-secondary)',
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
                            backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'var(--surface-primary)',
                            color: active ? '#FFFFFF' : 'var(--text-primary)',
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
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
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
                                priorityFilter === f ? 'var(--accent-primary)' : 'var(--surface-secondary)',
                              borderColor:
                                priorityFilter === f ? 'var(--accent-primary)' : 'var(--border-subtle)',
                              color: priorityFilter === f ? '#FFFFFF' : 'var(--text-secondary)',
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
                          className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer transition-all"
                          style={{
                            backgroundColor: approvedDraftIds.includes(selectedItem.id)
                              ? '#10B981'
                              : 'var(--accent-primary)',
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
            More than an inbox. Your intelligent work assistant.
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
                Your inbox. Your data. Your control.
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
            Flexible plans for individuals and teams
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
                  className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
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
                  backgroundColor: plan.highlighted ? 'var(--accent-primary)' : 'var(--surface-secondary)',
                  borderColor: plan.highlighted ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: plan.highlighted ? '#FFFFFF' : 'var(--text-primary)',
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
  <section className="py-12 lg:py-16 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        className="rounded-3xl border p-7 sm:p-10 text-center relative overflow-hidden"
        style={{
          backgroundColor: 'var(--surface-primary)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-code mb-4"
          style={{
            backgroundColor: 'var(--accent-tint)',
            color: 'var(--accent-primary)',
          }}
        >
          Pending Work Zero, not Inbox Zero
        </div>

        <h2
          className="font-display font-extrabold text-balance text-2xl leading-tight sm:text-4xl tracking-tight max-w-2xl mx-auto"
          style={{ color: 'var(--text-primary)' }}
        >
          Make every email move work forward.
        </h2>

        <p
          className="mt-3 text-sm sm:text-base max-w-xl mx-auto"
          style={{ color: 'var(--text-secondary)' }}
        >
          Connect your Gmail inbox in seconds, extract your real commitments, and stay in complete
          control of every reply.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenModal('signup')}
            className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm sm:text-base font-semibold text-white shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            Start Free
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Gmail supported today • Outlook coming soon • AI never sends without your approval
        </p>
      </div>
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
      className="border-t py-10"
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
              className="mt-6 w-full py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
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
                  className="mt-3 px-5 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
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
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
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
    <div className="min-h-screen flex flex-col selection:bg-indigo-500/20">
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