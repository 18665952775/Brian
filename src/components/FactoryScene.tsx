export function FactoryScene({ label = "产线执行示意" }: { label?: string }) {
  return (
    <svg className="factory-scene" viewBox="0 0 640 420" role="img" aria-label={label}>
      <defs>
        <linearGradient id="floor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7fbfe" />
          <stop offset="1" stopColor="#d7e6f2" />
        </linearGradient>
        <linearGradient id="belt" x1="0" x2="1">
          <stop offset="0" stopColor="#c5d5e2" />
          <stop offset="1" stopColor="#9eb4c6" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#floor)" />
      <ellipse cx="470" cy="78" rx="120" ry="46" fill="#f4d5e0" opacity="0.55" />
      <ellipse cx="560" cy="150" rx="70" ry="28" fill="#f7e4ea" opacity="0.8" />
      <path d="M40 318 L600 250 L600 292 L40 360 Z" fill="#e7eef4" />
      <path d="M70 300 L560 242" stroke="url(#belt)" strokeWidth="18" strokeLinecap="round" />
      <path d="M70 300 L560 242" stroke="#b01245" strokeWidth="2" strokeDasharray="8 10" />
      {[
        [118, 292, "计划"],
        [214, 280, "执行"],
        [310, 268, "物料"],
        [406, 256, "质量"],
        [502, 244, "追溯"],
      ].map(([x, y, name]) => (
        <g key={String(name)}>
          <rect x={Number(x) - 28} y={Number(y) - 54} width="56" height="36" rx="4" fill="#fff" stroke="#d5dee6" />
          <rect x={Number(x) - 18} y={Number(y) - 44} width="36" height="6" rx="2" fill="#b01245" opacity="0.85" />
          <circle cx={Number(x)} cy={Number(y)} r="7" fill="#fff" stroke="#b01245" strokeWidth="2" />
          <text x={Number(x)} y={Number(y) - 64} textAnchor="middle" fill="#4c4c4c" fontSize="13">
            {name}
          </text>
        </g>
      ))}
      <g transform="translate(78 86)">
        <rect width="168" height="108" rx="10" fill="#fff" stroke="#e4ebf1" />
        <text x="16" y="28" fill="#b01245" fontSize="13">
          工单执行台
        </text>
        <text x="16" y="54" fill="#78787a" fontSize="12">
          WO-240918-014
        </text>
        <text x="16" y="76" fill="#383838" fontSize="14">
          贴片一线 · 齐套
        </text>
        <rect x="16" y="88" width="72" height="6" rx="3" fill="#f3f3f3" />
        <rect x="16" y="88" width="46" height="6" rx="3" fill="#b01245" />
      </g>
      <text x="36" y="392" fill="#78787a" fontSize="12">
        示意画面，非实时产线
      </text>
    </svg>
  );
}
