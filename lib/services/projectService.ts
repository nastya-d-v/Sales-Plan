import { supabase } from '@/lib/supabase';
import type { Project, Expense, Income } from '@/lib/types';

export const projectService = {
  async getProjects(userId: string): Promise<Project[]> {
    try {
      console.log(`🔍 Запрашиваем проекты для пользователя: ${userId}`);
      
      // Проверим, что userId не пустой
      if (!userId) {
        throw new Error('userId пустой! Пользователь не авторизован.');
      }
      
      console.log(`📊 Выполняем запрос: SELECT * FROM projects WHERE user_id = '${userId}'`);
      
      const { data, error, status } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', userId)
        .order('created_date', { ascending: false });

      console.log(`📋 Статус ответа: ${status}`);
      
      if (error) {
        console.error('❌ Ошибка Supabase:');
        console.error('  Код:', error.code);
        console.error('  Сообщение:', error.message);
        console.error('  Детали:', error);
        
        // Проверим специфические ошибки
        if (error.code === 'PGRST116') {
          throw new Error('❌ Таблица projects не найдена! Нужно создать таблицы (см. SETUP.md)');
        }
        if (error.message?.includes('Forbidden')) {
          throw new Error('❌ Доступ запрещен! Проблема с RLS политиками. Проверьте TROUBLESHOOTING.md');
        }
        
        throw new Error(`Supabase Error: ${error.message} (код: ${error.code})`);
      }
      
      console.log(`✅ Получено проектов: ${data?.length || 0}`);
      
      // Логируем первый проект для отладки
      if (data && data.length > 0) {
        console.log('📄 Первый проект:', data[0]);
      } else {
        console.log('⚠️  Проектов не найдено (это может быть нормально, если пользователь их не создавал)');
      }
      
      return data || [];
    } catch (error) {
      console.error('❌ Ошибка при загрузке проектов:', error);
      throw error;
    }
  },

  async getProject(id: string): Promise<Project | null> {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Ошибка при загрузке проекта:', error);
      throw error;
    }
  },

  async createProject(project: Omit<Project, 'id'>): Promise<Project> {
    try {
      console.log('📝 Создаем новый проект:', project);
      
      const { data, error } = await supabase
        .from('projects')
        .insert([project])
        .select()
        .single();

      if (error) {
        console.error('❌ Ошибка создания проекта:', error);
        throw error;
      }
      
      console.log('✅ Проект создан:', data);
      return data;
    } catch (error) {
      console.error('Ошибка при создании проекта:', error);
      throw error;
    }
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    try {
      const { data, error } = await supabase
        .from('projects')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Ошибка при обновлении проекта:', error);
      throw error;
    }
  },

  async deleteProject(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Ошибка при удалении проекта:', error);
      throw error;
    }
  },

  async getProjectExpenses(projectId: string): Promise<Expense[]> {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('project_id', projectId);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Ошибка при загрузке расходов:', error);
      throw error;
    }
  },

  async addExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .insert([expense])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Ошибка при добавлении расхода:', error);
      throw error;
    }
  },

  async deleteExpense(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Ошибка при удалении расхода:', error);
      throw error;
    }
  },

  async getProjectIncome(projectId: string): Promise<Income[]> {
    try {
      const { data, error } = await supabase
        .from('income')
        .select('*')
        .eq('project_id', projectId);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Ошибка при загрузке дохода:', error);
      throw error;
    }
  },

  async addIncome(income: Omit<Income, 'id'>): Promise<Income> {
    try {
      const { data, error } = await supabase
        .from('income')
        .insert([income])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Ошибка при добавлении дохода:', error);
      throw error;
    }
  },

  async deleteIncome(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('income')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Ошибка при удалении дохода:', error);
      throw error;
    }
  },
};
