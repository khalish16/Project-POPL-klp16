export default function Logo({
  compact = false,
  invert = false,
}: {
  compact?: boolean;
  invert?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-10 w-10 place-items-center rounded-[14px] ${
          invert ? 'bg-white/20 text-white' : 'bg-ink text-butter-200'
        }`}
      >
        <svg
          aria-hidden="true"
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h4l2.5-6 4 12 2.5-6h5" />
        </svg>
      </span>
      {!compact && (
        <span
          className={`text-[1.3rem] font-extrabold tracking-[-0.045em] ${
            invert ? 'text-white' : 'text-ink'
          }`}
        >
          Gym
          <span className={invert ? 'text-white/65' : 'text-ink-muted'}>Track</span>
        </span>
      )}
    </div>
  );
}
