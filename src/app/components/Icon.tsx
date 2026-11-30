type IconProps = { name: string; size?: number; className?: string };

const paths: Record<string, React.ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  inbound: (
    <>
      <path d="M4 17h16M6 17V8l6-4 6 4v9" />
      <path d="M12 8v6m-3-3 3 3 3-3" />
    </>
  ),
  outbound: (
    <>
      <path d="M4 17h16M6 17V8l6-4 6 4v9" />
      <path d="M12 14V8m-3 3 3-3 3 3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  link: (
    <>
      <path d="M9 15 7 17a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0M15 9l2-2a3.5 3.5 0 1 1 5 5l-3 3a3.5 3.5 0 0 1-5 0" />
      <path d="m8 16 8-8" />
    </>
  ),
  ship: (
    <>
      <path d="m3 14 2 5c4 2 10 2 14 0l2-5-9 3-9-3Z" />
      <path d="M6 15V8h12v7M9 8V4h6v4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5c0 5 3.2 8.2 7.5 10 4.3-1.8 7.5-5 7.5-10V6L12 3Z" />
      <path d="m8.5 12 2.2 2.2 4.8-5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2c-3.8-1.6-6.4-4.2-8-8l2-2-2-4Z" />
  ),
  quote: (
    <>
      <path d="M5 11h5v8H3v-6c0-5 2-8 6-9M16 11h5v8h-7v-6c0-5 2-8 6-9" />
    </>
  ),
};

export function Icon({ name, size = 22, className = "" }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? paths.globe}
    </svg>
  );
}
