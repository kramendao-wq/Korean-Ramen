
import React from 'react';
import type { Transaction, Category } from '../types';
import { TransactionType } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  categories: Category[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, categories, onDelete }) => {
  const getCategoryName = (categoryId?: string) => {
    return categories.find(c => c.id === categoryId)?.name || 'N/A';
  };

  if (transactions.length === 0) {
    return <p className="text-center text-slate-500 dark:text-slate-400 py-10">No transactions yet.</p>;
  }

  return (
    <div className="space-y-3">
      {transactions.map(t => (
        <div key={t.id} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md flex items-center justify-between">
          <div>
            <p className="font-bold text-slate-900 dark:text-white">{t.description}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {new Date(t.date).toLocaleDateString()}
              {t.type === TransactionType.Expense && ` - ${getCategoryName(t.categoryId)}`}
            </p>
          </div>
          <div className="text-right">
            <p className={`font-bold ${t.type === TransactionType.Sale ? 'text-green-500' : 'text-red-500'}`}>
              {t.type === TransactionType.Sale ? '+' : '-'} ${t.amount.toFixed(2)}
            </p>
            <button
              onClick={() => onDelete(t.id)}
              className="text-xs text-red-500 hover:text-red-700 mt-1"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
