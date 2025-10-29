import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sun, 
  Wind, 
  Droplets, 
  Zap,
  TrendingUp,
  MapPin,
  Calendar,
  Activity,
  Gauge,
  CloudRain
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

// Dữ liệu thực tế các nguồn năng lượng tái tạo phục vụ Hà Nội
const renewableSources = [
  {
    id: 'HYDRO001',
    name: 'Thủy điện Hòa Bình',
    type: 'hydro',
    location: 'Tỉnh Hòa Bình',
    capacity: 1920, // MW - Nhà máy thủy điện lớn nhất miền Bắc
    currentOutput: 1450,
    efficiency: 75.5,
    status: 'online',
    weatherCondition: 'normal',
    lastMaintenance: '2024-11-10',
    totalGenerated: 8760.0, // MWh hôm nay
    co2Saved: 6570.0 // tấn CO2
  },
  {
    id: 'HYDRO002',
    name: 'Thủy điện Sơn La',
    type: 'hydro',
    location: 'Tỉnh Sơn La',
    capacity: 2400, // MW - Nhà máy thủy điện lớn nhất Việt Nam
    currentOutput: 1820,
    efficiency: 75.8,
    status: 'online',
    weatherCondition: 'normal',
    lastMaintenance: '2024-12-15',
    totalGenerated: 10950.0,
    co2Saved: 8212.5
  },
  {
    id: 'SOLAR001',
    name: 'Điện mặt trời Hòa Lạc',
    type: 'solar',
    location: 'Thạch Thất, Hà Nội',
    capacity: 50, // MW - Dự án điện mặt trời tại Hà Nội
    currentOutput: 35,
    efficiency: 70.0,
    status: 'online',
    weatherCondition: 'cloudy',
    lastMaintenance: '2024-12-01',
    totalGenerated: 180.5,
    co2Saved: 135.4
  },
  {
    id: 'THERMAL001',
    name: 'Nhiệt điện Phả Lại',
    type: 'thermal',
    location: 'Tỉnh Quảng Ninh',
    capacity: 440, // MW
    currentOutput: 350,
    efficiency: 79.5,
    status: 'online',
    weatherCondition: 'normal',
    lastMaintenance: '2024-11-25',
    totalGenerated: 2100.0,
    co2Saved: 0 // Không tiết kiệm CO2 do sử dụng than
  }
];

const energyProduction = [
  { time: '00:00', solar: 0, wind: 180, hydro: 800 },
  { time: '06:00', solar: 150, wind: 200, hydro: 850 },
  { time: '12:00', solar: 420, wind: 160, hydro: 900 },
  { time: '18:00', solar: 280, wind: 190, hydro: 880 },
  { time: '23:59', solar: 0, wind: 220, hydro: 820 }
];

const renewableMix = [
  { name: 'Năng lượng mặt trời', value: 35, color: 'hsl(var(--warning))' },
  { name: 'Năng lượng gió', value: 25, color: 'hsl(var(--primary))' },
  { name: 'Thủy điện', value: 40, color: 'hsl(var(--success))' }
];

const monthlyGeneration = [
  { month: 'T1', solar: 2800, wind: 1900, hydro: 8500 },
  { month: 'T2', solar: 3200, wind: 2100, hydro: 7800 },
  { month: 'T3', solar: 3800, wind: 2300, hydro: 9200 },
  { month: 'T4', solar: 4200, wind: 2000, hydro: 9800 },
  { month: 'T5', solar: 4600, wind: 1800, hydro: 10200 },
  { month: 'T6', solar: 4800, wind: 1600, hydro: 8900 }
];

export default function RenewableEnergyMonitor() {
  const [selectedSource, setSelectedSource] = useState('all');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'solar': return Sun;
      case 'wind': return Wind;  
      case 'hydro': return Droplets;
      default: return Zap;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-success';
      case 'warning': return 'text-warning';
      case 'maintenance': return 'text-muted-foreground';
      case 'offline': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online': return <Badge className="bg-success">Hoạt động</Badge>;
      case 'warning': return <Badge variant="destructive">Cảnh báo</Badge>;
      case 'maintenance': return <Badge variant="secondary">Bảo trì</Badge>;
      case 'offline': return <Badge variant="outline">Ngoại tuyến</Badge>;
      default: return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return <Sun className="h-4 w-4 text-warning" />;
      case 'windy': return <Wind className="h-4 w-4 text-primary" />;
      case 'low_wind': return <Wind className="h-4 w-4 text-muted-foreground" />;
      case 'rainy': return <CloudRain className="h-4 w-4 text-primary" />;
      default: return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const totalCapacity = renewableSources.reduce((sum, source) => sum + source.capacity, 0);
  const totalOutput = renewableSources.reduce((sum, source) => sum + source.currentOutput, 0);
  const totalCO2Saved = renewableSources.reduce((sum, source) => sum + source.co2Saved, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Zap className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tổng sản lượng</p>
                <p className="text-xl font-bold">{totalOutput} MW</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Gauge className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Công suất lắp đặt</p>
                <p className="text-xl font-bold">{totalCapacity} MW</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <TrendingUp className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hiệu suất trung bình</p>
                <p className="text-xl font-bold">{((totalOutput / totalCapacity) * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Droplets className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">CO₂ tiết kiệm</p>
                <p className="text-xl font-bold">{totalCO2Saved.toFixed(1)} tấn</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sources" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sources">Nguồn năng lượng</TabsTrigger>
          <TabsTrigger value="production">Sản xuất điện</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {renewableSources.map((source) => {
              const Icon = getTypeIcon(source.type);
              const outputPercentage = (source.currentOutput / source.capacity) * 100;
              
              return (
                <Card key={source.id} className="border">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{source.name}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {source.location}
                            </div>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          {getStatusBadge(source.status)}
                          <div className="flex items-center gap-1">
                            {getWeatherIcon(source.weatherCondition)}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Sản lượng hiện tại</span>
                          <span className="text-sm font-medium">
                            {source.currentOutput}/{source.capacity} MW
                          </span>
                        </div>
                        <Progress value={outputPercentage} />
                        <div className="text-xs text-muted-foreground">
                          Hiệu suất: {source.efficiency}%
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Phát điện hôm nay</span>
                          <p className="font-medium">{source.totalGenerated} MWh</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">CO₂ tiết kiệm</span>
                          <p className="font-medium">{source.co2Saved} tấn</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Bảo trì cuối</span>
                          <p className="font-medium">{new Date(source.lastMaintenance).toLocaleDateString('vi-VN')}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="production" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sản xuất điện theo giờ</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={energyProduction}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Line type="monotone" dataKey="solar" stroke="hsl(var(--warning))" strokeWidth={2} />
                    <Line type="monotone" dataKey="wind" stroke="hsl(var(--primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="hydro" stroke="hsl(var(--success))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cơ cấu năng lượng tái tạo</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={renewableMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {renewableMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Sản lượng điện theo tháng (MWh)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyGeneration}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="solar" stackId="a" fill="hsl(var(--warning))" />
                  <Bar dataKey="wind" stackId="a" fill="hsl(var(--primary))" />
                  <Bar dataKey="hydro" stackId="a" fill="hsl(var(--success))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}