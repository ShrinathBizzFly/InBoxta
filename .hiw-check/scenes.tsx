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

    <div className="space-y-2 px-3.5 py-2.5 sm:space-y-3 sm:px-5 sm:py-4">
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
const WorkflowStepMedia = ({ step }: { step: WorkflowStep }) => {
  const [runId, setRunId] = useState(0);
  const Scene = WORKFLOW_SCENES[step.num];

  return (
    <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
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
            key={runId}
            role="img"
            aria-label={`Illustrative animation: ${step.visualDirection}`}
            className="hiw-scene absolute inset-0 flex items-center justify-center px-1 pb-7 sm:px-8 sm:pb-8"
          >
            {Scene && <Scene />}
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 px-1">
            <span className="text-[10px] font-mono-code uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
              Illustrative demo
            </span>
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
          </div>
        </>
      )}
    </div>
  );
};
