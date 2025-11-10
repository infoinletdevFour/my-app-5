import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useApp } from '@/hooks/useApp';

interface FooterProps {
  className?: string;
  footerLinks?: { label: string; path: string; }[];
}

const Footer: React.FC<FooterProps> = ({ className, footerLinks = [] }) => {
  const currentYear = new Date().getFullYear();
  const { appMetadata } = useApp();

  const organizationName = appMetadata?.organizationName || appMetadata?.companyName || 'Your Company';

  return (
    <footer className={cn('py-8', className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold mb-4">Pages</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.slice(0, 5).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:underline text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">More</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.slice(5, 10).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:underline text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">About</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {appMetadata?.description || 'Welcome to our application'}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
          © {currentYear} {organizationName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;