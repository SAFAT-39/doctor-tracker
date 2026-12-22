"use client";

import { Bar, BarChart, CartesianGrid, LabelList, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Count } from "./api";

// The bar charts have one series each, so one colour is enough and they need no legend.
const BAR_COLOR = "var(--primary)";
const tick = { fill: "var(--muted-foreground)", fontSize: 12 };
const tooltip = {
  cursor: { fill: "var(--muted)" },
  contentStyle: { borderRadius: 8, borderColor: "var(--border)", fontSize: 12 },
  itemStyle: { color: "var(--foreground)" },
};

// "2026-03" becomes "Mar", or "Mar 2026" with the year.
function formatMonth(value: string, withYear = false) {
  // en-US gives "Sep"; en-GB gives the wider "Sept".
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: withYear ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(new Date(`${value}-01`));
}

export function MonthlyChart({ data, name }: { data: Count[]; name: string }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        {/* interval={0} shows every month; the smaller text makes them fit on phones. */}
        <XAxis dataKey="label" interval={0} tickFormatter={(value) => formatMonth(value)} tick={{ ...tick, fontSize: 11 }} tickLine={false} />
        <YAxis allowDecimals={false} width={32} tick={tick} tickLine={false} axisLine={false} />
        <Tooltip {...tooltip} labelFormatter={(value) => formatMonth(String(value), true)} />
        <Bar dataKey="count" name={name} fill={BAR_COLOR} radius={[4, 4, 0, 0]} maxBarSize={24} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Horizontal bars keep long names readable. The height grows with the number of rows.
export function RankedChart({ data, name }: { data: Count[]; name: string }) {
  return (
    <ResponsiveContainer width="100%" height={data.length * 36 + 8}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 32, bottom: 4, left: 0 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="label" width={130} interval={0} tick={tick} tickLine={false} />
        <Tooltip {...tooltip} />
        <Bar dataKey="count" name={name} fill={BAR_COLOR} radius={[0, 4, 4, 0]} barSize={18}>
          <LabelList dataKey="count" position="right" fill="var(--foreground)" fontSize={12} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// For a few parts of one total. The legend names every slice, so colour is not the only clue.
export function DonutChart({ data, unit }: { data: (Count & { color: string })[]; unit: string }) {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const slices = data.filter((item) => item.count > 0).map((item) => ({ ...item, fill: item.color }));

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative size-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {/* The white stroke leaves a gap between slices. */}
            <Pie data={slices} dataKey="count" nameKey="label" innerRadius="68%" outerRadius="100%" startAngle={90} endAngle={-270} stroke="var(--card)" strokeWidth={2} />
            <Tooltip {...tooltip} wrapperStyle={{ zIndex: 10 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold">{total.toLocaleString("en")}</span>
          <span className="text-xs text-muted-foreground">{unit}</span>
        </div>
      </div>

      <ul className="w-full space-y-2">
        {data.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-muted-foreground">{item.label}</span>
            <span className="ml-auto font-medium tabular-nums">{item.count.toLocaleString("en")}</span>
            <span className="w-10 text-right text-muted-foreground tabular-nums">
              {Math.round((item.count / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
