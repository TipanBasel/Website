/** Small, simplified Nepali flag (two stacked pennants with moon and sun). */

// 12-point sun, computed once
const sunPoints = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 13 : 8.5;
  const a = (Math.PI / 12) * i - Math.PI / 2;
  return `${(34 + r * Math.cos(a)).toFixed(2)},${(96 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

export default function NepalFlag({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 122" className={className} role="img" aria-label="Flag of Nepal">
      <title>Made in Nepal</title>
      {/* blue border */}
      <polygon points="0,0 100,61 32,61 100,122 0,122" fill="#003893" />
      {/* crimson field */}
      <polygon points="7,12.5 79.5,56 18,56 18,61 85,115 7,115" fill="#DC143C" />
      {/* moon */}
      <path d="M17 34 a17 17 0 0 0 34 0 a17 13 0 0 1 -34 0 Z" fill="#fff" />
      <circle cx="34" cy="40" r="6.5" fill="#fff" />
      {/* sun */}
      <polygon points={sunPoints} fill="#fff" />
    </svg>
  );
}
