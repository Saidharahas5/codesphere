import React from 'react';

interface RadarChartProps {
  data: Record<string, number>;
  benchmark?: Record<string, number>;
}

export const RadarChart: React.FC<RadarChartProps> = ({ data, benchmark }) => {
  const keys = Object.keys(data);
  const size = 320;
  const center = size / 2;
  const radius = center - 45;
  const totalAxes = keys.length;

  if (totalAxes < 3) return null;

  const angleSlice = (Math.PI * 2) / totalAxes;

  // Coordinate generator
  const getCoordinates = (value: number, index: number) => {
    const angle = index * angleSlice - Math.PI / 2;
    const r = (value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Polygon points for student data
  const studentPoints = keys
    .map((k, i) => {
      const { x, y } = getCoordinates(data[k] || 0, i);
      return `${x},${y}`;
    })
    .join(' ');

  // Polygon points for role benchmark (e.g. 75-85% expected)
  const benchmarkPoints = keys
    .map((k, i) => {
      const benchmarkVal = benchmark?.[k] ?? 80;
      const { x, y } = getCoordinates(benchmarkVal, i);
      return `${x},${y}`;
    })
    .join(' ');

  const levels = [25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="overflow-visible select-none">
        {/* Background Grid Circles / Polygons */}
        {levels.map((level) => {
          const levelPoints = keys
            .map((_, i) => {
              const { x, y } = getCoordinates(level, i);
              return `${x},${y}`;
            })
            .join(' ');
          return (
            <polygon
              key={level}
              points={levelPoints}
              fill="transparent"
              stroke="rgba(155, 180, 236, 0.2)"
              strokeDasharray={level < 100 ? '3 3' : 'none'}
              strokeWidth={level === 100 ? '1.5' : '1'}
            />
          );
        })}

        {/* Axis Lines */}
        {keys.map((key, i) => {
          const { x, y } = getCoordinates(100, i);
          return (
            <line
              key={`axis-${key}`}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(155, 180, 236, 0.25)"
              strokeWidth="1"
            />
          );
        })}

        {/* Role Benchmark Layer (Logo Violet #A855F7) */}
        <polygon
          points={benchmarkPoints}
          fill="rgba(168, 85, 247, 0.16)"
          stroke="#A855F7"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Student Proficiency Polygon (Logo Cyan/Blue #38BDF8) */}
        <polygon
          points={studentPoints}
          fill="rgba(14, 165, 233, 0.32)"
          stroke="#38BDF8"
          strokeWidth="2.5"
          className="transition-all duration-500 ease-out"
        />

        {/* Data Points */}
        {keys.map((k, i) => {
          const { x, y } = getCoordinates(data[k] || 0, i);
          return (
            <circle
              key={`dot-${k}`}
              cx={x}
              cy={y}
              r="4.5"
              fill="#38BDF8"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          );
        })}

        {/* Axis Labels */}
        {keys.map((k, i) => {
          const angle = indexToAngle(i, totalAxes);
          const labelDist = radius + 22;
          const lx = center + labelDist * Math.cos(angle);
          const ly = center + labelDist * Math.sin(angle);
          const score = data[k] || 0;

          // Short label for neatness
          const shortLabel = k
            .replace('Data Structures & Algorithms', 'DSA')
            .replace('Computer Science Core (OS/DBMS/CN)', 'CS Core')
            .replace('Quantitative Aptitude', 'Aptitude')
            .replace('SQL & Databases', 'SQL/DB')
            .replace('Frontend & Web', 'Web/UI');

          return (
            <g key={`lbl-${k}`}>
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[11px] font-semibold fill-slate-200"
              >
                {shortLabel}
              </text>
              <text
                x={lx}
                y={ly + 12}
                textAnchor="middle"
                dominantBaseline="central"
                className={`text-[10px] font-bold ${
                  score >= 70 ? 'fill-emerald-400' : 'fill-amber-400'
                }`}
              >
                {score}%
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex items-center gap-6 mt-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#38BDF8] inline-block"></span>
          <span className="text-slate-300 font-medium">Your Proficiency</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border border-[#A855F7] border-dashed bg-[#A855F7]/20 inline-block"></span>
          <span className="text-slate-400 font-medium">Target Role Benchmark</span>
        </div>
      </div>
    </div>
  );
};

function indexToAngle(index: number, total: number) {
  return (index * (Math.PI * 2)) / total - Math.PI / 2;
}
