export default function SteamDivider({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <div className={`flex items-center justify-center py-2 ${className}`}>
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        className={flip ? "rotate-180" : ""}
        aria-hidden="true"
      >
        <path
          d="M20 50C20 50 36 42 36 32C36 22 20 18 20 12"
          stroke="url(#steamGradient)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="steamGradient" x1="20" y1="12" x2="36" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FCBC89" />
            <stop offset="0.5" stopColor="#F89850" />
            <stop offset="1" stopColor="#F58635" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
