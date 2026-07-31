const paths = {
  camera: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="12" cy="17.75" r="0.75" fill="currentColor" stroke="none" />
    </>
  ),
  plan: (
    <>
      <path d="M12 3.5l7 2.6v5c0 4.6-2.9 8.1-7 9.4-4.1-1.3-7-4.8-7-9.4v-5l7-2.6z" />
      <path d="M8.6 12.2l2.4 2.4 4.4-4.8" />
    </>
  ),
  sensor: (
    <>
      <rect x="4.5" y="8.5" width="12" height="7" rx="2.5" />
      <circle cx="17.5" cy="15.5" r="1" fill="currentColor" stroke="none" />
      <path d="M9 5.3a9 9 0 0 1 8.2 3" />
      <path d="M6.7 7a6 6 0 0 1 5.6 1.6" />
    </>
  ),
  protection: (
    <>
      <circle cx="7" cy="7" r="1.6" />
      <circle cx="12" cy="7" r="1.6" />
      <circle cx="17" cy="7" r="1.6" />
      <circle cx="7" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="17" cy="12" r="1.6" />
      <circle cx="7" cy="17" r="1.6" />
      <circle cx="12" cy="17" r="1.6" />
      <circle cx="17" cy="17" r="1.6" />
    </>
  ),
  chevronUp: <path d="M6 15l6-6 6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  minus: <path d="M5 12h14" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  truck: (
    <>
      <rect x="3" y="7" width="11" height="9" rx="1.2" />
      <path d="M14 10.5h3.3L20 13.4V16h-6z" />
      <circle cx="8" cy="17.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="17.5" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
