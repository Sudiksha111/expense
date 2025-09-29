// src/App.js
import React from 'react';
import SummaryCards from './components/SummaryCards';
import MonthlySpendingChart from './components/MonthlySpendingChart';
import CategoryPieChart from './components/CategoryPieChart';
import RecentExpensesList from './components/RecentExpensesList';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Finance Dashboard</h1>
          <p className="text-gray-500">Welcome back, here's your spending overview!</p>
        </header>

        <main>
          <SummaryCards />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
            <div className="lg:col-span-3">
              <MonthlySpendingChart />
            </div>
            <div className="lg:col-span-2">
              <CategoryPieChart />
            </div>
          </div>

          <div className="mt-8">
            <RecentExpensesList />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;