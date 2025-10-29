import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LucideIcon } from 'lucide-react';

interface QuickStat {
  title: string;
  value: string;
  icon: LucideIcon;
  change: { value: string; type: 'increase' | 'decrease' | 'neutral' };
  variant: 'default' | 'success' | 'warning';
  description: string;
}

interface QuickStatsGridProps {
  stats: QuickStat[];
}

export default function QuickStatsGrid({ stats }: QuickStatsGridProps) {
  return (
    <section className="animate-fade-in" style={{ animationDelay: '1s' }}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-primary/10 hover:border-primary/30 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardContent className="p-4 relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg bg-${stat.variant}/10 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-4 h-4 text-${stat.variant}`} />
                </div>
                <Badge variant={stat.change.type === 'increase' ? 'default' : stat.change.type === 'decrease' ? 'secondary' : 'outline'} className="text-xs">
                  {stat.change.value}
                </Badge>
              </div>
              <div>
                <div className="text-lg font-bold text-foreground mb-1">{stat.value}</div>
                <h3 className="font-medium text-muted-foreground text-xs">{stat.title}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}