/**
 * A repeating band in the manner of a Kinnauri shawl border: stepped diamonds
 * between two edging stripes. Purely decorative.
 */
export function WovenBand({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`block h-7 w-full ${className}`}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="woven" width="56" height="28" patternUnits="userSpaceOnUse">
          <rect width="56" height="28" fill="#14241c" />
          <rect width="56" height="3" fill="#b8456b" />
          <rect y="25" width="56" height="3" fill="#b8456b" />
          <rect y="4" width="56" height="1" fill="#e0992a" />
          <rect y="23" width="56" height="1" fill="#e0992a" />
          {/* stepped diamond */}
          <path d="M14 7h4v2h4v2h4v6h-4v2h-4v2h-4v-2h-4v-2H6v-6h4V9h4z" fill="#fffdf8" />
          <path d="M14 10h4v2h3v4h-3v2h-4v-2h-3v-4h3z" fill="#2f6b4a" />
          <rect x="15" y="13" width="2" height="2" fill="#e0992a" />
          {/* small cross between diamonds */}
          <path d="M41 11h2v2h2v2h-2v2h-2v-2h-2v-2h2z" fill="#e0992a" />
          <rect x="33" y="13" width="2" height="2" fill="#b8456b" />
          <rect x="49" y="13" width="2" height="2" fill="#b8456b" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#woven)" />
    </svg>
  );
}
