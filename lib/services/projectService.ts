import { supabase } from '@/lib/supabase';
import type { Project, Expense, Income } from '@/lib/types';

export const projectService = {
  async getProjects(userId: string): Promise<Project[]> {
    try {
      console.log(`🔍 Запрашиваем проекты для пользователя: ${userId}`);
      
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', userId)
        .order('created_date', { ascending: false });

      if (error) {
        console.error('❌ Ошибка Supabase:', error);
        throw new Error(`Supabase Error: ${error.message} (код: ${error.code})`);
      }
      
      console.log(`✅ Получено ${data?.length || 0} проектов`);
      return data || [];
    } catch (error) {
      console.error('❌ Ошибка при загрузке проектов:', error);
      throw error;
    }
  },

  async getProject(id: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async createProject(project: Omit<Project, 'id'>): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteProject(id: string): Promise<void> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async getProjectExpenses(projectId: string): Promise<Expense[]> {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('project_id', projectId);

    if (error) throw error;
    return data || [];
  },

  async addExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    const { data, error } = await supabase
      .from('expenses')
      .insert([expense])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteExpense(id: string): Promise<void> {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async getProjectIncome(projectId: string): Promise<Income[]> {
    const { data, error } = await supabase
      .from('income')
      .select('*')
      .eq('project_id', projectId);

    if (error) throw error;
    return data || [];
  },

  async addIncome(income: Omit<Income, 'id'>): Promise<Income> {
    const { data, error } = await supabase
      .from('income')
      .insert([income])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteIncome(id: string): Promise<void> {
    const { error } = await supabase
      .from('income')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
