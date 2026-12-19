export default function CrosshairRow({ count = 4, className = "" }) {
  return (
    <div className={`sdev-crosshairs ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <svg
          key={index}
          className="sdev-crosshair"
          width="9"
          height="9"
          viewBox="0 0 9 9"
          fill="none"
        >
          <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      ))}
    </div>
  );
}
