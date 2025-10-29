import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  Activity,
  Cpu,
  Database,
  HardDrive,
  MemoryStick,
  Network,
  Gauge,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock,
  Users,
  Server,
  Wifi,
  Download,
  Settings,
  RefreshCw
} from 'lucide-react';

// Mock performance data
const generateSystemMetrics = () => ({
  cpu: {
    usage: Math.floor(Math.random() * 30) + 45, // 45-75%
    cores: 8,
    temperature: Math.floor(Math.random() * 20) + 60, // 60-80°C
    load: Math.floor(Math.random() * 20) + 70
  },
  memory: {
    used: Math.floor(Math.random() * 20) + 65, // 65-85%
    total: 32,
    available: Math.floor(Math.random() * 10) + 15,
    cached: Math.floor(Math.random() * 15) + 20
  },
  storage: {
    used: Math.floor(Math.random() * 15) + 40, // 40-55%
    total: 2048,
    available: Math.floor(Math.random() * 500) + 1000,
    iops: Math.floor(Math.random() * 200) + 300
  },
  network: {
    inbound: Math.floor(Math.random() * 100) + 200, // MB/s
    outbound: Math.floor(Math.random() * 80) + 150,
    latency: Math.floor(Math.random() * 20) + 10,
    packets: Math.floor(Math.random() * 1000) + 5000
  }
});

const performanceHistory = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  cpu: Math.floor(Math.random() * 30) + 50,
  memory: Math.floor(Math.random() * 25) + 60,
  storage: Math.floor(Math.random() * 20) + 40,
  network: Math.floor(Math.random() * 40) + 30
}));

const serviceHealth = [
  { name: 'API Gateway', status: 'healthy', latency: 120, uptime: 99.9, requests: 15420 },
  { name: 'Authentication', status: 'healthy', latency: 85, uptime: 99.8, requests: 8930 },
  { name: 'Database', status: 'warning', latency: 245, uptime: 98.5, requests: 25670 },
  { name: 'Analytics Engine', status: 'healthy', latency: 180, uptime: 99.2, requests: 12350 },
  { name: 'File Storage', status: 'healthy', latency: 95, uptime: 99.7, requests: 5680 },
  { name: 'AI Processing', status: 'warning', latency: 320, uptime: 97.8, requests: 3420 }
];

const alertsData = [
  {
    id: 'perf001',
    type: 'warning',
    severity: 'medium',
    message: 'CPU usage đạt ngưỡng 85% trong 15 phút',
    service: 'Analytics Engine',
    timestamp: '2 phút trước',
    resolved: false
  },
  {
    id: 'perf002',
    type: 'error',
    severity: 'high',
    message: 'Database connection timeout',
    service: 'Database',
    timestamp: '5 phút trước',
    resolved: false
  },
  {
    id: 'perf003',
    type: 'info',
    severity: 'low',
    message: 'Backup hoàn tất thành công',
    service: 'File Storage',
    timestamp: '10 phút trước',
    resolved: true
  }
];

export default function PerformanceMonitoring() {
  const [systemMetrics, setSystemMetrics] = useState(generateSystemMetrics());
  const [isLive, setIsLive] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setSystemMetrics(generateSystemMetrics());
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-destructive';
      case 'critical': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const handleRefreshClick = () => {
    toast({
      title: "Làm mới",
      description: "Đang cập nhật dữ liệu hiệu suất mới nhất",
    });
    setSystemMetrics(generateSystemMetrics());
  };

  const handleAlertAction = (alertId: string, action: 'view' | 'resolve') => {
    if (action === 'view') {
      toast({
        title: "Xem chi tiết",
        description: `Mở chi tiết cảnh báo ${alertId}`,
      });
    } else {
      toast({
        title: "Đã xử lý",
        description: `Đánh dấu cảnh báo ${alertId} đã được xử lý`,
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy': return 'outline';
      case 'warning': return 'secondary';
      case 'error': return 'destructive';
      case 'critical': return 'destructive';
      default: return 'outline';
    }
  };

  const getUsageLevel = (usage: number) => {
    if (usage >= 80) return 'critical';
    if (usage >= 70) return 'warning';
    return 'healthy';
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-warning" />;
      default: return <CheckCircle className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Gauge className="w-6 h-6 text-primary" />
            Giám sát hiệu suất
          </h2>
          <p className="text-muted-foreground">
            Theo dõi hiệu suất hệ thống và dịch vụ theo thời gian thực
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span className="text-sm font-medium">
              {isLive ? 'Live monitoring' : 'Paused'}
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
          <Button variant="outline" size="sm" className="gap-2" onClick={handleRefreshClick}>
            <RefreshCw className="w-4 h-4" />
            Làm mới
          </Button>
        </div>
      </div>

      {/* System Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* CPU Usage */}
        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary" />
                <span className="font-medium">CPU</span>
              </div>
              <Badge variant={getStatusBadge(getUsageLevel(systemMetrics.cpu.usage))}>
                {systemMetrics.cpu.usage}%
              </Badge>
            </div>
            
            <div className="space-y-3">
              <Progress value={systemMetrics.cpu.usage} className="h-3" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Cores</p>
                  <p className="font-medium">{systemMetrics.cpu.cores}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Load</p>
                  <p className="font-medium">{systemMetrics.cpu.load}%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Memory Usage */}
        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MemoryStick className="w-5 h-5 text-primary" />
                <span className="font-medium">Memory</span>
              </div>
              <Badge variant={getStatusBadge(getUsageLevel(systemMetrics.memory.used))}>
                {systemMetrics.memory.used}%
              </Badge>
            </div>
            
            <div className="space-y-3">
              <Progress value={systemMetrics.memory.used} className="h-3" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Total</p>
                  <p className="font-medium">{systemMetrics.memory.total}GB</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Available</p>
                  <p className="font-medium">{systemMetrics.memory.available}GB</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Storage Usage */}
        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-primary" />
                <span className="font-medium">Storage</span>
              </div>
              <Badge variant={getStatusBadge(getUsageLevel(systemMetrics.storage.used))}>
                {systemMetrics.storage.used}%
              </Badge>
            </div>
            
            <div className="space-y-3">
              <Progress value={systemMetrics.storage.used} className="h-3" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Total</p>
                  <p className="font-medium">{systemMetrics.storage.total}GB</p>
                </div>
                <div>
                  <p className="text-muted-foreground">IOPS</p>
                  <p className="font-medium">{systemMetrics.storage.iops}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Network Usage */}
        <Card className="gradient-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-primary" />
                <span className="font-medium">Network</span>
              </div>
              <Badge variant="outline">
                {systemMetrics.network.latency}ms
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Inbound</p>
                  <p className="font-medium">{systemMetrics.network.inbound}MB/s</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Outbound</p>
                  <p className="font-medium">{systemMetrics.network.outbound}MB/s</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Latency</p>
                  <p className="font-medium">{systemMetrics.network.latency}ms</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Packets</p>
                  <p className="font-medium">{systemMetrics.network.packets}/s</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance History Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Lịch sử hiệu suất 24h
            </CardTitle>
            <div className="flex items-center gap-2">
              <select 
                value={selectedTimeframe} 
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="px-3 py-1 border rounded text-sm bg-background"
              >
                <option value="1h">1 giờ</option>
                <option value="6h">6 giờ</option>
                <option value="24h">24 giờ</option>
                <option value="7d">7 ngày</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={performanceHistory}>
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
                dataKey="cpu" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                name="CPU (%)"
              />
              <Line 
                type="monotone" 
                dataKey="memory" 
                stroke="hsl(var(--destructive))" 
                strokeWidth={2}
                name="Memory (%)"
              />
              <Line 
                type="monotone" 
                dataKey="storage" 
                stroke="hsl(var(--success))" 
                strokeWidth={2}
                name="Storage (%)"
              />
              <Line 
                type="monotone" 
                dataKey="network" 
                stroke="hsl(var(--warning))" 
                strokeWidth={2}
                name="Network (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Service Health & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Service Health */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              Sức khỏe dịch vụ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {serviceHealth.map((service, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        service.status === 'healthy' ? 'bg-success animate-pulse' :
                        service.status === 'warning' ? 'bg-warning' : 'bg-destructive'
                      }`} />
                      <div>
                        <h4 className="font-medium">{service.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {service.requests.toLocaleString()} requests
                        </p>
                      </div>
                    </div>
                    <Badge variant={getStatusBadge(service.status)} 
                          className={getStatusColor(service.status)}>
                      {service.status === 'healthy' ? 'Khỏe mạnh' :
                       service.status === 'warning' ? 'Cảnh báo' : 'Lỗi'}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Latency</p>
                      <p className="font-medium">{service.latency}ms</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Uptime</p>
                      <p className="font-medium">{service.uptime}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Cảnh báo hiệu suất
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alertsData.map((alert) => (
                <div key={alert.id} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant={
                          alert.severity === 'high' ? 'destructive' :
                          alert.severity === 'medium' ? 'secondary' : 'outline'
                        }>
                          {alert.severity === 'high' ? 'Cao' :
                           alert.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                      </div>
                      
                      <h4 className="font-medium mb-1">{alert.message}</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Service: {alert.service}
                      </p>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleAlertAction(alert.id, 'view')}
                        >
                          Xem chi tiết
                        </Button>
                        {!alert.resolved && (
                          <Button 
                            size="sm"
                            onClick={() => handleAlertAction(alert.id, 'resolve')}
                          >
                            Đánh dấu đã xử lý
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}