import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  AlertTriangle, 
  Clock, 
  TrendingUp, 
  Users,
  MessageSquare,
  Phone,
  Mail,
  Zap,
  Target,
  Shield,
  CheckCircle
} from 'lucide-react';

interface CrisisAlert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  detected_at: string;
  status: 'active' | 'monitoring' | 'resolved';
  sentiment_score: number;
  reach_estimate: number;
  tags: string[];
}

interface ResponseTemplate {
  id: string;
  title: string;
  content: string;
  category: string;
  usage_count: number;
}

interface CrisisManagementPanelProps {
  onCrisisDetected?: (crisis: CrisisAlert) => void;
}

export const CrisisManagementPanel = ({ onCrisisDetected }: CrisisManagementPanelProps) => {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<CrisisAlert[]>([]);
  const [templates, setTemplates] = useState<ResponseTemplate[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [escalationLevel, setEscalationLevel] = useState<'normal' | 'elevated' | 'high'>('normal');

  useEffect(() => {
    loadMockData();
    // Simulate real-time monitoring
    const interval = setInterval(() => {
      if (isMonitoring) {
        checkForNewAlerts();
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const loadMockData = () => {
    const mockAlerts: CrisisAlert[] = [
      {
        id: '1',
        title: 'Bức xúc về tình trạng giao thông',
        description: 'Phát hiện sự gia tăng 300% các bài đăng tiêu cực về kẹt xe tại khu vực Giải Phóng',
        severity: 'high',
        source: 'Social Media',
        detected_at: '2024-01-08 14:30:00',
        status: 'active',
        sentiment_score: -0.8,
        reach_estimate: 25000,
        tags: ['giao thông', 'kẹt xe', 'giải phóng']
      },
      {
        id: '2',
        title: 'Phản ứng tích cực về chính sách môi trường',
        description: 'Sentiment tích cực tăng 150% về các biện pháp cải thiện chất lượng không khí',
        severity: 'low',
        source: 'News Media',
        detected_at: '2024-01-08 13:15:00',
        status: 'monitoring',
        sentiment_score: 0.7,
        reach_estimate: 45000,
        tags: ['môi trường', 'chính sách', 'không khí']
      },
      {
        id: '3',
        title: 'Tin đồn thất thiệt về dự án xây dựng',
        description: 'Phát hiện thông tin sai lệch lan truyền về dự án metro tuyến 3',
        severity: 'critical',
        source: 'Multiple Platforms',
        detected_at: '2024-01-08 12:00:00',
        status: 'active',
        sentiment_score: -0.9,
        reach_estimate: 100000,
        tags: ['metro', 'tin đồn', 'xây dựng']
      }
    ];

    const mockTemplates: ResponseTemplate[] = [
      {
        id: '1',
        title: 'Phản hồi về giao thông',
        content: 'Cảm ơn bạn đã chia sẻ ý kiến về tình hình giao thông. Chúng tôi đang triển khai các giải pháp cải thiện...',
        category: 'Giao thông',
        usage_count: 45
      },
      {
        id: '2',
        title: 'Clarification về tin đồn',
        content: 'Chúng tôi xin làm rõ thông tin chính xác về dự án. Theo kế hoạch đã được phê duyệt...',
        category: 'Tin đồn',
        usage_count: 23
      },
      {
        id: '3',
        title: 'Cảm ơn phản hồi tích cực',
        content: 'Xin cảm ơn sự ủng hộ của người dân về chính sách. Chúng tôi sẽ tiếp tục nỗ lực...',
        category: 'Tích cực',
        usage_count: 67
      }
    ];

    setAlerts(mockAlerts);
    setTemplates(mockTemplates);
  };

  const checkForNewAlerts = () => {
    // Simulate random new alert detection
    if (Math.random() < 0.1) { // 10% chance every 30 seconds
      const newAlert: CrisisAlert = {
        id: Date.now().toString(),
        title: 'Phát hiện vấn đề mới',
        description: 'Hệ thống AI đã phát hiện một xu hướng bất thường cần theo dõi',
        severity: Math.random() > 0.7 ? 'high' : 'medium',
        source: 'AI Detection',
        detected_at: new Date().toISOString(),
        status: 'active',
        sentiment_score: -0.5,
        reach_estimate: Math.floor(Math.random() * 50000) + 10000,
        tags: ['ai-detected', 'monitoring']
      };

      setAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep only 10 most recent
      
      if (onCrisisDetected) {
        onCrisisDetected(newAlert);
      }

      toast({
        title: "🚨 Cảnh báo mới",
        description: newAlert.title,
        variant: newAlert.severity === 'critical' || newAlert.severity === 'high' ? 'destructive' : 'default',
      });
    }
  };

  const handleEscalate = async (alertId: string) => {
    try {
      // In real implementation, this would call an API
      const alert = alerts.find(a => a.id === alertId);
      if (!alert) return;

      // Simulate escalation workflow
      toast({
        title: "Đã leo thang",
        description: `Cảnh báo "${alert.title}" đã được chuyển cho cấp cao hơn`,
      });

      // Update alert status
      setAlerts(prev => prev.map(a => 
        a.id === alertId 
          ? { ...a, status: 'monitoring' as const }
          : a
      ));
    } catch (error) {
      console.error('Error escalating alert:', error);
      toast({
        title: "Lỗi",
        description: "Không thể leo thang cảnh báo",
        variant: "destructive",
      });
    }
  };

  const handleResolve = (alertId: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === alertId 
        ? { ...a, status: 'resolved' as const }
        : a
    ));

    toast({
      title: "Đã giải quyết",
      description: "Cảnh báo đã được đánh dấu là đã giải quyết",
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-700 bg-red-100 border-red-300';
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'critical': return 'Nghiêm trọng';
      case 'high': return 'Cao';
      case 'medium': return 'Trung bình';
      default: return 'Thấp';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-600 bg-red-100';
      case 'monitoring': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-green-600 bg-green-100';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Đang xử lý';
      case 'monitoring': return 'Theo dõi';
      default: return 'Đã giải quyết';
    }
  };

  const activeAlerts = alerts.filter(a => a.status === 'active');
  const criticalAlerts = activeAlerts.filter(a => a.severity === 'critical');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Quản lý Khủng hoảng</h3>
          <p className="text-muted-foreground">Phát hiện và xử lý các vấn đề cần can thiệp ngay</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className={isMonitoring ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}>
            {isMonitoring ? '🟢 Đang giám sát' : '🔴 Đã tắt'}
          </Badge>
          <Button
            onClick={() => setIsMonitoring(!isMonitoring)}
            variant={isMonitoring ? 'outline' : 'default'}
          >
            {isMonitoring ? 'Tắt giám sát' : 'Bật giám sát'}
          </Button>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {criticalAlerts.length > 0 && (
        <Alert className="border-red-500 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>⚠️ CẢNH BÁO NGHIÊM TRỌNG:</strong> Có {criticalAlerts.length} vấn đề cần xử lý ngay lập tức!
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cảnh báo Hoạt động</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{activeAlerts.length}</div>
            <p className="text-xs text-muted-foreground">
              {criticalAlerts.length} nghiêm trọng
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Thời gian Phản hồi</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 phút</div>
            <p className="text-xs text-muted-foreground">
              Trung bình trong 24h
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tỷ lệ Giải quyết</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">94%</div>
            <p className="text-xs text-muted-foreground">
              Trong tuần qua
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mức độ Leo thang</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {escalationLevel === 'normal' ? '🟢' : escalationLevel === 'elevated' ? '🟡' : '🔴'}
            </div>
            <p className="text-xs text-muted-foreground">
              {escalationLevel === 'normal' ? 'Bình thường' : 
               escalationLevel === 'elevated' ? 'Nâng cao' : 'Cao'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Active Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="mr-2 h-5 w-5 text-red-600" />
              Cảnh báo Hoạt động
            </CardTitle>
            <CardDescription>Các vấn đề cần xử lý ngay lập tức</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              <div className="space-y-4">
                {alerts.filter(a => a.status === 'active').map((alert) => (
                  <Card key={alert.id} className={`border-l-4 ${
                    alert.severity === 'critical' ? 'border-l-red-500' :
                    alert.severity === 'high' ? 'border-l-orange-500' :
                    alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <Badge className={getSeverityColor(alert.severity)}>
                              {getSeverityLabel(alert.severity)}
                            </Badge>
                            <Badge variant="outline" className="ml-2">
                              {alert.source}
                            </Badge>
                            <Badge className={`ml-2 ${getStatusColor(alert.status)}`}>
                              {getStatusLabel(alert.status)}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-lg">{alert.title}</h4>
                          <p className="text-sm text-muted-foreground mt-2 mb-3">
                            {alert.description}
                          </p>
                          
                          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                            <span>Phát hiện: {new Date(alert.detected_at).toLocaleString('vi-VN')}</span>
                            <span>Tiếp cận: {alert.reach_estimate.toLocaleString()} người</span>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 mb-3">
                            {alert.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              onClick={() => handleEscalate(alert.id)}
                              className="bg-orange-100 text-orange-600 hover:bg-orange-200"
                            >
                              <TrendingUp className="mr-1 h-3 w-3" />
                              Leo thang
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleResolve(alert.id)}
                            >
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Giải quyết
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {alerts.filter(a => a.status === 'active').length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                    <p className="text-muted-foreground">Không có cảnh báo hoạt động</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Response Templates & Tools */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageSquare className="mr-2 h-5 w-5" />
              Công cụ Phản hồi
            </CardTitle>
            <CardDescription>Templates và công cụ xử lý khủng hoảng</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Quick Action Buttons */}
              <div className="grid gap-2">
                <h4 className="font-semibold text-sm mb-2">Hành động Nhanh</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button size="sm" variant="outline" className="justify-start">
                    <Phone className="mr-2 h-3 w-3" />
                    Họp khẩn cấp
                  </Button>
                  <Button size="sm" variant="outline" className="justify-start">
                    <Mail className="mr-2 h-3 w-3" />
                    Gửi thông cáo
                  </Button>
                  <Button size="sm" variant="outline" className="justify-start">
                    <Users className="mr-2 h-3 w-3" />
                    Triệu tập nhóm
                  </Button>
                  <Button size="sm" variant="outline" className="justify-start">
                    <Shield className="mr-2 h-3 w-3" />
                    Kích hoạt quy trình
                  </Button>
                </div>
              </div>

              {/* Response Templates */}
              <div>
                <h4 className="font-semibold text-sm mb-3">Templates Phản hồi</h4>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {templates.map((template) => (
                      <Card key={template.id} className="p-3 cursor-pointer hover:bg-accent/50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium text-sm">{template.title}</h5>
                          <Badge variant="outline" className="text-xs">
                            {template.usage_count} lần
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                          {template.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs">
                            {template.category}
                          </Badge>
                          <Button size="sm" variant="ghost" className="h-6 text-xs">
                            Sử dụng
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              {/* Escalation Contacts */}
              <div>
                <h4 className="font-semibold text-sm mb-3">Liên hệ Leo thang</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 bg-accent/30 rounded">
                    <span>Giám đốc Truyền thông</span>
                    <Button size="sm" variant="ghost" className="h-6">
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-accent/30 rounded">
                    <span>Chủ tịch UBND</span>
                    <Button size="sm" variant="ghost" className="h-6">
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-accent/30 rounded">
                    <span>Phó Ban Tuyên giáo</span>
                    <Button size="sm" variant="ghost" className="h-6">
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};