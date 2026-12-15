type BackToEntranceProps = {
  onClick: () => void;
};

export default function BackToEntrance({ onClick }: BackToEntranceProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed top-3 left-3 z-[60] inline-flex items-center gap-2 bg-cream/95 px-3 py-2 text-sm font-medium text-ink shadow-sm ring-1 ring-ink/10 transition-colors hover:bg-cream hover:ring-ink/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:top-4 sm:left-4"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0 text-walnut"
      >
        <path
          d="M4 21V8.5L12 3l8 5.5V21"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9 21V12h6v9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="13.25" cy="16.25" r="0.9" fill="currentColor" />
      </svg>
      Back to entrance
    </button>
  );
}
