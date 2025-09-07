
import React, { useMemo } from 'react';
import type { Transaction, Category } from '../types';
import { TransactionType } from '../types';

// Augment the global Window interface for Recharts
declare global {
  interface Window {
    Recharts: any;
  }
}

interface DashboardProps {
  transactions: Transaction[];
  categories: Category[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

const StatCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
  <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
    <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
    <p className={`text-2xl font-bold ${color}`}>{value}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ transactions, categories }) => {
  // Get Recharts from window object. It might not be loaded when the component first renders.
  const Recharts = window.Recharts;

  const { totalSales, totalExpenses, profit } = useMemo(() => {
    const sales = transactions
      .filter(t => t.type === TransactionType.Sale)
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter(t => t.type === TransactionType.Expense)
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalSales: sales,
      totalExpenses: expenses,
      profit: sales - expenses,
    };
  }, [transactions]);

  const expenseByCategory = useMemo(() => {
    const expenseData = transactions
      .filter(t => t.type === TransactionType.Expense)
      .reduce((acc, transaction) => {
        const categoryName = categories.find(c => c.id === transaction.categoryId)?.name || 'Uncategorized';
        acc[categoryName] = (acc[categoryName] || 0) + transaction.amount;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(expenseData).map(([name, value]) => ({ name, value }));
  }, [transactions, categories]);

  const renderChartContent = () => {
    // If Recharts hasn't loaded yet, show a loading message.
    if (!Recharts) {
      return <p className="text-center text-slate-500 dark:text-slate-400 py-10">Chart library is loading...</p>;
    }
    
    // Once loaded, we can safely destructure its components.
    const { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } = Recharts;

    if (expenseByCategory.length === 0) {
      return <p className="text-center text-slate-500 dark:text-slate-400 py-10">No expense data to display.</p>;
    }

    return (
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={expenseByCategory}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {expenseByCategory.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <div className="p-4 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Sales" value={`$${totalSales.toFixed(2)}`} color="text-green-500" />
        <StatCard title="Total Expenses" value={`$${totalExpenses.toFixed(2)}`} color="text-red-500" />
        <StatCard title="Profit" value={`$${profit.toFixed(2)}`} color={profit >= 0 ? 'text-blue-500' : 'text-red-500'} />
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Expense Breakdown</h3>
        {renderChartContent()}
      </div>
    </div>
  );
};

export default Dashboard;
