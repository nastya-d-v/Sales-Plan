import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Project, DashboardMetrics, ProjectStatus } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, currency: string = 'RUB'): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function calculateProjectMetrics(projects: Project[]): DashboardMetrics {
  const activeProjects = projects.filter(p => p.isActive)
  const projectsByStatus: Record<ProjectStatus, number> = {
    lead: 0,
    negotiation: 0,
    contract: 0,
    completed: 0,
    cancelled: 0,
  }

  let totalRevenue = 0
  let totalExpenses = 0
  let totalProbability = 0

  projects.forEach(project => {
    projectsByStatus[project.status]++
    totalRevenue += project.amount
    totalExpenses += project.contractorCosts
    totalProbability += project.probability

    project.expenses?.forEach(expense => {
      totalExpenses += expense.amount
    })
  })

  const totalProfit = totalRevenue - totalExpenses
  const avgProbability = projects.length > 0 ? totalProbability / projects.length : 0

  return {
    totalProjects: projects.length,
    activeProjects: activeProjects.length,
    totalRevenue,
    totalExpenses,
    totalProfit,
    avgProbability,
    projectsByStatus,
  }
}

export function getStatusColor(status: ProjectStatus): string {
  const colors: Record<ProjectStatus, string> = {
    lead: 'bg-blue-100 text-blue-800',
    negotiation: 'bg-yellow-100 text-yellow-800',
    contract: 'bg-green-100 text-green-800',
    completed: 'bg-purple-100 text-purple-800',
    cancelled: 'bg-red-100 text-red-800',
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

export function getStatusLabel(status: ProjectStatus, language: 'ru' | 'en' = 'ru'): string {
  const labels: Record<'ru' | 'en', Record<ProjectStatus, string>> = {
    ru: {
      lead: 'Лид',
      negotiation: 'Переговоры',
      contract: 'Контракт',
      completed: 'Завершено',
      cancelled: 'Отменено',
    },
    en: {
      lead: 'Lead',
      negotiation: 'Negotiation',
      contract: 'Contract',
      completed: 'Completed',
      cancelled: 'Cancelled',
    },
  }
  return labels[language][status] || status
}
