export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer C */}
      <path
        d="M24 8C20.6863 8 18 10.6863 18 14V18C18 21.3137 20.6863 24 24 24"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Middle C */}
      <path
        d="M18 10C15.2386 10 13 12.2386 13 15V17C13 19.7614 15.2386 22 18 22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Inner C */}
      <path
        d="M13 12C10.7909 12 9 13.7909 9 16C9 18.2091 10.7909 20 13 20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Analysis dots - representing data points */}
      <circle cx="6" cy="16" r="1.5" fill="currentColor" opacity="0.8" />
      <circle cx="26" cy="11" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="26" cy="21" r="1.5" fill="currentColor" opacity="0.6" />
    </svg>
  )
}
