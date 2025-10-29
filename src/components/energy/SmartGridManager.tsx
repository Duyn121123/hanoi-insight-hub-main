import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { 
  Zap, 
  Battery, 
  Server, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Settings,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// Dữ liệu thực tế các trạm biến áp chính tại Hà Nội
const gridStations = [
  {
    id: 'ST001',
    name: 'Trạm biến áp 220kV Phú Lâm',
    location: 'Phường Phú Lâm, Ba Đình',
    capacity: 400, // MVA
    currentLoad: 285,
    efficiency: 95.8,
    status: 'online',
    lastMaintenance: '2024-11-15',
    voltage: '220kV',
    powerFactor: 0.94,
    temperature: 48
  },
  {
    id: 'ST002', 
    name: 'Trạm biến áp 220kV Thăng Long',
    location: 'Phường Mỹ Đình I, Nam Từ Liêm',
    capacity: 500,
    currentLoad: 420,
    efficiency: 96.2,
    status: 'online',
    lastMaintenance: '2024-12-20',
    voltage: '220kV',
    powerFactor: 0.96,
    temperature: 44
  },
  {
    id: 'ST003',
    name: 'Trạm biến áp 110kV Gia Lâm',
    location: 'Phường Gia Thụy, Long Biên', 
    capacity: 250,
    currentLoad: 198,
    efficiency: 94.5,
    status: 'warning',
    lastMaintenance: '2024-10-10',
    voltage: '110kV',
    powerFactor: 0.91,
    temperature: 52
  },
  {
    id: 'ST004',
    name: 'Trạm biến áp 110kV Hà Đông',
    location: 'Phường Hà Cầu, Hà Đông',
    capacity: 200,
    currentLoad: 165,
    efficiency: 93.8,
    status: 'online',
    lastMaintenance: '2024-12-05',
    voltage: '110kV',
    powerFactor: 0.93,
    temperature: 46
  }
];

const gridPowerFlow = [
  { time: '00:00', import: 1200, export: 800, internal: 2000 },
  { time: '04:00', import: 900, export: 1100, internal: 1800 },
  { time: '08:00', import: 1500, export: 600, internal: 2400 },
  { time: '12:00', import: 1800, export: 400, internal: 2800 },
  { time: '16:00', import: 1600, export: 500, internal: 2600 },
  { time: '20:00', import: 1400, export: 700, internal: 2200 },
  { time: '23:59', import: 1100, export: 900, internal: 1900 }
];

const loadBalancing = [
  { time: '00:00', zone1: 450, zone2: 380, zone3: 520, zone4: 350 },
  { time: '06:00', zone1: 380, zone2: 320, zone3: 480, zone4: 300 },
  { time: '12:00', zone1: 620, zone2: 580, zone3: 680, zone4: 520 },
  { time: '18:00', zone1: 580, zone2: 540, zone3: 640, zone4: 480 },
  { time: '23:59', zone1: 420, zone2: 360, zone3: 500, zone4: 340 }
];

export default function SmartGridManager() {
  const [autoBalance, setAutoBalance] = useState(true);
  const [smartOptimization, setSmartOptimization] = useState(true);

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

  const getLoadStatusIcon = (loadPercentage: number) => {
    if (loadPercentage > 90) return <AlertTriangle className="h-4 w-4 text-destructive" />;
    if (loadPercentage > 80) return <Clock className="h-4 w-4 text-warning" />;
    return <CheckCircle className="h-4 w-4 text-success" />;
  };

  return (
    <div className="space-y-6">
      {/* Grid Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            Bảng điều khiển lưới điện thông minh
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Cân bằng tải tự động</label>
                <Switch checked={autoBalance} onCheckedChange={setAutoBalance} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Tối ưu hóa thông minh</label>
                <Switch checked={smartOptimization} onCheckedChange={setSmartOptimization} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="gap-2">
                <Settings className="h-4 w-4" />
                Cấu hình
              </Button>
              <Button variant="default" className="gap-2">
                <Zap className="h-4 w-4" />
                Khởi động lại
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid Stations */}
      <Card>
        <CardHeader>
          <CardTitle>Trạng thái các trạm biến áp</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {gridStations.map((station) => {
              const loadPercentage = (station.currentLoad / station.capacity) * 100;
              
              return (
                <Card key={station.id} className="border">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{station.name}</h4>
                          <p className="text-sm text-muted-foreground">{station.location}</p>
                        </div>
                        {getStatusBadge(station.status)}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Tải hiện tại</span>
                          <div className="flex items-center gap-2">
                            {getLoadStatusIcon(loadPercentage)}
                            <span className="text-sm font-medium">
                              {station.currentLoad}/{station.capacity} MW
                            </span>
                          </div>
                        </div>
                        <Progress value={loadPercentage} />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Hiệu suất</span>
                          <p className="font-medium">{station.efficiency}%</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Điện áp</span>
                          <p className="font-medium">{station.voltage}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Hệ số công suất</span>
                          <p className="font-medium">{station.powerFactor}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Nhiệt độ</span>
                          <p className="font-medium">{station.temperature}°C</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Power Flow Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Luồng công suất lưới điện
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={gridPowerFlow}>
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
                <Area 
                  type="monotone" 
                  dataKey="internal" 
                  stackId="1" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="import" 
                  stackId="1" 
                  stroke="hsl(var(--success))" 
                  fill="hsl(var(--success))" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="export" 
                  stackId="1" 
                  stroke="hsl(var(--warning))" 
                  fill="hsl(var(--warning))" 
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Battery className="h-5 w-5" />
              Cân bằng tải theo khu vực
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={loadBalancing}>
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
                <Line 
                  type="monotone" 
                  dataKey="zone1" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="zone2" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--success))' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="zone3" 
                  stroke="hsl(var(--warning))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--warning))' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="zone4" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--secondary))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}