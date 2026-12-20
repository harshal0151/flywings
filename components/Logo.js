export default function Logo({ light = false }) {
  const ink = light ? "#FFFFFF" : "#0A1020";
  const gradId = light ? "fw-wing-light" : "fw-wing-dark";
  return (
    <span className={`logo ${light ? "logo-light" : "logo-dark"}`}>
      <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B5BFF" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <path d="M0 22 L16 2 L20 2 L8 22 Z" fill={`url(#${gradId})`} />
        <path d="M12 22 L28 2 L32 2 L20 22 Z" fill={ink} style={{ transition: "fill .25s ease" }} />
      </svg>
      <span className="logo-text">
        Flywings
        <small>Consultants LLP</small>
      </span>
    </span>
  );
}
