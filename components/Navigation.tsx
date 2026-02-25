'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { Button } from './ui/Button';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentLanguage, setLanguage, theme, setTheme } = useStore();

  const navItems = [
    { href: '/dashboard', label: t('nav.dashboard', currentLanguage), icon: '📊' },
    { href: '/projects', label: t('nav.projects', currentLanguage), icon: '📋' },
    { href: '/analytics', label: t('nav.analytics', currentLanguage), icon: '📈' },
    { href: '/settings', label: t('nav.settings', currentLanguage), icon: '⚙️' },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/auth/login');
  };

  const handleLanguageChange = (lang: 'ru' | 'en') => {
    setLanguage(lang);
  };

  const handleThemeChange = (newTheme: typeof theme) => {
    setTheme(newTheme);
    document.documentElement.style.setProperty('--color-primary', getThemeColor(newTheme));
  };

  const getThemeColor = (themeName: typeof theme): string => {
    const colors: Record<string, string> = {
      'blue': '#2563eb',
      'green': '#059669',
      'purple': '#7c3aed',
      'orange': '#ea580c',
      'red': '#dc2626',
      'pink': '#db2777',
      'teal': '#0d9488',
      'indigo': '#4f46e5',
      'light': '#ffffff',
      'dark': '#1f2937',
    };
    return colors[themeName] || colors.blue;
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center space-x-2">
            <span className="text-2xl">📈</span>
            <span className="font-bold text-xl text-blue-600">Sales Plan</span>
          </Link>

          {/* Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-2">
            {/* Language selector */}
            <select
              value={currentLanguage}
              onChange={(e) => handleLanguageChange(e.target.value as 'ru' | 'en')}
              className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ru">🇷🇺 Русский</option>
              <option value="en">🇬🇧 English</option>
            </select>

            {/* Theme selector */}
            <select
              value={theme}
              onChange={(e) => handleThemeChange(e.target.value as typeof theme)}
              className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="blue">🔵 Blue</option>
              <option value="green">🟢 Green</option>
              <option value="purple">🟣 Purple</option>
              <option value="orange">🟠 Orange</option>
              <option value="red">🔴 Red</option>
            </select>

            {/* Logout button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
            >
              🚪 {t('nav.logout', currentLanguage)}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
