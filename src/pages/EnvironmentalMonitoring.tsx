import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Wind, 
  Droplets, 
  Volume2, 
  Thermometer, 
  Leaf, 
  Factory, 
  CloudRain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Download,
  RefreshCw,
  MapPin
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, RadialBarChart, RadialBar } from 'recharts';

// Mock data for environmental monitoring
const environmentalMetrics = [
  { name: 'Chất lượng Không khí', value: 78, unit: 'AQI', status: 'good', trend: '+3.2%', icon: Wind },
  { name: 'Chất lượng Nước', value: 85, unit: 'WQI', status: 'good', trend: '+1.8%', icon: Droplets },
  { name: 'Mức độ Tiếng ồn', value: 65, unit: 'dB', status: 'warning', trend: '+8.5%', icon: Volume2 },
  { name: 'Nhiệt độ TB', value: 28.5, unit: '°C', status: 'normal', trend: '+0.3%', icon: Thermometer }
];

const airQualityData = [
  { time: '00:00', pm25: 35, pm10: 42, co: 0.8, no2: 28, so2: 12, o3: 65 },
  { time: '04:00', pm25: 28, pm10: 35, co: 0.6, no2: 22, so2: 8, o3: 72 },
  { time: '08:00', pm25: 45, pm10: 58, co: 1.2, no2: 38, so2: 15, o3: 58 },
  { time: '12:00', pm25: 52, pm10: 68, co: 1.5, no2: 45, so2: 18, o3: 85 },
  { time: '16:00', pm25: 48, pm10: 62, co: 1.3, no2: 42, so2: 16, o3: 78 },
  { time: '20:00', pm25: 38, pm10: 48, co: 0.9, no2: 32, so2: 13, o3: 68 }
];

const waterQualityData = [
  { location: 'Hồ Hoàn Kiếm', ph: 7.2, do: 8.5, turbidity: 2.1, temp: 24.5, status: 'good' },
  { location: 'Sông Hồng', ph: 6.8, do: 6.2, turbidity: 5.8, temp: 25.2, status: 'warning' },
  { location: 'Hồ Tây', ph: 7.5, do: 7.8, turbidity: 3.2, temp: 24.8, status: 'good' },
  { location: 'Sông Tô Lịch', ph: 6.5, do: 4.1, turbidity: 8.9, temp: 26.1, status: 'poor' }
];

const noiseData = [
  { area: 'Khu dân cư', morning: 45, afternoon: 52, evening: 48, night: 38, limit: 55 },
  { area: 'Khu thương mại', morning: 58, afternoon: 65, evening: 62, night: 45, limit: 65 },
  { area: 'Khu công nghiệp', morning: 68, afternoon: 72, evening: 69, night: 58, limit: 70 },
  { area: 'Gần đường lớn', morning: 72, afternoon: 78, evening: 75, night: 65, limit: 70 }
];

const emissionsData = [
  { month: 'T1', co2: 1250, no2: 85, so2: 45, pm25: 120 },
  { month: 'T2', co2: 1180, no2: 78, so2: 42, pm25: 115 },
  { month: 'T3', co2: 1320, no2: 92, so2: 48, pm25: 135 },
  { month: 'T4', co2: 1290, no2: 88, so2: 46, pm25: 128 },
  { month: 'T5', co2: 1350, no2: 95, so2: 52, pm25: 142 },
  { month: 'T6', co2: 1280, no2: 82, so2: 44, pm25: 125 }
];

const climateTrends = [
  { year: '2020', avgTemp: 24.2, rainfall: 1650, humidity: 78, co2: 415 },
  { year: '2021', avgTemp: 24.8, rainfall: 1580, humidity: 76, co2: 418 },
  { year: '2022', avgTemp: 25.1, rainfall: 1720, humidity: 79, co2: 421 },
  { year: '2023', avgTemp: 25.4, rainfall: 1640, humidity: 77, co2: 424 },
  { year: '2024', avgTemp: 25.8, rainfall: 1590, humidity: 75, co2: 427 }
];

const monitoringStations = [
  { id: 'ST001', name: 'Hoàn Kiếm', lat: 21.0285, lng: 105.8542, status: 'online', lastUpdate: '2 phút trước' },
  { id: 'ST002', name: 'Ba Đình', lat: 21.0354, lng: 105.8348, status: 'online', lastUpdate: '1 phút trước' },
  { id: 'ST003', name: 'Hai Bà Trưng', lat: 21.0122, lng: 105.8667, status: 'maintenance', lastUpdate: '1 giờ trước' },
  { id: 'ST004', name: 'Đống Đa', lat: 21.0167, lng: 105.8270, status: 'offline', lastUpdate: '3 giờ trước' }
];

export default function EnvironmentalMonitoring() {
  const [isLive, setIsLive] = useState(true);
  const [selectedTab, setSelectedTab] = useState('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      case 'normal': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'good':
        return <Badge variant="default" className="bg-green-500">Tốt</Badge>;
      case 'warning':
        return <Badge variant="secondary" className="bg-yellow-500">Cảnh báo</Badge>;
      case 'poor':
        return <Badge variant="destructive">Kém</Badge>;
      case 'online':
        return <Badge variant="default" className="bg-green-500">Online</Badge>;
      case 'maintenance':
        return <Badge variant="secondary" className="bg-yellow-500">Bảo trì</Badge>;
      case 'offline':
        return <Badge variant="destructive">Offline</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getAQILevel = (aqi: number) => {
    if (aqi <= 50) return { level: 'Tốt', color: 'text-green-600' };
    if (aqi <= 100) return { level: 'Trung bình', color: 'text-yellow-600' };
    if (aqi <= 150) return { level: 'Kém', color: 'text-orange-600' };
    return { level: 'Có hại', color: 'text-red-600' };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Giám sát Môi trường Nâng cao</h1>
          <p className="text-muted-foreground">Theo dõi chất lượng không khí, nước, tiếng ồn và biến đổi khí hậu</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsLive(!isLive)}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLive ? 'animate-spin text-green-500' : 'text-gray-500'}`} />
            {isLive ? 'Đang Live' : 'Tạm dừng'}
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Environmental Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {environmentalMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value} {metric.unit}</div>
                <p className={`text-xs ${getStatusColor(metric.status)}`}>
                  {metric.trend} so với tháng trước
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Environmental Alerts */}
      <div className="grid gap-4">
        {environmentalMetrics.some(m => m.status === 'warning') && (
          <Alert className="border-yellow-500 bg-yellow-50">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Cảnh báo Môi trường!</AlertTitle>
            <AlertDescription>
              Mức độ tiếng ồn ở một số khu vực đang vượt ngưỡng khuyến nghị. Cần theo dõi thêm.
            </AlertDescription>
          </Alert>
        )}
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="air">Không khí</TabsTrigger>
          <TabsTrigger value="water">Nước</TabsTrigger>
          <TabsTrigger value="noise">Tiếng ồn</TabsTrigger>
          <TabsTrigger value="emissions">Phát thải</TabsTrigger>
          <TabsTrigger value="climate">Khí hậu</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Chất lượng Không khí Theo giờ</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={airQualityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="pm25" stroke="#EF4444" name="PM2.5" />
                    <Line type="monotone" dataKey="pm10" stroke="#F59E0B" name="PM10" />
                    <Line type="monotone" dataKey="o3" stroke="#10B981" name="O3" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Xu hướng Phát thải CO2</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={emissionsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="co2" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Trạm Giám sát</CardTitle>
              <CardDescription>Tình trạng hoạt động của các trạm giám sát môi trường</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {monitoringStations.map((station) => (
                  <div key={station.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <h4 className="font-semibold">{station.name}</h4>
                        <p className="text-sm text-muted-foreground">ID: {station.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(station.status)}
                      <span className="text-sm text-muted-foreground">{station.lastUpdate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="air" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Chỉ số Chất lượng Không khí (AQI)</CardTitle>
                <CardDescription>Theo dõi các chất ô nhiễm chính</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={airQualityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="pm25" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="pm10" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="co" stackId="2" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mức độ Ô nhiễm Hiện tại</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'PM2.5', value: 35, unit: 'μg/m³', limit: 50 },
                    { name: 'PM10', value: 42, unit: 'μg/m³', limit: 80 },
                    { name: 'CO', value: 0.8, unit: 'mg/m³', limit: 10 },
                    { name: 'NO2', value: 28, unit: 'μg/m³', limit: 40 },
                    { name: 'SO2', value: 12, unit: 'μg/m³', limit: 20 },
                    { name: 'O3', value: 65, unit: 'μg/m³', limit: 100 }
                  ].map((pollutant, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">{pollutant.name}</span>
                        <span className="text-sm">
                          {pollutant.value} {pollutant.unit} / {pollutant.limit} {pollutant.unit}
                        </span>
                      </div>
                      <Progress value={(pollutant.value / pollutant.limit) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="water" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Chất lượng Nước theo Địa điểm</CardTitle>
              <CardDescription>Giám sát các nguồn nước chính trong thành phố</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {waterQualityData.map((location, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-semibold">{location.location}</h4>
                        {getStatusBadge(location.status)}
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">{location.temp}°C</p>
                        <p className="text-xs text-muted-foreground">Nhiệt độ</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium">pH: {location.ph}</p>
                        <Progress value={(location.ph / 14) * 100} className="h-2 mt-1" />
                      </div>
                      <div>
                        <p className="font-medium">DO: {location.do} mg/L</p>
                        <Progress value={(location.do / 15) * 100} className="h-2 mt-1" />
                      </div>
                      <div>
                        <p className="font-medium">Độ đục: {location.turbidity} NTU</p>
                        <Progress value={(location.turbidity / 20) * 100} className="h-2 mt-1" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="noise" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mức độ Tiếng ồn theo Khu vực</CardTitle>
              <CardDescription>Giám sát tiếng ồn trong các múi giờ khác nhau</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={noiseData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="area" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="morning" fill="#3B82F6" name="Sáng" />
                  <Bar dataKey="afternoon" fill="#F59E0B" name="Chiều" />
                  <Bar dataKey="evening" fill="#10B981" name="Tối" />
                  <Bar dataKey="night" fill="#8B5CF6" name="Đêm" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng Phát thải</CardTitle>
              <CardDescription>Theo dõi các loại khí thải chính</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={emissionsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="co2" stroke="#EF4444" strokeWidth={3} name="CO2 (tấn)" />
                  <Line type="monotone" dataKey="no2" stroke="#F59E0B" strokeWidth={2} name="NO2 (kg)" />
                  <Line type="monotone" dataKey="so2" stroke="#10B981" strokeWidth={2} name="SO2 (kg)" />
                  <Line type="monotone" dataKey="pm25" stroke="#3B82F6" strokeWidth={2} name="PM2.5 (kg)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="climate" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Xu hướng Biến đổi Khí hậu</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={climateTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="avgTemp" stroke="#EF4444" name="Nhiệt độ TB (°C)" />
                    <Line type="monotone" dataKey="co2" stroke="#3B82F6" name="CO2 (ppm)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lượng mưa và Độ ẩm</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={climateTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="rainfall" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Lượng mưa (mm)" />
                    <Area type="monotone" dataKey="humidity" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="Độ ẩm (%)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Dự báo Khí hậu</CardTitle>
              <CardDescription>Dự báo xu hướng môi trường trong tương lai</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <TrendingUp className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <h4 className="font-semibold">Nhiệt độ</h4>
                  <p className="text-2xl font-bold text-red-600">+1.2°C</p>
                  <p className="text-sm text-muted-foreground">Dự báo tăng trong 10 năm tới</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <TrendingDown className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <h4 className="font-semibold">Lượng mưa</h4>
                  <p className="text-2xl font-bold text-blue-600">-5.8%</p>
                  <p className="text-sm text-muted-foreground">Dự báo giảm trong 10 năm tới</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <h4 className="font-semibold">Chất lượng KK</h4>
                  <p className="text-2xl font-bold text-green-600">+12%</p>
                  <p className="text-sm text-muted-foreground">Dự báo cải thiện nhờ chính sách</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}