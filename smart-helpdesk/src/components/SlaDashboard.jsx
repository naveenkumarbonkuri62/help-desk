import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF3333'];

export default function SlaDashboard() {
  const [slaData, setSlaData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/sla/summary")  // Adjust URL to your backend SLA summary endpoint
      .then(res => res.json())
      .then(data => {
        setSlaData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Failed to load SLA data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading SLA data...</p>;
  if (!slaData || slaData.length === 0) return <p>No SLA data available.</p>;

  return (
    <div>
      <h2>SLA Compliance Overview</h2>
      <PieChart width={400} height={350}>
        <Pie
          data={slaData}
          dataKey="count"
          nameKey="status"
          cx="50%"
          cy="50%"
          outerRadius={120}
          fill="#8884d8"
          label
        >
          {slaData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
