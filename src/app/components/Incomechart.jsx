"use client";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function IncomeChart() {
  // Chart data
  const data = {
    labels: ["Salary", "Freelance", "Investments", "Rent", "Business", "Others"],
    datasets: [
      {
        label: "Income (INR)",
        data: [40000, 15000, 10000, 8000, 12000, 5000],
        backgroundColor: "rgba(34, 197, 94, 0.2)", // green with opacity
        borderColor: "rgba(34, 197, 94, 1)", // green border
        borderWidth: 2,
        pointBackgroundColor: "rgba(34, 197, 94, 1)",
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    scales: {
      r: {
        angleLines: { display: true },
        suggestedMin: 0,
        suggestedMax: 50000,
        ticks: {
          callback: (value) => `₹${value.toLocaleString("en-IN")}`,
        },
      },
    },
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: (context) => `₹${context.raw.toLocaleString("en-IN")}`,
        },
      },
    },
  };

  return (
    <div className="p-6 ">
      <h1 className="text-2xl font-bold mb-4">Income Chart</h1>
      <Radar data={data} options={options} />
    </div>
  );
}
