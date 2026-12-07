import re
p='inboxta-landing-page/src/App.tsx'
s=open(p,'rb').read().decode('utf-8')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)

rep("""      box-shadow: var(--shadow-md), 0 30px 60px -34px var(--hc-glow);""","""      box-shadow: var(--shadow-md);""")
a=s.index('    .hiw-stage {'); b=s.index('    /* How It Works — step animations.')
s=s[:a]+"""    .hiw-stage {
      background-color: var(--surface-primary);
    }

"""+s[b:]
rep("""      background-image: linear-gradient(135deg, var(--hc-lav), var(--hc));
      color: #FFFFFF;
      box-shadow: 0 10px 22px -10px var(--hc-glow);
    }""","""      background-image: linear-gradient(135deg, var(--hc-lav), var(--hc));
      color: #FFFFFF;
    }""")
a=s.index('    .hiw-card-status {'); b=s.index('    /* Soft, static ambient glow')
s=s[:a]+s[b:]
gi=s.index('    /* Soft, static ambient glow behind each scene. */'); gj=s.index('    /* The foreground card')
s=s[:gi]+s[gj:]
rep("""          <span className="hiw-card-status text-[11px] font-mono-code font-semibold uppercase tracking-widest">""","""          <span
            className="text-[11px] font-mono-code font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent-primary)' }}
          >""")
rep("""          <div aria-hidden="true" className="hiw-glow pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <span className="hiw-glow-a" />
            <span className="hiw-glow-b" />
          </div>
          <div aria-hidden="true" className="hiw-visual-grid subtle-grid-bg absolute inset-0" />
""","""          <div aria-hidden="true" className="absolute inset-0 rounded-2xl" style={{ backgroundColor: 'var(--accent-tint)' }} />
""")
s=re.sub(r" ?--hc-glow: rgba\([^)]*\);","",s)

a=s.index('const SceneTile = ('); b=s.index('const WORKFLOW_SCENES')
sc=s[a:b]
def r(x,y,n=1):
    global sc
    assert sc.count(x)==n,(sc.count(x),x[:90]); sc=sc.replace(x,y)
r("""      color: '#FFFFFF',
      boxShadow: '0 6px 16px -8px var(--hc-glow)',
    },""","""      color: '#FFFFFF',
    },""")
r("""            color: '#FFFFFF',
            boxShadow: '0 12px 26px -10px var(--hc-glow)',
          }}""","""            color: '#FFFFFF',
          }}""")
r("""                color: '#FFFFFF',
                boxShadow: '0 6px 16px -6px var(--hc-glow)',
                ...at(delay, 900),""","""                color: '#FFFFFF',
                ...at(delay, 900),""")
r("""style={{ ...sceneSurface, boxShadow: '0 18px 36px -20px var(--hc-glow), var(--shadow-sm)', ...at(150) }}""","""style={{ ...sceneSurface, ...at(150) }}""")
r("""    <span className="relative inline-flex">
      <span
        className="hiw-anim hiw-a-pop inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
        style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)', ...at(2600) }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--hc-ink)' }} />
        Inbox connected
      </span>
      <span
        className="hiw-anim hiw-a-ring absolute inset-0 rounded-full border-2"
        style={{ borderColor: 'var(--hc)', ...at(2600, 900), animationFillMode: 'forwards' }}
      />
    </span>""","""    <span
      className="hiw-anim hiw-a-pop inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
      style={{ backgroundColor: 'var(--hc-tint)', color: 'var(--hc-ink)', ...at(2600) }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--hc-ink)' }} />
      Inbox connected
    </span>""")
r("""      style={{ ...sceneSurface, boxShadow: '0 18px 36px -20px var(--hc-glow), var(--shadow-sm)', ...at(0) }}
    >
      <div className="flex items-center gap-2.5">
        <SceneAvatar initials="AL" />""","""      style={{ ...sceneSurface, ...at(0) }}
    >
      <div className="flex items-center gap-2.5">
        <SceneAvatar initials="AL" />""")
r("""      {/* Scanning beam with a soft trail and rising particles. */}""","""      {/* Scanning line with a light trail. */}""")
r("""          backgroundImage: 'linear-gradient(180deg, transparent, var(--hc), transparent)',
          boxShadow: '0 0 14px 2px var(--hc-glow)',""","""          backgroundImage: 'linear-gradient(180deg, transparent, var(--hc), transparent)',""")
pi=sc.index("""        {[18, 34, 52, 68, 84].map((top, i) => (""")
pj=sc.index("""        ))}
""",pi)+len("""        ))}
""")
sc=sc[:pi]+sc[pj:]
r("""<div className="flex w-full max-w-[540px] flex-col items-center gap-3 sm:gap-4">""","""<div className="flex w-full max-w-[520px] flex-col items-center gap-3 sm:gap-4">""")
r("""    className="hiw-anim hiw-a-fade-up w-full max-w-[540px] overflow-hidden rounded-xl border"
    style={{ ...sceneSurface, boxShadow: '0 18px 36px -20px var(--hc-glow), var(--shadow-sm)', ...at(0) }}""","""    className="hiw-anim hiw-a-fade-up w-full max-w-[520px] overflow-hidden rounded-xl border"
    style={{ ...sceneSurface, ...at(0) }}""")
r("""    <div className="flex w-full max-w-[460px] flex-col items-center gap-2.5 sm:gap-4">""","""    <div className="flex w-full max-w-[520px] flex-col items-center">""")
r("""          borderColor: approved ? 'var(--hc)' : 'var(--border-subtle)',
          boxShadow: approved ? '0 18px 40px -18px var(--hc-glow), var(--shadow-sm)' : '0 18px 36px -22px var(--accent-soft), var(--shadow-sm)',""","""          borderColor: approved ? 'var(--hc)' : 'var(--border-subtle)',""")
bi=sc.index("""        {approved && (
          <span className="absolute -right-2.5 -top-2.5""")
bj=sc.index("""        <div className="flex items-center justify-between gap-3">""",bi)
sc=sc[:bi]+sc[bj:]
r("""            <span className="hiw-anim hiw-a-fade-up inline-flex items-center gap-2 text-[10px] font-medium sm:text-xs" style={{ color: 'var(--hc-ink)' }}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Approved by you
            </span>""","""            <span className="hiw-anim hiw-a-fade-up inline-flex min-w-0 items-center gap-2 text-[10px] font-medium sm:text-xs" style={{ color: 'var(--hc-ink)' }}>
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
            </span>""")
r("""        <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4">
          {approved ? (""","""        <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4" aria-live="polite">
          {approved ? (""")
hi=sc.index("""      <p className="text-center text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }} aria-live="polite">""")
hj=sc.index("""      </p>
""",hi)+len("""      </p>
""")
sc=sc[:hi]+sc[hj:]
s=s[:a]+sc+s[b:]

for blk in ["""    .hiw-visual-grid {
      -webkit-mask-image: radial-gradient(ellipse at 50% 55%, #000 25%, transparent 70%);
      mask-image: radial-gradient(ellipse at 50% 55%, #000 25%, transparent 70%);
    }

""","""    .hiw-a-rise { animation-name: hiw-rise; animation-timing-function: ease-out; animation-iteration-count: 2; opacity: 0; }
""","""    .hiw-a-burst { animation-name: hiw-burst; animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); opacity: 0; }
""","""    @keyframes hiw-rise {
      0% { opacity: 0; transform: translate(0, 0); }
      30% { opacity: 1; }
      100% { opacity: 0; transform: translate(-12px, -16px); }
    }
""","""    @keyframes hiw-burst {
      from { opacity: 1; transform: rotate(var(--a)) translateY(0) scale(1); }
      to { opacity: 0; transform: rotate(var(--a)) translateY(-26px) scale(0.4); }
    }
"""]:
    if blk in s: s=s.replace(blk,"")
    else: print('missing block', blk[:50])
rep("""      .hiw-scene,
      .hiw-glow span {""","""      .hiw-scene {""")
rep("""    .hiw-approve.is-approved { background-color: var(--hc-solid); box-shadow: 0 8px 20px -8px var(--hc-glow); cursor: default; }""","""    .hiw-approve.is-approved { background-color: var(--hc-solid); cursor: default; }""")
rep("""      box-shadow: 0 0 0 3px var(--accent-tint-strong), 0 6px 16px -6px var(--accent-soft);
""","")
assert '\r' not in s
open(p,'wb').write(s.encode('utf-8'))
print('ok')
