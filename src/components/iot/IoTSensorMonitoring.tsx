import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Wifi, 
  WifiOff, 
  Battery, 
  Signal, 
  Thermometer, 
  Gauge, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  BarChart3,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface SensorReading {
  timestamp: string;
  value: number;
  unit: string;
  quality: number;
}

interface IoTSensor {
  id: string;
  device_id: string;
  name: string;
  sensor_type: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: 'active' | 'inactive' | 'error';
  last_reading: SensorReading;
  battery_level?: number;
  signal_strength: number;
  data_history: SensorReading[];
  thresholds: {
    min?: number;
    max?: number;
    warning?: number;
  };
}

const mockSensors: IoTSensor[] = [
  {
    id: '1',
    device_id: 'TEMP_001',
    name: 'Cảm biến nhiệt độ Hồ Gươm',
    sensor_type: 'temperature',
    location: { lat: 21.0285, lng: 105.8542, address: 'Hồ Hoàn Kiếm' },
    status: 'active',
    last_reading: { timestamp: '2025-01-07T10:30:00Z', value: 28.5, unit: '°C', quality: 98 },
    battery_level: 85,
    signal_strength: 92,
    thresholds: { min: 15, max: 35, warning: 32 },
    data_history: [
      { timestamp: '06:00', value: 18.2, unit: '°C', quality: 98 },
      { timestamp: '08:00', value: 22.1, unit: '°C', quality: 97 },
      { timestamp: '10:00', value: 26.8, unit: '°C', quality: 98 },
      { timestamp: '12:00', value: 29.3, unit: '°C', quality: 96 },
      { timestamp: '14:00', value: 31.2, unit: '°C', quality: 95 },
      { timestamp: '16:00', value: 28.7, unit: '°C', quality: 97 }
    ]
  },
  {
    id: '2',
    device_id: 'HUMID_002',
    name: 'Cảm biến độ ẩm Thanh Xuân',
    sensor_type: 'humidity',
    location: { lat: 21.0144, lng: 105.7881, address: 'Khu vực Thanh Xuân' },
    status: 'active',
    last_reading: { timestamp: '2025-01-07T10:29:30Z', value: 65.2, unit: '%', quality: 94 },
    battery_level: 72,
    signal_strength: 88,
    thresholds: { min: 30, max: 85, warning: 80 },
    data_history: [
      { timestamp: '06:00', value: 78.5, unit: '%', quality: 95 },
      { timestamp: '08:00', value: 72.3, unit: '%', quality: 94 },
      { timestamp: '10:00', value: 68.1, unit: '%', quality: 93 },
      { timestamp: '12:00', value: 62.7, unit: '%', quality: 95 },
      { timestamp: '14:00', value: 58.9, unit: '%', quality: 94 },
      { timestamp: '16:00', value: 65.2, unit: '%', quality: 94 }
    ]
  },
  {
    id: '3',
    device_id: 'PM25_003',
    name: 'Cảm biến PM2.5 Láng Hạ',
    sensor_type: 'air_quality',
    location: { lat: 21.0245, lng: 105.8412, address: 'Đường Láng Hạ' },
    status: 'error',
    last_reading: { timestamp: '2025-01-07T09:15:22Z', value: 85.3, unit: 'μg/m³', quality: 76 },
    battery_level: 45,
    signal_strength: 65,
    thresholds: { min: 0, max: 50, warning: 40 },
    data_history: [
      { timestamp: '06:00', value: 32.1, unit: 'μg/m³', quality: 88 },
      { timestamp: '08:00', value: 45.7, unit: 'μg/m³', quality: 85 },
      { timestamp: '10:00', value: 62.3, unit: 'μg/m³', quality: 82 },
      { timestamp: '12:00', value: 78.9, unit: 'μg/m³', quality: 78 },
      { timestamp: '14:00', value: 85.3, unit: 'μg/m³', quality: 76 }
    ]
  },
  {
    id: '4',
    device_id: 'NOISE_004',
    name: 'Cảm biến tiếng ồn Ba Đình',
    sensor_type: 'noise',
    location: { lat: 21.0367, lng: 105.8347, address: 'Quận Ba Đình' },
    status: 'active',
    last_reading: { timestamp: '2025-01-07T10:28:45Z', value: 68.7, unit: 'dB', quality: 91 },
    signal_strength: 95,
    thresholds: { min: 30, max: 70, warning: 65 },
    data_history: [
      { timestamp: '06:00', value: 45.2, unit: 'dB', quality: 92 },
      { timestamp: '08:00', value: 72.8, unit: 'dB', quality: 90 },
      { timestamp: '10:00', value: 65.4, unit: 'dB', quality: 91 },
      { timestamp: '12:00', value: 58.9, unit: 'dB', quality: 93 },
      { timestamp: '14:00', value: 71.2, unit: 'dB', quality: 89 },
      { timestamp: '16:00', value: 68.7, unit: 'dB', quality: 91 }
    ]
  }
];

const getSensorIcon = (type: string) => {
  switch (type) {
    case 'temperature': return Thermometer;
    case 'humidity': return Gauge;
    case 'air_quality': return Activity;
    case 'noise': return BarChart3;
    default: return Activity;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'text-green-500';
    case 'inactive': return 'text-gray-500';
    case 'error': return 'text-red-500';
    default: return 'text-gray-500';
  }
};

const getValueTrend = (history: SensorReading[]) => {
  if (history.length < 2) return 'stable';
  const latest = history[history.length - 1].value;
  const previous = history[history.length - 2].value;
  const change = ((latest - previous) / previous) * 100;
  
  if (change > 5) return 'increasing';
  if (change < -5) return 'decreasing';
  return 'stable';
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'increasing': return <TrendingUp className="h-4 w-4 text-red-500" />;
    case 'decreasing': return <TrendingDown className="h-4 w-4 text-green-500" />;
    default: return <Activity className="h-4 w-4 text-blue-500" />;
  }
};

const isValueInWarning = (sensor: IoTSensor) => {
  const value = sensor.last_reading.value;
  const { thresholds } = sensor;
  
  if (thresholds.warning && value >= thresholds.warning) return true;
  if (thresholds.max && value >= thresholds.max) return true;
  if (thresholds.min && value <= thresholds.min) return true;
  
  return false;
};

export default function IoTSensorMonitoring() {
  const [sensors, setSensors] = useState<IoTSensor[]>(mockSensors);
  const [selectedSensor, setSelectedSensor] = useState<IoTSensor | null>(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => prev.map(sensor => {
        const variance = (Math.random() - 0.5) * 2; // Random variance
        const newValue = sensor.last_reading.value + variance;
        
        return {
          ...sensor,
          last_reading: {
            ...sensor.last_reading,
            value: Math.max(0, newValue),
            timestamp: new Date().toISOString(),
            quality: Math.max(70, Math.min(100, sensor.last_reading.quality + (Math.random() - 0.5) * 5))
          }
        };
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Tổng cảm biến</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sensors.length}</div>
            <p className="text-xs text-muted-foreground">Đang hoạt động</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Trạng thái tốt</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {sensors.filter(s => s.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              {((sensors.filter(s => s.status === 'active').length / sensors.length) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Cảnh báo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {sensors.filter(s => isValueInWarning(s)).length}
            </div>
            <p className="text-xs text-muted-foreground">Vượt ngưỡng</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Chất lượng TB</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(sensors.reduce((sum, s) => sum + s.last_reading.quality, 0) / sensors.length)}%
            </div>
            <p className="text-xs text-muted-foreground">Độ tin cậy</p>
          </CardContent>
        </Card>
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sensors.map((sensor) => {
          const Icon = getSensorIcon(sensor.sensor_type);
          const trend = getValueTrend(sensor.data_history);
          const isWarning = isValueInWarning(sensor);
          
          return (
            <Card key={sensor.id} className={`${isWarning ? 'border-orange-500' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5" />
                    <Badge variant={sensor.status === 'active' ? 'default' : 'secondary'}>
                      {sensor.status === 'active' ? 'Hoạt động' :
                       sensor.status === 'inactive' ? 'Tạm dừng' : 'Lỗi'}
                    </Badge>
                  </div>
                  {isWarning && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                </div>
                <CardTitle className="text-lg">{sensor.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {sensor.location.address}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {/* Current Reading */}
                  <div className="text-center py-3 bg-accent rounded-lg">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-2xl font-bold">
                        {sensor.last_reading.value.toFixed(1)}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {sensor.last_reading.unit}
                      </span>
                      {getTrendIcon(trend)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Cập nhật: {new Date(sensor.last_reading.timestamp).toLocaleTimeString('vi-VN')}
                    </p>
                  </div>

                  {/* Status Indicators */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Signal className="h-3 w-3" />
                      <span>Tín hiệu: {sensor.signal_strength}%</span>
                    </div>
                    {sensor.battery_level && (
                      <div className="flex items-center gap-2">
                        <Battery className="h-3 w-3" />
                        <span>Pin: {sensor.battery_level}%</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3" />
                      <span>Chất lượng: {sensor.last_reading.quality}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-3 w-3" />
                      <span>ID: {sensor.device_id}</span>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Tín hiệu</span>
                        <span>{sensor.signal_strength}%</span>
                      </div>
                      <Progress value={sensor.signal_strength} className="h-1" />
                    </div>
                    {sensor.battery_level && (
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Pin</span>
                          <span>{sensor.battery_level}%</span>
                        </div>
                        <Progress 
                          value={sensor.battery_level} 
                          className={`h-1 ${sensor.battery_level < 20 ? 'bg-red-100' : ''}`}
                        />
                      </div>
                    )}
                  </div>

                  {/* Quick Chart */}
                  <div className="h-24">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={sensor.data_history.slice(-6)}>
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#3B82F6" 
                          fill="#3B82F6" 
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setSelectedSensor(sensor)}
                    >
                      Chi tiết
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Detailed View */}
      {selectedSensor && (
        <Card>
          <CardHeader>
            <CardTitle>Chi tiết cảm biến: {selectedSensor.name}</CardTitle>
            <CardDescription>Dữ liệu chi tiết và lịch sử đo đạc</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Lịch sử đo đạc</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={selectedSensor.data_history}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#3B82F6" 
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">Ngưỡng cảnh báo</h4>
                  <div className="space-y-2 text-sm">
                    {selectedSensor.thresholds.min && (
                      <div className="flex justify-between">
                        <span>Tối thiểu:</span>
                        <span>{selectedSensor.thresholds.min} {selectedSensor.last_reading.unit}</span>
                      </div>
                    )}
                    {selectedSensor.thresholds.warning && (
                      <div className="flex justify-between">
                        <span>Cảnh báo:</span>
                        <span>{selectedSensor.thresholds.warning} {selectedSensor.last_reading.unit}</span>
                      </div>
                    )}
                    {selectedSensor.thresholds.max && (
                      <div className="flex justify-between">
                        <span>Tối đa:</span>
                        <span>{selectedSensor.thresholds.max} {selectedSensor.last_reading.unit}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Thông tin thiết bị</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Device ID:</span>
                      <span>{selectedSensor.device_id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Loại cảm biến:</span>
                      <span>{selectedSensor.sensor_type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Vị trí:</span>
                      <span>{selectedSensor.location.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2 mt-4">
              <Button onClick={() => setSelectedSensor(null)}>Đóng</Button>
              <Button variant="outline">Cấu hình</Button>
              <Button variant="outline">Tải dữ liệu</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}