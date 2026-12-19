export function LineSchematic({ label = "产线示意" }: { label?: string }) {
  const stations = [
    { x: 52, name: "计划" },
    { x: 132, name: "执行" },
    { x: 212, name: "物料" },
    { x: 292, name: "质量" },
    { x: 372, name: "追溯" },
  ];

  return (
    <svg className="schematic" viewBox="0 0 424 168" role="img" aria-label={label}>
      <rect x="8" y="8" width="408" height="152" rx="16" fill="#f7f9fb" />
      <line x1="36" y1="78" x2="388" y2="78" stroke="#d5dee6" strokeWidth="8" strokeLinecap="round" />
      <line x1="36" y1="78" x2="388" y2="78" stroke="#b01245" strokeWidth="2" />
      {stations.map((station, index) => (
        <g key={station.name}>
          <circle cx={station.x} cy="78" r="16" fill="#fff" stroke="#b01245" strokeWidth="2" />
          <circle cx={station.x} cy="78" r="5" fill={index === 2 ? "#b01245" : "#f4d5e0"} />
          <text x={station.x} y="122" textAnchor="middle" fill="#383838" fontSize="14">
            {station.name}
          </text>
        </g>
      ))}
      <text x="28" y="36" fill="#78787a" fontSize="12">
        同一工单贯穿计划、现场、物料、质量和批次
      </text>
    </svg>
  );
}
