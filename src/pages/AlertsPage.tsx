import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Bell, 
  Mail, 
  Phone,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Settings
} from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'data_quality' | 'system' | 'environment' | 'security';
  timestamp: string;
  status: 'active' | 'acknowledged' | 'resolved';
  source: string;
  affected: string[];
}

const mockAlerts: Alert[] = [
  {
    id: 'alert001',
    title: 'Dữ liệu cảm biến không khí bị gián đoạn',
    description: 'Cảm biến tại phường Hàng Bồ ngừng gửi dữ liệu từ 30 phút trước',
    severity: 'high',
    type: 'data_quality',
    timestamp: '2024-08-05T14:30:00Z',
    status: 'active',
    source: 'IoT Sensors API',
    affected: ['Phường Hàng Bồ', 'Monitoring Dashboard']
  },
  {
    id: 'alert002', 
    title: 'AQI vượt ngưỡng cho phép',
    description: 'Chỉ số AQI tại khu vực Hoàn Kiếm đạt 156 (Không tốt cho sức khỏe)',
    severity: 'critical',
    type: 'environment',
    timestamp: '2024-08-05T15:45:00Z',
    status: 'active',
    source: 'Air Quality Monitoring',
    affected: ['Quận Hoàn Kiếm', 'Dân cư khu vực']
  },
  {
    id: 'alert003',
    title: 'Sao lưu dữ liệu thành công',
    description: 'Quá trình sao lưu hàng ngày hoàn tất với 2.3TB dữ liệu',
    severity: 'low',
    type: 'system',
    timestamp: '2024-08-05T02:00:00Z',
    status: 'resolved',
    source: 'Backup System',
    affected: ['Database', 'File Storage']
  },
  {
    id: 'alert004',
    title: 'Đăng nhập bất thường phát hiện',
    description: '15 lần đăng nhập thất bại từ IP 192.168.1.100 trong 5 phút',
    severity: 'medium',
    type: 'security',
    timestamp: '2024-08-05T13:20:00Z',
    status: 'acknowledged',
    source: 'Security Monitor',
    affected: ['User Authentication', 'Admin Panel']
  }
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [selectedTab, setSelectedTab] = useState('active');

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical':
        return { color: 'destructive', bg: 'bg-destructive/10', icon: AlertTriangle };
      case 'high':
        return { color: 'outline', bg: 'bg-warning/10', icon: AlertTriangle };
      case 'medium':
        return { color: 'secondary', bg: 'bg-primary/10', icon: Bell };
      default:
        return { color: 'default', bg: 'bg-accent/20', icon: CheckCircle };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return AlertTriangle;
      case 'acknowledged': return Eye;
      case 'resolved': return CheckCircle;
      default: return Bell;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (selectedTab === 'active') return alert.status === 'active';
    if (selectedTab === 'acknowledged') return alert.status === 'acknowledged';
    if (selectedTab === 'resolved') return alert.status === 'resolved';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Hệ thống cảnh báo
            </h1>
            <p className="text-muted-foreground">
              Giám sát và cảnh báo tự động các vấn đề hệ thống
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Mail className="w-4 h-4" />
              Cấu hình email
            </Button>
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Cài đặt
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-destructive/10 border-destructive/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Cảnh báo nghiêm trọng</p>
                  <p className="text-2xl font-bold text-destructive">
                    {alerts.filter(a => a.severity === 'critical' && a.status === 'active').length}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-warning/10 border-warning/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Cảnh báo cao</p>
                  <p className="text-2xl font-bold text-warning">
                    {alerts.filter(a => a.severity === 'high' && a.status === 'active').length}
                  </p>
                </div>
                <Bell className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Đã xử lý</p>
                  <p className="text-2xl font-bold text-primary">
                    {alerts.filter(a => a.status === 'acknowledged').length}
                  </p>
                </div>
                <Eye className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-success/10 border-success/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Đã giải quyết</p>
                  <p className="text-2xl font-bold text-success">
                    {alerts.filter(a => a.status === 'resolved').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts List */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách cảnh báo</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">Tất cả</TabsTrigger>
                <TabsTrigger value="active">Đang hoạt động</TabsTrigger>
                <TabsTrigger value="acknowledged">Đã xem</TabsTrigger>
                <TabsTrigger value="resolved">Đã giải quyết</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedTab} className="mt-6">
                <div className="space-y-4">
                  {filteredAlerts.map((alert) => {
                    const severityConfig = getSeverityConfig(alert.severity);
                    const StatusIcon = getStatusIcon(alert.status);
                    
                    return (
                      <div key={alert.id} className={`p-4 rounded-lg border ${severityConfig.bg}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <StatusIcon className="w-5 h-5 mt-1 text-muted-foreground" />
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold">{alert.title}</h4>
                                <Badge variant={severityConfig.color as any}>
                                  {alert.severity.toUpperCase()}
                                </Badge>
                                <Badge variant="outline">
                                  {alert.type.replace('_', ' ').toUpperCase()}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-3">
                                {alert.description}
                              </p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {new Date(alert.timestamp).toLocaleString('vi-VN')}
                                </span>
                                <span>Nguồn: {alert.source}</span>
                                <span>Ảnh hưởng: {alert.affected.join(', ')}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            {alert.status === 'active' && (
                              <>
                                <Button size="sm" variant="outline">
                                  Xác nhận
                                </Button>
                                <Button size="sm">
                                  Giải quyết
                                </Button>
                              </>
                            )}
                            {alert.status === 'acknowledged' && (
                              <Button size="sm">
                                Giải quyết
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}