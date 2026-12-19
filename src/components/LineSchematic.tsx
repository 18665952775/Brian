export function LineSchematic({ label = "产线示意" }: { label?: string }) {
  const stations = [
    { x: 46, code: "ST-01", name: "计划" },
    { x: 128, code: "ST-02", name: "执行" },
    { x: 210, code: "ST-03", name: "物料" },
    { x: 292, code: "ST-04", name: "质量" },
    { x: 374, code: "ST-05", name: "追溯" },
  ];

  return (
    <svg className="schematic" viewBox="0 0 420 196" role="img" aria-label={label}>
      <defs>
        <linearGradient id="bus" x1="0" x2="1">
          <stop offset="0" stopColor="#1f8ea3" />
          <stop offset="1" stopColor="#9eebf4" />
        </linearGradient>
      </defs>
      <path d="M12 16h18M12 16v18M408 16h-18M408 16v18M12 180h18M12 180v-18M408 180h-18M408 180v-18" fill="none" stroke="#7ed7e4" strokeWidth="1" />
      <text x="22" y="36" fill="#86a0ab" fontSize="10" letterSpacing="1.6">
        EXECUTION BUS
      </text>
      <line x1="28" y1="92" x2="392" y2="92" stroke="#21404c" strokeWidth="8" />
      <line x1="28" y1="92" x2="392" y2="92" stroke="url(#bus)" strokeWidth="1.5" />
      {stations.map((station, index) => (
        <g key={station.code}>
          <line x1={station.x} y1="58" x2={station.x} y2="126" stroke="rgba(126,215,228,0.28)" strokeWidth="1" />
          <rect x={station.x - 28} y="70" width="56" height="44" fill="#0b1820" stroke="#7ed7e4" strokeWidth="1.2" />
          <circle cx={station.x} cy="92" r="4" fill={index === 2 ? "#e0b15a" : "#8be4f0"} />
          <text x={station.x} y="50" textAnchor="middle" fill="#7ed7e4" fontSize="9" letterSpacing="1.2">
            {station.code}
          </text>
          <text x={station.x} y="150" textAnchor="middle" fill="#d5e7ee" fontSize="13">
            {station.name}
          </text>
        </g>
      ))}
      <text x="22" y="176" fill="#86a0ab" fontSize="10">
        同一工单号贯穿计划、现场、物料、质量和批次
      </text>
    </svg>
  );
}
