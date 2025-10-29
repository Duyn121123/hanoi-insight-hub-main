import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  MapPin, 
  Building2, 
  AlertTriangle, 
  Leaf, 
  Settings,
  Wifi,
  Users,
  Activity,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logger from '@/utils/logger';

export default function QuickActionsSection() {
  const navigate = useNavigate();

  const popularFunctions = [
    { 
      title: 'Lắng nghe thông tin', 
      subtitle: 'Unified Monitoring', 
      icon: BarChart3, 
      color: 'blue', 
      href: '/unified-dashboard',
      gradient: 'from-blue-500/10 to-blue-600/10'
    },
    { 
      title: 'Phân tích Dữ liệu', 
      subtitle: 'Analytics & Reports', 
      icon: TrendingUp, 
      color: 'green', 
      href: '/analytics',
      gradient: 'from-green-500/10 to-green-600/10'
    },
    { 
      title: 'Bản đồ GIS', 
      subtitle: 'Digital Twin', 
      icon: MapPin, 
      color: 'orange', 
      href: '/map',
      gradient: 'from-orange-500/10 to-orange-600/10'
    },
    { 
      title: 'Khai thác dữ liệu Sở/Ngành', 
      subtitle: 'Department Analytics', 
      icon: Building2, 
      color: 'purple', 
      href: '/department-data-exploration',
      gradient: 'from-purple-500/10 to-purple-600/10'
    }
  ];

  const coreManagement = [
    { title: 'Tài sản Đô thị', icon: Building2, color: 'blue', href: '/urban-assets' },
    { title: 'An ninh Mạng', icon: AlertTriangle, color: 'red', href: '/cybersecurity' },
    { title: 'Môi trường', icon: Leaf, color: 'green', href: '/environmental' },
    { title: 'Dữ liệu Mở', icon: BarChart3, color: 'purple', href: '/open-data' }
  ];

  const advancedOperations = [
    { title: 'Quản lý IoT', icon: Wifi, color: 'blue', href: '/iot-management' },
    { title: 'Sự cố Đa ngành', icon: Users, color: 'orange', href: '/cross-sector' },
    { title: 'Báo cáo Nâng cao', icon: TrendingUp, color: 'indigo', href: '/advanced-reporting' },
    { title: 'Tương tác Đa kênh', icon: Activity, color: 'teal', href: '/multichannel' }
  ];

  return (
    <section className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
      <Card className="bg-gradient-to-r from-card via-card/95 to-accent/10 border-primary/20 shadow-elegant backdrop-blur-sm">
        <CardHeader className="pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-primary/10 backdrop-blur-sm">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl sm:text-2xl">Truy cập nhanh</CardTitle>
                <p className="text-muted-foreground text-sm mt-1">Chọn chức năng để bắt đầu</p>
              </div>
            </div>
            <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20">
              ✨ 8 Modules Mới
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Popular Functions */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-warning" />
              <h3 className="font-semibold text-lg">Chức năng phổ biến</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {popularFunctions.map((item, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  className="h-28 flex-col space-y-3 group relative overflow-hidden border-2 hover:border-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-glow"
                  onClick={() => {
                    logger.userAction('Navigate to module', { module: item.title, href: item.href });
                    navigate(item.href);
                  }}
                >
                  <item.icon className={`w-8 h-8 text-${item.color}-600 relative z-10 group-hover:scale-110 transition-transform duration-300`} />
                  <div className="relative z-10 text-center">
                    <span className="font-semibold text-sm block">{item.title}</span>
                    <span className="text-xs text-muted-foreground">{item.subtitle}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* System Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Core Management */}
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Quản lý Đô thị Cốt lõi
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {coreManagement.map((item, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    className="h-20 flex-col space-y-2 group hover:shadow-medium transition-all duration-300 hover:scale-105"
                    onClick={() => {
                      logger.userAction('Navigate to core management', { module: item.title, href: item.href });
                      navigate(item.href);
                    }}
                  >
                    <item.icon className={`w-5 h-5 text-${item.color}-600 group-hover:scale-110 transition-transform duration-300`} />
                    <span className="font-medium text-xs text-center">{item.title}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Advanced Operations */}
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Vận hành Nâng cao
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {advancedOperations.map((item, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    className="h-20 flex-col space-y-2 group hover:shadow-medium transition-all duration-300 hover:scale-105"
                    onClick={() => {
                      logger.userAction('Navigate to advanced operations', { module: item.title, href: item.href });
                      navigate(item.href);
                    }}
                  >
                    <item.icon className={`w-5 h-5 text-${item.color}-600 group-hover:scale-110 transition-transform duration-300`} />
                    <span className="font-medium text-xs text-center">{item.title}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}