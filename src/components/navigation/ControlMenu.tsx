import { useNavigate } from 'react-router-dom';
import QuickActionCard from '@/components/navigation/QuickActionCard';
import { 
  Database, 
  BarChart3, 
  Map, 
  FileText, 
  AlertTriangle,
  Settings,
  TrendingUp,
  Activity,
  Users,
  Zap,
  Car,
  Building2,
  Shield,
  Leaf,
  Brain,
  PhoneCall
} from 'lucide-react';
import { dashboardStats } from '@/data/mockData';

const menuItems = [
  {
    id: 'data',
    title: 'Quản lý dữ liệu',
    description: 'Thu thập, tích hợp và giám sát chất lượng dữ liệu từ 12 phường trung tâm Hà Nội',
    icon: Database,
    href: '/data',
    badge: { text: '12 phường', variant: 'default' as const },
    stats: [
      { label: 'Nguồn dữ liệu', value: '15' },
      { label: 'Phường kết nối', value: '12/12' }
    ]
  },
  {
    id: 'analytics',
    title: 'Phân tích thông minh',
    description: 'AI phân tích dữ liệu thành phố, dự báo xu hướng và hỗ trợ ra quyết định',
    icon: BarChart3,
    href: '/analytics',
    badge: { text: 'AI + ML', variant: 'outline' as const },
    stats: [
      { label: 'Mô hình AI', value: '8' },
      { label: 'Độ chính xác', value: '94.2%' }
    ]
  },
  {
    id: 'map',
    title: 'Bản đồ số Hà Nội',
    description: 'GIS tương tác hiển thị dữ liệu thời gian thực của 12 phường trung tâm',
    icon: Map,
    href: '/map',
    badge: { text: 'Real-time', variant: 'secondary' as const },
    stats: [
      { label: 'Phường giám sát', value: '12' },
      { label: 'Điểm dữ liệu', value: '1,250+' }
    ]
  },
  {
    id: 'reports',
    title: 'Báo cáo thông minh',
    description: 'Báo cáo tự động theo phường, xã với phân tích nhân quả bằng AI',
    icon: FileText,
    href: '/reports',
    badge: { text: 'Auto Gen', variant: 'default' as const },
    stats: [
      { label: 'Báo cáo/tháng', value: '48' },
      { label: 'Phường tham gia', value: '12' }
    ]
  },
  {
    id: 'alerts',
    title: 'Cảnh báo thông minh',
    description: 'Hệ thống cảnh báo tự động các sự cố, thiên tai và tình huống khẩn cấp',
    icon: AlertTriangle,
    href: '/alerts',
    badge: { text: `${dashboardStats.activeAlerts} cảnh báo`, variant: 'destructive' as const },
    stats: [
      { label: 'Cảnh báo hoạt động', value: dashboardStats.activeAlerts },
      { label: 'Phản hồi TB', value: '2.3 phút' }
    ]
  },
  {
    id: 'citizen-services',
    title: 'Dịch vụ công trực tuyến',
    description: 'Cổng dịch vụ công một cửa điện tử cho người dân 12 phường',
    icon: Users,
    href: '/citizen-services',
    badge: { text: '280+ dịch vụ', variant: 'default' as const },
    stats: [
      { label: 'Dịch vụ trực tuyến', value: '280' },
      { label: 'Tỷ lệ hài lòng', value: '96.8%' }
    ]
  },
  {
    id: 'emergency',
    title: 'Ứng cứu khẩn cấp 24/7',
    description: 'Hệ thống ứng cứu khẩn cấp tích hợp 113, 114, 115 cho toàn thành phố',
    icon: Shield,
    href: '/emergency',
    badge: { text: 'Hotline 113', variant: 'destructive' as const },
    stats: [
      { label: 'Thời gian ứng cứu', value: '3.8 phút' },
      { label: 'Đội ứng cứu', value: '45 đội' }
    ]
  },
  {
    id: 'transport',
    title: 'Giao thông thông minh',
    description: 'IoT + AI quản lý giao thông, xe buýt điện và hạ tầng giao thông',
    icon: Car,
    href: '/transport',
    badge: { text: 'IoT + AI', variant: 'secondary' as const },
    stats: [
      { label: 'Tốc độ TB', value: '28.5 km/h' },
      { label: 'Xe buýt điện', value: '156 xe' }
    ]
  },
  {
    id: 'energy',
    title: 'Năng lượng thông minh',
    description: 'Quản lý lưới điện thông minh, năng lượng tái tạo và giảm phát thải',
    icon: Leaf,
    href: '/energy',
    badge: { text: 'Green Energy', variant: 'outline' as const },
    stats: [
      { label: 'Tiết kiệm năng lượng', value: '15.4%' },
      { label: 'Giảm CO₂', value: '12.8%' }
    ]
  },
  {
    id: 'smart-buildings',
    title: 'Tòa nhà thông minh',
    description: 'Quản lý và tối ưu hóa các tòa nhà công cộng và dân dụng',
    icon: Building2,
    href: '/buildings',
    badge: { text: 'IoT Building', variant: 'secondary' as const },
    stats: [
      { label: 'Tòa nhà kết nối', value: '89' },
      { label: 'Tiết kiệm năng lượng', value: '22.1%' }
    ]
  },
  {
    id: 'ai-assistant',
    title: 'Trợ lý AI thành phố',
    description: 'Chatbot AI hỗ trợ người dân và cán bộ xử lý các vấn đề thành phố',
    icon: Brain,
    href: '/ai-assistant',
    badge: { text: 'GPT-4', variant: 'outline' as const },
    stats: [
      { label: 'Truy vấn/ngày', value: '2,840' },
      { label: 'Độ chính xác', value: '92.3%' }
    ]
  },
  {
    id: 'citizen-engagement',
    title: 'Tương tác người dân',
    description: 'Nền tảng phản hồi, khảo sát và tham gia ý kiến của người dân',
    icon: PhoneCall,
    href: '/engagement',
    badge: { text: 'Community', variant: 'default' as const },
    stats: [
      { label: 'Phản hồi/tháng', value: '1,580' },
      { label: 'Tỷ lệ giải quyết', value: '94.7%' }
    ]
  },
  {
    id: 'users',
    title: 'Quản lý người dùng',
    description: 'Quản lý tài khoản cán bộ, phân quyền và theo dõi hoạt động hệ thống',
    icon: Users,
    href: '/users',
    badge: { text: '485 users', variant: 'default' as const },
    stats: [
      { label: 'Người dùng hoạt động', value: '485' },
      { label: 'Phường tham gia', value: '12/12' }
    ]
  },
  {
    id: 'settings',
    title: 'Cấu hình hệ thống',
    description: 'Cài đặt hệ thống, tích hợp API và quản lý cấu hình toàn hệ thống',
    icon: Settings,
    href: '/settings',
    badge: { text: 'Admin', variant: 'outline' as const },
    stats: [
      { label: 'API tích hợp', value: '15' },
      { label: 'Uptime', value: '99.2%' }
    ]
  }
];

export default function ControlMenu() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Hệ thống quản lý thông minh Hà Nội
            </h1>
            <p className="text-muted-foreground mt-3 text-lg max-w-2xl mx-auto">
              Nền tảng điều hành thông minh cho 12 phường trung tâm thành phố Hà Nội
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-3 bg-success/10 px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <span className="font-medium text-success-foreground">12/12 phường kết nối</span>
          </div>
          <div className="flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-full">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="font-medium text-primary-foreground">Dữ liệu thời gian thực</span>
          </div>
          <div className="flex items-center gap-3 bg-warning/10 px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="font-medium text-warning-foreground">14 chức năng chính</span>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="mb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-3">Chức năng hệ thống</h2>
          <p className="text-muted-foreground">Truy cập nhanh các module quản lý thông minh</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden"
            >
              <QuickActionCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                href={item.href}
                badge={item.badge}
                stats={item.stats}
                onClick={() => navigate(item.href)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="bg-gradient-to-r from-accent/10 via-primary/5 to-accent/10 rounded-3xl border border-primary/20 shadow-elegant overflow-hidden">
        <div className="p-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Trạng thái hệ thống Hà Nội</h3>
              <p className="text-muted-foreground text-lg">
                Tất cả dịch vụ đang hoạt động bình thường - 12 phường đã kết nối thành công
              </p>
            </div>
            <div className="flex items-center gap-3 bg-success/10 px-6 py-3 rounded-full">
              <div className="w-4 h-4 bg-success rounded-full animate-pulse"></div>
              <span className="font-semibold text-success text-lg">Hệ thống ổn định</span>
            </div>
          </div>
          
          {/* Service Status Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            <div className="text-center p-4 bg-card/50 rounded-xl border border-success/20 hover:shadow-soft transition-all duration-300">
              <div className="w-4 h-4 bg-success rounded-full mx-auto mb-3 animate-pulse"></div>
              <p className="text-sm font-semibold text-foreground mb-1">API Gateway</p>
              <p className="text-xs text-success">100% Uptime</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-xl border border-success/20 hover:shadow-soft transition-all duration-300">
              <div className="w-4 h-4 bg-success rounded-full mx-auto mb-3 animate-pulse"></div>
              <p className="text-sm font-semibold text-foreground mb-1">Database</p>
              <p className="text-xs text-success">99.9% Uptime</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-xl border border-success/20 hover:shadow-soft transition-all duration-300">
              <div className="w-4 h-4 bg-success rounded-full mx-auto mb-3 animate-pulse"></div>
              <p className="text-sm font-semibold text-foreground mb-1">AI Services</p>
              <p className="text-xs text-success">Active</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-xl border border-primary/20 hover:shadow-soft transition-all duration-300">
              <div className="w-4 h-4 bg-primary rounded-full mx-auto mb-3 animate-pulse"></div>
              <p className="text-sm font-semibold text-foreground mb-1">IoT Network</p>
              <p className="text-xs text-primary">1,250 devices</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-xl border border-warning/20 hover:shadow-soft transition-all duration-300">
              <div className="w-4 h-4 bg-warning rounded-full mx-auto mb-3"></div>
              <p className="text-sm font-semibold text-foreground mb-1">Analytics</p>
              <p className="text-xs text-warning">Processing</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-xl border border-success/20 hover:shadow-soft transition-all duration-300">
              <div className="w-4 h-4 bg-success rounded-full mx-auto mb-3 animate-pulse"></div>
              <p className="text-sm font-semibold text-foreground mb-1">Storage</p>
              <p className="text-xs text-success">85% Used</p>
            </div>
          </div>
        </div>
        
        {/* Enhanced Quick Stats */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 border-t border-primary/10">
          <h4 className="text-xl font-bold text-foreground mb-6 text-center">Thống kê tổng quan</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="text-center p-4 bg-card/60 rounded-xl border border-primary/20 hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold text-primary mb-2">12</div>
              <p className="text-sm font-medium text-muted-foreground">Phường kết nối</p>
              <div className="w-full bg-primary/20 rounded-full h-2 mt-2">
                <div className="bg-primary h-2 rounded-full w-full"></div>
              </div>
            </div>
            <div className="text-center p-4 bg-card/60 rounded-xl border border-success/20 hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold text-success mb-2">98.7%</div>
              <p className="text-sm font-medium text-muted-foreground">Uptime hệ thống</p>
              <div className="w-full bg-success/20 rounded-full h-2 mt-2">
                <div className="bg-success h-2 rounded-full w-[98.7%]"></div>
              </div>
            </div>
            <div className="text-center p-4 bg-card/60 rounded-xl border border-warning/20 hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold text-warning mb-2">1,250</div>
              <p className="text-sm font-medium text-muted-foreground">Thiết bị IoT</p>
              <div className="w-full bg-warning/20 rounded-full h-2 mt-2">
                <div className="bg-warning h-2 rounded-full w-[85%]"></div>
              </div>
            </div>
            <div className="text-center p-4 bg-card/60 rounded-xl border border-primary/20 hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold text-primary mb-2">485</div>
              <p className="text-sm font-medium text-muted-foreground">Người dùng</p>
              <div className="w-full bg-primary/20 rounded-full h-2 mt-2">
                <div className="bg-primary h-2 rounded-full w-[75%]"></div>
              </div>
            </div>
            <div className="text-center p-4 bg-card/60 rounded-xl border border-success/20 hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold text-success mb-2">15.4%</div>
              <p className="text-sm font-medium text-muted-foreground">Tiết kiệm năng lượng</p>
              <div className="w-full bg-success/20 rounded-full h-2 mt-2">
                <div className="bg-success h-2 rounded-full w-[15.4%]"></div>
              </div>
            </div>
            <div className="text-center p-4 bg-card/60 rounded-xl border border-primary/20 hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold text-primary mb-2">280+</div>
              <p className="text-sm font-medium text-muted-foreground">Dịch vụ công</p>
              <div className="w-full bg-primary/20 rounded-full h-2 mt-2">
                <div className="bg-primary h-2 rounded-full w-[95%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}