import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Wind, 
  Droplets, 
  Sun, 
  Thermometer,
  Leaf,
  Factory,
  Car,
  TrendingUp,
  TrendingDown,
  Activity,
  RefreshCw,
  AlertTriangle,
  MapPin,
  Calendar,
  BarChart3
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from '@/hooks/use-toast';

// Mock environmental data
const airQualityData = [
  { time: '00:00', aqi: 65, pm25: 35, pm10: 45, no2: 25, o3: 55, co: 15 },
  { time: '04:00', aqi: 58, pm25: 30, pm10: 40, no2: 22, o3: 50, co: 12 },
  { time: '08:00', aqi: 85, pm25: 55, pm10: 65, no2: 45, o3: 75, co: 25 },
  { time: '12:00', aqi: 95, pm25: 65, pm10: 75, no2: 55, o3: 85, co: 35 },
  { time: '16:00', aqi: 105, pm25: 75, pm10: 85, no2: 65, o3: 95, co: 45 },
  { time: '20:00', aqi: 88, pm25: 58, pm10: 68, no2: 48, o3: 78, co: 28 },
];

const weatherData = [
  { time: '06:00', temp: 22, humidity: 75, pressure: 1013, windSpeed: 8, uvIndex: 2 },
  { time: '09:00', temp: 26, humidity: 65, pressure: 1015, windSpeed: 12, uvIndex: 6 },
  { time: '12:00', temp: 31, humidity: 55, pressure: 1012, windSpeed: 15, uvIndex: 9 },
  { time: '15:00', temp: 33, humidity: 50, pressure: 1010, windSpeed: 18, uvIndex: 8 },
  { time: '18:00', temp: 29, humidity: 60, pressure: 1011, windSpeed: 14, uvIndex: 4 },
  { time: '21:00', temp: 25, humidity: 70, pressure: 1013, windSpeed: 10, uvIndex: 0 },
];

const districtAirQuality = [
  { district: 'Ba Đình', aqi: 68, status: 'Trung bình', pm25: 38, trend: 'down' },
  { district: 'Hoàn Kiếm', aqi: 85, status: 'Kém', pm25: 55, trend: 'up' },
  { district: 'Đống Đa', aqi: 92, status: 'Kém', pm25: 62, trend: 'up' },
  { district: 'Hai Bà Trưng', aqi: 75, status: 'Trung bình', pm25: 45, trend: 'stable' },
  { district: 'Cầu Giấy', aqi: 110, status: 'Xấu', pm25: 78, trend: 'up' },
  { district: 'Thanh Xuân', aqi: 95, status: 'Kém', pm25: 65, trend: 'down' },
];

const pollutionSources = [
  { source: 'Giao thông', percentage: 45, emissions: 2850, color: '#ef4444' },
  { source: 'Công nghiệp', percentage: 30, emissions: 1900, color: '#f97316' },
  { source: 'Xây dựng', percentage: 15, emissions: 950, color: '#eab308' },
  { source: 'Sinh hoạt', percentage: 7, emissions: 440, color: '#22c55e' },
  { source: 'Khác', percentage: 3, emissions: 190, color: '#6b7280' },
];

const environmentalIndicators = [
  { indicator: 'Chất lượng không khí', value: 75, target: 80, unit: 'AQI' },
  { indicator: 'Chất lượng nước', value: 85, target: 90, unit: 'WQI' },
  { indicator: 'Độ ồn', value: 65, target: 55, unit: 'dB' },
  { indicator: 'Độ phủ xanh', value: 38, target: 45, unit: '%' },
  { indicator: 'Xử lý rác thải', value: 82, target: 85, unit: '%' },
  { indicator: 'Tiết kiệm năng lượng', value: 68, target: 75, unit: '%' },
];

const getAQIStatus = (aqi: number) => {
  if (aqi <= 50) return { status: 'Tốt', color: 'success' };
  if (aqi <= 100) return { status: 'Trung bình', color: 'warning' };
  if (aqi <= 150) return { status: 'Kém', color: 'destructive' };
  return { status: 'Xấu', color: 'destructive' };
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return <TrendingUp className="w-4 h-4 text-destructive" />;
    case 'down': return <TrendingDown className="w-4 h-4 text-success" />;
    default: return <Activity className="w-4 h-4 text-muted-foreground" />;
  }
};

export default function EnvironmentalAnalytics() {
  const [isLive, setIsLive] = useState(true);
  const [refreshTime, setRefreshTime] = useState(new Date());
  const [selectedPollutant, setSelectedPollutant] = useState('aqi');

  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setRefreshTime(new Date());
      }, 60000); // Refresh every minute

      return () => clearInterval(interval);
    }
  }, [isLive]);

  const handleRefresh = () => {
    setRefreshTime(new Date());
    toast({
      title: "Dữ liệu môi trường đã cập nhật",
      description: "Thông tin chất lượng môi trường đã được làm mới.",
    });
  };

  const handleAlert = (district: string) => {
    toast({
      title: "Cảnh báo ô nhiễm",
      description: `Đã gửi cảnh báo chất lượng không khí tại ${district}`,
    });
  };

  const handleOptimization = () => {
    toast({
      title: "Đề xuất cải thiện",
      description: "Hệ thống AI đang phân tích và đưa ra đề xuất cải thiện môi trường",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Phân tích môi trường thông minh</h3>
          <p className="text-muted-foreground">
            Giám sát chất lượng môi trường và xu hướng ô nhiễm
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

      {/* Environmental Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AQI hiện tại</p>
                <p className="text-2xl font-bold text-destructive">95</p>
                <p className="text-xs text-destructive">Mức kém, cần cảnh báo</p>
              </div>
              <Wind className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Nhiệt độ</p>
                <p className="text-2xl font-bold">31°C</p>
                <p className="text-xs text-warning">+2°C so với TB tháng</p>
              </div>
              <Thermometer className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Độ ẩm</p>
                <p className="text-2xl font-bold">68%</p>
                <p className="text-xs text-success">Mức độ thoải mái</p>
              </div>
              <Droplets className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Chỉ số UV</p>
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-destructive">Mức cao, cần bảo vệ</p>
              </div>
              <Sun className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="air-quality" className="space-y-6">
        <TabsList>
          <TabsTrigger value="air-quality">Chất lượng không khí</TabsTrigger>
          <TabsTrigger value="weather">Thời tiết</TabsTrigger>
          <TabsTrigger value="pollution">Nguồn ô nhiễm</TabsTrigger>
          <TabsTrigger value="indicators">Chỉ số môi trường</TabsTrigger>
        </TabsList>

        <TabsContent value="air-quality" className="space-y-6">
          {/* Air Quality Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Wind className="w-5 h-5" />
                <span>Xu hướng chất lượng không khí</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={airQualityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="aqi" stroke="#ef4444" strokeWidth={3} name="AQI" />
                  <Line type="monotone" dataKey="pm25" stroke="#f97316" strokeWidth={2} name="PM2.5" />
                  <Line type="monotone" dataKey="pm10" stroke="#eab308" strokeWidth={2} name="PM10" />
                  <Line type="monotone" dataKey="no2" stroke="#3b82f6" strokeWidth={2} name="NO2" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* District Air Quality */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Chất lượng không khí theo quận</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {districtAirQuality.map((district, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{district.district}</h4>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <span>PM2.5: {district.pm25} μg/m³</span>
                          {getTrendIcon(district.trend)}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getAQIStatus(district.aqi).color as any}>
                          {district.status}
                        </Badge>
                        <span className="text-lg font-bold">{district.aqi}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-4">
                        <Progress 
                          value={district.aqi > 100 ? 100 : district.aqi} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Chỉ số AQI
                        </p>
                      </div>
                      {district.aqi > 100 && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleAlert(district.district)}
                        >
                          Gửi cảnh báo
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weather" className="space-y-6">
          {/* Weather Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sun className="w-5 h-5" />
                <span>Xu hướng thời tiết</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={weatherData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="temp" 
                    stroke="#ef4444" 
                    fill="#ef4444" 
                    fillOpacity={0.3}
                    name="Nhiệt độ (°C)" 
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="humidity" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Độ ẩm (%)" 
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="windSpeed" 
                    stroke="#22c55e" 
                    strokeWidth={2}
                    name="Tốc độ gió (km/h)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pollution" className="space-y-6">
          {/* Pollution Sources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Factory className="w-5 h-5" />
                <span>Nguồn gây ô nhiễm</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={pollutionSources} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="source" width={80} />
                    <Tooltip />
                    <Bar dataKey="percentage" fill="#ef4444" name="Tỷ lệ (%)" />
                  </BarChart>
                </ResponsiveContainer>
                
                <div className="space-y-3">
                  {pollutionSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: source.color }}
                        />
                        <span className="font-medium">{source.source}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{source.percentage}%</div>
                        <div className="text-sm text-muted-foreground">
                          {source.emissions} tấn/năm
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="indicators" className="space-y-6">
          {/* Environmental Indicators */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Leaf className="w-5 h-5" />
                <span>Chỉ số môi trường tổng hợp</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {environmentalIndicators.map((indicator, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{indicator.indicator}</span>
                      <span className="text-sm text-muted-foreground">
                        {indicator.value}/{indicator.target} {indicator.unit}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Progress 
                        value={(indicator.value / indicator.target) * 100} 
                        className="flex-1 h-3"
                      />
                      <Badge variant={indicator.value >= indicator.target ? "success" : "warning"}>
                        {indicator.value >= indicator.target ? "Đạt" : "Chưa đạt"}
                      </Badge>
                    </div>
                  </div>
                ))}
                
                <div className="pt-4 border-t">
                  <Button onClick={handleOptimization} className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Phân tích và đề xuất cải thiện
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}