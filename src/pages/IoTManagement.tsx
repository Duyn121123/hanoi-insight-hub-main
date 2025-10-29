import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Wifi, 
  WifiOff, 
  Thermometer, 
  Gauge, 
  Activity, 
  MapPin, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Lightbulb,
  Car,
  TreePine,
  Camera,
  Volume2,
  Shield,
  RefreshCw,
  Power,
  Monitor,
  Smartphone,
  Router,
  Cpu,
  Battery,
  Signal,
  Zap,
  Eye,
  BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface IoTDevice {
  id: string;
  device_id: string;
  name: string;
  device_type: string;
  category: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    district: string;
  };
  status: 'online' | 'offline' | 'warning' | 'error';
  last_seen: string;
  firmware_version?: string;
  hardware_version?: string;
  manufacturer?: string;
  model?: string;
  capabilities: string[];
  configuration: any;
}

interface SensorData {
  id: string;
  device_id: string;
  sensor_type: string;
  value: number;
  unit: string;
  quality_score: number;
  recorded_at: string;
}

interface DeviceAlert {
  id: string;
  device_id: string;
  alert_type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  status: 'active' | 'acknowledged' | 'resolved';
  created_at: string;
}

const mockDevices: IoTDevice[] = [
  {
    id: '1',
    device_id: 'LED_001',
    name: 'Đèn LED Láng Hạ',
    device_type: 'smart_light',
    category: 'lighting',
    location: { lat: 21.0285, lng: 105.8542, address: 'Đường Láng Hạ', district: 'Đống Đa' },
    status: 'online',
    last_seen: '2025-01-07T10:30:00Z',
    firmware_version: '2.1.4',
    manufacturer: 'Phillips',
    capabilities: ['dimming', 'color_change', 'scheduling'],
    configuration: { brightness: 80, color: '#ffffff' }
  },
  {
    id: '2',
    device_id: 'TRAFFIC_002',
    name: 'Cảm biến giao thông Hồ Tùng Mậu',
    device_type: 'traffic_sensor',
    category: 'transport',
    location: { lat: 21.0245, lng: 105.8412, address: 'Ngã tư Hồ Tùng Mậu', district: 'Cầu Giấy' },
    status: 'online',
    last_seen: '2025-01-07T10:29:45Z',
    firmware_version: '1.8.2',
    manufacturer: 'Bosch',
    capabilities: ['vehicle_count', 'speed_detection', 'classification'],
    configuration: { detection_range: 50 }
  },
  {
    id: '3',
    device_id: 'AIR_003',
    name: 'Trạm đo chất lượng không khí Hoàn Kiếm',
    device_type: 'air_quality',
    category: 'environment',
    location: { lat: 21.0277, lng: 105.8341, address: 'Hồ Hoàn Kiếm', district: 'Hoàn Kiếm' },
    status: 'warning',
    last_seen: '2025-01-07T10:28:12Z',
    firmware_version: '3.2.1',
    manufacturer: 'Vaisala',
    capabilities: ['pm25', 'pm10', 'co2', 'humidity', 'temperature'],
    configuration: { sampling_interval: 60 }
  },
  {
    id: '4',
    device_id: 'CAM_004',
    name: 'Camera giám sát An ninh Tràng Tiền',
    device_type: 'security_camera',
    category: 'security',
    location: { lat: 21.0267, lng: 105.8356, address: 'Phố Tràng Tiền', district: 'Hoàn Kiếm' },
    status: 'online',
    last_seen: '2025-01-07T10:30:15Z',
    firmware_version: '4.1.0',
    manufacturer: 'Hikvision',
    capabilities: ['hd_recording', 'night_vision', 'motion_detection', 'face_recognition'],
    configuration: { recording_quality: 'HD', motion_sensitivity: 70 }
  },
  {
    id: '5',
    device_id: 'SOUND_005',
    name: 'Cảm biến tiếng ồn Thanh Xuân',
    device_type: 'noise_sensor',
    category: 'environment',
    location: { lat: 21.0144, lng: 105.7881, address: 'Khu vực Thanh Xuân', district: 'Thanh Xuân' },
    status: 'offline',
    last_seen: '2025-01-07T08:15:30Z',
    firmware_version: '2.3.7',
    manufacturer: 'Bruel & Kjaer',
    capabilities: ['noise_level', 'frequency_analysis'],
    configuration: { threshold_db: 70 }
  }
];

const mockSensorData = [
  { time: '06:00', temperature: 18, humidity: 65, pm25: 35, traffic: 120, noise: 45 },
  { time: '08:00', temperature: 22, humidity: 70, pm25: 42, traffic: 450, noise: 68 },
  { time: '10:00', temperature: 26, humidity: 55, pm25: 38, traffic: 380, noise: 62 },
  { time: '12:00', temperature: 29, humidity: 45, pm25: 45, traffic: 320, noise: 58 },
  { time: '14:00', temperature: 31, humidity: 40, pm25: 52, traffic: 410, noise: 65 },
  { time: '16:00', temperature: 28, humidity: 50, pm25: 48, traffic: 520, noise: 72 },
  { time: '18:00', temperature: 25, humidity: 60, pm25: 41, traffic: 680, noise: 75 },
  { time: '20:00', temperature: 22, humidity: 68, pm25: 36, traffic: 290, noise: 55 }
];

const mockAlerts: DeviceAlert[] = [
  {
    id: '1',
    device_id: 'AIR_003',
    alert_type: 'threshold_exceeded',
    severity: 'high',
    title: 'Chất lượng không khí vượt ngưỡng',
    description: 'PM2.5 đạt 75 μg/m³, vượt ngưỡng an toàn 50 μg/m³',
    status: 'active',
    created_at: '2025-01-07T09:45:00Z'
  },
  {
    id: '2',
    device_id: 'SOUND_005',
    alert_type: 'device_offline',
    severity: 'medium',
    title: 'Thiết bị mất kết nối',
    description: 'Cảm biến tiếng ồn không phản hồi trong 2 giờ qua',
    status: 'acknowledged',
    created_at: '2025-01-07T08:30:00Z'
  }
];

const deviceCategories = [
  { id: 'lighting', name: 'Chiếu sáng', icon: Lightbulb, color: 'bg-yellow-500', count: 1240 },
  { id: 'transport', name: 'Giao thông', icon: Car, color: 'bg-blue-500', count: 890 },
  { id: 'environment', name: 'Môi trường', icon: TreePine, color: 'bg-green-500', count: 156 },
  { id: 'security', name: 'An ninh', icon: Camera, color: 'bg-red-500', count: 445 },
  { id: 'utilities', name: 'Tiện ích', icon: Zap, color: 'bg-purple-500', count: 278 }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'online': return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'offline': return <XCircle className="h-4 w-4 text-red-500" />;
    case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    case 'error': return <XCircle className="h-4 w-4 text-red-500" />;
    default: return <Activity className="h-4 w-4 text-gray-500" />;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'online': return <Badge className="bg-green-500 text-white">Hoạt động</Badge>;
    case 'offline': return <Badge variant="destructive">Ngoại tuyến</Badge>;
    case 'warning': return <Badge className="bg-yellow-500 text-white">Cảnh báo</Badge>;
    case 'error': return <Badge variant="destructive">Lỗi</Badge>;
    default: return <Badge variant="outline">Không xác định</Badge>;
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'bg-red-500';
    case 'high': return 'bg-orange-500';
    case 'medium': return 'bg-yellow-500';
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

export default function IoTManagement() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [devices, setDevices] = useState<IoTDevice[]>(mockDevices);
  const [alerts, setAlerts] = useState<DeviceAlert[]>(mockAlerts);
  const [isLive, setIsLive] = useState(true);
  const { toast } = useToast();

  // Real-time updates simulation
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Simulate device status updates
      setDevices(prev => prev.map(device => ({
        ...device,
        last_seen: new Date().toISOString(),
        status: Math.random() > 0.1 ? device.status : 'warning'
      })));
    }, 30000);

    return () => clearInterval(interval);
  }, [isLive]);

  const handleDeviceControl = async (deviceId: string, command: string, data: any) => {
    try {
      // Insert command into database
      const { error } = await supabase
        .from('iot_device_commands')
        .insert({
          device_id: deviceId,
          command_type: command,
          command_data: data,
          issued_by: (await supabase.auth.getUser()).data.user?.id
        });

      if (error) throw error;

      toast({
        title: "Lệnh đã gửi",
        description: `Đã gửi lệnh ${command} tới thiết bị ${deviceId}`
      });
    } catch (error: any) {
      toast({
        title: "Lỗi gửi lệnh",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const deviceStatusDistribution = [
    { name: 'Hoạt động', value: devices.filter(d => d.status === 'online').length, color: '#10B981' },
    { name: 'Cảnh báo', value: devices.filter(d => d.status === 'warning').length, color: '#F59E0B' },
    { name: 'Ngoại tuyến', value: devices.filter(d => d.status === 'offline').length, color: '#EF4444' },
    { name: 'Lỗi', value: devices.filter(d => d.status === 'error').length, color: '#DC2626' }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Thiết bị IoT</h1>
          <p className="text-muted-foreground">Giám sát và điều khiển hệ thống IoT toàn thành phố</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsLive(!isLive)}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLive ? 'animate-spin text-green-500' : 'text-gray-500'}`} />
            {isLive ? 'Đang Live' : 'Tạm dừng'}
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Cấu hình
          </Button>
          <Button>
            <Monitor className="w-4 h-4 mr-2" />
            Trung tâm điều khiển
          </Button>
        </div>
      </div>

      {/* Device Categories Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {deviceCategories.map((category) => {
          const Icon = category.icon;
          const categoryDevices = devices.filter(d => d.category === category.id);
          const onlineCount = categoryDevices.filter(d => d.status === 'online').length;
          
          return (
            <Card key={category.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Icon className={`h-8 w-8 text-white p-1.5 rounded ${category.color}`} />
                  <Badge variant="outline">{onlineCount}/{categoryDevices.length}</Badge>
                </div>
                <CardTitle className="text-sm">{category.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{category.count}</div>
                <p className="text-xs text-muted-foreground">thiết bị</p>
                <Progress 
                  value={(onlineCount / Math.max(categoryDevices.length, 1)) * 100} 
                  className="h-2 mt-2" 
                />
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Alerts */}
      {alerts.filter(alert => alert.status === 'active').length > 0 && (
        <Alert className="border-orange-500 bg-orange-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Cảnh báo hệ thống IoT</AlertTitle>
          <AlertDescription>
            Có {alerts.filter(alert => alert.status === 'active').length} cảnh báo cần xử lý. 
            Kiểm tra tab "Cảnh báo" để xem chi tiết.
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="devices">Thiết bị</TabsTrigger>
          <TabsTrigger value="monitoring">Giám sát</TabsTrigger>
          <TabsTrigger value="control">Điều khiển</TabsTrigger>
          <TabsTrigger value="alerts">Cảnh báo</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Tổng thiết bị</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{devices.length}</div>
                <p className="text-xs text-muted-foreground">+12 trong tháng này</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Đang hoạt động</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {devices.filter(d => d.status === 'online').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  {((devices.filter(d => d.status === 'online').length / devices.length) * 100).toFixed(1)}% uptime
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Cảnh báo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {alerts.filter(a => a.status === 'active').length}
                </div>
                <p className="text-xs text-muted-foreground">Cần xử lý</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Tiết kiệm năng lượng</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">23%</div>
                <p className="text-xs text-muted-foreground">So với tháng trước</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Trạng thái thiết bị</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={deviceStatusDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {deviceStatusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dữ liệu cảm biến theo thời gian</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockSensorData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="temperature" stroke="#EF4444" name="Nhiệt độ (°C)" />
                    <Line type="monotone" dataKey="pm25" stroke="#10B981" name="PM2.5 (μg/m³)" />
                    <Line type="monotone" dataKey="noise" stroke="#3B82F6" name="Tiếng ồn (dB)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="devices" className="space-y-4">
          <div className="grid gap-4">
            {devices.map((device) => (
              <Card key={device.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(device.status)}
                      <div>
                        <CardTitle className="text-lg">{device.name}</CardTitle>
                        <CardDescription>
                          {device.device_id} • {device.manufacturer} {device.model}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(device.status)}
                      <Badge variant="outline">{device.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm font-medium mb-1">Vị trí</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{device.location.address}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{device.location.district}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-1">Firmware</p>
                      <p className="text-sm">{device.firmware_version}</p>
                      <p className="text-xs text-muted-foreground">
                        Cập nhật cuối: {new Date(device.last_seen).toLocaleString('vi-VN')}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-1">Khả năng</p>
                      <div className="flex flex-wrap gap-1">
                        {device.capabilities.slice(0, 3).map((cap, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {cap}
                          </Badge>
                        ))}
                        {device.capabilities.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{device.capabilities.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeviceControl(device.device_id, 'status_check', {})}
                      >
                        <Activity className="h-3 w-3 mr-1" />
                        Kiểm tra
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeviceControl(device.device_id, 'restart', {})}
                      >
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Khởi động lại
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Nhiệt độ môi trường</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={mockSensorData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="temperature" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lưu lượng giao thông</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={mockSensorData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="traffic" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="control" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deviceCategories.map((category) => {
              const Icon = category.icon;
              const categoryDevices = devices.filter(d => d.category === category.id);
              
              return (
                <Card key={category.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Icon className="h-5 w-5" />
                      {category.name}
                    </CardTitle>
                    <CardDescription>
                      {categoryDevices.length} thiết bị
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Điều khiển nhóm</span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Power className="h-3 w-3 mr-1" />
                            Bật
                          </Button>
                          <Button size="sm" variant="outline">
                            <Power className="h-3 w-3 mr-1" />
                            Tắt
                          </Button>
                        </div>
                      </div>
                      
                      {category.id === 'lighting' && (
                        <div>
                          <label className="text-sm font-medium">Độ sáng</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={75} className="flex-1" />
                            <span className="text-sm">75%</span>
                          </div>
                        </div>
                      )}
                      
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={() => {
                          categoryDevices.forEach(device => 
                            handleDeviceControl(device.device_id, 'group_action', { category: category.id })
                          );
                        }}
                      >
                        Áp dụng cho tất cả
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className="border-l-4 border-l-orange-500">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getSeverityColor(alert.severity)}`}></div>
                      <div>
                        <CardTitle className="text-lg">{alert.title}</CardTitle>
                        <CardDescription>
                          Thiết bị: {alert.device_id} • {new Date(alert.created_at).toLocaleString('vi-VN')}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`${getSeverityColor(alert.severity)} text-white`}>
                        {alert.severity === 'critical' ? 'Nghiêm trọng' :
                         alert.severity === 'high' ? 'Cao' :
                         alert.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                      </Badge>
                      <Badge variant={alert.status === 'active' ? 'destructive' : 'secondary'}>
                        {alert.status === 'active' ? 'Chưa xử lý' :
                         alert.status === 'acknowledged' ? 'Đã xác nhận' : 'Đã giải quyết'}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-3">{alert.description}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3 mr-1" />
                      Chi tiết
                    </Button>
                    {alert.status === 'active' && (
                      <Button size="sm">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Xác nhận
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}