import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  X, 
  ArrowRight, 
  ArrowLeft,
  MapPin,
  BarChart3,
  Settings,
  Users,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logger from '@/utils/logger';

interface TourStep {
  id: string;
  title: string;
  description: string;
  target?: string;
  icon: React.ElementType;
  action?: {
    label: string;
    path: string;
  };
}

const tourSteps: TourStep[] = [
  {
    id: 'welcome',
    title: 'Chào mừng đến với Smart Hanoi!',
    description: 'Hệ thống quản lý thông minh thành phố Hà Nội. Hãy cùng khám phá các tính năng chính.',
    icon: Users,
  },
  {
    id: 'dashboard',
    title: 'Trang chủ thông minh',
    description: 'Theo dõi tổng quan tình hình thành phố và truy cập nhanh các chức năng.',
    icon: BarChart3,
    target: 'dashboard-overview'
  },
  {
    id: 'map',
    title: 'Bản đồ GIS & Digital Twin',
    description: 'Visualize dữ liệu thành phố trên bản đồ 3D với công nghệ digital twin.',
    icon: MapPin,
    action: {
      label: 'Xem bản đồ',
      path: '/map'
    }
  },
  {
    id: 'analytics',
    title: 'Phân tích & Báo cáo',
    description: 'AI-powered analytics cho insights sâu về dữ liệu thành phố.',
    icon: BarChart3,
    action: {
      label: 'Xem analytics',
      path: '/analytics'
    }
  },
  {
    id: 'settings',
    title: 'Cài đặt & Tùy chỉnh',
    description: 'Personalize trải nghiệm và cấu hình hệ thống theo nhu cầu.',
    icon: Settings,
    action: {
      label: 'Vào cài đặt',
      path: '/settings'
    }
  }
];

interface OnboardingTourProps {
  onComplete: () => void;
  onSkip: () => void;
}

export function OnboardingTour({ onComplete, onSkip }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const progress = ((currentStep + 1) / tourSteps.length) * 100;
  const isLastStep = currentStep === tourSteps.length - 1;
  const isFirstStep = currentStep === 0;

  useEffect(() => {
    logger.info('Onboarding tour started', { totalSteps: tourSteps.length });
  }, []);

  const handleNext = () => {
    if (isLastStep) {
      handleComplete();
    } else {
      setCurrentStep(prev => prev + 1);
      logger.userAction('Onboarding step completed', { 
        step: currentStep + 1, 
        stepId: tourSteps[currentStep].id 
      });
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    logger.userAction('Onboarding tour completed', { completedSteps: currentStep + 1 });
    onComplete();
  };

  const handleSkip = () => {
    logger.userAction('Onboarding tour skipped', { atStep: currentStep + 1 });
    onSkip();
  };

  const handleActionClick = (action: TourStep['action']) => {
    if (action) {
      logger.userAction('Onboarding action clicked', { action: action.label, path: action.path });
      navigate(action.path);
      onComplete();
    }
  };

  const currentStepData = tourSteps[currentStep];
  const StepIcon = currentStepData.icon;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md animate-fade-in">
        <CardHeader className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute -right-2 -top-2 h-6 w-6"
            onClick={handleSkip}
          >
            <X className="h-4 w-4" />
          </Button>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <StepIcon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Bước {currentStep + 1}</span>
                <span>{tourSteps.length} bước</span>
              </div>
            </div>
          </div>

          <CardTitle className="text-lg">{currentStepData.title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            {currentStepData.description}
          </p>

          {currentStepData.action && (
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleActionClick(currentStepData.action)}
            >
              {currentStepData.action.label}
            </Button>
          )}

          <div className="flex gap-2">
            {!isFirstStep && (
              <Button variant="outline" onClick={handlePrevious} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Quay lại
              </Button>
            )}
            
            <Button onClick={handleNext} className="flex-1">
              {isLastStep ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Hoàn thành
                </>
              ) : (
                <>
                  Tiếp theo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>

          <div className="flex justify-center">
            <Button variant="ghost" size="sm" onClick={handleSkip}>
              Bỏ qua hướng dẫn
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default OnboardingTour;