// src/components/MonthlySpendingChart.js
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { month: 'Apr', spending: 110 },
  { month: 'May', spending: 90 },
  { month: 'Jun', spending: 150 },
  { month: 'Jul', spending: 130 },
  { month: 'Aug', spending: 180 },
  { month: 'Sep', spending: 145 },
];

const MonthlySpendingChart = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-semibold mb-1">Monthly Spending</h3>
      <p className="text-sm text-gray-500 mb-4">Last 6 months spending pattern</p>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip cursor={{fill: 'rgba(200, 200, 200, 0.2)'}} />
            <Bar dataKey="spending" fill="#8884d8" barSize={40} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlySpendingChart;