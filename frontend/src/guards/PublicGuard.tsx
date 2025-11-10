import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface PublicGuardProps {
  children?: React.ReactNode;
  redirectTo?: string;
}

export const PublicGuard: React.FC<PublicGuardProps> = ({
  children,
  redirectTo = '/dashboard'
}) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};