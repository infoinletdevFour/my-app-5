import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { AuthProvider } from './AuthProvider';
import ErrorBoundary from '@/components/common/ErrorBoundary';

interface AppMetadata {
  organizationName?: string;
  companyName?: string;
  logo?: string;
  favicon?: string;
  title?: string;
  description?: string;
  keywords?: string[];
  [key: string]: any;
}

interface AppContextValue {
  appMetadata: AppMetadata;
  setAppMetadata: (metadata: AppMetadata) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appMetadata, setAppMetadata] = useState<AppMetadata>({
    organizationName: 'Your Company',
    logo: '/logo.svg',
    favicon: '/favicon.ico',
    title: 'App',
    description: 'Welcome to our application',
    keywords: []
  });

  useEffect(() => {
    const metadata = {
      organizationName: import.meta.env.VITE_ORG_NAME || 'Your Company',
      logo: import.meta.env.VITE_LOGO_URL || '/logo.svg',
      favicon: import.meta.env.VITE_FAVICON_URL || '/favicon.ico',
      title: import.meta.env.VITE_APP_TITLE || 'App',
      description: import.meta.env.VITE_APP_DESCRIPTION || 'Welcome to our application',
    };
    setAppMetadata(metadata);
  }, []);

  return (
    <AppContext.Provider value={{ appMetadata, setAppMetadata }}>
      <ErrorBoundary>
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </AppContext.Provider>
  );
};