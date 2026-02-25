'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { supabase, getCurrentUser } from '@/lib/supabase';
import { projectService } from '@/lib/services/projectService';
import { useStore } from '@/lib/store';
import { formatCurrency, getStatusColor } from '@/lib/utils';
import { t } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/Dialog';
import type { Project, ProjectStatus } from '@/lib/types';

export default function ProjectsPage() {
  const router = useRouter();
  const { projects, setProjects, currentLanguage, addProject, updateProject, deleteProject } = useStore();
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    contractName: '',
    customerName: '',
    amount: '',
    probability: '100',
    contractorCosts: '0',
    status: 'lead' as ProjectStatus,
    notes: '',
  });
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
          router.push('/auth/login');
          return;
        }
        setUser(currentUser);
        const userProjects = await projectService.getProjects(currentUser.id);
        setProjects(userProjects);
      } catch (error) {
        console.error('Failed to load projects:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router, setProjects]);

  const handleOpenDialog = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        contractName: project.contractName,
        customerName: project.customerName,
        amount: project.amount.toString(),
        probability: project.probability.toString(),
        contractorCosts: project.contractorCosts.toString(),
        status: project.status,
        notes: project.notes || '',
      });
    } else {
      setEditingProject(null);
      setFormData({
        contractName: '',
        customerName: '',
        amount: '',
        probability: '100',
        contractorCosts: '0',
        status: 'lead',
        notes: '',
      });
    }
    setShowDialog(true);
  };

  const handleCloseDialog = () => {
    setShowDialog(false);
    setEditingProject(null);
  };

  const handleSaveProject = async () => {
    if (!user || !formData.contractName || !formData.customerName || !formData.amount) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const projectData = {
        contractName: formData.contractName,
        customerName: formData.customerName,
        amount: parseFloat(formData.amount),
        probability: parseFloat(formData.probability),
        contractorCosts: parseFloat(formData.contractorCosts),
        status: formData.status,
        notes: formData.notes,
        isActive: true,
      };

      if (editingProject) {
        const updated = await projectService.updateProject(editingProject.id, projectData);
        updateProject(editingProject.id, updated);
      } else {
        const newProject = await projectService.createProject({
          ...projectData,
          userId: user.id,
          createdDate: new Date(),
          expenses: [],
          income: [],
          tags: [],
        });
        addProject(newProject);
      }

      handleCloseDialog();
    } catch (error) {
      console.error('Failed to save project:', error);
      alert('Failed to save project');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (confirm('Are you sure?')) {
      try {
        await projectService.deleteProject(id);
        deleteProject(id);
      } catch (error) {
        console.error('Failed to delete project:', error);
        alert('Failed to delete project');
      }
    }
  };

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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('project.title', currentLanguage)}s
          </h1>
          <Button onClick={() => handleOpenDialog()}>
            + {t('project.add', currentLanguage)}
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            {projects.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">{t('msg.noData', currentLanguage)}</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">{t('project.name', currentLanguage)}</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">{t('project.customer', currentLanguage)}</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">{t('project.amount', currentLanguage)}</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">{t('project.status', currentLanguage)}</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">{t('project.probability', currentLanguage)}</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">{t('form.action', currentLanguage)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{project.contractName}</td>
                        <td className="py-3 px-4">{project.customerName}</td>
                        <td className="py-3 px-4 font-semibold">{formatCurrency(project.amount)}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{project.probability}%</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/projects/${project.id}`)}
                            >
                              👁️
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOpenDialog(project)}
                            >
                              ✏️
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() => handleDeleteProject(project.id)}
                            >
                              🗑️
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog */}
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingProject ? t('project.edit', currentLanguage) : t('project.add', currentLanguage)}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                label={t('project.name', currentLanguage)}
                value={formData.contractName}
                onChange={(e) => setFormData({ ...formData, contractName: e.target.value })}
              />
              <Input
                label={t('project.customer', currentLanguage)}
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              />
              <Input
                label={t('project.amount', currentLanguage)}
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
              <Input
                label={t('project.probability', currentLanguage)}
                type="number"
                min="0"
                max="100"
                value={formData.probability}
                onChange={(e) => setFormData({ ...formData, probability: e.target.value })}
              />
              <Input
                label={t('project.costs', currentLanguage)}
                type="number"
                value={formData.contractorCosts}
                onChange={(e) => setFormData({ ...formData, contractorCosts: e.target.value })}
              />
              <Select
                label={t('project.status', currentLanguage)}
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
                options={[
                  { value: 'lead', label: 'Lead' },
                  { value: 'negotiation', label: 'Negotiation' },
                  { value: 'contract', label: 'Contract' },
                  { value: 'completed', label: 'Completed' },
                  { value: 'cancelled', label: 'Cancelled' },
                ]}
              />
              <Input
                label={t('project.notes', currentLanguage)}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
            <DialogFooter>
              <Button variant="secondary" onClick={handleCloseDialog}>
                {t('form.cancel', currentLanguage)}
              </Button>
              <Button onClick={handleSaveProject}>
                {t('form.save', currentLanguage)}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
