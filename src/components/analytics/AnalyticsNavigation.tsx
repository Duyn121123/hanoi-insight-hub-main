import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  Eye, 
  AlertTriangle, 
  Car, 
  Wind, 
  Zap, 
  Brain, 
  BarChart3, 
  FileText, 
  TrendingUp, 
  Activity, 
  Users,
  PieChart,
  DollarSign,
  Database,
  Building2
} from 'lucide-react';

interface NavigationItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'primary' | 'analytics' | 'tools';
  color: string;
}

const navigationItems: NavigationItem[] = [
  // Primary city functions
  {
    id: 'smartcity',
    title: 'Thành phố thông minh',
    description: 'Dashboard tổng quan thành phố',
    icon: Eye,
    category: 'primary',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'emergency',
    title: 'Ứng phó khẩn cấp',
    description: 'Quản lý tình huống khẩn cấp',
    icon: AlertTriangle,
    category: 'primary',
    color: 'from-red-500 to-red-600'
  },
  {
    id: 'traffic',
    title: 'Giao thông',
    description: 'Phân tích lưu lượng giao thông',
    icon: Car,
    category: 'primary',
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'environment',
    title: 'Môi trường',
    description: 'Giám sát chất lượng môi trường',
    icon: Wind,
    category: 'primary',
    color: 'from-emerald-500 to-emerald-600'
  },
  
  // Analytics tools
  {
    id: 'realtime',
    title: 'Thời gian thực',
    description: 'Dữ liệu trực tiếp',
    icon: Zap,
    category: 'analytics',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'predictive',
    title: 'Dự đoán AI',
    description: 'Phân tích dự báo với AI',
    icon: Brain,
    category: 'analytics',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'visualization',
    title: 'Trực quan hóa',
    description: 'Biểu đồ và dashboard',
    icon: BarChart3,
    category: 'analytics',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    id: 'department-data',
    title: 'Khai thác Dữ liệu Sở/Ngành',
    description: 'Phân tích dữ liệu các Sở/Ngành',
    icon: Database,
    category: 'analytics',
    color: 'from-violet-500 to-violet-600'
  },
  {
    id: 'ward-data',
    title: 'Khai thác Dữ liệu Phường/Xã',
    description: 'Phân tích dữ liệu cấp phường/xã',
    icon: Building2,
    category: 'analytics',
    color: 'from-cyan-500 to-cyan-600'
  },
  {
    id: 'socioeconomic',
    title: 'Kinh tế - Xã hội',
    description: 'Phân tích kinh tế xã hội',
    icon: DollarSign,
    category: 'analytics',
    color: 'from-emerald-500 to-green-600'
  },
  {
    id: 'reports',
    title: 'Báo cáo',
    description: 'Tạo và quản lý báo cáo',
    icon: FileText,
    category: 'analytics',
    color: 'from-slate-500 to-slate-600'
  },
  
  // Additional tools
  {
    id: 'insights',
    title: 'Thông tin chi tiết',
    description: 'Phân tích sâu và khuyến nghị',
    icon: TrendingUp,
    category: 'tools',
    color: 'from-teal-500 to-teal-600'
  },
  {
    id: 'performance',
    title: 'Hiệu suất',
    description: 'Giám sát hiệu suất hệ thống',
    icon: Activity,
    category: 'tools',
    color: 'from-pink-500 to-pink-600'
  },
  {
    id: 'collaboration',
    title: 'Cộng tác',
    description: 'Làm việc nhóm và chia sẻ',
    icon: Users,
    category: 'tools',
    color: 'from-cyan-500 to-cyan-600'
  }
];

interface AnalyticsNavigationProps {
  selectedTab: string;
  onTabChange: (tab: string) => void;
}

export default function AnalyticsNavigation({ selectedTab, onTabChange }: AnalyticsNavigationProps) {
  const categories = {
    primary: 'Chức năng chính',
    analytics: 'Công cụ phân tích',
    tools: 'Tiện ích bổ sung'
  };

  const renderCategory = (category: keyof typeof categories) => {
    const items = navigationItems.filter(item => item.category === category);
    
    return (
      <div key={category} className="space-y-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-foreground">{categories[category]}</h3>
          <Badge variant="secondary" className="text-xs">{items.length}</Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = selectedTab === item.id;
            
            return (
              <Card
                key={item.id}
                className={cn(
                  "cursor-pointer transition-all duration-200 hover:scale-105 group",
                  isActive 
                    ? "ring-2 ring-primary shadow-lg" 
                    : "hover:shadow-md"
                )}
                onClick={() => onTabChange(item.id)}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Icon với gradient background */}
                    <div className={cn(
                      "w-12 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center",
                      item.color,
                      isActive ? "shadow-lg" : "group-hover:shadow-md"
                    )}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-1">
                      <h4 className={cn(
                        "font-medium text-sm leading-tight",
                        isActive ? "text-primary" : "text-foreground"
                      )}>
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Active indicator */}
                    {isActive && (
                      <div className="flex items-center gap-1 text-xs text-primary font-medium">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        Đang xem
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {Object.keys(categories).map(category => 
        renderCategory(category as keyof typeof categories)
      )}
    </div>
  );
}