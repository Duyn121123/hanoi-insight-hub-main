import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  LucideIcon 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  badge?: {
    text: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
  };
  stats?: {
    label: string;
    value: string | number;
  }[];
  className?: string;
  onClick?: () => void;
}

export default function QuickActionCard({
  title,
  description,
  icon: Icon,
  href,
  badge,
  stats,
  className,
  onClick
}: QuickActionCardProps) {
  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-300 hover:shadow-large hover:-translate-y-1 cursor-pointer",
      "border-2 hover:border-primary/20 bg-gradient-to-br from-card to-accent/5",
      className
    )}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors leading-tight break-words hyphens-auto">
                {title}
              </h3>
              {badge && (
                <Badge variant={badge.variant} className="mt-2 inline-block">
                  {badge.text}
                </Badge>
              )}
            </div>
          </div>
          
          <Button 
            size="icon" 
            variant="ghost" 
            className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            onClick={onClick}
          >
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed break-words hyphens-auto">
          {description}
        </p>

        {/* Stats */}
        {stats && stats.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-3 bg-accent/30 rounded-lg">
                <p className="text-xl font-bold text-foreground leading-tight">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1 break-words leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Hover Effect */}
        <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
      </CardContent>
    </Card>
  );
}