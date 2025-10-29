import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building, 
  Zap, 
  Wifi,
  Camera,
  Shield,
  Users,
  Car,
  TreePine,
  Droplets,
  Sun,
  MapPin,
  Activity,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  BarChart3,
  Clock,
  Settings,
  Heart,
  Brain,
  Phone,
  Home,
  Factory,
  Smartphone,
  Wind,
  Thermometer,
  Eye,
  ChevronUp,
  ChevronDown,
  Minus
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  ComposedChart
} from 'recharts';
import { useToast } from '@/hooks/use-toast';

// Comprehensive data for smart city detailed analytics
const smartCityKPIs = [
  { 
    category: 'Tổng quan thành phố', 
    metrics: [
      { name: 'Chỉ số thành phố thông minh', value: 82.5, target: 85, unit: '/100', trend: 2.3, icon: Building },
      { name: 'Dân số phục vụ', value: 8200000, target: 8500000, unit: 'người', trend: 1.2, icon: Users },
      { name: 'Khu vực phủ sóng', value: 3328, target: 3358, unit: 'km²', trend: 0.8, icon: MapPin },
      { name: 'Tỷ lệ số hóa', value: 78.6, target: 85, unit: '%', trend: 3.4, icon: Smartphone }
    ]
  },
  {
    category: 'Hạ tầng số',
    metrics: [
      { name: 'Thiết bị IoT hoạt động', value: 4541, target: 5000, unit: 'thiết bị', trend: 5.2, icon: Wifi },
      { name: 'Tốc độ mạng trung bình', value: 95.3, target: 100, unit: 'Mbps', trend: 2.1, icon: Activity },
      { name: 'Độ phủ 5G', value: 68.2, target: 80, unit: '%', trend: 8.3, icon: Phone },
      { name: 'Uptime hệ thống', value: 99.7, target: 99.9, unit: '%', trend: 0.1, icon: Shield }
    ]
  },
  {
    category: 'Giao thông thông minh',
    metrics: [
      { name: 'Lưu lượng giao thông', value: 1250000, target: 1200000, unit: 'xe/ngày', trend: -2.3, icon: Car },
      { name: 'Thời gian di chuyển TB', value: 28.5, target: 25, unit: 'phút', trend: -5.2, icon: Clock },
      { name: 'Ùn tắc giao thông', value: 15.8, target: 12, unit: '%', trend: -8.1, icon: AlertTriangle },
      { name: 'Đèn giao thông thông minh', value: 890, target: 1000, unit: 'thiết bị', trend: 12.5, icon: Settings }
    ]
  },
  {
    category: 'Môi trường',
    metrics: [
      { name: 'Chất lượng không khí', value: 72, target: 80, unit: 'AQI', trend: 8.2, icon: Wind },
      { name: 'Nhiệt độ trung bình', value: 24.8, target: 25, unit: '°C', trend: -0.5, icon: Thermometer },
      { name: 'Tỷ lệ tái chế', value: 45.3, target: 50, unit: '%', trend: 4.1, icon: TreePine },
      { name: 'Tiết kiệm năng lượng', value: 15.2, target: 20, unit: '%', trend: 2.8, icon: Zap }
    ]
  },
  {
    category: 'Dịch vụ công',
    metrics: [
      { name: 'Dịch vụ trực tuyến', value: 328000, target: 400000, unit: 'lượt/tháng', trend: 12.3, icon: Users },
      { name: 'Độ hài lòng dịch vụ', value: 4.2, target: 4.5, unit: '/5', trend: 3.1, icon: Heart },
      { name: 'Thời gian xử lý TB', value: 2.8, target: 2, unit: 'ngày', trend: -15.2, icon: Clock },
      { name: 'Tỷ lệ số hóa hồ sơ', value: 82.5, target: 90, unit: '%', trend: 5.8, icon: Smartphone }
    ]
  },
  {
    category: 'An ninh & An toàn',
    metrics: [
      { name: 'Camera giám sát', value: 2840, target: 3000, unit: 'thiết bị', trend: 8.5, icon: Camera },
      { name: 'Tỷ lệ tội phạm', value: 0.08, target: 0.05, unit: '%', trend: -12.3, icon: Shield },
      { name: 'Thời gian ứng phó', value: 8.5, target: 6, unit: 'phút', trend: -18.2, icon: Activity },
      { name: 'Cảnh báo an ninh', value: 156, target: 100, unit: 'cảnh báo/tháng', trend: -25.1, icon: AlertTriangle }
    ]
  }
];

const realTimeData = {
  traffic: [
    { time: '06:00', volume: 45, speed: 65, incidents: 2 },
    { time: '07:00', volume: 78, speed: 35, incidents: 5 },
    { time: '08:00', volume: 92, speed: 25, incidents: 8 },
    { time: '09:00', volume: 85, speed: 45, incidents: 3 },
    { time: '10:00', volume: 65, speed: 55, incidents: 2 },
    { time: '11:00', volume: 70, speed: 60, incidents: 1 },
    { time: '12:00', volume: 88, speed: 40, incidents: 4 },
  ],
  environment: [
    { time: '00:00', aqi: 68, temp: 24, humidity: 65, noise: 45 },
    { time: '04:00', aqi: 62, temp: 22, humidity: 70, noise: 35 },
    { time: '08:00', aqi: 75, temp: 26, humidity: 60, noise: 58 },
    { time: '12:00', aqi: 82, temp: 29, humidity: 55, noise: 62 },
    { time: '16:00', aqi: 78, temp: 28, humidity: 58, noise: 65 },
    { time: '20:00', aqi: 71, temp: 25, humidity: 62, noise: 52 },
  ],
  services: [
    { service: 'Đăng ký doanh nghiệp', requests: 245, completed: 230, satisfaction: 4.2 },
    { service: 'Cấp giấy phép xây dựng', requests: 156, completed: 142, satisfaction: 3.8 },
    { service: 'Đăng ký kết hôn', requests: 89, completed: 87, satisfaction: 4.5 },
    { service: 'Thủ tục thuế', requests: 1250, completed: 1180, satisfaction: 4.0 },
    { service: 'Cấp thẻ căn cước', requests: 2100, completed: 2045, satisfaction: 4.3 },
  ]
};

const infrastructureStatus = [
  { system: 'Hệ thống điện lưới', status: 'excellent', uptime: 99.8, load: 78, capacity: 2500, icon: Zap },
  { system: 'Mạng viễn thông', status: 'good', uptime: 99.5, load: 65, capacity: 1000, icon: Wifi },
  { system: 'Cấp thoát nước', status: 'good', uptime: 98.9, load: 82, capacity: 1500, icon: Droplets },
  { system: 'Xử lý rác thải', status: 'warning', uptime: 97.2, load: 95, capacity: 800, icon: TreePine },
  { system: 'Giao thông công cộng', status: 'good', uptime: 96.8, load: 70, capacity: 5000, icon: Car },
  { system: 'Hệ thống an ninh', status: 'excellent', uptime: 99.9, load: 55, capacity: 3000, icon: Shield }
];

const smartCityTrends = [
  { metric: 'Digitalization Index', jan: 72, feb: 74, mar: 76, apr: 78, may: 80, jun: 82 },
  { metric: 'Citizen Satisfaction', jan: 3.8, feb: 3.9, mar: 4.0, apr: 4.1, may: 4.1, jun: 4.2 },
  { metric: 'Energy Efficiency', jan: 68, feb: 70, mar: 72, apr: 74, may: 76, jun: 78 },
  { metric: 'Traffic Flow', jan: 65, feb: 68, mar: 70, apr: 72, may: 75, jun: 78 }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'excellent': return 'success';
    case 'good': return 'default';
    case 'warning': return 'warning';
    case 'critical': return 'destructive';
    default: return 'secondary';
  }
};

const getTrendIcon = (trend: number) => {
  if (trend > 0) return <ChevronUp className="w-3 h-3 text-success" />;
  if (trend < 0) return <ChevronDown className="w-3 h-3 text-destructive" />;
  return <Minus className="w-3 h-3 text-muted-foreground" />;
};

const formatValue = (value: number, unit: string) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M ${unit}`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K ${unit}`;
  }
  return `${value} ${unit}`;
};

export default function SmartCityDetailedDashboard() {
  const [isLive, setIsLive] = useState(true);
  const [refreshTime, setRefreshTime] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState(0);
  const { toast } = useToast();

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
      title: "Dữ liệu đã cập nhật",
      description: "Tất cả chỉ số thành phố thông minh đã được làm mới.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header with Status */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Chỉ số điều hành thành phố thông minh</h3>
          <p className="text-muted-foreground">
            Bảng điều khiển tổng quan với 30+ chỉ số quan trọng và phân tích xu hướng
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Badge variant={isLive ? "default" : "secondary"} className="gap-2">
            <Activity className="w-3 h-3" />
            {isLive ? "Đang cập nhật" : "Tạm dừng"}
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

      {/* KPI Categories Navigation */}
      <div className="flex flex-wrap gap-2">
        {smartCityKPIs.map((category, index) => (
          <Button
            key={index}
            variant={selectedCategory === index ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(index)}
            className="gap-2"
          >
            {(() => {
              const Icon = category.metrics[0].icon;
              return <Icon className="w-4 h-4" />;
            })()}
            {category.category}
          </Button>
        ))}
      </div>

      {/* Selected Category KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {smartCityKPIs[selectedCategory].metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
          <Card key={index} className="relative overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-5 h-5 text-primary" />
                <div className="flex items-center text-xs">
                  {getTrendIcon(metric.trend)}
                  <span className={metric.trend > 0 ? "text-success" : metric.trend < 0 ? "text-destructive" : "text-muted-foreground"}>
                    {Math.abs(metric.trend)}%
                  </span>
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">{metric.name}</p>
                <p className="text-xl font-bold">
                  {formatValue(metric.value, metric.unit)}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Mục tiêu: {formatValue(metric.target, metric.unit)}
                  </span>
                  <span className={`font-medium ${
                    metric.value >= metric.target ? 'text-success' : 'text-warning'
                  }`}>
                    {Math.round((metric.value / metric.target) * 100)}%
                  </span>
                </div>
                <Progress 
                  value={(metric.value / metric.target) * 100} 
                  className="h-1.5 mt-2"
                />
              </div>
            </CardContent>
          </Card>
          );
        })}
      </div>

      <Tabs defaultValue="realtime" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="realtime">Dữ liệu thời gian thực</TabsTrigger>
          <TabsTrigger value="infrastructure">Tình trạng hạ tầng</TabsTrigger>
          <TabsTrigger value="trends">Xu hướng & Dự báo</TabsTrigger>
          <TabsTrigger value="comparison">So sánh & Đánh giá</TabsTrigger>
        </TabsList>

        <TabsContent value="realtime" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Real-time Traffic */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Giao thông theo thời gian thực
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={realTimeData.traffic}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="volume" fill="#3b82f6" name="Lưu lượng (%)" />
                    <Line yAxisId="right" type="monotone" dataKey="speed" stroke="#ef4444" strokeWidth={2} name="Tốc độ (km/h)" />
                    <Line yAxisId="right" type="monotone" dataKey="incidents" stroke="#f97316" strokeWidth={2} name="Sự cố" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Real-time Environment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="w-5 h-5" />
                  Môi trường theo thời gian thực
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={realTimeData.environment}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="aqi" stroke="#ef4444" strokeWidth={2} name="AQI" />
                    <Line type="monotone" dataKey="temp" stroke="#f97316" strokeWidth={2} name="Nhiệt độ (°C)" />
                    <Line type="monotone" dataKey="humidity" stroke="#22c55e" strokeWidth={2} name="Độ ẩm (%)" />
                    <Line type="monotone" dataKey="noise" stroke="#8b5cf6" strokeWidth={2} name="Tiếng ồn (dB)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Digital Services Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Trạng thái dịch vụ số
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {realTimeData.services.map((service, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{service.service}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>Yêu cầu: {service.requests}</span>
                          <span>Hoàn thành: {service.completed}</span>
                          <span>Đánh giá: {service.satisfaction}/5</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">
                          {Math.round((service.completed / service.requests) * 100)}%
                        </div>
                        <div className="text-sm text-muted-foreground">Hoàn thành</div>
                      </div>
                    </div>
                    <Progress value={(service.completed / service.requests) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="infrastructure" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {infrastructureStatus.map((system, index) => {
              const Icon = system.icon;
              return (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className="w-5 h-5" />
                    {system.system}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Trạng thái</span>
                    <Badge variant={getStatusColor(system.status) as any}>
                      {system.status === 'excellent' ? 'Xuất sắc' : 
                       system.status === 'good' ? 'Tốt' :
                       system.status === 'warning' ? 'Cảnh báo' : 'Nghiêm trọng'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uptime</span>
                      <span className="font-medium">{system.uptime}%</span>
                    </div>
                    <Progress value={system.uptime} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tải hệ thống</span>
                      <span className="font-medium">{system.load}%</span>
                    </div>
                    <Progress value={system.load} className="h-2" />
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    Công suất: {system.capacity} đơn vị
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Xu hướng phát triển thành phố thông minh
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={[
                  { month: 'T1', digitalization: 72, satisfaction: 76, efficiency: 68, traffic: 65 },
                  { month: 'T2', digitalization: 74, satisfaction: 78, efficiency: 70, traffic: 68 },
                  { month: 'T3', digitalization: 76, satisfaction: 80, efficiency: 72, traffic: 70 },
                  { month: 'T4', digitalization: 78, satisfaction: 82, efficiency: 74, traffic: 72 },
                  { month: 'T5', digitalization: 80, satisfaction: 82, efficiency: 76, traffic: 75 },
                  { month: 'T6', digitalization: 82, satisfaction: 84, efficiency: 78, traffic: 78 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="digitalization" stroke="#3b82f6" strokeWidth={3} name="Chỉ số số hóa" />
                  <Line type="monotone" dataKey="satisfaction" stroke="#22c55e" strokeWidth={3} name="Hài lòng người dân" />
                  <Line type="monotone" dataKey="efficiency" stroke="#f97316" strokeWidth={3} name="Hiệu quả năng lượng" />
                  <Line type="monotone" dataKey="traffic" stroke="#8b5cf6" strokeWidth={3} name="Lưu thông giao thông" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>So sánh với các thành phố khác</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { city: 'Hà Nội', smart_index: 82.5, digital: 78.6, sustainability: 72.4 },
                    { city: 'TP.HCM', smart_index: 85.2, digital: 82.1, sustainability: 68.9 },
                    { city: 'Đà Nẵng', smart_index: 79.8, digital: 76.3, sustainability: 75.2 },
                    { city: 'Cần Thơ', smart_index: 71.5, digital: 69.8, sustainability: 73.1 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="city" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="smart_index" fill="#3b82f6" name="Chỉ số thông minh" />
                    <Bar dataKey="digital" fill="#22c55e" name="Số hóa" />
                    <Bar dataKey="sustainability" fill="#f97316" name="Bền vững" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Đánh giá tổng quan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg bg-green-50">
                    <h4 className="font-semibold text-green-800">Điểm mạnh</h4>
                    <ul className="text-sm text-green-700 mt-2 space-y-1">
                      <li>• Hệ thống an ninh và giám sát hiệu quả</li>
                      <li>• Chính quyền số phát triển tốt</li>
                      <li>• Hạ tầng IoT đang mở rộng nhanh</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 border rounded-lg bg-yellow-50">
                    <h4 className="font-semibold text-yellow-800">Cần cải thiện</h4>
                    <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                      <li>• Giảm ùn tắc giao thông</li>
                      <li>• Nâng cao chất lượng môi trường</li>
                      <li>• Tăng tỷ lệ tái chế rác thải</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 border rounded-lg bg-blue-50">
                    <h4 className="font-semibold text-blue-800">Kế hoạch phát triển</h4>
                    <ul className="text-sm text-blue-700 mt-2 space-y-1">
                      <li>• Triển khai 500 thiết bị IoT mới</li>
                      <li>• Số hóa 100% dịch vụ công</li>
                      <li>• Đạt 90% hài lòng người dân</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}