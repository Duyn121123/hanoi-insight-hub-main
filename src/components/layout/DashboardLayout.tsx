import { useState, useEffect } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Breadcrumb from '@/components/navigation/Breadcrumb';
import QuickActionsMenu from '@/components/navigation/QuickActionsMenu';
import UserMenu from '@/components/auth/UserMenu';
import { 
  Menu, 
  Home, 
  Database, 
  BarChart3, 
  Map, 
  FileText, 
  AlertTriangle,
  Settings,
  Users,
  Activity,
  TrendingUp,
  Bell,
  User,
  Brain,
  Zap,
  UserSearch,
  BrainCircuit,
  Wifi,
  Globe,
  MessageSquare,
  Building,
  Target
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { icon: Home, label: 'Tổng quan', href: '/', id: 'overview' },
  { icon: Database, label: 'Quản lý dữ liệu', href: '/data', id: 'data' },
  { icon: BarChart3, label: 'Lắng nghe thông tin', href: '/unified-dashboard', id: 'unified-dashboard' },
  { icon: Building, label: 'Khai thác dữ liệu Sở/Ngành', href: '/department-data-exploration', id: 'department-data-exploration' },
  { icon: Globe, label: 'Crawl dữ liệu Hà Nội', href: '/crawl-data', id: 'crawl-data' },
  { icon: MessageSquare, label: 'Lắng nghe MXH & Báo chí', href: '/social-media-monitoring', id: 'social-media-monitoring' },
  { icon: BarChart3, label: 'Giám sát Tích hợp', href: '/integrated-monitoring', id: 'integrated-monitoring' },
  { icon: BarChart3, label: 'Dashboard phân tích', href: '/analytics', id: 'analytics' },
  { icon: Target, label: 'CĐS: Hiện trạng & Nhiệm vụ', href: '/digital-transformation', id: 'digital-transformation' },
  { icon: Map, label: 'Bản đồ GIS', href: '/map', id: 'map' },
  { icon: FileText, label: 'Báo cáo', href: '/reports', id: 'reports' },
  { icon: AlertTriangle, label: 'Cảnh báo', href: '/alerts', id: 'alerts' },
  { icon: Users, label: 'Dịch vụ công dân', href: '/citizen-services', id: 'citizen-services' },
  { icon: Activity, label: 'Ứng cứu khẩn cấp', href: '/emergency', id: 'emergency' },
  { icon: TrendingUp, label: 'Giao thông thông minh', href: '/transport', id: 'transport' },
  { icon: Zap, label: 'Năng lượng thông minh', href: '/energy', id: 'energy' },
  { icon: Wifi, label: 'Quản lý IoT', href: '/iot-management', id: 'iot-management' },
  { icon: Brain, label: 'Họp thông minh AI', href: '/meetings', id: 'meetings' },
  { icon: UserSearch, label: 'Phân tích 360° Người dân', href: '/citizen-analytics', id: 'citizen-analytics' },
  { icon: BrainCircuit, label: 'AI Nguồn nhân lực', href: '/hr-analytics', id: 'hr-analytics' },
  { icon: AlertTriangle, label: 'Quản lý Tài sản Đô thị', href: '/urban-assets', id: 'urban-assets' },
  { icon: AlertTriangle, label: 'An ninh Mạng', href: '/cybersecurity', id: 'cybersecurity' },
  { icon: AlertTriangle, label: 'Môi trường Nâng cao', href: '/environmental', id: 'environmental' },
  { icon: Database, label: 'Dữ liệu Mở', href: '/open-data', id: 'open-data' },
  { icon: Users, label: 'Vận hành Sự cố Đa ngành', href: '/cross-sector', id: 'cross-sector' },
  { icon: TrendingUp, label: 'Báo cáo Nâng cao', href: '/advanced-reporting', id: 'advanced-reporting' },
  { icon: Brain, label: 'Dịch vụ Xã hội Số', href: '/digital-services', id: 'digital-services' },
  { icon: Activity, label: 'Tương tác Đa kênh', href: '/multichannel', id: 'multichannel' },
  { icon: Settings, label: 'Quản trị hệ thống', href: '/system-admin', id: 'system-admin' },
  { icon: User, label: 'Quản lý người dùng', href: '/users', id: 'users' },
  { icon: Settings, label: 'Cấu hình hệ thống', href: '/settings', id: 'settings' },
];

export default function DashboardLayout() {
  const location = useLocation();
  const [activeItem, setActiveItem] = useState('overview');

  // Update active item based on current route
  useEffect(() => {
    const currentItem = sidebarItems.find(item => item.href === location.pathname);
    if (currentItem) {
      setActiveItem(currentItem.id);
    }
  }, [location.pathname]);

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-gradient-primary">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-colors">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">Smart Hanoi</h2>
            <p className="text-white/80 text-sm">Hệ thống quản lý dữ liệu</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <Link
              key={item.id}
              to={item.href}
              onClick={() => setActiveItem(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 group",
                isActive 
                  ? "bg-white/20 text-white shadow-soft backdrop-blur-sm" 
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {/* Active indicator */}
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 text-white/80 text-sm">
          <TrendingUp className="w-4 h-4" />
          <span>Hà Nội Smart City 2024</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:w-72">
        <SidebarContent />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4 border-b bg-card shadow-soft">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <Link to="/" className="text-xl font-bold text-foreground">Smart Hanoi</Link>
          </div>
          
          <div className="flex items-center gap-2">
            <QuickActionsMenu />
            <Button variant="outline" size="icon">
              <Bell className="w-4 h-4" />
            </Button>
            <UserMenu />
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block lg:pl-72">
        <div className="flex items-center justify-between p-6 border-b bg-card/50 backdrop-blur-sm">
          <div className="flex-1">
            {/* Breadcrumb will be shown here */}
          </div>
          
          <div className="flex items-center gap-3">
            <QuickActionsMenu />
            <Button variant="outline" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full"></span>
            </Button>
            <UserMenu />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-72 w-full">
        <main className="min-h-screen w-full">
          {/* Breadcrumb for pages other than home */}
          {location.pathname !== '/' && (
            <div className="p-6 pb-0">
              <Breadcrumb />
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}