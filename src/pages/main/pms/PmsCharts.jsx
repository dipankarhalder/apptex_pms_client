import { useState } from "react";
import styled from "styled-components";
import { fontSize, fontWeight } from "../../../styles/mixins";

const ChartShell = styled.div`
  position: relative;
  width: 100%;

  svg {
    width: 100%;
    height: auto;
    display: block;
    overflow: visible;
  }
`;

const TooltipBox = styled.div`
  position: absolute;
  top: 6px;
  right: 8px;
  pointer-events: none;
  background: ${({ theme }) => theme.colors.gray10};
  color: ${({ theme }) => theme.colors.white};
  padding: 6px 10px;
  border-radius: 6px;
  ${fontSize("11px")}
  ${fontWeight("500")}
  box-shadow: ${({ theme }) => theme.colors.shadow1};
  z-index: 5;
  white-space: nowrap;
`;

const PieWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const PieSvgBox = styled.div`
  position: relative;
  width: 164px;
  height: 164px;
  flex-shrink: 0;

  svg {
    width: 164px;
    height: 164px;
    display: block;
  }

  .center-label {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;

    strong {
      ${fontSize("18px")}
      ${fontWeight("700")}
      color: ${({ theme }) => theme.colors.heading};
    }

    span {
      ${fontSize("11px")}
      color: ${({ theme }) => theme.colors.gray50};
    }
  }
`;

const LegendList = styled.div`
  flex: 1;
  min-width: 150px;
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  ${fontSize("12px")}
  ${fontWeight("500")}
  padding: 4px 6px;
  border-radius: 5px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.sidebar : "transparent"};

  .left {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.colors.gray20};
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({ $color }) => $color};
  }

  .count {
    color: ${({ theme }) => theme.colors.gray50};
    ${fontWeight("600")}
  }
`;

export const VerticalBarChart = ({
  data = [],
  formatValue = (v) => String(v),
  height = 230,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 480;
  const pad = { top: 24, right: 16, bottom: 38, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(...data.map((d) => Number(d.value || 0)), 1);
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const slotW = plotW / Math.max(data.length, 1);
  const barW = Math.min(44, slotW * 0.54);

  const activeItem = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <ChartShell>
      {activeItem && (
        <TooltipBox>
          {activeItem.label}: {formatValue(activeItem.value)}
          {activeItem.extra ? ` (${activeItem.extra})` : ""}
        </TooltipBox>
      )}
      <svg viewBox={`0 0 ${width} ${height}`}>
        {ticks.map((t) => {
          const y = pad.top + plotH * (1 - t);
          return (
            <g key={t}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#e8e8e8"
                strokeDasharray={t === 0 ? undefined : "3 3"}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#777777"
              >
                {formatValue(Math.round(maxVal * t))}
              </text>
            </g>
          );
        })}

        {data.map((d, idx) => {
          const val = Number(d.value || 0);
          const barH = Math.max(3, (val / maxVal) * plotH);
          const x = pad.left + idx * slotW + (slotW - barW) / 2;
          const y = pad.top + plotH - barH;
          const isHovered = hoveredIdx === idx;
          const shortLabel =
            d.shortLabel ||
            (d.label.length > 12 ? `${d.label.slice(0, 11)}…` : d.label);

          return (
            <g
              key={d.label}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx="5"
                fill={d.color || "#0d71ec"}
                opacity={hoveredIdx === null || isHovered ? 1 : 0.45}
              />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill="#323232"
              >
                {formatValue(val)}
              </text>
              <text
                x={x + barW / 2}
                y={height - 14}
                textAnchor="middle"
                fontSize="10.5"
                fill="#555555"
              >
                {shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartShell>
  );
};

export const AreaLineChart = ({
  data = [],
  primaryLabel = "Invoiced",
  secondaryLabel = "Collected",
  formatValue = (v) => String(v),
  height = 230,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 480;
  const pad = { top: 24, right: 20, bottom: 34, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(
    ...data.flatMap((d) => [Number(d.primary || 0), Number(d.secondary || 0)]),
    1,
  );
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const stepX = data.length > 1 ? plotW / (data.length - 1) : plotW;

  const toPoints = (key) =>
    data.map((d, i) => ({
      x: pad.left + (data.length > 1 ? i * stepX : plotW / 2),
      y: pad.top + plotH - (Number(d[key] || 0) / maxVal) * plotH,
    }));

  const p1 = toPoints("primary");
  const p2 = toPoints("secondary");

  const linePath = (pts) =>
    pts
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(" ");

  const areaPath = (pts) => {
    if (pts.length === 0) return "";
    const baseY = pad.top + plotH;
    return `${linePath(pts)} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`;
  };

  const active = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <ChartShell>
      {active && (
        <TooltipBox>
          {active.label} — {primaryLabel}: {formatValue(active.primary)} •{" "}
          {secondaryLabel}: {formatValue(active.secondary)}
        </TooltipBox>
      )}
      <svg viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="pmsAreaGradPrimary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d71ec" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0d71ec" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="pmsAreaGradSecondary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#109932" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#109932" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {ticks.map((t) => {
          const y = pad.top + plotH * (1 - t);
          return (
            <g key={t}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#e8e8e8"
                strokeDasharray={t === 0 ? undefined : "3 3"}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#777777"
              >
                {formatValue(Math.round(maxVal * t))}
              </text>
            </g>
          );
        })}

        {p1.length > 0 && (
          <>
            <path d={areaPath(p1)} fill="url(#pmsAreaGradPrimary)" />
            <path
              d={linePath(p1)}
              fill="none"
              stroke="#0d71ec"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {p2.length > 0 && (
          <>
            <path d={areaPath(p2)} fill="url(#pmsAreaGradSecondary)" />
            <path
              d={linePath(p2)}
              fill="none"
              stroke="#109932"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {data.map((d, idx) => {
          const pt1 = p1[idx];
          const pt2 = p2[idx];
          const isHovered = hoveredIdx === idx;
          return (
            <g
              key={d.label}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {isHovered && (
                <line
                  x1={pt1.x}
                  y1={pad.top}
                  x2={pt1.x}
                  y2={pad.top + plotH}
                  stroke="#b7b7b7"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={pt1.x}
                cy={pt1.y}
                r={isHovered ? 5.5 : 3.8}
                fill="#0d71ec"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <circle
                cx={pt2.x}
                cy={pt2.y}
                r={isHovered ? 5 : 3.5}
                fill="#109932"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={pt1.x}
                y={height - 10}
                textAnchor="middle"
                fontSize="10.5"
                fill="#555555"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartShell>
  );
};

export const PieDonutChart = ({
  slices = [],
  variant = "pie",
  centerValue = "",
  centerLabel = "",
  formatCount = (v) => String(v),
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const total = slices.reduce((sum, s) => sum + Number(s.value || 0), 0);
  const safeTotal = Math.max(total, 1);

  const cx = 82;
  const cy = 82;
  const outerR = 72;
  const innerR = variant === "donut" ? 46 : 0;

  const polarToCartesian = (r, angleDeg) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const buildArcPath = (startAngle, endAngle) => {
    const sweep = endAngle - startAngle;
    const largeArc = sweep > 180 ? 1 : 0;
    const p1 = polarToCartesian(outerR, endAngle);
    const p2 = polarToCartesian(outerR, startAngle);

    if (innerR === 0) {
      return `M ${cx} ${cy} L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} A ${outerR} ${outerR} 0 ${largeArc} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} Z`;
    }

    const p3 = polarToCartesian(innerR, startAngle);
    const p4 = polarToCartesian(innerR, endAngle);
    return [
      `M ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `L ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      "Z",
    ].join(" ");
  };

  const segments = slices.reduce(
    (acc, slice, idx) => {
      const val = Number(slice.value || 0);
      const angle = (val / safeTotal) * 360;
      const start = acc.angle;
      const end = start + Math.min(angle, 359.99);
      return {
        angle: start + angle,
        items: [
          ...acc.items,
          {
            ...slice,
            idx,
            start,
            end,
            pct: Math.round((val / safeTotal) * 100),
          },
        ],
      };
    },
    { angle: 0, items: [] },
  ).items;

  const active = hoveredIdx !== null ? segments[hoveredIdx] : null;

  return (
    <ChartShell>
      {active && (
        <TooltipBox>
          {active.label}: {formatCount(active.value)} ({active.pct}%)
        </TooltipBox>
      )}
      <PieWrap>
        <PieSvgBox>
          <svg viewBox="0 0 164 164">
            {total === 0 ? (
              <circle cx={cx} cy={cy} r={outerR} fill="#f1f5f9" />
            ) : (
              segments.map(
                (seg) =>
                  seg.value > 0 && (
                    <path
                      key={seg.label}
                      d={buildArcPath(seg.start, seg.end)}
                      fill={seg.color}
                      stroke="#ffffff"
                      strokeWidth="2"
                      style={{ cursor: "pointer" }}
                      opacity={
                        hoveredIdx === null || hoveredIdx === seg.idx ? 1 : 0.45
                      }
                      onMouseEnter={() => setHoveredIdx(seg.idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    />
                  ),
              )
            )}
          </svg>
          {variant === "donut" && (
            <div className="center-label">
              <strong>{centerValue}</strong>
              <span>{centerLabel}</span>
            </div>
          )}
        </PieSvgBox>

        <LegendList>
          {segments.map((seg) => (
            <LegendItem
              key={seg.label}
              $color={seg.color}
              $active={hoveredIdx === seg.idx}
              onMouseEnter={() => setHoveredIdx(seg.idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: "pointer" }}
            >
              <div className="left">
                <span className="dot" />
                <span>{seg.label}</span>
              </div>
              <span className="count">
                {formatCount(seg.value)} ({seg.pct}%)
              </span>
            </LegendItem>
          ))}
        </LegendList>
      </PieWrap>
    </ChartShell>
  );
};

export const BubbleChart = ({
  points = [],
  xLabel = "Win Probability (%)",
  formatY = (v) => String(v),
  height = 240,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 480;
  const pad = { top: 24, right: 24, bottom: 42, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxY = Math.max(...points.map((p) => Number(p.y || 0)), 1);
  const maxR = Math.max(...points.map((p) => Number(p.size || 1)), 1);
  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const xTicks = [0, 25, 50, 75, 100];

  const active = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <ChartShell>
      {active && (
        <TooltipBox>
          {active.label} • {formatY(active.y)} ({active.x}% prob)
        </TooltipBox>
      )}
      <svg viewBox={`0 0 ${width} ${height}`}>
        {yTicks.map((t) => {
          const y = pad.top + plotH * (1 - t);
          return (
            <g key={`y-${t}`}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#e8e8e8"
                strokeDasharray={t === 0 ? undefined : "3 3"}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#777777"
              >
                {formatY(Math.round(maxY * t))}
              </text>
            </g>
          );
        })}

        {xTicks.map((t) => {
          const x = pad.left + (t / 100) * plotW;
          return (
            <g key={`x-${t}`}>
              <line
                x1={x}
                y1={pad.top}
                x2={x}
                y2={pad.top + plotH}
                stroke="#f0f0f0"
                strokeDasharray="3 3"
              />
              <text
                x={x}
                y={pad.top + plotH + 15}
                textAnchor="middle"
                fontSize="10"
                fill="#777777"
              >
                {t}%
              </text>
            </g>
          );
        })}

        <text
          x={pad.left + plotW / 2}
          y={height - 4}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#777777"
        >
          {xLabel}
        </text>

        {points.map((pt, idx) => {
          const cx = pad.left + (Math.min(100, Math.max(0, pt.x)) / 100) * plotW;
          const cy = pad.top + plotH - (Number(pt.y || 0) / maxY) * plotH;
          const r = 9 + Math.sqrt(Number(pt.size || 0) / maxR) * 18;
          const isHovered = hoveredIdx === idx;

          return (
            <g
              key={pt.id || pt.label}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={pt.color || "#0d71ec"}
                fillOpacity={hoveredIdx === null || isHovered ? 0.62 : 0.25}
                stroke={pt.color || "#0d71ec"}
                strokeWidth={isHovered ? 2.5 : 1.5}
              />
              <text
                x={cx}
                y={cy + 3}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#1a1a1a"
                pointerEvents="none"
              >
                {pt.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartShell>
  );
};

export const HorizontalBarChart = ({
  data = [],
  formatValue = (v) => String(v),
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = Math.max(...data.map((d) => Number(d.value || 0)), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
      {data.map((d, idx) => {
        const val = Number(d.value || 0);
        const pct = Math.min(100, Math.round((val / maxVal) * 100));
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={d.label}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 5,
              padding: "4px 6px",
              borderRadius: 6,
              background: isHovered ? "#f4f8ff" : "transparent",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                fontWeight: 500,
                color: "#292D32",
              }}
            >
              <span>{d.label}</span>
              <span style={{ fontWeight: 600, color: d.color || "#0d71ec" }}>
                {formatValue(val)}
                {d.extra ? ` • ${d.extra}` : ""}
              </span>
            </div>
            <div
              style={{
                height: 9,
                width: "100%",
                borderRadius: 99,
                background: "#eef2f6",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${Math.max(4, pct)}%`,
                  borderRadius: 99,
                  background: d.color || "#0d71ec",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const GroupedBarChart = ({
  data = [],
  primaryLabel = "Primary",
  secondaryLabel = "Secondary",
  primaryColor = "#0d71ec",
  secondaryColor = "#109932",
  formatValue = (v) => String(v),
  height = 230,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 480;
  const pad = { top: 24, right: 16, bottom: 38, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(
    ...data.flatMap((d) => [Number(d.primary || 0), Number(d.secondary || 0)]),
    1,
  );
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const slotW = plotW / Math.max(data.length, 1);
  const barW = Math.min(20, slotW * 0.28);
  const active = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <ChartShell>
      {active && (
        <TooltipBox>
          {active.label}: {primaryLabel} {formatValue(active.primary)} •{" "}
          {secondaryLabel} {formatValue(active.secondary)}
        </TooltipBox>
      )}
      <svg viewBox={`0 0 ${width} ${height}`}>
        {ticks.map((t) => {
          const y = pad.top + plotH * (1 - t);
          return (
            <g key={t}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#e8e8e8"
                strokeDasharray={t === 0 ? undefined : "3 3"}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#777777"
              >
                {formatValue(Math.round(maxVal * t))}
              </text>
            </g>
          );
        })}

        {data.map((d, idx) => {
          const v1 = Number(d.primary || 0);
          const v2 = Number(d.secondary || 0);
          const h1 = Math.max(3, (v1 / maxVal) * plotH);
          const h2 = Math.max(3, (v2 / maxVal) * plotH);
          const cx = pad.left + idx * slotW + slotW / 2;
          const isHovered = hoveredIdx === idx;
          const label =
            d.shortLabel ||
            (d.label.length > 10 ? `${d.label.slice(0, 9)}…` : d.label);

          return (
            <g
              key={d.label}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <rect
                x={cx - barW - 2}
                y={pad.top + plotH - h1}
                width={barW}
                height={h1}
                rx="4"
                fill={primaryColor}
                opacity={hoveredIdx === null || isHovered ? 1 : 0.45}
              />
              <rect
                x={cx + 2}
                y={pad.top + plotH - h2}
                width={barW}
                height={h2}
                rx="4"
                fill={secondaryColor}
                opacity={hoveredIdx === null || isHovered ? 1 : 0.45}
              />
              <text
                x={cx}
                y={height - 14}
                textAnchor="middle"
                fontSize="10.5"
                fill="#555555"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartShell>
  );
};

export const FunnelChart = ({ stages = [], formatValue = (v) => String(v) }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const topVal = Math.max(
    ...stages.map((s) => Number(s.value || 0)),
    1,
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {stages.map((stage, idx) => {
        const val = Number(stage.value || 0);
        const widthPct = Math.max(26, Math.round((val / topVal) * 100));
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={stage.label}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: `${widthPct}%`,
                minWidth: 150,
                padding: "9px 14px",
                borderRadius: 8,
                background: stage.color || "#0d71ec",
                color: "#ffffff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 12,
                fontWeight: 600,
                opacity: hoveredIdx === null || isHovered ? 1 : 0.72,
                transition: "all 0.2s ease",
              }}
            >
              <span>{stage.label}</span>
              <span>
                {formatValue(val)}
                {stage.count !== undefined ? ` (${stage.count})` : ""}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const RadialGaugeCluster = ({ gauges = [] }) => {
  const r = 32;
  const circ = 2 * Math.PI * r;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(115px, 1fr))",
        gap: 12,
      }}
    >
      {gauges.map((g) => {
        const pct = Math.min(100, Math.max(0, Number(g.percent || 0)));
        const offset = circ * (1 - pct / 100);
        return (
          <div
            key={g.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              padding: "10px 8px",
              borderRadius: 8,
              background: "#f8fafc",
              border: "1px solid #edf2f7",
              gap: 6,
            }}
          >
            <div style={{ position: "relative", width: 80, height: 80 }}>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={r}
                  fill="none"
                  stroke="#e6ebf2"
                  strokeWidth="7"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={r}
                  fill="none"
                  stroke={g.color || "#0d71ec"}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  transform="rotate(-90 40 40)"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#1e293b",
                }}
              >
                {pct}%
              </div>
            </div>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: "#334155" }}>
              {g.label}
            </span>
            {g.sub && (
              <span style={{ fontSize: 10.5, color: "#64748b" }}>{g.sub}</span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const MultiLineChart = ({
  labels = [],
  series = [],
  formatValue = (v) => String(v),
  height = 230,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 480;
  const pad = { top: 24, right: 20, bottom: 34, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allVals = series.flatMap((s) => s.values || []);
  const maxVal = Math.max(...allVals.map((v) => Number(v || 0)), 1);
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;

  const getX = (i) => pad.left + (labels.length > 1 ? i * stepX : plotW / 2);
  const getY = (val) => pad.top + plotH - (Number(val || 0) / maxVal) * plotH;

  return (
    <ChartShell>
      {hoveredIdx !== null && (
        <TooltipBox>
          {labels[hoveredIdx]}:{" "}
          {series
            .map((s) => `${s.name} ${formatValue(s.values[hoveredIdx] || 0)}`)
            .join(" • ")}
        </TooltipBox>
      )}
      <svg viewBox={`0 0 ${width} ${height}`}>
        {ticks.map((t) => {
          const y = pad.top + plotH * (1 - t);
          return (
            <g key={t}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#e8e8e8"
                strokeDasharray={t === 0 ? undefined : "3 3"}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#777777"
              >
                {formatValue(Math.round(maxVal * t))}
              </text>
            </g>
          );
        })}

        {series.map((s) => {
          const path = (s.values || [])
            .map(
              (v, i) =>
                `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(v).toFixed(1)}`,
            )
            .join(" ");
          return (
            <g key={s.name}>
              <path
                d={path}
                fill="none"
                stroke={s.color || "#0d71ec"}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {(s.values || []).map((v, i) => (
                <circle
                  key={`${s.name}-${labels[i] || i}`}
                  cx={getX(i)}
                  cy={getY(v)}
                  r={hoveredIdx === i ? 5 : 3.5}
                  fill={s.color || "#0d71ec"}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              ))}
            </g>
          );
        })}

        {labels.map((lbl, idx) => (
          <g
            key={lbl}
            style={{ cursor: "pointer" }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <rect
              x={getX(idx) - 18}
              y={pad.top}
              width="36"
              height={plotH}
              fill="transparent"
            />
            <text
              x={getX(idx)}
              y={height - 10}
              textAnchor="middle"
              fontSize="10.5"
              fill="#555555"
            >
              {lbl}
            </text>
          </g>
        ))}
      </svg>
    </ChartShell>
  );
};
