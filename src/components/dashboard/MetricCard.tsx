import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: number;
  maxValue?: number;
  unit?: string;
  icon: LucideIcon;
  status?: 'good' | 'warning' | 'critical';
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'stable';
  };
  description?: string;
}

export default function MetricCard({
  title,
  value,
  maxValue = 100,
  unit = '',
  icon: Icon,
  status = 'good',
  trend,
  description
}: MetricCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'default';
      case 'warning':
        return 'outline';
      case 'critical':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'good':
        return 'Tốt';
      case 'warning':
        return 'Cảnh báo';
      case 'critical':
        return 'Nguy hiểm';
      default:
        return 'Bình thường';
    }
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    
    switch (trend.direction) {
      case 'up':
        return '↗️';
      case 'down':
        return '↘️';
      default:
        return '→';
    }
  };

  const progressPercentage = Math.min((value / maxValue) * 100, 100);

  return (
    <Card className="transition-all duration-300 hover:shadow-medium h-full">
      <CardHeader className="pb-2 sm:pb-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
            <Badge variant={getStatusColor()} className="text-xs">
              {getStatusText()}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3 sm:space-y-4 pt-0">
        <div className="flex items-end gap-2">
          <span className="text-xl sm:text-2xl font-bold text-foreground">
            {value.toLocaleString()}
          </span>
          <span className="text-xs sm:text-sm text-muted-foreground mb-1">
            {unit}
          </span>
          {trend && (
            <div className="flex items-center text-xs sm:text-sm text-muted-foreground mb-1">
              <span className="mr-1">{getTrendIcon()}</span>
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <Progress 
            value={progressPercentage} 
            className={cn(
              "h-2",
              status === 'critical' && "bg-destructive/20",
              status === 'warning' && "bg-warning/20"
            )}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0</span>
            <span>{maxValue}{unit}</span>
          </div>
        </div>
        
        {description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}