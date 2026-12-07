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
      backgroundImage: 'linear-gradient(135deg, var(--accent-primary), var(--hc))',
      color: '#FFFFFF',
      boxShadow: '0 6px 16px -8px var(--hc-glow)',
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
  { from: 'Priya Nair', subject: 'Contract review', time: '9:58', tone: 'var(--accent-primary)' },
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
            backgroundImage: 'linear-gradient(135deg, var(--hc), var(--accent-primary))',
            color: '#FFFFFF',
            boxShadow: '0 12px 26px -10px var(--hc-glow)',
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
        {[500, 900, 1300].map((delay, i) => (
          <span
            key={delay}
            className="hiw-anim hiw-a-fly absolute -ml-3 flex h-6 w-6 items-center justify-center rounded-lg sm:-ml-3.5 sm:h-7 sm:w-7"
            style={{
              backgroundColor: i === 1 ? 'var(--accent-primary)' : 'var(--hc)',
              color: '#FFFFFF',
              boxShadow: '0 6px 16px -6px var(--hc-glow)',
              ...at(delay, 850),
            }}
          >
            <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
        ))}
      </div>

      <div
        className="hiw-anim hiw-a-fade-up w-[56%] shrink-0 overflow-hidden rounded-xl border sm:w-[54%]"
        style={{ ...sceneSurface, boxShadow: '0 18px 36px -20px var(--hc-glow), var(--shadow-sm)', ...at(150) }}
      >
        <div className="flex items-center gap-2 border-b px-2.5 py-2 sm:px-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
          <Inbox className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" style={{ color: 'var(--hc-ink)' }} aria-hidden="true" />
          <span className="truncate text-[10px] font-semibold sm:text-xs" style={{ color: 'var(--text-primary)' }}>
            InBoxta inbox
          </span>
          <span className="relative ml-auto flex h-4 w-4 shrink-0 items-center justify-center" style={{ color: 'var(--hc-ink)' }}>
            <span className="hiw-anim hiw-a-out absolute flex" style={at(2250, 250)}>
              <SceneSpinner className="hiw-anim hiw-loop-spin" />
            </span>
            <span
              className="hiw-anim hiw-a-pop flex h-4 w-4 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--hc-ink)', color: 'var(--surface-primary)', ...at(2350) }}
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
              style={at(1250 + i * 400)}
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

    <span className="relative inline-flex">
      <span
        className="hiw-anim hiw-a-pop inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
        style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)', ...at(2500) }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--hc-ink)' }} />
        Inbox connected
      </span>
      <span
        className="hiw-anim hiw-a-ring absolute inset-0 rounded-full border-2"
        style={{ borderColor: 'var(--hc)', ...at(2500, 900) }}
      />
    </span>
  </div>
);

/** Step 02 (purple + cyan) — a scanning beam passes over the email, highlights key details, then lists what it found. */
const AnalyzeEmailScene = () => (
  <div className="flex w-full max-w-[540px] flex-col items-center gap-3 sm:gap-4">
    <div
      className="hiw-anim hiw-a-fade-up relative w-full overflow-hidden rounded-xl border px-3.5 py-3 sm:px-5 sm:py-4"
      style={{ ...sceneSurface, boxShadow: '0 18px 36px -20px var(--hc-glow), var(--shadow-sm)', ...at(0) }}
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
              backgroundImage: 'linear-gradient(90deg, var(--accent-primary), var(--hc))',
              color: '#FFFFFF',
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

      {/* Scanning beam with a soft trail and rising particles. */}
      <span
        className="hiw-anim hiw-a-sweep pointer-events-none absolute inset-y-0 w-0.5"
        style={{
          backgroundImage: 'linear-gradient(180deg, transparent, var(--hc), transparent)',
          boxShadow: '0 0 14px 2px var(--hc-glow)',
          ...at(300, 1700),
        }}
      >
        <span
          className="absolute inset-y-0 right-full w-16"
          style={{ backgroundImage: 'linear-gradient(90deg, transparent, var(--hc-tint))' }}
        />
        {[18, 34, 52, 68, 84].map((top, i) => (
          <span
            key={top}
            className="hiw-anim hiw-a-rise absolute -left-1 h-1 w-1 rounded-full"
            style={{
              top: `${top}%`,
              backgroundColor: i % 2 ? 'var(--accent-primary)' : 'var(--hc)',
              ...at(300 + i * 160, 700),
            }}
          />
        ))}
      </span>
    </div>

    <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
      {[
        { icon: MessageSquare, text: 'Request: revised proposal', tone: 'brand' as const, delay: 2350 },
        { icon: Clock, text: 'Deadline: Fri, 4 PM', tone: 'hue' as const, delay: 2600 },
        { icon: BellRing, text: 'Follow-up suggested', tone: 'gradient' as const, delay: 2850 },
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

/** Step 03 (purple + teal + soft orange) — task, reply draft and follow-up slide in for review. */
const SuggestedActionsScene = () => (
  <div
    className="hiw-anim hiw-a-fade-up w-full max-w-[540px] overflow-hidden rounded-xl border"
    style={{ ...sceneSurface, boxShadow: '0 18px 36px -20px var(--hc-glow), var(--shadow-sm)', ...at(0) }}
  >
    <div className="flex items-center gap-2.5 border-b px-3.5 py-2 sm:px-5 sm:py-3" style={{ borderColor: 'var(--border-subtle)' }}>
      <SceneTile icon={Sparkles} tone="gradient" className="!h-6 !w-6 sm:!h-7 sm:!w-7" />
      <p className="min-w-0 flex-1 truncate text-[11px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Suggested actions</span>
        <span className="hidden sm:inline"> · from Alex Lee's email</span>
      </p>
      <span
        className="hiw-anim hiw-a-pop inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold"
        style={{ backgroundColor: 'var(--hc2-tint)', color: 'var(--hc2-ink)', ...at(300) }}
      >
        <span className="hiw-anim hiw-loop-pulse h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--hc2)' }} />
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
        Nothing happens until you review it
      </span>
      <span
        className="hiw-anim hiw-a-pop hiw-a-glow inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold sm:text-xs"
        style={{
          backgroundImage: 'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
          color: '#FFFFFF',
          ...at(3100),
        }}
      >
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        Review
      </span>
    </div>
  </div>
);

const APPROVED_GREEN = '#16A34A';

/**
 * Step 04 (purple + soft green) — an approval request. The Approve control is a real button that
 * plays a confirmation animation; it is a demo only and nothing is sent.
 */
const ApprovalScene = ({ interactive = false }: { interactive?: boolean }) => {
  const [approved, setApproved] = useState(false);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-2.5 sm:gap-4">
      <div
        className="hiw-anim hiw-a-fade-up hiw-approval relative w-full rounded-xl border px-3.5 py-3 sm:px-5 sm:py-4"
        style={{
          ...sceneSurface,
          borderColor: approved ? 'var(--hc)' : 'var(--border-subtle)',
          boxShadow: approved ? '0 18px 40px -18px var(--hc-glow), var(--shadow-sm)' : '0 18px 36px -22px var(--accent-soft), var(--shadow-sm)',
          ...at(0),
        }}
      >
        {approved && (
          <span className="absolute -right-2.5 -top-2.5 flex h-7 w-7 items-center justify-center sm:h-8 sm:w-8">
            <span
              className="hiw-anim hiw-a-pop flex h-full w-full items-center justify-center rounded-full"
              style={{ backgroundColor: APPROVED_GREEN, color: '#FFFFFF', boxShadow: '0 8px 18px -6px var(--hc-glow)' }}
            >
              <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="hiw-anim hiw-a-ring absolute inset-0 rounded-full border-2" style={{ borderColor: 'var(--hc)', ...at(0, 900) }} />
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className="hiw-anim hiw-a-burst absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full"
                style={
                  {
                    '--a': `${i * 45}deg`,
                    backgroundColor: i % 2 ? 'var(--accent-primary)' : 'var(--hc)',
                    ...at(60, 700),
                  } as React.CSSProperties
                }
              />
            ))}
          </span>
        )}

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
          {approved ? (
            <span className="hiw-anim hiw-a-fade-up inline-flex items-center gap-2 text-[10px] font-medium sm:text-xs" style={{ color: 'var(--hc-ink)' }}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Approved by you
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
                    style={at(100, 450)}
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

      <p className="text-center text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }} aria-live="polite">
        {approved ? (
          <span className="hiw-anim hiw-a-fade-up inline-block">Approved by you. This is a demo, so nothing was sent.</span>
        ) : (
          <span className="hiw-anim hiw-a-fade-up inline-block" style={at(900)}>
            Try it: select <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>Approve</span>. Nothing proceeds without your approval.
          </span>
        )}
      </p>
    </div>
  );
};

const WORKFLOW_SCENES: Record<string, React.ComponentType<{ interactive?: boolean }>> = {
  '01': ConnectInboxScene,
  '02': AnalyzeEmailScene,
  '03': SuggestedActionsScene,
  '04': ApprovalScene,
};
