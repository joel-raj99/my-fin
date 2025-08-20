"use client";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function SavingChart() {
  // Chart data
  const data = {
    labels: ["Savings", "Investments", "Emergency Fund", "Expenses"],
    datasets: [
      {
        label: "Amount (INR)",
        data: [4000, 3000, 2000, 1000],
        backgroundColor: [
          "#22c55e", // green
          "#3b82f6", // blue
          "#f59e0b", // yellow
          "#ef4444", // red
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
  };

  return (
    <div className="p-6 ">
      <h1 className="text-2xl font-bold mb-4">Saving Chart</h1>
      <Pie data={data} options={options} className="flex" />
    </div>
  );
}
