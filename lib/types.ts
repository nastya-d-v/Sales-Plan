export type ProjectStatus = 'lead' | 'negotiation' | 'contract' | 'completed' | 'cancelled';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface Category {
  id: string;
  userId: string;
  name: string;
  color?: string;
  createdAt: Date;
}

export interface Tag {
  id: string;
  userId: string;
  name: string;
  createdAt: Date;
}

export interface Expense {
  id: string;
  projectId: string;
  amount: number;
  categoryId: string;
  date: Date;
  notes?: string;
}

export interface Income {
  id: string;
  projectId: string;
  amount: number;
  categoryId?: string;
  date: Date;
  notes?: string;
}

export interface Customer {
  id: string;
  userId: string;
  name: string;
  email?: string;
  phone?: string;
  createdAt: Date;
}

export interface Project {
  id: string;
  userId: string;
  contractName: string;
  customerName: string;
  customerId?: string;
  amount: number;
  probability: number;
  contractorCosts: number;
  notes?: string;
  status: ProjectStatus;
  isActive: boolean;
  createdDate: Date;
  expenses: Expense[];
  income: Income[];
  tags: Tag[];
}

export interface DashboardMetrics {
  totalProjects: number;
  activeProjects: number;
  totalRevenue: number;
  totalExpenses: number;
  totalProfit: number;
  avgProbability: number;
  projectsByStatus: Record<ProjectStatus, number>;
}
