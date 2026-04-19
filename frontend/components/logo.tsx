interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Atomic orbital loops - interlocking ellipses forming a flower pattern */}
      {/* Loop 1 - horizontal */}
      <ellipse
        cx="50" cy="50" rx="38" ry="16"
        stroke="currentColor" strokeWidth="5" fill="none"
        strokeLinecap="round"
      />
      {/* Loop 2 - rotated 60deg */}
      <ellipse
        cx="50" cy="50" rx="38" ry="16"
        stroke="currentColor" strokeWidth="5" fill="none"
        strokeLinecap="round"
        transform="rotate(60 50 50)"
      />
      {/* Loop 3 - rotated 120deg */}
      <ellipse
        cx="50" cy="50" rx="38" ry="16"
        stroke="currentColor" strokeWidth="5" fill="none"
        strokeLinecap="round"
        transform="rotate(120 50 50)"
      />
      {/* Center dot */}
      <circle cx="50" cy="50" r="5" fill="currentColor" />
    </svg>
  )
}
