// src/components/SummaryCards.js
import React from 'react';
import 'tailwindcss/tailwind.css';

const cardData = [
  { title: 'Total Expenses', value: '$288.98', color: 'bg-yellow-400' },
  { title: 'This Month', value: '$202.29', color: 'bg-green-400' },
  { title: 'Average/Day', value: '$9.63', color: 'bg-blue-400' },
];

const SummaryCard = ({ title, value, color }) => (
  <div className={`p-4 rounded-lg shadow-md flex-1 ${color} text-gray-800`}>
    <h3 className="text-sm font-medium text-gray-700">{title}</h3>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

const SummaryCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cardData.map((card, index) => (
        <SummaryCard key={index} {...card} />
      ))}
    </div>
  );
};

export default SummaryCards;