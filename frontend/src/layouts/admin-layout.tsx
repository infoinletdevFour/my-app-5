import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { Toaster } from '@/components/ui/sonner';
import * as Icons from 'lucide-react';

interface AdminLayoutProps {
  children?: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Layout initialization
    console.log('AdminLayout initialized');
  }, []);

  
  const navigationItems: { label: string; path: string; icon?: string; children?: any[]; requiresAuth?: boolean; roles?: string[]; }[] = [];

  const sidebarItems: { label: string; path: string; icon?: string; children?: any[]; requiresAuth?: boolean; roles?: string[]; }[] = [
    {
        "label": "Dashboard",
        "path": "/admin/dashboard",
        "icon": "LayoutDashboard",
        "requiresAuth": true
    },
    {
        "label": "Users",
        "path": "/admin/users",
        "icon": "Users",
        "requiresAuth": true
    },
    {
        "label": "Products",
        "path": "/admin/products",
        "icon": "Package",
        "requiresAuth": true
    },
    {
        "label": "Orders",
        "path": "/admin/orders",
        "icon": "Package",
        "requiresAuth": true
    },
    {
        "label": "Analytics",
        "path": "/admin/analytics",
        "icon": "BarChart",
        "requiresAuth": true
    },
    {
        "label": "Settings",
        "path": "/admin/settings",
        "icon": "Settings",
        "requiresAuth": true
    }
];

  const footerItems: { label: string; path: string; icon?: string; requiresAuth?: boolean; }[] = [];

  return (
    <div className={cn(
      'min-h-screen bg-background',
      theme === 'dark' && 'dark',
      'flex flex-row'
    )}>
      
      <Header
        navigation={navigationItems}
        user={user}
        className="sticky top-0 z-50"
      />

      <div className="flex flex-1 flex-row">
        
        <Sidebar
          navigation={sidebarItems}
          open={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          position="left"
          className=""
        />

        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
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

export default AdminLayout;