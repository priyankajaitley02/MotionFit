import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function MovementChart({
  title,
  description,
  data = [],
  xKey = 'time',
  valueKey = 'value',
  unit = '',
  series = [{ key: valueKey, color: '#147d82' }]
}) {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <section className="panel movement-chart">
      <div className="panel-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        {unit && <span className="chart-unit">{unit}</span>}
      </div>
      <div className="movement-chart-body">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 12, right: 12, bottom: 4, left: -18 }}>
              <CartesianGrid stroke="#e9eff1" strokeDasharray="4 4" />
              <XAxis dataKey={xKey} tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              {series.map((item) => <Line key={item.key} type="monotone" dataKey={item.key} name={item.name || item.key} stroke={item.color} strokeWidth={2} dot={false} />)}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="chart-empty">
            <div className="chart-empty-grid" aria-hidden="true"><span /><span /><span /><span /></div>
            <p>No movement data available yet</p>
            <small>Live measurements will appear here when a data source is connected.</small>
          </div>
        )}
      </div>
    </section>
  );
}
