'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useTheme } from '@/components/ThemeProvider';
import { t } from '@/lib/i18n';
import { Button } from './ui/Button';
import BurgerMenu from './BurgerMenu';

export default function Navigation() {
  const router = useRouter();
  const { accentColor } = useTheme();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/auth/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center space-x-2">
            <span className="text-2xl">📈</span>
            <span className="font-bold text-xl" style={{ color: accentColor }}>Sales Plan</span>
          </Link>

          {/* Right side controls */}
          <div className="flex items-center space-x-3">
            {/* Burger Menu */}
            <BurgerMenu />

            {/* Logout button - Exit icon */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              title="Выход"
              className="px-3 py-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5m0 0l-5-5"/>
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
