import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: {
    value: string;
    type: 'increase' | 'decrease' | 'neutral';
  };
  variant?: 'default' | 'success' | 'warning' | 'danger';
  className?: string;
}

export default function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  change, 
  variant = 'default',
  className 
}: StatsCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'border-success/30 bg-gradient-to-br from-success/8 to-success/15 shadow-elegant';
      case 'warning': 
        return 'border-warning/30 bg-gradient-to-br from-warning/8 to-warning/15 shadow-elegant';
      case 'danger':
        return 'border-destructive/30 bg-gradient-to-br from-destructive/8 to-destructive/15 shadow-elegant';
      default:
        return 'border-primary/20 bg-gradient-hanoi shadow-elegant backdrop-blur-sm';
    }
  };

  const getIconStyles = () => {
    switch (variant) {
      case 'success':
        return 'text-success bg-success/15 shadow-soft animate-float';
      case 'warning':
        return 'text-warning bg-warning/15 shadow-soft animate-float';
      case 'danger':
        return 'text-destructive bg-destructive/15 shadow-soft animate-float';
      default:
        return 'text-primary bg-primary/15 shadow-glow animate-glow';
    }
  };

  const getChangeStyles = () => {
    if (!change) return '';
    
    switch (change.type) {
      case 'increase':
        return 'text-success';
      case 'decrease':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <Card className={cn(
      "transition-elegant hover:shadow-large hover:scale-105 border-2 hover:border-primary/40",
      getVariantStyles(),
      className
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              {title}
            </p>
            <p className="text-3xl font-bold text-foreground">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </p>
            {change && (
              <p className={cn("text-sm font-medium", getChangeStyles())}>
                {change.value}
              </p>
            )}
          </div>
          
          <div className={cn(
            "w-16 h-16 rounded-2xl flex items-center justify-center border border-primary/20",
            getIconStyles()
          )}>
            <Icon className="w-7 h-7" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}