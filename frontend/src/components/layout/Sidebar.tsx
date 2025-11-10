import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import * as Icons from 'lucide-react';

interface SidebarProps {
  navigation: any[];
  open: boolean;
  onToggle: () => void;
  position: 'left' | 'right';
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  navigation,
  open,
  onToggle,
  position,
  className
}) => {
  const location = useLocation();

  return (
    <aside
      className={cn(
        'bg-white dark:bg-gray-900 border-r h-full',
        open ? 'w-64' : 'w-16',
        position === 'right' && 'border-l border-r-0',
        className
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between px-4 border-b">
          {open && (
            <h2 className="text-lg font-semibold">Menu</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
          >
            <Icons.Menu className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1">
            {navigation.map((item) => {
              const IconComponent = (item.icon && item.icon in Icons)
                ? Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>
                : Icons.FileText as React.ComponentType<{ className?: string }>;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <IconComponent className="h-5 w-5 flex-shrink-0" />
                  {open && <span className="ml-3">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </ScrollArea>
      </div>
    </aside>
  );
};

export default Sidebar;