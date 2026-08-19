interface LogoProps {
  className?: string;
  white?: boolean;
}

export default function Logo({ className = "", white = false }: LogoProps) {
  const dark = white ? "#ffffff" : "#1a4d2e";
  const leaf = white ? "#a3d977" : "#4a9e3f";
  const leafLight = white ? "#c5e89e" : "#7bc95a";

  return (
    <svg
      viewBox="0 0 220 95"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Z&D Landscaping"
    >
      {/* Z */}
      <text
        x="8"
        y="62"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="62"
        fill={dark}
        letterSpacing="-2"
      >
        Z
      </text>

      {/* D */}
      <text
        x="68"
        y="62"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="62"
        fill={dark}
        letterSpacing="-2"
      >
        D
      </text>

      {/* Leaf on top-right of D */}
      <g transform="translate(148, 4)">
        {/* Leaf body */}
        <path
          d="M0 28 C-8 14 -2 2 12 0 C26 -2 32 10 28 22 C24 34 8 38 0 28 Z"
          fill={leaf}
        />
        {/* Leaf highlight */}
        <path
          d="M4 24 C0 16 2 8 10 4"
          stroke={leafLight}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Stem */}
        <path
          d="M0 28 C-4 36 -6 44 -4 52"
          stroke={dark}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Swoosh arc under ZD */}
      <path
        d="M10 70 Q110 85 185 68"
        stroke={dark}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* LANDSCAPING text */}
      <text
        x="110"
        y="90"
        fontFamily="Arial, sans-serif"
        fontWeight="700"
        fontSize="15"
        fill={dark}
        letterSpacing="3.5"
        textAnchor="middle"
      >
        LANDSCAPING
      </text>
    </svg>
  );
}
