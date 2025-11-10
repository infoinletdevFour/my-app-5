import React, { lazy, Suspense } from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet
} from 'react-router-dom';
import LoadingScreen from '@/components/common/LoadingScreen';
import ErrorPage from '@/pages/ErrorPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Layouts
import RootLayout from '@/layouts/RootLayout';
import PublicLayout from '@/layouts/public-layout';
import AdminLayout from '@/layouts/admin-layout';
import VendorLayout from '@/layouts/vendor-layout';

// Auth Pages

const LoginPage = lazy(() => import('@/pages/auth/login'));
const RegisterPage = lazy(() => import('@/pages/auth/register'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/forgot-password'));
const ResetPasswordPage = lazy(() => import('@/pages/auth/reset-password'));


// Guards
import { AuthGuard } from '@/guards/AuthGuard';
import { RoleGuard } from '@/guards/RoleGuard';
import { PublicGuard } from '@/guards/PublicGuard';

// Lazy load pages
const HomePage = lazy(() => import('@/pages/home'));
const ProductsPage = lazy(() => import('@/pages/products'));
const ProductDetailPage = lazy(() => import('@/pages/products-[id]'));
const CartPage = lazy(() => import('@/pages/cart'));
const CheckoutPage = lazy(() => import('@/pages/checkout'));
const ProfilePage = lazy(() => import('@/pages/profile'));
const OrdersPage = lazy(() => import('@/pages/orders'));
const AdminDashboardPage = lazy(() => import('@/pages/admin/dashboard'));
const AdminUsersPage = lazy(() => import('@/pages/admin/users'));
const AdminProductsPage = lazy(() => import('@/pages/admin/products'));
const AdminOrdersPage = lazy(() => import('@/pages/admin/orders'));
const AdminAnalyticsPage = lazy(() => import('@/pages/admin/analytics'));
const AdminSettingsPage = lazy(() => import('@/pages/admin/settings'));
const VendorDashboardPage = lazy(() => import('@/pages/vendor/dashboard'));
const VendorProductsPage = lazy(() => import('@/pages/vendor/products'));
const VendorVendorOrdersPage = lazy(() => import('@/pages/vendor/vendor-orders'));
const VendorEarningsPage = lazy(() => import('@/pages/vendor/earnings'));
const VendorVendorProfilePage = lazy(() => import('@/pages/vendor/vendor-profile'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      
      // Auth Routes
      {
        element: <PublicGuard />,
        children: [
          {
            path: '/login',
            element: (
              <Suspense fallback={<LoadingScreen />}>
                <LoginPage />
              </Suspense>
            )
          },
          {
            path: '/register',
            element: (
              <Suspense fallback={<LoadingScreen />}>
                <RegisterPage />
              </Suspense>
            )
          },
          {
            path: '/forgot-password',
            element: (
              <Suspense fallback={<LoadingScreen />}>
                <ForgotPasswordPage />
              </Suspense>
            )
          },
          {
            path: '/reset-password',
            element: (
              <Suspense fallback={<LoadingScreen />}>
                <ResetPasswordPage />
              </Suspense>
            )
          }
        ]
      },
      {
        path: '',
        element: <PublicLayout />,
        children: [
          {
            path: '/',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><HomePage /></Suspense></AuthGuard>
          },
          {
            path: '/products',
            element: <Suspense fallback={<LoadingScreen />}><ProductsPage /></Suspense>
          },
          {
            path: '/products/:id',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><ProductDetailPage /></Suspense></AuthGuard>
          },
          {
            path: '/cart',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><CartPage /></Suspense></AuthGuard>
          },
          {
            path: '/checkout',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><CheckoutPage /></Suspense></AuthGuard>
          },
          {
            path: '/profile',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><ProfilePage /></Suspense></AuthGuard>
          },
          {
            path: '/orders',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><OrdersPage /></Suspense></AuthGuard>
          }
        ]
      },
      {
        path: '',
        element: <AuthGuard><AdminLayout /></AuthGuard>,
        children: [
          {
            path: '/admin/dashboard',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><AdminDashboardPage /></Suspense></AuthGuard>
          },
          {
            path: '/admin/users',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><AdminUsersPage /></Suspense></AuthGuard>
          },
          {
            path: '/admin/products',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><AdminProductsPage /></Suspense></AuthGuard>
          },
          {
            path: '/admin/orders',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><AdminOrdersPage /></Suspense></AuthGuard>
          },
          {
            path: '/admin/analytics',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><AdminAnalyticsPage /></Suspense></AuthGuard>
          },
          {
            path: '/admin/settings',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><AdminSettingsPage /></Suspense></AuthGuard>
          }
        ]
      },
      {
        path: '',
        element: <AuthGuard><VendorLayout /></AuthGuard>,
        children: [
          {
            path: '/vendor/dashboard',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><VendorDashboardPage /></Suspense></AuthGuard>
          },
          {
            path: '/vendor/products',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><VendorProductsPage /></Suspense></AuthGuard>
          },
          {
            path: '/vendor/vendor-orders',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><VendorVendorOrdersPage /></Suspense></AuthGuard>
          },
          {
            path: '/vendor/earnings',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><VendorEarningsPage /></Suspense></AuthGuard>
          },
          {
            path: '/vendor/vendor-profile',
            element: <AuthGuard><Suspense fallback={<LoadingScreen />}><VendorVendorProfilePage /></Suspense></AuthGuard>
          }
        ]
      },
      
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
]);

const AppRouter: React.FC = () => {
  return (
    <RouterProvider
      router={router}
      fallbackElement={<LoadingScreen />}
    />
  );
};

export default AppRouter;