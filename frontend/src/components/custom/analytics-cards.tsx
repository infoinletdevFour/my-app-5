import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnalyticsCardProps {
  title?: string;
  value?: string | number;
  description?: string;
  icon?: React.ReactNode;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
  loading?: boolean;
  data?: any;
  usageMetrics?: any;
  metrics?: any;
  onLoadMetrics?: () => void;
  onLoadAnalytics?: () => void;
  className?: string;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  title = 'Analytics',
  value = '0',
  description,
  icon,
  change,
  changeType = 'neutral',
  color = 'blue',
  loading = false,
  data,
  className
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    gray: 'bg-gray-50 text-gray-600 border-gray-200'};

  const iconBgColor = colorClasses[color] || colorClasses.blue;

  if (loading) {
    return (
      <Card className={cn('w-full', className)}>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            <div className="h-8 bg-gray-200 rounded w-2/3"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const isIncrease = changeType === 'increase' || (change && change > 0);
  const isDecrease = changeType === 'decrease' || (change && change < 0);

  return (
    <Card className={cn('w-full', className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>

            {change !== undefined && (
              <div className="flex items-center gap-1">
                {isIncrease && (
                  <>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      +{Math.abs(change)}%
                    </span>
                  </>
                )}
                {isDecrease && (
                  <>
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium text-red-600">
                      {change}%
                    </span>
                  </>
                )}
                {!isIncrease && !isDecrease && (
                  <span className="text-sm font-medium text-gray-600">
                    {change}%
                  </span>
                )}
              </div>
            )}

            {description && (
              <p className="text-sm text-gray-500 mt-1">{description}</p>
            )}
          </div>

          {icon && (
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconBgColor ? iconBgColor : ''} `}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsCard;