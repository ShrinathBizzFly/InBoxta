type InBoxtaLogoProps = {
  size?: number;
  wordmark?: boolean;
  decorative?: boolean;
};

export default function InBoxtaLogo({
  size = 28,
  wordmark = true,
  decorative = false,
}: InBoxtaLogoProps) {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1.5"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'InBoxta'}
      aria-hidden={decorative || undefined}
    >
      <img
        src="/assets/inboxta-mark.png"
        alt=""
        aria-hidden="true"
        style={{ height: size * 1.31, width: 'auto' }}
      />
      {wordmark && (
        <img
          src="/assets/inboxta-wordmark.png"
          alt=""
          aria-hidden="true"
          className="inboxta-wordmark"
          style={{ height: size * 0.95, width: 'auto' }}
        />
      )}
    </span>
  );
}
