import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { Toaster } from '@/components/ui/sonner';
import * as Icons from 'lucide-react';

interface PublicLayoutProps {
  children?: React.ReactNode;
}

const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { theme } = useTheme();
  

  useEffect(() => {
    // Layout initialization
    console.log('PublicLayout initialized');
  }, []);

  
  const navigationItems: { label: string; path: string; icon?: string; children?: any[]; requiresAuth?: boolean; roles?: string[]; }[] = [
    {
        "label": "Home",
        "path": "/",
        "icon": "Home",
        "requiresAuth": true
    },
    {
        "label": "Products",
        "path": "/products",
        "icon": "Package",
        "requiresAuth": false
    },
    {
        "label": "Cart",
        "path": "/cart",
        "icon": "ShoppingCart",
        "requiresAuth": true
    },
    {
        "label": "Profile",
        "path": "/profile",
        "icon": "User",
        "requiresAuth": true
    },
    {
        "label": "Orders",
        "path": "/orders",
        "icon": "Package",
        "requiresAuth": true
    }
];

  const sidebarItems: { label: string; path: string; icon?: string; children?: any[]; requiresAuth?: boolean; roles?: string[]; }[] = [];

  const footerItems: { label: string; path: string; icon?: string; requiresAuth?: boolean; }[] = [
    {
        "label": "Products",
        "path": "/products",
        "icon": "Package",
        "requiresAuth": false
    }
];

  return (
    <div className={cn(
      'min-h-screen bg-background',
      theme === 'dark' && 'dark',
      'flex flex-col'
    )}>
      
      <Header
        navigation={navigationItems}
        user={user}
        className="sticky top-0 z-50"
      />

      <div className="flex flex-1 flex-col">
        

        <main className="flex-1 overflow-auto">
          {children || <Outlet />}
        </main>
      </div>

      
      <Footer
        footerLinks={footerItems}
        className="bg-gray-50 dark:bg-gray-900"
      />

      <Toaster />
    </div>
  );
};

export default PublicLayout;