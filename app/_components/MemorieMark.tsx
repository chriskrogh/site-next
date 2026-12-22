type MemorieMarkProps = {
  className?: string;
};

export const MemorieMark: React.FC<MemorieMarkProps> = ({ className }) => {
  return (
    <svg
      aria-hidden
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
    >
      <path d="M6 25 2.5 9a2 2 0 0 1 1.6-2.4l17-4a2 2 0 0 1 2.4 1.5l.4 1.7" />
      <g transform="rotate(9 20 20)">
        <rect x="9" y="9" width="22" height="23" rx="3" />
        <path d="m10 25 6-6 5 5 4-4 5 5" />
        <circle cx="24" cy="15" r="1.8" stroke="none" fill="currentColor" />
      </g>
    </svg>
  );
};
