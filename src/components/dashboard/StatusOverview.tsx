import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wind, Sun, Cloud } from 'lucide-react';

interface StatusOverviewProps {
  currentTime: Date;
}

export default function StatusOverview({ currentTime }: StatusOverviewProps) {
  const getWeatherIcon = () => {
    const hour = currentTime.getHours();
    if (hour >= 6 && hour < 18) {
      return <Sun className="w-8 h-8 text-yellow-400 animate-pulse" />;
    }
    return <Cloud className="w-8 h-8 text-blue-400" />;
  };

  return (
    <section className="animate-fade-in" style={{ animationDelay: '0.8s' }}>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Time & Weather */}
        <Card className="lg:col-span-2 bg-gradient-to-r from-primary/5 via-card to-accent/5 border-primary/20 shadow-elegant overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-50"></div>
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2 font-mono">
                  {currentTime.toLocaleTimeString('vi-VN', { 
                    hour: '2-digit', 
                    minute: '2-digit'
                  })}
                </div>
                <p className="text-muted-foreground">
                  {currentTime.toLocaleDateString('vi-VN', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  {getWeatherIcon()}
                  <div className="text-xl font-bold text-foreground mt-1">25°C</div>
                </div>
                <div className="text-center">
                  <Wind className="w-6 h-6 text-success mx-auto mb-1" />
                  <div className="text-sm font-semibold text-foreground">AQI 45</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="bg-gradient-to-br from-success/10 to-card border-success/20 shadow-elegant">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-success mb-2">99.4%</div>
            <p className="text-sm text-muted-foreground mb-3">Uptime hệ thống</p>
            <div className="flex justify-center items-center gap-2 text-xs text-muted-foreground">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              Hoạt động bình thường
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="bg-gradient-to-br from-primary/10 to-card border-primary/20 shadow-elegant">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">8.4M</div>
            <p className="text-sm text-muted-foreground mb-3">Dân số</p>
            <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
              +2.3% tăng trưởng
            </Badge>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}