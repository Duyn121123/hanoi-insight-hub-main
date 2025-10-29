import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/hooks/use-toast';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Database, 
  Wifi,
  AlertCircle,
  CheckCircle,
  Clock,
  Zap
} from 'lucide-react';

// Mock real-time data
const generateRealTimeData = () => {
  const now = new Date();
  return Array.from({ length: 20 }, (_, i) => ({
    time: new Date(now.getTime() - (19 - i) * 60000).toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    traffic: Math.floor(Math.random() * 100) + 50,
    airQuality: Math.floor(Math.random() * 50) + 30,
    dataflow: Math.floor(Math.random() * 80) + 40,
    users: Math.floor(Math.random() * 30) + 10
  }));
};

const systemMetrics = [
  {
    id: 'cpu',
    name: 'CPU Usage',
    value: 67,
    status: 'normal',
    trend: 'up',
    trendValue: '+5.2%'
  },
  {
    id: 'memory',
    name: 'Memory Usage', 
    value: 82,
    status: 'warning',
    trend: 'up',
    trendValue: '+8.1%'
  },
  {
    id: 'storage',
    name: 'Storage Usage',
    value: 45,
    status: 'normal',
    trend: 'down',
    trendValue: '-2.3%'
  },
  {
    id: 'network',
    name: 'Network I/O',
    value: 91,
    status: 'critical',
    trend: 'up',
    trendValue: '+12.8%'
  }
];

const activeAlerts = [
  {
    id: 'alert1',
    type: 'critical',
    message: 'Chất lượng không khí vượt ngưỡng an toàn tại Hoàn Kiếm',
    timestamp: '2 phút trước',
    source: 'Môi trường'
  },
  {
    id: 'alert2', 
    type: 'warning',
    message: 'Tắc nghẽn giao thông tăng cao tại ngã tư Hàng Bài',
    timestamp: '5 phút trước',
    source: 'Giao thông'
  },
  {
    id: 'alert3',
    type: 'info',
    message: 'Cập nhật dữ liệu từ hệ thống giáo dục hoàn tất',
    timestamp: '8 phút trước',
    source: 'Hệ thống'
  }
];

export default function RealTimeAnalytics() {
  const [realtimeData, setRealtimeData] = useState(generateRealTimeData());
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setRealtimeData(prev => {
        const newData = [...prev.slice(1)];
        const now = new Date();
        newData.push({
          time: now.toLocaleTimeString('vi-VN', { 
            hour: '2-digit', 
            minute: '2-digit' 
          }),
          traffic: Math.floor(Math.random() * 100) + 50,
          airQuality: Math.floor(Math.random() * 50) + 30,
          dataflow: Math.floor(Math.random() * 80) + 40,
          users: Math.floor(Math.random() * 30) + 10
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-destructive';
      case 'warning': return 'text-warning';
      case 'normal': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical': return <AlertCircle className="w-4 h-4 text-destructive" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-warning" />;
      default: return <CheckCircle className="w-4 h-4 text-primary" />;
    }
  };

  const handleFilterClick = () => {
    toast({
      title: "Bộ lọc",
      description: "Mở cài đặt bộ lọc dữ liệu thời gian thực",
    });
  };

  const handleExportClick = () => {
    toast({
      title: "Xuất báo cáo",
      description: "Bắt đầu xuất báo cáo dữ liệu thời gian thực",
    });
  };

  const handleDatePicker = () => {
    toast({
      title: "Chọn thời gian",
      description: "Mở bộ chọn khoảng thời gian",
    });
  };

  return (
    <div className="space-y-6">
      {/* Live Status Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span className="font-medium">
              {isLive ? 'Đang hoạt động trực tiếp' : 'Tạm dừng cập nhật'}
            </span>
          </div>
          <Badge variant="outline" className="gap-1">
            <Clock className="w-3 h-3" />
            Cập nhật mỗi 5 giây
          </Badge>
        </div>
        
        <button
          onClick={() => setIsLive(!isLive)}
          className="flex items-center gap-2 px-3 py-1 text-sm border rounded hover:bg-accent"
        >
          <Zap className="w-3 h-3" />
          {isLive ? 'Tạm dừng' : 'Tiếp tục'}
        </button>
      </div>

      {/* Real-time Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic & Air Quality */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Giao thông & Không khí
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={realtimeData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="time" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="traffic" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  name="Giao thông"
                />
                <Line 
                  type="monotone" 
                  dataKey="airQuality" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2}
                  name="Chất lượng không khí"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Data Flow */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Luồng dữ liệu hệ thống
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={realtimeData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="time" className="text-xs" />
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
                  dataKey="dataflow" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary) / 0.2)"
                  name="Luồng dữ liệu"
                />
                <Area 
                  type="monotone" 
                  dataKey="users" 
                  stroke="hsl(var(--success))" 
                  fill="hsl(var(--success) / 0.2)"
                  name="Người dùng hoạt động"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* System Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wifi className="w-5 h-5" />
            Hiệu suất hệ thống
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemMetrics.map((metric) => {
              const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
              const trendColor = metric.trend === 'up' ? 'text-destructive' : 'text-success';
              
              return (
                <div key={metric.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{metric.name}</p>
                    <div className={`flex items-center gap-1 text-xs ${trendColor}`}>
                      <TrendIcon className="w-3 h-3" />
                      <span>{metric.trendValue}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className={getStatusColor(metric.status)}>
                        {metric.value}%
                      </span>
                      <span className="text-muted-foreground capitalize">
                        {metric.status}
                      </span>
                    </div>
                    <Progress 
                      value={metric.value} 
                      className="h-2"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Cảnh báo hoạt động
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-4 border rounded-lg">
                {getAlertIcon(alert.type)}
                <div className="flex-1">
                  <p className="font-medium">{alert.message}</p>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span>{alert.timestamp}</span>
                    <Badge variant="outline" className="text-xs">
                      {alert.source}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}