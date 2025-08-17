import { useEffect, useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

export default function DashboardPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/manager/analytics')
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading analytics...</p>;

  // Prepare chart data
  const days = data.avgHoursPerDay.map(d => d.day);
  const avgHours = data.avgHoursPerDay.map(d => d.avg);
  const counts = data.avgHoursPerDay.map(d => d.count);

  const users = Object.keys(data.totalHoursByUser);
  const userHours = Object.values(data.totalHoursByUser);

  return (
    <div style={{ padding: 20 }}>
      <h1>📊 Manager Dashboard</h1>

      <h2>Avg Hours per Day</h2>
      <Line data={{
        labels: days,
        datasets: [{ label: 'Avg Hours', data: avgHours, borderColor: 'blue' }]
      }} />

      <h2>Number of People Clocking In</h2>
      <Bar data={{
        labels: days,
        datasets: [{ label: 'People', data: counts, backgroundColor: 'green' }]
      }} />

      <h2>Total Hours by Staff (7 days)</h2>
      <Bar data={{
        labels: users,
        datasets: [{ label: 'Hours', data: userHours, backgroundColor: 'orange' }]
      }} />
    </div>
  );
}
