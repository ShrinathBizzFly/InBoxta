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
  const height = size * 1.31;
  const width = height * (wordmark ? 445 / 140 : 1);

  return (
    <svg
      className="inboxta-logo inline-block shrink-0"
      width={width}
      height={height}
      viewBox={wordmark ? '0 0 445 140' : '0 0 140 140'}
      fill="none"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'InBoxta'}
      aria-hidden={decorative || undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28 62v35a20 20 0 0 0 20 20h39"
        stroke="#5145E8"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M87 117h23a20 20 0 0 0 20-20V62"
        stroke="#08A8E2"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m46 39 20 20"
        stroke="#F43E67"
        strokeWidth="21"
        strokeLinecap="round"
      />
      <path
        d="m66 59 50-45"
        stroke="#F5A000"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {wordmark && (
        <text
          className="inboxta-logo-wordmark"
          x="194"
          y="101"
          fill="#46566F"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="69"
          fontWeight="400"
          letterSpacing="-1.5"
        >
          InBoxta
        </text>
      )}
    </svg>
  );
}
