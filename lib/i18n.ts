const translations = {
  ru: {
    // Navigation and common
    'nav.dashboard': 'Главная',
    'nav.projects': 'Проекты',
    'nav.analytics': 'Аналитика',
    'nav.settings': 'Параметры',
    'nav.logout': 'Выход',
    
    // Dashboard
    'dashboard.title': 'Sales Plan',
    'dashboard.totalProjects': 'Всего проектов',
    'dashboard.activeProjects': 'Активных проектов',
    'dashboard.totalRevenue': 'Общий доход',
    'dashboard.totalExpenses': 'Общие расходы',
    'dashboard.totalProfit': 'Общая прибыль',
    'dashboard.avgProbability': 'Средняя вероятность',
    'dashboard.recentProjects': 'Недавние проекты',
    'dashboard.projectsByStatus': 'Проекты по статусу',
    'dashboard.expensesByCategory': 'Расходы по категориям',
    
    // Projects
    'project.title': 'Проект',
    'project.add': 'Добавить проект',
    'project.edit': 'Редактировать проект',
    'project.delete': 'Удалить проект',
    'project.name': 'Название контракта',
    'project.customer': 'Клиент',
    'project.amount': 'Сумма',
    'project.probability': 'Вероятность',
    'project.status': 'Статус',
    'project.costs': 'Затраты подрядчика',
    'project.notes': 'Заметки',
    'project.active': 'Активен',
    'project.expenses': 'Расходы',
    'project.income': 'Доход',
    'project.tags': 'Теги',
    
    // Status
    'status.lead': 'Лид',
    'status.negotiation': 'Переговоры',
    'status.contract': 'Контракт',
    'status.completed': 'Завершено',
    'status.cancelled': 'Отменено',
    
    // Forms
    'form.save': 'Сохранить',
    'form.cancel': 'Отмена',
    'form.delete': 'Удалить',
    'form.add': 'Добавить',
    'form.edit': 'Редактировать',
    'form.close': 'Закрыть',
    'form.search': 'Поиск',
    'form.filter': 'Фильтр',
    'form.export': 'Экспорт',
    'form.import': 'Импорт',
    'form.action': 'Действие',
    
    // Export
    'export.pdf': 'PDF',
    'export.excel': 'Excel',
    'export.csv': 'CSV',
    
    // Messages
    'msg.success': 'Успешно!',
    'msg.error': 'Ошибка',
    'msg.loading': 'Загрузка...',
    'msg.noData': 'Нет данных',
    'msg.confirmDelete': 'Вы уверены?',
    
    // Auth
    'auth.login': 'Вход',
    'auth.register': 'Регистрация',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.name': 'Имя',
    'auth.loginTitle': 'Вход в Sales Plan',
    'auth.registerTitle': 'Регистрация в Sales Plan',
    'auth.alreadyHaveAccount': 'Уже есть аккаунт?',
    'auth.noAccount': 'Нет аккаунта?',
    'auth.logout': 'Выход',
  },
  en: {
    // Navigation and common
    'nav.dashboard': 'Dashboard',
    'nav.projects': 'Projects',
    'nav.analytics': 'Analytics',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',
    
    // Dashboard
    'dashboard.title': 'Sales Plan',
    'dashboard.totalProjects': 'Total Projects',
    'dashboard.activeProjects': 'Active Projects',
    'dashboard.totalRevenue': 'Total Revenue',
    'dashboard.totalExpenses': 'Total Expenses',
    'dashboard.totalProfit': 'Total Profit',
    'dashboard.avgProbability': 'Avg Probability',
    'dashboard.recentProjects': 'Recent Projects',
    'dashboard.projectsByStatus': 'Projects by Status',
    'dashboard.expensesByCategory': 'Expenses by Category',
    
    // Projects
    'project.title': 'Project',
    'project.add': 'Add Project',
    'project.edit': 'Edit Project',
    'project.delete': 'Delete Project',
    'project.name': 'Contract Name',
    'project.customer': 'Customer',
    'project.amount': 'Amount',
    'project.probability': 'Probability',
    'project.status': 'Status',
    'project.costs': 'Contractor Costs',
    'project.notes': 'Notes',
    'project.active': 'Active',
    'project.expenses': 'Expenses',
    'project.income': 'Income',
    'project.tags': 'Tags',
    
    // Status
    'status.lead': 'Lead',
    'status.negotiation': 'Negotiation',
    'status.contract': 'Contract',
    'status.completed': 'Completed',
    'status.cancelled': 'Cancelled',
    
    // Forms
    'form.save': 'Save',
    'form.cancel': 'Cancel',
    'form.delete': 'Delete',
    'form.add': 'Add',
    'form.edit': 'Edit',
    'form.close': 'Close',
    'form.search': 'Search',
    'form.filter': 'Filter',
    'form.export': 'Export',
    'form.import': 'Import',
    'form.action': 'Action',
    
    // Export
    'export.pdf': 'PDF',
    'export.excel': 'Excel',
    'export.csv': 'CSV',
    
    // Messages
    'msg.success': 'Success!',
    'msg.error': 'Error',
    'msg.loading': 'Loading...',
    'msg.noData': 'No data',
    'msg.confirmDelete': 'Are you sure?',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Name',
    'auth.loginTitle': 'Login to Sales Plan',
    'auth.registerTitle': 'Register to Sales Plan',
    'auth.alreadyHaveAccount': 'Already have an account?',
    'auth.noAccount': 'Don\'t have an account?',
    'auth.logout': 'Logout',
  },
};

export function t(key: string, language: 'ru' | 'en' = 'ru'): string {
  const keys = key.split('.');
  let value: any = translations[language];
  
  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k];
    } else {
      return key;
    }
  }
  
  return typeof value === 'string' ? value : key;
}
