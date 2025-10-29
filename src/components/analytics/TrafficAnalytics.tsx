import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Car, 
  MapPin, 
  Clock, 
  TrendingUp,
  AlertTriangle,
  Activity,
  RefreshCw,
  Zap,
  BarChart3,
  Navigation,
  Fuel,
  Users,
  Calendar
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from '@/hooks/use-toast';

// Mock data for traffic analytics
const trafficFlowData = [
  { time: '06:00', volume: 850, speed: 45, congestion: 15 },
  { time: '07:00', volume: 1200, speed: 35, congestion: 35 },
  { time: '08:00', volume: 1800, speed: 25, congestion: 65 },
  { time: '09:00', volume: 1600, speed: 30, congestion: 55 },
  { time: '10:00', volume: 1200, speed: 40, congestion: 25 },
  { time: '11:00', volume: 1100, speed: 42, congestion: 20 },
  { time: '12:00', volume: 1300, speed: 38, congestion: 30 },
  { time: '13:00', volume: 1400, speed: 36, congestion: 35 },
  { time: '14:00', volume: 1350, speed: 37, congestion: 32 },
  { time: '15:00', volume: 1500, speed: 33, congestion: 40 },
  { time: '16:00', volume: 1700, speed: 28, congestion: 58 },
  { time: '17:00', volume: 1900, speed: 22, congestion: 75 },
  { time: '18:00', volume: 2100, speed: 20, congestion: 80 },
  { time: '19:00', volume: 1800, speed: 25, congestion: 65 },
  { time: '20:00', volume: 1400, speed: 35, congestion: 35 },
  { time: '21:00', volume: 1100, speed: 42, congestion: 20 },
];

const routeAnalysis = [
  { 
    route: 'Đại lộ Thăng Long', 
    avgSpeed: 32, 
    congestionLevel: 'Cao', 
    accidents: 3,
    volume: 2100,
    status: 'warning'
  },
  { 
    route: 'Phạm Hùng', 
    avgSpeed: 28, 
    congestionLevel: 'Rất cao', 
    accidents: 5,
    volume: 2400,
    status: 'critical'
  },
  { 
    route: 'Nguyễn Trãi', 
    avgSpeed: 35, 
    congestionLevel: 'Trung bình', 
    accidents: 2,
    volume: 1800,
    status: 'normal'
  },
  { 
    route: 'Láng Hạ', 
    avgSpeed: 40, 
    congestionLevel: 'Thấp', 
    accidents: 1,
    volume: 1200,
    status: 'good'
  },
  { 
    route: 'Cầu Giấy', 
    avgSpeed: 25, 
    congestionLevel: 'Cao', 
    accidents: 4,
    volume: 2000,
    status: 'warning'
  },
];

const intersectionData = [
  { name: 'Ngã tư Sở', efficiency: 75, waitTime: 45, volume: 3200 },
  { name: 'Cầu Giấy', efficiency: 65, waitTime: 60, volume: 2800 },
  { name: 'Kim Mã', efficiency: 80, waitTime: 35, volume: 2400 },
  { name: 'Láng Hạ - Thái Hà', efficiency: 70, waitTime: 50, volume: 2600 },
  { name: 'Chùa Bộc', efficiency: 85, waitTime: 30, volume: 2200 },
];

const publicTransportData = [
  { type: 'Xe buýt', usage: 65, capacity: 80, routes: 156 },
  { type: 'Xe buýt nhanh BRT', usage: 85, capacity: 90, routes: 8 },
  { type: 'Taxi công nghệ', usage: 45, capacity: 60, routes: 0 },
  { type: 'Xe máy', usage: 90, capacity: 95, routes: 0 },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'good': return 'success';
    case 'normal': return 'default';
    case 'warning': return 'warning';
    case 'critical': return 'destructive';
    default: return 'secondary';
  }
};

const getCongestionColor = (level: string) => {
  switch (level) {
    case 'Thấp': return 'text-success';
    case 'Trung bình': return 'text-warning';
    case 'Cao': return 'text-destructive';
    case 'Rất cao': return 'text-destructive font-bold';
    default: return 'text-muted-foreground';
  }
};

export default function TrafficAnalytics() {
  const [isLive, setIsLive] = useState(true);
  const [refreshTime, setRefreshTime] = useState(new Date());
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setRefreshTime(new Date());
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [isLive]);

  const handleRefresh = () => {
    setRefreshTime(new Date());
    toast({
      title: "Dữ liệu giao thông đã cập nhật",
      description: "Thông tin giao thông thời gian thực đã được làm mới.",
    });
  };

  const handleOptimizeRoute = (route: string) => {
    setSelectedRoute(route);
    toast({
      title: "Tối ưu hóa tuyến đường",
      description: `Đang phân tích và đề xuất tối ưu cho ${route}`,
    });
  };

  const handleTrafficLight = (intersection: string) => {
    toast({
      title: "Điều chỉnh đèn giao thông",
      description: `Đã gửi lệnh tối ưu đèn giao thông tại ${intersection}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Phân tích giao thông thông minh</h3>
          <p className="text-muted-foreground">
            Giám sát và tối ưu hóa luồng giao thông trên toàn thành phố
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Badge variant={isLive ? "default" : "secondary"} className="gap-2">
            <Activity className="w-3 h-3" />
            {isLive ? "Trực tiếp" : "Tạm dừng"}
          </Badge>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsLive(!isLive)}
          >
            {isLive ? "Tạm dừng" : "Tiếp tục"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tốc độ TB thành phố</p>
                <p className="text-2xl font-bold">28.5 km/h</p>
                <p className="text-xs text-destructive">-2.3 km/h so với hôm qua</p>
              </div>
              <Car className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Mức độ tắc đường</p>
                <p className="text-2xl font-bold text-destructive">68%</p>
                <p className="text-xs text-destructive">+5% cao hơn bình thường</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tai nạn hôm nay</p>
                <p className="text-2xl font-bold">15</p>
                <p className="text-xs text-success">-3 so với hôm qua</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hiệu quả PTCC</p>
                <p className="text-2xl font-bold">72%</p>
                <p className="text-xs text-success">+1.5% cải thiện</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="routes">Phân tích tuyến đường</TabsTrigger>
          <TabsTrigger value="intersections">Nút giao thông</TabsTrigger>
          <TabsTrigger value="public-transport">Giao thông công cộng</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Traffic Flow Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Luồng giao thông theo giờ</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={trafficFlowData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="volume" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.3}
                    name="Lưu lượng xe (xe/h)" 
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="speed" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    name="Tốc độ TB (km/h)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Congestion Heatmap */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Bản đồ nhiệt tắc đường</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={trafficFlowData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="time" />
                  <Tooltip />
                  <Bar dataKey="congestion" fill="#ef4444" name="Mức độ tắc đường (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="routes" className="space-y-6">
          {/* Route Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Navigation className="w-5 h-5" />
                <span>Phân tích tuyến đường chính</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {routeAnalysis.map((route, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{route.route}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>Tốc độ TB: {route.avgSpeed} km/h</span>
                          <span>Lưu lượng: {route.volume} xe/h</span>
                          <span>Tai nạn: {route.accidents}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getStatusColor(route.status)}>
                          {route.status}
                        </Badge>
                        <span className={`text-sm font-medium ${getCongestionColor(route.congestionLevel)}`}>
                          {route.congestionLevel}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-4">
                        <Progress 
                          value={route.avgSpeed} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Hiệu quả tuyến đường
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleOptimizeRoute(route.route)}
                      >
                        Tối ưu hóa
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="intersections" className="space-y-6">
          {/* Intersection Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>Hiệu quả nút giao thông</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {intersectionData.map((intersection, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{intersection.name}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>Thời gian chờ: {intersection.waitTime}s</span>
                          <span>Lưu lượng: {intersection.volume} xe/h</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">{intersection.efficiency}%</div>
                        <div className="text-sm text-muted-foreground">Hiệu quả</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-4">
                        <Progress 
                          value={intersection.efficiency} 
                          className="h-2"
                        />
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleTrafficLight(intersection.name)}
                      >
                        Điều chỉnh đèn
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="public-transport" className="space-y-6">
          {/* Public Transport Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Giao thông công cộng</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {publicTransportData.map((transport, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{transport.type}</h4>
                        {transport.routes > 0 && (
                          <div className="text-sm text-muted-foreground">
                            {transport.routes} tuyến hoạt động
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">{transport.usage}%</div>
                        <div className="text-sm text-muted-foreground">Sử dụng</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-sm">
                          <span>Tỷ lệ sử dụng</span>
                          <span>{transport.usage}%</span>
                        </div>
                        <Progress value={transport.usage} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm">
                          <span>Công suất</span>
                          <span>{transport.capacity}%</span>
                        </div>
                        <Progress value={transport.capacity} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}