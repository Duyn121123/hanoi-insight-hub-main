import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  Activity,
  TrendingUp,
  TrendingDown,
  Users,
  Database,
  Zap,
  AlertCircle,
  CheckCircle,
  Clock,
  Brain,
  BarChart3,
  Eye,
  Calendar,
  Target,
  Sparkles,
  Gauge,
  Globe,
  Settings
} from 'lucide-react';

// Mock data cho dashboard overview
const generateQuickMetrics = () => ({
  totalDataPoints: 2.4 * 1000000,
  activeUsers: 1247,
  systemUptime: 99.9,
  aiAccuracy: 94.2,
  alertsToday: 8,
  processedReports: 156,
  dataQuality: 98.5,
  responseTime: 145
});

const generateSystemHealth = () => [
  { name: 'API Gateway', status: 'healthy', uptime: 99.9, responseTime: 120 },
  { name: 'Database', status: 'healthy', uptime: 100, responseTime: 45 },
  { name: 'AI Engine', status: 'warning', uptime: 97.8, responseTime: 250 },
  { name: 'Data Pipeline', status: 'healthy', uptime: 98.9, responseTime: 180 },
  { name: 'Storage', status: 'healthy', uptime: 99.5, responseTime: 90 }
];

const realtimeActivity = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  users: Math.floor(Math.random() * 100) + 50,
  requests: Math.floor(Math.random() * 500) + 200,
  dataProcessed: Math.floor(Math.random() * 1000) + 500
}));

const departmentUsage = [
  { name: 'Giáo dục', value: 35, trend: '+12%', color: '#8884d8' },
  { name: 'Y tế', value: 25, trend: '+8%', color: '#82ca9d' },
  { name: 'Giao thông', value: 20, trend: '+15%', color: '#ffc658' },
  { name: 'Môi trường', value: 15, trend: '+5%', color: '#ff7300' },
  { name: 'Khác', value: 5, trend: '+2%', color: '#00ff88' }
];

const topInsights = [
  {
    id: 1,
    title: 'Chất lượng không khí cải thiện 15%',
    type: 'positive',
    confidence: 94,
    impact: 'high',
    timeframe: '7 ngày qua'
  },
  {
    id: 2,
    title: 'Phát hiện anomaly giao thông tại Hoàn Kiếm',
    type: 'warning',
    confidence: 87,
    impact: 'medium',
    timeframe: '2 giờ trước'
  },
  {
    id: 3,
    title: 'Hiệu suất học tập tăng 8% tại quận phía Tây',
    type: 'positive',
    confidence: 91,
    impact: 'high',
    timeframe: '1 tháng qua'
  }
];

export default function DashboardOverview() {
  const [metrics, setMetrics] = useState(generateQuickMetrics());
  const [systemHealth, setSystemHealth] = useState(generateSystemHealth());
  const [isLive, setIsLive] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setMetrics(generateQuickMetrics());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive': return <TrendingUp className="w-4 h-4 text-success" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-warning" />;
      case 'negative': return <TrendingDown className="w-4 h-4 text-destructive" />;
      default: return <Activity className="w-4 h-4 text-primary" />;
    }
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'create-report':
        toast({
          title: "Tạo báo cáo",
          description: "Chuyển đến trang tạo báo cáo mới",
        });
        break;
      case 'view-alerts':
        toast({
          title: "Xem cảnh báo", 
          description: "Hiển thị tất cả cảnh báo đang hoạt động",
        });
        break;
      case 'configure-ai':
        toast({
          title: "Cấu hình AI",
          description: "Mở cài đặt cấu hình AI và machine learning",
        });
        break;
      case 'export-data':
        toast({
          title: "Xuất dữ liệu",
          description: "Bắt đầu quá trình xuất dữ liệu",
        });
        break;
      default:
        break;
    }
  };

  const handleInsightView = (insightId: number) => {
    toast({
      title: "Xem chi tiết",
      description: `Mở thông tin chi tiết cho insight #${insightId}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Status Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Gauge className="w-6 h-6 text-primary" />
            Tổng quan hệ thống
          </h2>
          <p className="text-muted-foreground">
            Dashboard tổng hợp tất cả hoạt động và hiệu suất hệ thống
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span className="text-sm font-medium">
              {isLive ? 'Đang cập nhật' : 'Tạm dừng'}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLive(!isLive)}
            className="gap-2"
          >
            <Zap className="w-4 h-4" />
            {isLive ? 'Tạm dừng' : 'Tiếp tục'}
          </Button>
        </div>
      </div>

      {/* Quick Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng dữ liệu</p>
                <p className="text-3xl font-bold gradient-text">
                  {(metrics.totalDataPoints / 1000000).toFixed(1)}M
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">+12.5%</span>
                </div>
              </div>
              <Database className="w-10 h-10 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Người dùng hoạt động</p>
                <p className="text-3xl font-bold gradient-text">{metrics.activeUsers}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">+8.3%</span>
                </div>
              </div>
              <Users className="w-10 h-10 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Độ chính xác AI</p>
                <p className="text-3xl font-bold gradient-text">{metrics.aiAccuracy}%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">+2.1%</span>
                </div>
              </div>
              <Brain className="w-10 h-10 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Uptime hệ thống</p>
                <p className="text-3xl font-bold gradient-text">{metrics.systemUptime}%</p>
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">Ổn định</span>
                </div>
              </div>
              <Activity className="w-10 h-10 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Health & Activity Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="w-5 h-5" />
              Sức khỏe hệ thống
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemHealth.map((system, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      system.status === 'healthy' ? 'bg-success' :
                      system.status === 'warning' ? 'bg-warning' : 'bg-destructive'
                    }`} />
                    <div>
                      <p className="font-medium">{system.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {system.responseTime}ms • {system.uptime}% uptime
                      </p>
                    </div>
                  </div>
                  <Badge variant={system.status === 'healthy' ? 'outline' : 'secondary'} 
                        className={getStatusColor(system.status)}>
                    {system.status === 'healthy' ? 'Khỏe mạnh' :
                     system.status === 'warning' ? 'Cảnh báo' : 'Lỗi'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Real-time Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Hoạt động trong 24h
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={realtimeActivity}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="hour" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="users" 
                  stackId="1"
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary) / 0.3)"
                  name="Người dùng"
                />
                <Area 
                  type="monotone" 
                  dataKey="requests" 
                  stackId="2"
                  stroke="hsl(var(--success))" 
                  fill="hsl(var(--success) / 0.3)"
                  name="Yêu cầu"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Department Usage & Top Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Sử dụng theo phòng ban
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={departmentUsage}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {departmentUsage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="grid grid-cols-1 gap-3">
                {departmentUsage.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded"
                        style={{ backgroundColor: dept.color }}
                      />
                      <span className="text-sm">{dept.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{dept.value}%</span>
                      <Badge variant="outline" className="text-xs text-success">
                        {dept.trend}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Thông tin chi tiết nổi bật
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topInsights.map((insight) => (
                <div key={insight.id} className="p-4 border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-start gap-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <h4 className="font-medium mb-2">{insight.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Tin cậy: {insight.confidence}%</span>
                        <Badge variant="outline" className="text-xs">
                          {insight.impact === 'high' ? 'Tác động cao' : 'Tác động vừa'}
                        </Badge>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {insight.timeframe}
                        </span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Eye className="w-3 h-3" />
                      Xem
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Hành động nhanh
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => handleQuickAction('create-report')}
            >
              <BarChart3 className="w-6 h-6" />
              <span>Tạo báo cáo</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => handleQuickAction('view-alerts')}
            >
              <AlertCircle className="w-6 h-6" />
              <span>Xem cảnh báo</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => handleQuickAction('configure-ai')}
            >
              <Settings className="w-6 h-6" />
              <span>Cấu hình AI</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => handleQuickAction('export-data')}
            >
              <Globe className="w-6 h-6" />
              <span>Xuất dữ liệu</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}