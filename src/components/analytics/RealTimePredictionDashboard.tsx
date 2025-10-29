import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Car,
  Flame,
  Users,
  AlertTriangle,
  Clock,
  MapPin,
  TrendingUp,
  Bell,
  Target,
  Activity
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface RealTimePrediction {
  id: string;
  type: 'traffic_jam' | 'fire_risk' | 'service_surge';
  title: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  timeToEvent: number;
  description: string;
  actionRequired: boolean;
  timestamp: Date;
}

export default function RealTimePredictionDashboard() {
  const [predictions, setPredictions] = useState<RealTimePrediction[]>([]);
  const [isLiveMode, setIsLiveMode] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate real-time predictions
    const generatePrediction = (): RealTimePrediction => {
      const types = ['traffic_jam', 'fire_risk', 'service_surge'] as const;
      const severities = ['low', 'medium', 'high', 'critical'] as const;
      const locations = [
        'Ngã tư Láng Hạ - Thái Hà',
        'Khu công nghiệp Thăng Long',
        'Bệnh viện Bạch Mai',
        'Trung tâm Hà Nội',
        'Khu vực Cầu Giấy',
        'Quận Ba Đình'
      ];

      const type = types[Math.floor(Math.random() * types.length)];
      const severity = severities[Math.floor(Math.random() * severities.length)];
      const location = locations[Math.floor(Math.random() * locations.length)];

      const predictionData = {
        traffic_jam: {
          title: 'Dự báo ùn tắc giao thông',
          description: 'Phát hiện pattern ùn tắc sắp xảy ra dựa trên lưu lượng xe hiện tại và thời tiết'
        },
        fire_risk: {
          title: 'Cảnh báo nguy cơ cháy nổ',
          description: 'Các yếu tố môi trường và hoạt động cho thấy nguy cơ cháy tăng cao'
        },
        service_surge: {
          title: 'Dự đoán tăng đột biến dịch vụ',
          description: 'Nhu cầu sử dụng dịch vụ công dự kiến tăng đột biến trong thời gian tới'
        }
      };

      return {
        id: Math.random().toString(36).substr(2, 9),
        type,
        title: predictionData[type].title,
        location,
        severity,
        confidence: Math.floor(Math.random() * 30) + 70,
        timeToEvent: Math.floor(Math.random() * 60) + 15,
        description: predictionData[type].description,
        actionRequired: severity === 'high' || severity === 'critical',
        timestamp: new Date()
      };
    };

    // Initial predictions
    setPredictions([
      generatePrediction(),
      generatePrediction(),
      generatePrediction()
    ]);

    if (isLiveMode) {
      const interval = setInterval(() => {
        const newPrediction = generatePrediction();
        
        setPredictions(prev => [newPrediction, ...prev.slice(0, 9)]);
        
        if (newPrediction.actionRequired) {
          toast({
            title: "🚨 Cảnh báo mới",
            description: `${newPrediction.title} tại ${newPrediction.location}`,
            variant: newPrediction.severity === 'critical' ? 'destructive' : 'default'
          });
        }
      }, 15000);

      return () => clearInterval(interval);
    }
  }, [isLiveMode, toast]);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const getPredictionIcon = (type: string) => {
    switch (type) {
      case 'traffic_jam': return Car;
      case 'fire_risk': return Flame;
      case 'service_surge': return Users;
      default: return AlertTriangle;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-50';
      case 'high': return 'border-orange-500 bg-orange-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-green-500 bg-green-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const criticalCount = predictions.filter(p => p.severity === 'critical').length;
  const highCount = predictions.filter(p => p.severity === 'high').length;

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Dashboard Dự báo Real-time
          </h3>
          <p className="text-sm text-muted-foreground">
            Giám sát và cảnh báo proactive 24/7
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant={criticalCount > 0 ? 'destructive' : 'secondary'}>
            {criticalCount} Nghiêm trọng
          </Badge>
          <Badge variant={highCount > 0 ? 'destructive' : 'outline'}>
            {highCount} Cao
          </Badge>
          <Button
            variant={isLiveMode ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIsLiveMode(!isLiveMode)}
            className="gap-2"
          >
            <Bell className="w-4 h-4" />
            {isLiveMode ? 'Live ON' : 'Live OFF'}
          </Button>
        </div>
      </div>

      {/* Critical Alerts */}
      {predictions.filter(p => p.severity === 'critical').length > 0 && (
        <Alert className="border-red-500 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>Cảnh báo khẩn cấp:</strong> {predictions.filter(p => p.severity === 'critical').length} dự đoán mức độ nghiêm trọng cần xử lý ngay lập tức!
          </AlertDescription>
        </Alert>
      )}

      {/* Predictions Grid */}
      <div className="grid gap-3">
        {predictions.map((prediction) => {
          const Icon = getPredictionIcon(prediction.type);
          const timeAgo = Math.floor((Date.now() - prediction.timestamp.getTime()) / 1000);
          
          return (
            <Card 
              key={prediction.id} 
              className={`border-l-4 transition-all duration-300 hover:shadow-md ${getSeverityColor(prediction.severity)}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="flex flex-col items-center gap-1">
                      <Icon className="w-5 h-5" />
                      <span className="text-lg">{getSeverityIcon(prediction.severity)}</span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm">{prediction.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {prediction.confidence}% tin cậy
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-2">
                        {prediction.description}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{prediction.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>Trong {prediction.timeToEvent} phút</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>{timeAgo < 60 ? `${timeAgo}s` : `${Math.floor(timeAgo / 60)}m`} trước</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {prediction.actionRequired && (
                    <Button size="sm" variant="destructive" className="text-xs">
                      Hành động
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {predictions.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Không có dự đoán nào trong thời gian này
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Hệ thống đang giám sát và sẽ cảnh báo khi phát hiện pattern bất thường
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}