interface BrandLogoProps {
  className?: string;
}

const BrandLogo = ({ className = "h-9 w-9" }: BrandLogoProps) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="brand-pa-grad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--accent))" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" className="fill-card" />
    <rect
      x="2"
      y="2"
      width="60"
      height="60"
      rx="14"
      stroke="url(#brand-pa-grad)"
      strokeWidth="2.5"
      strokeOpacity="0.85"
    />
    <path
      d="M15 44V20H24.5C29.6 20 32.8 22.8 32.8 27.3C32.8 31.8 29.6 34.6 24.5 34.6H19.6V44H15ZM19.6 30.6H24.2C26.9 30.6 28.2 29.3 28.2 27.3C28.2 25.3 26.9 24 24.2 24H19.6V30.6Z"
      className="fill-foreground"
    />
    <path
      d="M32.4 44L41.2 20H46.1L54.9 44H50L48.1 38.4H39.1L37.2 44H32.4ZM40.4 34.5H46.8L43.6 25.1L40.4 34.5Z"
      fill="url(#brand-pa-grad)"
    />
  </svg>
);

export default BrandLogo;
