p='inboxta-landing-page/src/App.tsx'
s=open(p,'rb').read().decode('utf-8')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)

# ---------------- CSS: entrance keyed to per-zone .is-in ----------------
a=s.index('    /* Entrance (plays once) — resting styles are the final state. */')
b=s.index('    /* Ambient motion — only while the section is on screen. */')
s=s[:a]+"""    /* Entrance — each [data-pj-reveal] zone (header, each column, benefits) plays once when it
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
      background-image: linear-gradient(100deg, var(--accent-primary) 0 40%, var(--accent-secondary) 50%, var(--accent-primary) 60% 100%);
      background-size: 260% 100%;
      background-position: 0% 0;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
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

"""+s[b:]
rep("""    @keyframes pj-hl {
      from { border-color: transparent; background-color: transparent; }
    }""","""    @keyframes pj-hl {
      from { border-color: transparent; background-color: transparent; }
    }

    @keyframes pj-scale-in {
      from { opacity: 0; transform: translateY(14px) scale(0.94); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-line { from { transform: translateY(105%); } }
    @keyframes pj-sheen { from { background-position: 100% 0; } }
    @keyframes pj-grow { from { transform: scaleX(0); } }
    @keyframes pj-spin-in { from { opacity: 0; transform: scale(0.4) rotate(-120deg); } }

    /* A short bright segment runs along a finished arrow: information moving to the next step. */
    @keyframes pj-trail {
      0% { stroke-dashoffset: 0.16; opacity: 0; }
      12%, 85% { opacity: 1; }
      100% { stroke-dashoffset: -1; opacity: 0; }
    }""")
rep("""      .pj-in,
      .pj-hl,
      .pj-pop,
      .pj-draw,""","""      .pj-in,
      .pj-hl,
      .pj-pop,
      .pj-draw,
      .pj-trail,
      .pj-line-in,
      .pj-sheen,
      .pj-grow-l,
      .pj-grow-r,
      .pj-spin-in,""")

# ---------------- connectors: drawn in sequence, then a highlight travels along ----------------
rep("""/** Thin curved arrow joining two demonstrations (horizontal on desktop, vertical on smaller screens). */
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
  );""","""const PJ_CONNECTOR_PATHS = {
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
};""")

# ---------------- component: per-zone reveal ----------------
rep("""const ProblemSection = () => {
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
""","""const ProblemSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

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
""")
rep("""      className={`pj relative isolate overflow-hidden border-b py-14 lg:py-20 ${isRevealed ? 'is-revealed' : ''} ${
        isPlaying ? 'is-playing' : ''
      }`}""","""      className={`pj relative isolate overflow-hidden border-b py-14 lg:py-20 ${isPlaying ? 'is-playing' : ''}`}""")
# header
rep("""        <div className="mx-auto max-w-3xl text-center">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >
            THE PROBLEM WITH EMAIL
          </span>
          <h2
            className="font-display mt-3 text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="block">Your inbox creates work.</span>
            <span className="block">
              InBoxta helps you <span style={{ color: 'var(--accent-primary)' }}>stay on top</span> of it.
            </span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >""","""        <div className="pj-zone mx-auto max-w-3xl text-center" data-pj-reveal>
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
          >""")
# columns
rep("""              <li
                key={stage.num}
                className="pj-stage"
                style={{ '--pj-base': `${index * 0.3}s` } as React.CSSProperties}
              >""","""              <li
                key={stage.num}
                className="pj-stage pj-zone"
                data-pj-reveal
                style={{ '--pj-base': `${index * 0.15}s` } as React.CSSProperties}
              >""")
rep("""                  {!isLast && <PjConnector direction="right" d={0.9} />}""","""                  {!isLast && <PjConnector direction="right" d={1.1 + index * 1.15} absolute />}""")
rep("""                    <PjConnector direction="down" d={0.6} />""","""                    <PjConnector direction="down" d={0.9} />""")
# bottom
rep("""        <div className="mx-auto mt-12 max-w-4xl lg:mt-16">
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
            className="font-display mt-5 text-balance text-center text-lg font-bold sm:text-xl"
            style={{ color: 'var(--text-primary)' }}
          >""","""        <div className="pj-zone mx-auto mt-12 max-w-4xl lg:mt-16" data-pj-reveal>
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
          >""")
rep("""            {PROBLEM_BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="pj-benefit">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
                >""","""            {PROBLEM_BENEFITS.map(({ icon: Icon, text }, i) => (
              <li key={text} className="pj-benefit pj-in" style={pjDelay(0.65 + i * 0.14)}>
                <span
                  className="pj-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ ...pjDelay(0.75 + i * 0.14), backgroundColor: 'var(--accent-tint-strong)', color: 'var(--accent-primary)' }}
                >""")
rep("""          <p className="mt-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
            Interface previews are illustrative examples of the intended experience.""","""          <p className="pj-in mt-8 text-center text-xs" style={{ ...pjDelay(1.1), color: 'var(--text-secondary)' }}>
            Interface previews are illustrative examples of the intended experience.""")
assert 'is-revealed' not in s[s.index('const ProblemSection'):s.index('// --- HOW IT WORKS SECTION')]
assert '\r' not in s
open(p,'wb').write(s.encode('utf-8'))
print('ok')
