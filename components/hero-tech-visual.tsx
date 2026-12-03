export default function HeroTechVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/5" aria-hidden>
      <svg
        className="h-full w-full opacity-40"
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#62a8ff" strokeOpacity="0.12" />
          </pattern>
          <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b0f17" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0b0f17" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="800" height="400" fill="url(#grid)" />
        <g stroke="#62a8ff" strokeOpacity="0.35" fill="#62a8ff" fillOpacity="0.5">
          <circle cx="120" cy="200" r="6" />
          <circle cx="280" cy="120" r="5" />
          <circle cx="280" cy="280" r="5" />
          <circle cx="440" cy="200" r="7" />
          <circle cx="600" cy="140" r="5" />
          <circle cx="600" cy="260" r="5" />
          <circle cx="720" cy="200" r="6" />
        </g>
        <g stroke="#62a8ff" strokeOpacity="0.2" strokeWidth="1">
          <line x1="120" y1="200" x2="280" y2="120" />
          <line x1="120" y1="200" x2="280" y2="280" />
          <line x1="280" y1="120" x2="440" y2="200" />
          <line x1="280" y1="280" x2="440" y2="200" />
          <line x1="440" y1="200" x2="600" y2="140" />
          <line x1="440" y1="200" x2="600" y2="260" />
          <line x1="600" y1="140" x2="720" y2="200" />
          <line x1="600" y1="260" x2="720" y2="200" />
        </g>
        <rect width="800" height="400" fill="url(#fade)" />
      </svg>
    </div>
  );
}