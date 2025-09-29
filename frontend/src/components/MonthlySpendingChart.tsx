"use client";

import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const labels = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"];

const data = {
  labels,
  datasets: [
    {
      label: "Spending ($)",
      data: [450, 600, 550, 700, 650, 800],
      borderColor: "rgb(79, 70, 229)", // Indigo-600
      backgroundColor: "rgba(79, 70, 229, 0.3)", // translucent fill
      tension: 0.3,
      fill: true,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top" as const,
      labels: {
        color: "#6b7280", // Tailwind gray-500
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#6b7280",
      },
      grid: {
        color: "rgba(156, 163, 175, 0.2)",
      },
    },
    y: {
      ticks: {
        color: "#6b7280",
      },
      grid: {
        color: "rgba(156, 163, 175, 0.2)",
      },
    },
  },
};

export const MonthlySpendingChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="bg-white dark:bg-card rounded-2xl shadow-lg p-6 h-[400px]"
    >
      <h3 className="text-lg font-semibold mb-4 text-center">
        Last 6 Months Spending Pattern
      </h3>
      <div className="h-[320px]">
        <Line options={options} data={data} />
      </div>
    </motion.div>
  );
};
