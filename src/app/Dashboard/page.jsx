"use client";
import SavingChart from "../components/SavingChart";
import IncomeChart from "../components/Incomechart";
import ExpenseChart from "../components/ExpenseChart";

export default function Dashboard() {
  const cards = [
    { title: "Income", value: 75, amount: 5000, color: "text-green-500" },
    { title: "Expense", value: 45, amount: 2000, color: "text-red-500" },
    { title: "Saving", value: 60, amount: 1500, color: "text-blue-500" },
    { title: "Investment Plan", value: 30, amount: 1200, color: "text-yellow-500" },
    { title: "Reports", value: 90, amount: 900, color: "text-purple-500" },
    { title: "Goals", value: 50, amount: 2500, color: "text-orange-500" },
  ];

  // Format to INR currency
  const formatINR = (amount) =>
    amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  return (
    <div className="p-6">
      <h1 className="text-lg font-bold mb-3">Dashboard</h1>

      {/* First Row - 6 Cards */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center justify-center text-center h-[8.5rem] hover:shadow-lg transition"
          >
            {/* Title */}
            <h5 className="text-sm font-semibold text-gray-700 mb-1">
              {card.title}
            </h5>

            {/* Radial Progress */}
            <div
              className={`radial-progress ${card.color}`}
              style={{
                "--value": card.value,
                "--size": "3.5rem",
                "--thickness": "6px",
              }}
            >
              {card.value}%
            </div>

            {/* Amount in INR */}
            <p className="text-base font-bold mt-2">{formatINR(card.amount)}</p>
          </div>
        ))}
      </div>

      {/* Second Row - 3 Charts */}
      <div className="grid grid-cols-3 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <SavingChart />
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <IncomeChart />
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <ExpenseChart />
        </div>
      </div>
    </div>
  );
}
