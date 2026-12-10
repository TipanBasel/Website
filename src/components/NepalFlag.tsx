/** Small Nepali flag (two stacked pennants with moon and sun), drawn to read clearly at small sizes. */

// 12-point sun, computed once
const sunPoints = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 15 : 10;
  const a = (Math.PI / 12) * i - Math.PI / 2;
  return `${(27 + r * Math.cos(a)).toFixed(2)},${(97 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

export default function NepalFlag({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 122"
      className={className}
      role="img"
      aria-label="Flag of Nepal"
      shapeRendering="geometricPrecision"
    >
      <title>Made in Nepal</title>
      {/* blue border */}
      <path d="M0 0 L100 63 H38 L100 122 H0 Z" fill="#003893" />
      {/* crimson field */}
      <path d="M6 10.8 L81.5 57 H24.5 L86.5 116 H6 Z" fill="#DC143C" />
      {/* moon: crescent + disc */}
      <path d="M12 36 A15 15 0 0 0 42 36 A15 10 0 0 1 12 36 Z" fill="#fff" />
      <circle cx="27" cy="41" r="7" fill="#fff" />
      {/* sun */}
      <polygon points={sunPoints} fill="#fff" />
    </svg>
  );
}
