import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { Toaster } from '@/components/ui/sonner';
import * as Icons from 'lucide-react';

interface VendorLayoutProps {
  children?: React.ReactNode;
}

const VendorLayout: React.FC<VendorLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { theme } = useTheme();
  

  useEffect(() => {
    // Layout initialization
    console.log('VendorLayout initialized');
  }, []);

  
  const navigationItems: { label: string; path: string; icon?: string; children?: any[]; requiresAuth?: boolean; roles?: string[]; }[] = [];

  const sidebarItems: { label: string; path: string; icon?: string; children?: any[]; requiresAuth?: boolean; roles?: string[]; }[] = [
    {
        "label": "Dashboard",
        "path": "/vendor/dashboard",
        "icon": "LayoutDashboard",
        "requiresAuth": true
    },
    {
        "label": "Products",
        "path": "/vendor/products",
        "icon": "Package",
        "requiresAuth": true
    },
    {
        "label": "Vendor Orders",
        "path": "/vendor/vendor-orders",
        "icon": "FileText",
        "requiresAuth": true
    },
    {
        "label": "Earnings",
        "path": "/vendor/earnings",
        "icon": "FileText",
        "requiresAuth": true
    },
    {
        "label": "Vendor Profile",
        "path": "/vendor/vendor-profile",
        "icon": "FileText",
        "requiresAuth": true
    }
];

  const footerItems: { label: string; path: string; icon?: string; requiresAuth?: boolean; }[] = [];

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

export default VendorLayout;