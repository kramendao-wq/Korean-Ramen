
import React, { useState, useEffect } from 'react';
import type { Transaction, Category } from './types';
import { TransactionType, View } from './types';
import Dashboard from './components/Dashboard';
import AddTransactionForm from './components/AddTransactionForm';
import TransactionList from './components/TransactionList';
import CategoryManager from './components/CategoryManager';
import ConfirmationModal from './components/ConfirmationModal';

const initialCategories: Category[] = [
  { id: '1', name: 'Ingredients' },
  { id: '2', name: 'Rent' },
  { id: '3', name: 'Utilities' },
  { id: '4', name: 'Marketing' },
];

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.Dashboard);
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem('transactions');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to parse transactions from localStorage", error);
      return [];
    }
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem('categories');
      return saved ? JSON.parse(saved) : initialCategories;
    } catch (error) {
      console.error("Failed to parse categories from localStorage", error);
      return initialCategories;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  const handleAddTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };
  
  const handleAddCategory = (name: string) => {
    const newCategory: Category = {
      id: crypto.randomUUID(),
      name,
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const handleDeleteRequest = (id: string) => {
    setTransactionToDelete(id);
    setIsModalOpen(true);
  };
  
  const handleConfirmDelete = () => {
    if (transactionToDelete) {
      setTransactions(prev => prev.filter(t => t.id !== transactionToDelete));
    }
    setIsModalOpen(false);
    setTransactionToDelete(null);
  };

  const handleCancelDelete = () => {
    setIsModalOpen(false);
    setTransactionToDelete(null);
  };

  const renderView = () => {
    switch (view) {
      case View.Dashboard:
        return <Dashboard transactions={transactions} categories={categories} />;
      case View.Transactions:
        return (
          <div className="p-4 space-y-6">
            <AddTransactionForm onAddTransaction={handleAddTransaction} categories={categories} />
            <TransactionList transactions={transactions} categories={categories} onDelete={handleDeleteRequest} />
          </div>
        );
      case View.Categories:
        return (
          <div className="p-4">
             <CategoryManager categories={categories} onAddCategory={handleAddCategory} />
          </div>
        );
      default:
        return <Dashboard transactions={transactions} categories={categories} />;
    }
  };

  const NavItem: React.FC<{
    currentView: View;
    targetView: View;
    onClick: (view: View) => void;
    icon: JSX.Element;
    label: string;
  }> = ({ currentView, targetView, onClick, icon, label }) => {
    const isActive = currentView === targetView;
    return (
      <button onClick={() => onClick(targetView)} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? 'text-indigo-500' : 'text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400'}`}>
        {icon}
        <span className="text-xs">{label}</span>
      </button>
    )
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Food Stall Tracker</h1>
        </div>
      </header>

      <main className="flex-grow mb-16">
        <div className="max-w-4xl mx-auto">
          {renderView()}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 shadow-t-md z-10">
        <div className="max-w-4xl mx-auto flex justify-around">
          <NavItem 
            currentView={view} 
            targetView={View.Dashboard} 
            onClick={setView} 
            label="Dashboard" 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>} 
          />
          <NavItem 
            currentView={view} 
            targetView={View.Transactions} 
            onClick={setView} 
            label="Transactions" 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>} 
          />
           <NavItem 
            currentView={view} 
            targetView={View.Categories} 
            onClick={setView} 
            label="Categories" 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
          />
        </div>
      </nav>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to delete this transaction? This action cannot be undone."
      />
    </div>
  );
};

export default App;
