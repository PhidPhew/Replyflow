export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <path
          d="M5 4h18a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-8l-6 5v-5H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z"
          fill="currentColor"
        />
        <path
          d="M17.5 15.5v-1.8a2.7 2.7 0 0 0-2.7-2.7H9.5m2.6-2.6L9.5 11l2.6 2.6"
          fill="none"
          stroke="var(--color-blush)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-xl">Replyflow</span>
    </span>
  );
}
