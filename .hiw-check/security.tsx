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
            <div className="lg:col-span-6 xl:col-span-7">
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
              className="lg:col-span-6 xl:col-span-5 rounded-xl border border-dashed p-4 sm:p-5"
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
                    className="flex items-start gap-3 px-3.5 py-3"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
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
                  This illustrates the intended permission architecture. The application and backend are
                  still being built, so these are not verified, live security controls.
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

