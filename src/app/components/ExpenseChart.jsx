"use client";
import { PolarArea } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function ExpenseChart() {
  // Chart data
  const data = {
    labels: ["Rent", "Groceries", "Transport", "Entertainment", "Utilities", "Others"],
    datasets: [
      {
        label: "Expenses (INR)",
        data: [15000, 8000, 3000, 4000, 2000, 1000],
        backgroundColor: [
          "rgba(239, 68, 68, 0.6)", // red
          "rgba(59, 130, 246, 0.6)", // blue
          "rgba(34, 197, 94, 0.6)", // green
          "rgba(250, 204, 21, 0.6)", // yellow
          "rgba(139, 92, 246, 0.6)", // purple
          "rgba(253, 164, 175, 0.6)", // pink
        ],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            let value = context.raw;
            return `₹${value.toLocaleString("en-IN")}`;
          },
        },
      },
    },
    scales: {
      r: {
        ticks: {
          callback: (value) => `₹${value.toLocaleString("en-IN")}`,
        },
      },
    },
  };

  return (
    <div className="p-6 ">
      <h1 className="text-2xl font-bold mb-4">Expense Chart</h1>
      <PolarArea data={data} options={options} />
    </div>
  );
}
