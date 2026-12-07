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
  { icon: FileCheck2, from: 'Approval Request', subject: 'Q4 budget needs your review', time: '10:05', important: true },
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
          backgroundImage: 'linear-gradient(135deg, var(--accent-soft), var(--accent-primary))',
          color: 'var(--surface-primary)',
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

/** Thin curved arrow joining two demonstrations (horizontal on desktop, vertical on smaller screens). */
const PjConnector = ({ direction, d = 0 }: { direction: 'right' | 'down'; d?: number }) =>
  direction === 'right' ? (
    <svg className="pj-connector-h" viewBox="0 0 72 28" fill="none" aria-hidden="true">
      <path className="pj-draw" style={pjDelay(d)} pathLength={1} d="M3 18 C 22 4, 46 4, 64 15" stroke="var(--accent-soft)" strokeWidth="1.5" strokeLinecap="round" />
      <path className="pj-pop" style={pjDelay(d + 0.45)} d="M58 9 L65 15.5 L57 19" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg className="pj-connector-v" viewBox="0 0 28 48" fill="none" aria-hidden="true">
      <path className="pj-draw" style={pjDelay(d)} pathLength={1} d="M14 3 C 4 16, 24 28, 14 42" stroke="var(--accent-soft)" strokeWidth="1.5" strokeLinecap="round" />
      <path className="pj-pop" style={pjDelay(d + 0.45)} d="M9 37 L14 43 L19 37" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

const PROBLEM_STAGES = [
  {
    num: '01',
    title: 'Important Emails Get Lost',
    desc: 'Important messages get buried under newsletters, notifications, and everyday emails.',
    Visual: PjInboxVisual,
  },
  {
    num: '02',
    title: 'Replies Get Forgotten',
    desc: 'You wait for responses, forget to follow up, and lose track of conversations that need attention.',
    Visual: PjFollowUpVisual,
  },
  {
    num: '03',
    title: 'Tasks Hide Inside Emails',
    desc: 'Deadlines, requests, and commitments stay buried in email conversations instead of becoming actionable work.',
    Visual: PjTaskVisual,
  },
];

const PROBLEM_BENEFITS = [
  { icon: Search, text: 'Find Important Conversations Faster' },
  { icon: Bell, text: 'Keep Pending Conversations Visible' },
  { icon: CheckCircle2, text: 'Turn Requests Into Trackable Work' },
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
      // Reduced motion: everything is shown in its final state, without entrance or ambient motion.
      setIsRevealed(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    // Entrance plays once; the gentle ambient motion only runs while the section is on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) setIsRevealed(true);
        setIsPlaying(visible);
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="product"
      ref={sectionRef}
      className={`pj relative isolate overflow-hidden border-b py-14 lg:py-20 ${isRevealed ? 'is-revealed' : ''} ${
        isPlaying ? 'is-playing' : ''
      }`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Decorative background: soft corner shapes and a dot pattern. */}
      <div aria-hidden="true" className="pj-bg pointer-events-none absolute inset-0 -z-10">
        <span className="pj-shape pj-shape-tl" />
        <span className="pj-shape pj-shape-br" />
        <span className="pj-dots" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >
            THE PROBLEM WITH EMAIL
          </span>
          <h2
            className="font-display mt-3 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="block">Your inbox creates work.</span>
            <span className="block">
              InBoxta helps you <span style={{ color: 'var(--accent-primary)' }}>stay on top</span> of it.
            </span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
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
                className="pj-stage"
                style={{ '--pj-base': `${index * 0.3}s` } as React.CSSProperties}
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
                    <Visual />
                  </div>
                  {!isLast && <PjConnector direction="right" d={0.9} />}
                </div>

                {!isLast && (
                  <div className="pj-vconnector" aria-hidden="true">
                    <PjConnector direction="down" d={0.6} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="mx-auto mt-12 max-w-4xl lg:mt-16">
          <div className="flex items-center gap-4" aria-hidden="true">
            <span className="h-px flex-1" style={{ backgroundImage: 'linear-gradient(90deg, transparent, var(--accent-soft))' }} />
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent-primary)' }}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="h-px flex-1" style={{ backgroundImage: 'linear-gradient(90deg, var(--accent-soft), transparent)' }} />
          </div>

          <h3
            className="font-display mt-5 text-center text-lg font-bold sm:text-xl"
            style={{ color: 'var(--text-primary)' }}
          >
            A more organized way to manage email work
          </h3>

          <ul className="pj-benefits mt-6">
            {PROBLEM_BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="pj-benefit">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {text}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
            Interface previews are illustrative examples of the intended experience.
          </p>
        </div>
      </div>
    </section>
  );
};
