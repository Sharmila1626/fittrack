import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProgressChart = ({ data }) => {
  // Format data for the chart: grouping steps by date
  const chartData = data
    .filter(a => a.type === 'Steps')
    .slice(0, 7)
    .reverse();

  return (
    <div style={{ width: '100%', height: 300, marginTop: '20px' }}>
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #38bdf8' }}
            itemStyle={{ color: '#38bdf8' }}
          />
          <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ fill: '#38bdf8' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;