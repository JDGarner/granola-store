/**
 * A wavy edge between two sections. Sits at the bottom of a section and takes
 * the colour of the next one through a text colour class, e.g. `text-sage`.
 */
export function Wave({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`-mb-px block h-8 w-full sm:h-14 ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 30 C120 0 240 60 360 30 S600 0 720 30 S960 60 1080 30 S1320 0 1440 30 V60 H0 Z"
      />
    </svg>
  )
}
