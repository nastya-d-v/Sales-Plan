'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { supabase, getCurrentUser } from '@/lib/supabase';
import { projectService } from '@/lib/services/projectService';
import { useStore } from '@/lib/store';
import { calculateProjectMetrics, formatCurrency } from '@/lib/utils';
import { t } from '@/lib/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Project } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const { projects, setProjects, metrics, setMetrics, currentLanguage } = useStore();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('📊 Загружаем данные Dashboard...');
        const currentUser = await getCurrentUser();
        
        if (!currentUser) {
          console.log('❌ Пользователь не авторизован');
          router.push('/auth/login');
          return;
        }

        console.log('✅ Пользователь авторизован:', currentUser.id);
        setUser(currentUser);
        
        console.log('📥 Загружаем проекты...');
        const userProjects = await projectService.getProjects(currentUser.id);
        console.log('✅ Проекты загружены:', userProjects.length);
        
        setProjects(userProjects);
        
        const dashboardMetrics = calculateProjectMetrics(userProjects);
        setMetrics(dashboardMetrics);
        console.log('✅ Метрики рассчитаны');
      } catch (error) {
        console.error('❌ Ошибка при загрузке данных:', error);
        const errorMsg = error instanceof Error ? error.message : String(error);
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router, setProjects, setMetrics]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">{t('msg.loading', currentLanguage)}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-red-800 mb-2">❌ Ошибка загрузки данных</h2>
            <p className="text-red-700 mb-4">{error}</p>
            <details className="text-sm text-red-600 cursor-pointer bg-red-100 p-3 rounded">
              <summary>Помощь по решению</summary>
              <ul className="mt-3 space-y-2 list-disc list-inside">
                <li>Проверьте, что таблицы созданы в Supabase (см. SETUP.md)</li>
                <li>Проверьте переменные окружения в .env.local</li>
                <li>Откройте консоль браузера (F12) для подробных ошибок</li>
                <li>Убедитесь, что вы авторизованы</li>
              </ul>
            </details>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('dashboard.title', currentLanguage)}
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user?.email}
          </p>
        </div>

        {/* Metrics Grid */}
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {t('dashboard.totalProjects', currentLanguage)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{metrics.totalProjects}</div>
                <p className="text-xs text-gray-500 mt-1">
                  {metrics.activeProjects} active
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {t('dashboard.totalRevenue', currentLanguage)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {formatCurrency(metrics.totalRevenue)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {t('dashboard.totalProfit', currentLanguage)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">
                  {formatCurrency(metrics.totalProfit)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {t('dashboard.totalExpenses', currentLanguage)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">
                  {formatCurrency(metrics.totalExpenses)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {t('dashboard.avgProbability', currentLanguage)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600">
                  {Math.round(metrics.avgProbability)}%
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {t('dashboard.projectsByStatus', currentLanguage)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lead:</span>
                    <span className="font-semibold">{metrics.projectsByStatus.lead}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Negotiation:</span>
                    <span className="font-semibold">{metrics.projectsByStatus.negotiation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Contract:</span>
                    <span className="font-semibold">{metrics.projectsByStatus.contract}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{t('dashboard.recentProjects', currentLanguage)}</CardTitle>
              <Button size="sm" onClick={() => router.push('/projects')}>
                {t('project.add', currentLanguage)}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {projects.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">{t('msg.noData', currentLanguage)}</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-2 font-semibold text-sm text-gray-700">{t('project.name', currentLanguage)}</th>
                      <th className="text-left py-2 px-2 font-semibold text-sm text-gray-700">{t('project.customer', currentLanguage)}</th>
                      <th className="text-left py-2 px-2 font-semibold text-sm text-gray-700">{t('project.amount', currentLanguage)}</th>
                      <th className="text-left py-2 px-2 font-semibold text-sm text-gray-700">{t('project.status', currentLanguage)}</th>
                      <th className="text-left py-2 px-2 font-semibold text-sm text-gray-700">{t('project.probability', currentLanguage)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.slice(0, 5).map((project) => (
                      <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-2 px-2">{project.contractName}</td>
                        <td className="py-2 px-2">{project.customerName}</td>
                        <td className="py-2 px-2 font-semibold">{formatCurrency(project.amount)}</td>
                        <td className="py-2 px-2">
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                            {project.status}
                          </span>
                        </td>
                        <td className="py-2 px-2">{project.probability}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
