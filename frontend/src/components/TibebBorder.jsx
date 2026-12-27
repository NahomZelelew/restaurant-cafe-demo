export function TibebBorder({ className = '' }) {
  return (
    <svg
      className={`w-full h-4 ${className}`}
      viewBox="0 0 100 4"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <pattern id="tibeb" x="0" y="0" width="10" height="4" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="10" height="4" fill="#2B1A12" />
        <path d="M0 2h10M5 0v4M2.5 1l5 2M2.5 3l5-2" stroke="#C8912E" strokeWidth="0.5" opacity="0.8" />
        <rect x="0" y="0" width="1" height="4" fill="#9E2A1C" />
        <rect x="9" y="0" width="1" height="4" fill="#3F5B3A" />
      </pattern>
      <rect x="0" y="0" width="100" height="4" fill="url(#tibeb)" />
    </svg>
  );
}
