import { useEffect, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import {
  ArrowRight,
  Check,
  Clock3,
  Eye,
  EyeOff,
  Inbox,
  Mail,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import InBoxtaLogo from './InBoxtaLogo';

type Theme = 'light' | 'dark';

const readTheme = (): Theme => {
  try {
    const saved = localStorage.getItem('inboxta-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // Fall back to the light theme when browser storage is unavailable.
  }
  return 'light';
};

export default function LoginPage() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('inboxta-theme', theme);
    } catch {
      // Theme still works for this page for the current session.
    }
  }, [theme]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("Sign-in isn't connected in this build, so your credentials weren't sent.");
  };

  const handleGmailSignIn = () => {
    setFeedback("Gmail sign-in isn't configured in this build, so no sign-in was attempted.");
  };

  const explainUnavailable = (event: MouseEvent<HTMLAnchorElement>, feature: string) => {
    event.preventDefault();
    setFeedback(`${feature} isn't configured in this build.`);
  };

  return (
    <main className="login-page" data-theme={theme}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
        .login-page {
          --lp-bg: #FAF8F2;
          --lp-card: rgba(255,255,255,.94);
          --lp-panel: rgba(255,255,255,.91);
          --lp-panel-subtle: #FBFAF6;
          --lp-ink: #171713;
          --lp-muted: #747168;
          --lp-line: #E9E4D8;
          --lp-gold: #A98133;
          --lp-gold-soft: #D6BD83;
          --lp-gold-wash: rgba(195, 157, 82, .1);
          --lp-grid: rgba(99, 88, 59, .055);
          --lp-shadow: 0 22px 64px rgba(49, 42, 25, .11), 0 4px 16px rgba(49, 42, 25, .05);
          position: relative;
          isolation: isolate;
          display: flex;
          height: 100svh;
          min-height: 100svh;
          flex-direction: column;
          overflow: hidden;
          color: var(--lp-ink);
          background:
            radial-gradient(ellipse 42% 34% at 50% 48%, rgba(230, 214, 176, .24), transparent 78%),
            radial-gradient(ellipse 28% 24% at 4% 2%, rgba(231, 218, 189, .2), transparent 78%),
            var(--lp-bg);
          font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .login-page[data-theme='dark'] {
          --lp-bg: #111315;
          --lp-card: rgba(27,29,32,.97);
          --lp-panel: rgba(27,29,32,.92);
          --lp-panel-subtle: #202226;
          --lp-ink: #F5F2EA;
          --lp-muted: #A8A69E;
          --lp-line: #383A3A;
          --lp-gold: #D7B66D;
          --lp-gold-soft: #A98B4D;
          --lp-gold-wash: rgba(218, 183, 109, .09);
          --lp-grid: rgba(242, 231, 202, .045);
          --lp-shadow: 0 24px 70px rgba(0,0,0,.34), 0 0 40px rgba(198, 158, 77, .045);
          background:
            radial-gradient(ellipse 44% 36% at 50% 48%, rgba(180, 140, 62, .1), transparent 78%),
            radial-gradient(ellipse 28% 26% at 95% 100%, rgba(180, 140, 62, .055), transparent 80%),
            var(--lp-bg);
        }
        .login-page, .login-page * { box-sizing: border-box; }
        .login-page::before {
          position: absolute;
          z-index: -1;
          inset: 0;
          pointer-events: none;
          content: '';
          opacity: .65;
          background-image: linear-gradient(var(--lp-grid) 1px, transparent 1px), linear-gradient(90deg, var(--lp-grid) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: radial-gradient(ellipse at center, #000 12%, transparent 78%);
        }
        .login-topbar {
          position: relative;
          z-index: 4;
          display: flex;
          height: 76px;
          flex: 0 0 76px;
          align-items: center;
          justify-content: space-between;
          padding: 0 clamp(20px, 5vw, 72px);
        }
        .login-brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; }
        .login-brand-name { color: var(--lp-ink); font-size: 17px; font-weight: 700; letter-spacing: -.04em; }
        .login-top-actions { display: flex; align-items: center; gap: 12px; }
        .login-home-link { display: inline-flex; align-items: center; gap: 7px; color: var(--lp-muted); font-size: 12px; font-weight: 600; text-decoration: none; transition: color .18s ease; }
        .login-home-link:hover { color: var(--lp-ink); }
        .login-theme-toggle { display: grid; width: 36px; height: 36px; place-items: center; border: 1px solid var(--lp-line); border-radius: 12px; color: var(--lp-ink); background: var(--lp-card); cursor: pointer; transition: transform .18s ease, border-color .18s ease, background .18s ease; }
        .login-theme-toggle:hover { transform: translateY(-1px); border-color: var(--lp-gold-soft); }
        .login-stage { position: relative; display: grid; width: min(1360px, 100%); min-height: calc(100svh - 76px); flex: 1; place-items: center; align-self: center; padding: 18px 28px 32px; }
        .login-connectors { position: absolute; inset: 2% 1% 1%; width: 98%; height: 97%; overflow: visible; pointer-events: none; }
        .login-connectors path { fill: none; stroke: var(--lp-gold-soft); stroke-width: 1.2; stroke-linecap: round; stroke-dasharray: 3 8; opacity: .54; animation: login-route-drift 24s linear infinite; }
        .login-connectors path:nth-child(even) { animation-direction: reverse; opacity: .38; }
        .login-center { position: relative; z-index: 2; width: min(424px, 100%); padding: 34px 36px 28px; border: 1px solid var(--lp-line); border-radius: 25px; background: var(--lp-card); box-shadow: var(--lp-shadow); backdrop-filter: blur(16px); }
        .login-card-mark { display: grid; width: 42px; height: 42px; place-items: center; margin-bottom: 17px; border: 1px solid color-mix(in srgb, var(--lp-gold) 28%, transparent); border-radius: 14px; color: var(--lp-gold); background: var(--lp-gold-wash); }
        .login-title { margin: 0; color: var(--lp-ink); font-family: 'Playfair Display', Georgia, serif; font-size: 31px; font-weight: 600; letter-spacing: -.035em; line-height: 1.14; }
        .login-subtitle { margin: 9px 0 0; color: var(--lp-muted); font-size: 12.5px; line-height: 1.65; }
        .login-divider { display: flex; align-items: center; gap: 12px; margin: 22px 0 19px; color: var(--lp-muted); font-size: 10px; font-weight: 600; letter-spacing: .035em; }
        .login-divider::before, .login-divider::after { height: 1px; flex: 1; content: ''; background: var(--lp-line); }
        .login-google-button { display: flex; width: 100%; height: 44px; align-items: center; justify-content: center; gap: 9px; margin-top: 20px; border: 1px solid var(--lp-line); border-radius: 11px; color: var(--lp-ink); background: var(--lp-panel-subtle); font: 600 11px Inter, sans-serif; cursor: pointer; transition: border-color .18s ease, background .18s ease, transform .18s ease; }
        .login-google-button:hover { transform: translateY(-1px); border-color: var(--lp-gold-soft); background: var(--lp-gold-wash); }
        .login-gmail-mark { display: grid; width: 17px; height: 17px; place-items: center; color: #D94F42; }
        .login-form { display: grid; gap: 14px; }
        .login-field { display: grid; gap: 7px; }
        .login-field-label { color: var(--lp-ink); font-size: 11px; font-weight: 600; }
        .login-input-wrap { position: relative; }
        .login-input { width: 100%; height: 45px; padding: 0 13px; border: 1px solid var(--lp-line); border-radius: 11px; outline: none; color: var(--lp-ink); background: var(--lp-panel-subtle); font: 400 12px Inter, sans-serif; transition: border-color .18s ease, box-shadow .18s ease, background .18s ease; }
        .login-input::placeholder { color: color-mix(in srgb, var(--lp-muted) 72%, transparent); }
        .login-input:focus { border-color: var(--lp-gold); box-shadow: 0 0 0 3px color-mix(in srgb, var(--lp-gold) 13%, transparent); }
        .login-input.has-toggle { padding-right: 44px; }
        .login-password-toggle { position: absolute; top: 50%; right: 9px; display: grid; width: 28px; height: 28px; place-items: center; transform: translateY(-50%); border: 0; border-radius: 8px; color: var(--lp-muted); background: transparent; cursor: pointer; }
        .login-password-toggle:hover { color: var(--lp-ink); background: var(--lp-gold-wash); }
        .login-forgot-row { display: flex; justify-content: flex-end; margin-top: -2px; }
        .login-text-link { padding: 0; border: 0; color: var(--lp-gold); background: none; font: 600 10.5px Inter, sans-serif; text-decoration: none; cursor: pointer; }
        .login-text-link:hover { text-decoration: underline; text-underline-offset: 3px; }
        .login-submit { display: flex; height: 46px; align-items: center; justify-content: center; gap: 8px; margin-top: 3px; border: 1px solid color-mix(in srgb, var(--lp-gold) 28%, transparent); border-radius: 12px; color: #241D10; background: linear-gradient(110deg, #E4D2A7, #D4B978); box-shadow: 0 5px 14px rgba(126, 97, 42, .12); font: 700 12px Inter, sans-serif; cursor: pointer; transition: transform .18s ease, box-shadow .18s ease, filter .18s ease; }
        .login-submit:hover { transform: translateY(-1px); box-shadow: 0 8px 18px rgba(126, 97, 42, .18); filter: saturate(1.05); }
        .login-submit:active { transform: translateY(0); }
        .login-feedback { min-height: 0; margin: 0; color: #9A6338; font-size: 10.5px; line-height: 1.5; }
        .login-page[data-theme='dark'] .login-feedback { color: #E0BD76; }
        .login-create { margin: 19px 0 0; color: var(--lp-muted); font-size: 10.5px; text-align: center; }
        .login-bottom-link { display: flex; align-items: center; justify-content: center; gap: 5px; margin-top: 15px; color: var(--lp-muted); font-size: 10px; text-align: center; }
        .login-bottom-link .login-text-link { font-size: 10px; }
        .login-workflow-panel { position: absolute; z-index: 1; width: 246px; padding: 15px; border: 1px solid color-mix(in srgb, var(--lp-line) 88%, var(--lp-gold-soft)); border-radius: 17px; color: var(--lp-ink); background: var(--lp-panel); box-shadow: 0 14px 35px rgba(44, 38, 26, .08), 0 3px 9px rgba(44, 38, 26, .035); backdrop-filter: blur(12px); animation: login-panel-float 7.2s ease-in-out infinite; transition: border-color .2s ease, box-shadow .2s ease; }
        .login-workflow-panel:hover { border-color: var(--lp-gold-soft); box-shadow: 0 18px 38px rgba(44, 38, 26, .11), 0 0 20px var(--lp-gold-wash); animation-play-state: paused; }
        .login-page[data-theme='dark'] .login-workflow-panel { box-shadow: 0 18px 40px rgba(0,0,0,.24), 0 0 18px rgba(198,158,77,.035); }
        .login-panel-inbox { top: 9%; left: 3.2%; }
        .login-panel-incoming { bottom: 7.5%; left: 4.5%; animation-delay: -2.4s; }
        .login-panel-draft { top: 10%; right: 3.2%; animation-delay: -1.4s; }
        .login-panel-tasks { right: 4.3%; bottom: 6.5%; animation-delay: -3.3s; }
        .login-panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
        .login-panel-title-wrap { display: flex; min-width: 0; align-items: center; gap: 8px; }
        .login-panel-icon { display: grid; width: 27px; height: 27px; flex: 0 0 27px; place-items: center; border: 1px solid color-mix(in srgb, var(--lp-gold-soft) 34%, transparent); border-radius: 9px; color: var(--lp-gold); background: var(--lp-gold-wash); }
        .login-panel-title { margin: 0; overflow: hidden; color: var(--lp-ink); font-size: 10.5px; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; }
        .login-panel-meta { color: var(--lp-muted); font-size: 8px; white-space: nowrap; }
        .login-preview-pill { padding: 4px 7px; border: 1px solid var(--lp-line); border-radius: 999px; color: var(--lp-muted); background: var(--lp-panel-subtle); font-size: 8px; font-weight: 600; }
        .login-inbox-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-top: 1px solid var(--lp-line); color: var(--lp-muted); font-size: 9px; }
        .login-inbox-row strong { color: var(--lp-ink); font-size: 9px; font-weight: 600; }
        .login-inbox-label { display: inline-flex; align-items: center; gap: 7px; }
        .login-status-dot { width: 6px; height: 6px; border-radius: 50%; background: #7C9B85; box-shadow: 0 0 0 3px rgba(124,155,133,.1); }
        .login-status-dot.blue { background: #7594B6; box-shadow: 0 0 0 3px rgba(117,148,182,.1); }
        .login-status-dot.gold { background: var(--lp-gold); box-shadow: 0 0 0 3px var(--lp-gold-wash); }
        .login-email-sender { display: flex; align-items: center; gap: 8px; margin-bottom: 9px; }
        .login-avatar { display: grid; width: 25px; height: 25px; place-items: center; border-radius: 50%; color: #52667F; background: #E5EAF0; font-size: 8px; font-weight: 700; }
        .login-sender-name { color: var(--lp-ink); font-size: 9px; font-weight: 600; }
        .login-sender-address { margin-top: 2px; color: var(--lp-muted); font-size: 8px; }
        .login-email-subject { margin: 0; color: var(--lp-ink); font-size: 9.5px; font-weight: 700; line-height: 1.4; }
        .login-email-snippet { margin: 4px 0 0; color: var(--lp-muted); font-size: 8.5px; line-height: 1.5; }
        .login-extracted-action { display: flex; align-items: center; gap: 7px; margin-top: 10px; padding: 7px 8px; border: 1px solid color-mix(in srgb, #7C9B85 22%, var(--lp-line)); border-radius: 9px; color: #557862; background: rgba(124,155,133,.08); font-size: 8px; font-weight: 600; }
        .login-page[data-theme='dark'] .login-extracted-action { color: #A7C6AF; background: rgba(124,155,133,.12); }
        .login-draft-copy { margin: 0; padding: 10px; border: 1px solid var(--lp-line); border-radius: 10px; color: var(--lp-muted); background: var(--lp-panel-subtle); font-size: 8.5px; line-height: 1.55; }
        .login-draft-actions { display: flex; justify-content: flex-end; gap: 6px; margin-top: 10px; }
        .login-draft-action { display: inline-flex; align-items: center; gap: 4px; padding: 5px 8px; border: 1px solid var(--lp-line); border-radius: 7px; color: var(--lp-muted); background: var(--lp-panel-subtle); font-size: 8px; font-weight: 600; }
        .login-draft-action.approve { border-color: rgba(103,143,112,.25); color: #5D8065; background: rgba(103,143,112,.08); }
        .login-page[data-theme='dark'] .login-draft-action.approve { color: #A7C6AF; background: rgba(103,143,112,.13); }
        .login-task-row { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 8px; padding: 7px 0; border-top: 1px solid var(--lp-line); }
        .login-task-name { overflow: hidden; color: var(--lp-ink); font-size: 8.5px; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
        .login-task-status { padding: 3px 6px; border-radius: 999px; color: #94713A; background: rgba(203,169,99,.13); font-size: 7.5px; font-weight: 600; }
        .login-task-status.progress { color: #617E9E; background: rgba(117,148,182,.13); }
        .login-task-status.done { color: #5B8465; background: rgba(103,143,112,.12); }
        .login-page[data-theme='dark'] .login-task-status { color: #E1C27D; background: rgba(203,169,99,.13); }
        .login-page[data-theme='dark'] .login-task-status.progress { color: #B2C9E0; background: rgba(117,148,182,.17); }
        .login-page[data-theme='dark'] .login-task-status.done { color: #B3D1BA; background: rgba(103,143,112,.17); }
        .login-progress-head { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; color: var(--lp-muted); font-size: 8px; }
        .login-progress-head strong { color: var(--lp-ink); font-weight: 700; }
        .login-progress-track { height: 4px; overflow: hidden; margin-top: 6px; border-radius: 999px; background: var(--lp-line); }
        .login-progress-track span { display: block; width: 72%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #CDB57C, #A98B4D); }
        .login-page[data-theme='dark'] .inboxta-logo-wordmark { fill: #D1D6DF; }
        @keyframes login-panel-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes login-route-drift { to { stroke-dashoffset: -88; } }
        @media (max-width: 1100px) and (min-width: 701px) {
          .login-workflow-panel { width: clamp(148px, 20vw, 205px); padding: 12px; }
          .login-panel-inbox { left: 2%; }
          .login-panel-incoming { left: 2.5%; }
          .login-panel-draft { right: 2%; }
          .login-panel-tasks { right: 2.5%; }
          .login-center { width: min(410px, calc(100vw - 344px)); padding-right: 28px; padding-left: 28px; }
        }
        @media (max-width: 700px) {
          .login-page { overflow: hidden; }
          .login-topbar { height: 66px; flex-basis: 66px; padding: 0 17px; }
          .login-brand .inboxta-logo { width: 95px; height: auto; }
          .login-brand-name { display: none; }
          .login-top-actions { gap: 9px; }
          .login-home-link { gap: 5px; font-size: 10px; }
          .login-theme-toggle { width: 33px; height: 33px; }
          .login-stage { display: flex; min-height: 0; align-items: center; justify-content: center; padding: 10px 16px 18px; }
          .login-connectors, .login-workflow-panel { display: none; }
          .login-center { width: min(424px, 100%); padding: 22px 22px 20px; border-radius: 22px; }
          .login-card-mark { width: 36px; height: 36px; margin-bottom: 12px; }
          .login-title { font-size: 27px; }
          .login-subtitle { margin-top: 7px; font-size: 11.5px; }
          .login-google-button { height: 40px; margin-top: 15px; }
          .login-divider { margin: 15px 0 13px; }
          .login-form { gap: 10px; }
          .login-field { gap: 5px; }
          .login-input { height: 40px; }
          .login-create { margin-top: 13px; }
          .login-bottom-link { margin-top: 10px; }
        }
        @media (max-width: 360px) {
          .login-center { padding-right: 19px; padding-left: 19px; }
          .login-home-link { font-size: 9px; }
        }
        @media (min-width: 701px) and (max-height: 680px) {
          .login-center { padding-top: 23px; padding-bottom: 19px; }
          .login-card-mark { width: 36px; height: 36px; margin-bottom: 12px; }
          .login-title { font-size: 28px; }
          .login-subtitle { margin-top: 7px; }
          .login-google-button { height: 40px; margin-top: 14px; }
          .login-divider { margin: 13px 0 11px; }
          .login-form { gap: 10px; }
          .login-field { gap: 5px; }
          .login-input { height: 40px; }
          .login-create { margin-top: 14px; }
          .login-bottom-link { margin-top: 10px; }
        }
        @media (max-width: 700px) and (max-height: 620px) {
          .login-topbar { height: 56px; flex-basis: 56px; }
          .login-stage { padding-top: 4px; padding-bottom: 8px; }
          .login-center { padding-top: 15px; padding-bottom: 14px; }
          .login-card-mark { width: 30px; height: 30px; margin-bottom: 8px; }
          .login-title { font-size: 24px; }
          .login-subtitle { margin-top: 5px; line-height: 1.45; }
          .login-google-button { height: 36px; margin-top: 10px; }
          .login-divider { margin: 10px 0 9px; }
          .login-form { gap: 7px; }
          .login-field { gap: 4px; }
          .login-input { height: 36px; }
          .login-create { margin-top: 9px; }
          .login-bottom-link { margin-top: 7px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .login-page *, .login-page *::before, .login-page *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <header className="login-topbar">
        <a className="login-brand" href="/" aria-label="InBoxta home">
          <InBoxtaLogo size={32} wordmark />
        </a>
        <div className="login-top-actions">
          <a className="login-home-link" href="/">
            Back to Home <ArrowRight size={13} aria-hidden="true" />
          </a>
          <button
            className="login-theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </header>

      <section className="login-stage" aria-label="InBoxta sign-in">
        <svg className="login-connectors" viewBox="0 0 1360 720" preserveAspectRatio="none" aria-hidden="true">
          <path d="M480 260 C382 207 330 165 245 150" />
          <path d="M480 450 C375 510 324 555 254 586" />
          <path d="M880 260 C984 207 1038 165 1118 152" />
          <path d="M880 450 C982 510 1032 556 1104 588" />
        </svg>

        <article className="login-workflow-panel login-panel-inbox" aria-label="Inbox overview preview">
          <div className="login-panel-heading">
            <div className="login-panel-title-wrap">
              <span className="login-panel-icon"><Inbox size={13} /></span>
              <div>
                <h2 className="login-panel-title">Inbox overview</h2>
                <div className="login-panel-meta">Gmail · sample view</div>
              </div>
            </div>
            <span className="login-preview-pill">Preview</span>
          </div>
          <div className="login-inbox-row"><span className="login-inbox-label"><i className="login-status-dot blue" />Needs a reply</span><strong>03</strong></div>
          <div className="login-inbox-row"><span className="login-inbox-label"><i className="login-status-dot gold" />Follow-up due</span><strong>02</strong></div>
          <div className="login-inbox-row"><span className="login-inbox-label"><i className="login-status-dot" />Organized</span><strong>12</strong></div>
        </article>

        <article className="login-workflow-panel login-panel-incoming" aria-label="Sample incoming email preview">
          <div className="login-panel-heading">
            <div className="login-panel-title-wrap">
              <span className="login-panel-icon"><Mail size={13} /></span>
              <h2 className="login-panel-title">Incoming email</h2>
            </div>
            <span className="login-preview-pill">Sample</span>
          </div>
          <div className="login-email-sender">
            <span className="login-avatar">OC</span>
            <div><div className="login-sender-name">Olivia Chen</div><div className="login-sender-address">Project update</div></div>
          </div>
          <p className="login-email-subject">Quarterly review notes</p>
          <div className="login-extracted-action"><Clock3 size={12} /> Review revised figures by Thursday</div>
        </article>

        <article className="login-workflow-panel login-panel-draft" aria-label="AI draft review preview">
          <div className="login-panel-heading">
            <div className="login-panel-title-wrap">
              <span className="login-panel-icon"><Sparkles size={13} /></span>
              <h2 className="login-panel-title">AI draft review</h2>
            </div>
            <span className="login-preview-pill">Preview</span>
          </div>
          <p className="login-draft-copy">Hi Olivia, thanks for sharing these notes. I’ll review the revised figures and get back to you before Thursday.</p>
          <div className="login-draft-actions" aria-hidden="true">
            <span className="login-draft-action"><span>✎</span> Edit</span>
            <span className="login-draft-action approve"><Check size={10} /> Approve</span>
          </div>
        </article>

        <article className="login-workflow-panel login-panel-tasks" aria-label="Pending work tracker preview">
          <div className="login-panel-heading">
            <div className="login-panel-title-wrap">
              <span className="login-panel-icon"><Check size={13} /></span>
              <h2 className="login-panel-title">Pending work</h2>
            </div>
            <span className="login-preview-pill">Preview</span>
          </div>
          <div className="login-task-row"><span className="login-task-name">Confirm QBR metrics</span><span className="login-task-status">Pending</span></div>
          <div className="login-task-row"><span className="login-task-name">Send contract draft</span><span className="login-task-status progress">In progress</span></div>
          <div className="login-task-row"><span className="login-task-name">Share project timeline</span><span className="login-task-status done">Done</span></div>
          <div className="login-progress-head"><span>Pending Work Zero</span><strong>72%</strong></div>
          <div className="login-progress-track"><span /></div>
        </article>

        <div className="login-center">
          <div className="login-card-mark" aria-hidden="true"><Sparkles size={19} /></div>
          <h1 className="login-title">Welcome back</h1>
          <p className="login-subtitle">Your emails, tasks, and commitments — all in one place.</p>
          <button className="login-google-button" type="button" onClick={handleGmailSignIn}>
            <span className="login-gmail-mark"><Mail size={16} strokeWidth={2.2} /></span>
            Continue with Gmail
          </button>
          <div className="login-divider"><span>or sign in with email</span></div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-field">
              <span className="login-field-label">Work email</span>
              <input className="login-input" type="email" name="email" autoComplete="off" required />
            </label>
            <div className="login-field">
              <label className="login-field-label" htmlFor="login-password">Password</label>
              <div className="login-input-wrap">
                <input className="login-input has-toggle" id="login-password" type={showPassword ? 'text' : 'password'} name="password" autoComplete="off" required />
                <button className="login-password-toggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <div className="login-forgot-row">
                <a className="login-text-link" href="#forgot-password" onClick={(event) => explainUnavailable(event, 'Password recovery')}>Forgot password?</a>
              </div>
            </div>
            <button className="login-submit" type="submit">Log In <ArrowRight size={14} /></button>
            <p className="login-feedback" role="status" aria-live="polite">{feedback}</p>
          </form>

          <p className="login-create">Don’t have an account? <a className="login-text-link" href="#create-account" onClick={(event) => explainUnavailable(event, 'Account creation')}>Create an account</a></p>
          <div className="login-bottom-link">Trouble signing in? <a className="login-text-link" href="#report-issue" onClick={(event) => explainUnavailable(event, 'Issue reporting')}>Report an issue</a></div>
        </div>
      </section>
    </main>
  );
}
