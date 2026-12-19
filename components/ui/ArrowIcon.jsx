export function ArrowUpRight({ className = "" }) {
  return (
    <svg
      className={`sdev-arrow-icon ${className}`.trim()}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.25 7.75L7.75 2.25M3.5 2.25H7.75V6.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowDown({ className = "" }) {
  return (
    <svg
      className={`sdev-arrow-icon ${className}`.trim()}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 2V8M2.5 5.5L5 8L7.5 5.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowLeft({ className = "" }) {
  return (
    <svg
      className={`sdev-arrow-icon ${className}`.trim()}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 5H2M4.5 2.5L2 5L4.5 7.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowRight({ className = "" }) {
  return (
    <svg
      className={`sdev-arrow-icon ${className}`.trim()}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 5H8M5.5 2.5L8 5L5.5 7.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function DocumentIcon({ className = "" }) {
  return (
    <svg
      className={`sdev-arrow-icon ${className}`.trim()}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 1.5H7.25L9.5 3.75V10.5H2.5V1.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
      <path
        d="M7 1.5V4H9.5M4.25 6.25H7.75M4.25 8.25H6.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="square"
      />
    </svg>
  );
}
