/** El techo del logo a tamaño de texto: sirve de viñeta en todo el sitio. */
export function RoofMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 12"
      className={`w-[1.05em] h-[0.65em] shrink-0 transition-colors ${className}`}
    >
      <path d="M2 10 L10 2 L18 10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
