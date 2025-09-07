
export enum TransactionType {
  Sale = 'Sale',
  Expense = 'Expense',
}

export interface Category {
  id: string;
  name: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: number;
  date: string;
  categoryId?: string;
}

export enum View {
  Dashboard = 'Dashboard',
  Transactions = 'Transactions',
  Categories = 'Categories',
}
