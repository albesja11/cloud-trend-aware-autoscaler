import {
  CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { formatMinute, formatNumber, formatTime } from '../format';
import type { Decision } from '../types';

const MINUTE = 60_000;

/** Whole-minute ticks, at most 7 of them for the 25 minutes the API keeps by default. */
function minuteTicks(start: number, end: number): number[] {
  const minutes = (end - start) / MINUTE;
  const step = ([1, 2, 5, 10, 30].find((s) => minutes / s <= 6) ?? 60) * MINUTE;
  const ticks: number[] = [];
  for (let t = Math.ceil(start / step) * step; t <= end; t += step) ticks.push(t);
  return ticks;
}

export function HistoryCharts({ decisions }: { decisions: Decision[] }) {
  if (decisions.length === 0) {
    return (
      <div className="placeholder">
        Charts appear after the first forecast, about two checks after the autoscaler starts.
      </div>
    );
  }

  // Oldest first. predicted[0] is the forecast for the same period as requestRate.
  const data = decisions
    .map((d) => ({
      time: Date.parse(d.time),
      actual: d.requestRate,
      predicted: d.predicted[0] ?? null,
      pods: d.to,
    }))
    .reverse();

  // One point makes no line, so show it as a dot.
  const line = { strokeWidth: 2, dot: data.length === 1, isAnimationActive: false };
  const chart = { data, syncId: 'history', margin: { top: 8, right: 16, bottom: 0, left: 0 } };
  const grid = <CartesianGrid vertical={false} stroke="var(--grid)" />;
  const xAxis = (
    <XAxis
      dataKey="time" type="number" domain={['dataMin', 'dataMax']}
      ticks={minuteTicks(data[0].time, data[data.length - 1].time)}
      tickFormatter={formatMinute} stroke="var(--axis)" tick={{ fill: 'var(--muted)' }}
    />
  );
  const yAxis = (
    <YAxis
      allowDecimals={false} domain={[0, 'auto']} width={44}
      axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)' }}
    />
  );
  const tooltip = (
    <Tooltip
      labelFormatter={(time) => formatTime(Number(time))}
      formatter={(value) => formatNumber(Number(value))}
      isAnimationActive={false}
      cursor={{ stroke: 'var(--axis)' }}
      contentStyle={{ background: 'var(--surface)', borderColor: 'var(--border)', borderRadius: 6 }}
      itemStyle={{ color: 'var(--text)' }}
    />
  );

  return (
    <>
      <section className="panel">
        <h2>Traffic vs prediction <small>requests / sec</small></h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart {...chart}>
            {grid}
            {xAxis}
            {yAxis}
            {tooltip}
            <Legend
              verticalAlign="top" align="right" iconType="plainline"
              formatter={(name) => <span className="legend-label">{name}</span>}
            />
            <Line {...line} dataKey="actual" name="Actual" stroke="var(--actual)" />
            <Line {...line} dataKey="predicted" name="Predicted" stroke="var(--predicted)" />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <section className="panel">
        <h2>Pods <small>replica count set by the autoscaler</small></h2>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart {...chart}>
            {grid}
            {xAxis}
            {yAxis}
            {tooltip}
            <Line {...line} type="stepAfter" dataKey="pods" name="Pods" stroke="var(--pods)" />
          </LineChart>
        </ResponsiveContainer>
      </section>
    </>
  );
}
