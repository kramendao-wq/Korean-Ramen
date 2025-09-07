
import React, { useState } from 'react';
import type { Category } from '../types';

interface CategoryManagerProps {
  categories: Category[];
  onAddCategory: (name: string) => void;
}

const CategoryManager: React.FC<CategoryManagerProps> = ({ categories, onAddCategory }) => {
  const [newCategoryName, setNewCategoryName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim() === '') {
      alert('Category name cannot be empty.');
      return;
    }
    if(categories.some(c => c.name.toLowerCase() === newCategoryName.trim().toLowerCase())) {
        alert('Category already exists.');
        return;
    }
    onAddCategory(newCategoryName.trim());
    setNewCategoryName('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Add New Category</h3>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="e.g. Ingredients"
            className="flex-grow block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 dark:text-white"
            required
          />
          <button
            type="submit"
            className="py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add
          </button>
        </form>
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Existing Categories</h3>
        {categories.length > 0 ? (
          <ul className="divide-y divide-slate-200 dark:divide-slate-700">
            {categories.map(cat => (
              <li key={cat.id} className="py-3 text-slate-700 dark:text-slate-300">{cat.name}</li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-slate-500 dark:text-slate-400 py-6">No categories added yet.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryManager;
