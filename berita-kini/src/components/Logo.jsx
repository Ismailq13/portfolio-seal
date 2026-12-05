export default function Logo({ light = false, size = "text-base" }) {
  const color = light ? "#ffffff" : "#3b82f6";
  return (
    <span
      className={`flex items-center gap-2 font-bold ${size} ${light ? "text-white" : "text-gray-900"}`}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="6"
          width="20"
          height="20"
          rx="8"
          transform="rotate(45 16 16)"
        />
        <rect x="9" y="9" width="14" height="14" rx="5" />
      </svg>
      Berita Kini
    </span>
  );
}
