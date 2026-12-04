export const ToothIcon = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 3c-2.2 0-3.6 1.5-4.3 1.5-.9 0-1.7-.7-2.7-.3C3.6 4.7 3 6 3 8c0 3 1.4 4.6 1.9 7.4.3 1.8.6 4.6 2.1 4.6 1.6 0 1.5-3.3 2.3-5 .5-1 .9-1.3 1.7-1.3s1.2.3 1.7 1.3c.8 1.7.7 5 2.3 5 1.5 0 1.8-2.8 2.1-4.6C17.6 12.6 19 11 19 8c0-2-.6-3.3-2-3.8-1-.4-1.8.3-2.7.3-.7 0-2.1-1.5-4.3-1.5Z" />
  </svg>
);
