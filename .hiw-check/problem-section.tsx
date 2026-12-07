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
