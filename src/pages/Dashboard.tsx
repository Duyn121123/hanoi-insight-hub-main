import { useState, useEffect, memo } from 'react';
import { 
  Users, 
  Wind,
  Car,
  AlertTriangle,
  Zap,
  Waves,
  Leaf,
  Building2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logger from '@/utils/logger';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import OnboardingTour from '@/components/onboarding/OnboardingTour';
import AppHeader from '@/components/layout/AppHeader';
import ControlMenu from '@/components/navigation/ControlMenu';
import MetricCard from '@/components/dashboard/MetricCard';
import HeroSection from '@/components/dashboard/HeroSection';
import QuickActionsSection from '@/components/dashboard/QuickActionsSection';
import StatusOverview from '@/components/dashboard/StatusOverview';
import QuickStatsGrid from '@/components/dashboard/QuickStatsGrid';
import BackgroundElements from '@/components/dashboard/BackgroundElements';

const Dashboard = memo(() => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('hanoi-onboarding-completed');
  });
  const navigate = useNavigate();
  
  // Enable keyboard navigation
  useKeyboardNavigation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute instead of every second
    return () => clearInterval(timer);
  }, []);

  const quickStats = [
    {
      title: "Dân số thành phố",
      value: "8.4M",
      icon: Users,
      change: { value: "+2.3%", type: 'increase' as const },
      variant: 'default' as const,
      description: "Tăng trưởng dân số"
    },
    {
      title: "Chất lượng không khí",
      value: "Tốt",
      icon: Wind,
      change: { value: "AQI: 45", type: 'neutral' as const },
      variant: 'success' as const,
      description: "Chỉ số AQI hôm nay"
    },
    {
      title: "Giao thông",
      value: "Thông thoáng",
      icon: Car,
      change: { value: "Giảm 5%", type: 'decrease' as const },
      variant: 'warning' as const,
      description: "So với hôm qua"
    },
    {
      title: "Tình trạng an ninh",
      value: "An toàn",
      icon: AlertTriangle,
      change: { value: "0 cảnh báo", type: 'neutral' as const },
      variant: 'success' as const,
      description: "Không có sự cố"
    }
  ];

  const cityMetrics = [
    {
      title: "Năng lượng tiêu thụ",
      value: 1850,
      maxValue: 2500,
      unit: "MW",
      icon: Zap,
      status: 'good' as const,
      trend: { direction: 'down' as const, value: 5.2 },
      description: "Tiết kiệm năng lượng hiệu quả"
    },
    {
      title: "Xử lý nước thải",
      value: 85.6,
      maxValue: 100,
      unit: "%",
      icon: Waves,
      status: 'good' as const,
      trend: { direction: 'up' as const, value: 2.1 },
      description: "Đạt chuẩn môi trường"
    },
    {
      title: "Độ phủ xanh",
      value: 42.3,
      maxValue: 50,
      unit: "%",
      icon: Leaf,
      status: 'good' as const,
      trend: { direction: 'up' as const, value: 1.8 },
      description: "Cây xanh công viên"
    },
    {
      title: "Dịch vụ công",
      value: 94.7,
      maxValue: 100,
      unit: "%",
      icon: Building2,
      status: 'good' as const,
      trend: { direction: 'up' as const, value: 3.2 },
      description: "Tỷ lệ hài lòng người dân"
    }
  ];

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Chào buổi sáng";
    if (hour < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('hanoi-onboarding-completed', 'true');
    setShowOnboarding(false);
    logger.userAction('Onboarding completed successfully');
  };

  const handleOnboardingSkip = () => {
    localStorage.setItem('hanoi-onboarding-completed', 'true');
    setShowOnboarding(false);
    logger.userAction('Onboarding skipped by user');
  };

  return (
    <>
      {showOnboarding && (
        <OnboardingTour 
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
        />
      )}
      
      <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-background via-accent/5 to-primary/5">
        <BackgroundElements />

        <div className="relative z-10 max-w-7xl mx-auto">
          <AppHeader />
          
          <HeroSection currentTime={currentTime} getGreeting={getGreeting} />

          <div className="px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-12 pb-16">
            <QuickActionsSection />
            <StatusOverview currentTime={currentTime} />
            <QuickStatsGrid stats={quickStats} />

            {/* City Metrics */}
            <section className="animate-fade-in" style={{ animationDelay: '1.2s' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cityMetrics.map((metric, index) => (
                  <MetricCard
                    key={index}
                    title={metric.title}
                    value={metric.value}
                    maxValue={metric.maxValue}
                    unit={metric.unit}
                    icon={metric.icon}
                    status={metric.status}
                    trend={metric.trend}
                    description={metric.description}
                  />
                ))}
              </div>
            </section>

            {/* Control Menu */}
            <section className="animate-fade-in" style={{ animationDelay: '1.4s' }}>
              <ControlMenu />
            </section>

            {/* Footer */}
            <footer className="text-center py-8 animate-fade-in" style={{ animationDelay: '1.6s' }}>
              <p className="text-muted-foreground text-sm">
                © 2024 Hệ thống quản lý thông minh Hà Nội • Phiên bản 2.1.0 • 8 modules mới
              </p>
            </footer>
          </div>
        </div>
      </div>
    </>
  );
});

Dashboard.displayName = 'Dashboard';

export default Dashboard;