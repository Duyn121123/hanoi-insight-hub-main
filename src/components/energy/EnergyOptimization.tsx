import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, 
  TrendingDown, 
  Clock, 
  Target,
  Settings,
  Lightbulb,
  Home,
  Building,
  Factory,
  BarChart3,
  PlayCircle,
  PauseCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import logger from '@/utils/logger';

// Mock data cho tối ưu hóa năng lượng
const optimizationStrategies = [
  {
    id: 'DEMAND_RESPONSE',
    name: 'Điều chỉnh nhu cầu',
    description: 'Tự động giảm tải trong giờ cao điểm',
    enabled: true,
    savingsPercentage: 15.2,
    monthlySavings: 2850, // MWh
    cost: 150000000, // VND
    status: 'active'
  },
  {
    id: 'PEAK_SHAVING',
    name: 'Cắt giảm đỉnh',
    description: 'Sử dụng pin tích trữ để giảm tải đỉnh',
    enabled: true,
    savingsPercentage: 12.8,
    monthlySavings: 2400,
    cost: 120000000,
    status: 'active'
  },
  {
    id: 'LOAD_SHIFTING', 
    name: 'Dịch chuyển tải',
    description: 'Chuyển tải sang giờ thấp điểm',
    enabled: false,
    savingsPercentage: 8.5,
    monthlySavings: 1600,
    cost: 85000000,
    status: 'inactive'
  },
  {
    id: 'SMART_PRICING',
    name: 'Định giá thông minh',
    description: 'Điều chỉnh giá điện theo thời gian thực',
    enabled: true,
    savingsPercentage: 10.3,
    monthlySavings: 1950,
    cost: 95000000,
    status: 'active'
  }
];

const consumptionByType = [
  {
    type: 'residential',
    name: 'Khu dân cư',
    current: 890, // MW - Tiêu thụ hộ gia đình Hà Nội
    optimized: 750,
    savings: 15.7,
    icon: Home
  },
  {
    type: 'commercial',
    name: 'Thương mại - Dịch vụ',
    current: 520, // MW - Các tòa nhà văn phòng, trung tâm thương mại
    optimized: 445,
    savings: 14.4,
    icon: Building
  },
  {
    type: 'industrial',
    name: 'Công nghiệp', 
    current: 440, // MW - Các khu công nghiệp Hà Nội
    optimized: 398,
    savings: 9.5,
    icon: Factory
  }
];

const optimizationSchedule = [
  { time: '00:00', current: 3200, optimized: 2800, target: 2700 },
  { time: '06:00', current: 4500, optimized: 3900, target: 3800 },
  { time: '12:00', current: 5200, optimized: 4400, target: 4200 },
  { time: '18:00', current: 6100, optimized: 5100, target: 4900 },
  { time: '23:59', current: 4800, optimized: 4200, target: 4000 }
];

const smartDeviceControl = [
  {
    category: 'Điều hòa không khí',
    devices: 25680,
    controlled: 18420,
    savings: 22.5,
    status: 'active'
  },
  {
    category: 'Đèn LED thông minh',
    devices: 156000,
    controlled: 142000,
    savings: 18.3,
    status: 'active'
  },
  {
    category: 'Thiết bị gia dụng',
    devices: 89000,
    controlled: 67000,
    savings: 15.8,
    status: 'active'
  },
  {
    category: 'Hệ thống sưởi',
    devices: 12500,
    controlled: 8900,
    savings: 28.7,
    status: 'maintenance'
  }
];

export default function EnergyOptimization() {
  const [autoOptimization, setAutoOptimization] = useState(true);
  const [aggressiveness, setAggressiveness] = useState([75]);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const toggleStrategy = (strategyId: string) => {
    // Logic để bật/tắt chiến lược tối ưu hóa
    logger.userAction('Toggle energy strategy', { strategyId });
  };

  const startOptimization = () => {
    setIsOptimizing(true);
    // Giả lập quá trình tối ưu hóa
    setTimeout(() => setIsOptimizing(false), 3000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-success">Hoạt động</Badge>;
      case 'inactive': return <Badge variant="secondary">Tạm dừng</Badge>;
      case 'maintenance': return <Badge variant="destructive">Bảo trì</Badge>;
      default: return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const totalSavings = optimizationStrategies
    .filter(s => s.enabled)
    .reduce((sum, s) => sum + s.monthlySavings, 0);

  const totalCostSavings = optimizationStrategies
    .filter(s => s.enabled)
    .reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Bảng điều khiển tối ưu hóa năng lượng
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Tối ưu hóa tự động</label>
                <Switch checked={autoOptimization} onCheckedChange={setAutoOptimization} />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Mức độ tích cực (%)</label>
                <Slider
                  value={aggressiveness}
                  onValueChange={setAggressiveness}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground">
                  Hiện tại: {aggressiveness[0]}%
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Tiết kiệm hàng tháng</p>
                <p className="text-2xl font-bold text-success">{totalSavings.toLocaleString()} MWh</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Tiết kiệm chi phí</p>
                <p className="text-lg font-bold text-primary">
                  {(totalCostSavings / 1000000).toLocaleString()} triệu VND
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Button 
                onClick={startOptimization}
                disabled={isOptimizing}
                className="gap-2"
              >
                {isOptimizing ? (
                  <>
                    <PauseCircle className="h-4 w-4" />
                    Đang tối ưu hóa...
                  </>
                ) : (
                  <>
                    <PlayCircle className="h-4 w-4" />
                    Bắt đầu tối ưu hóa
                  </>
                )}
              </Button>
              <Button variant="outline" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Xem báo cáo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="strategies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="strategies">Chiến lược</TabsTrigger>
          <TabsTrigger value="consumption">Tiêu thụ</TabsTrigger>
          <TabsTrigger value="devices">Thiết bị thông minh</TabsTrigger>
          <TabsTrigger value="schedule">Lịch trình</TabsTrigger>
        </TabsList>

        <TabsContent value="strategies" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {optimizationStrategies.map((strategy) => (
              <Card key={strategy.id} className="border">
                <CardContent className="p-4">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{strategy.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {strategy.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {getStatusBadge(strategy.status)}
                        <Switch 
                          checked={strategy.enabled}
                          onCheckedChange={() => toggleStrategy(strategy.id)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Tiết kiệm</span>
                        <p className="font-medium text-success">
                          {strategy.savingsPercentage}%
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">MWh/tháng</span>
                        <p className="font-medium">{strategy.monthlySavings}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Chi phí tiết kiệm</span>
                        <p className="font-medium">
                          {(strategy.cost / 1000000).toFixed(0)}M VND
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="consumption" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {consumptionByType.map((type) => {
              const Icon = type.icon;
              
              return (
                <Card key={type.type} className="border">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{type.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Tiết kiệm {type.savings}%
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Hiện tại</span>
                          <span className="text-sm font-medium">{type.current} MW</span>
                        </div>
                        <Progress value={100} className="bg-destructive/20" />
                        
                        <div className="flex justify-between">
                          <span className="text-sm">Sau tối ưu</span>
                          <span className="text-sm font-medium text-success">{type.optimized} MW</span>
                        </div>
                        <Progress value={(type.optimized / type.current) * 100} />
                      </div>

                      <div className="text-center">
                        <div className="text-2xl font-bold text-success">
                          -{(type.current - type.optimized)} MW
                        </div>
                        <div className="text-sm text-muted-foreground">Tiết kiệm được</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="devices" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {smartDeviceControl.map((device, index) => (
              <Card key={index} className="border">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{device.category}</h4>
                      {getStatusBadge(device.status)}
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Thiết bị được điều khiển</span>
                        <span>{device.controlled.toLocaleString()}/{device.devices.toLocaleString()}</span>
                      </div>
                      <Progress value={(device.controlled / device.devices) * 100} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Tỷ lệ điều khiển</span>
                        <p className="font-medium">
                          {((device.controlled / device.devices) * 100).toFixed(1)}%
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tiết kiệm năng lượng</span>
                        <p className="font-medium text-success">{device.savings}%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Lịch trình tối ưu hóa năng lượng
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={optimizationSchedule}>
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
                    dataKey="current" 
                    stackId="1" 
                    stroke="hsl(var(--destructive))" 
                    fill="hsl(var(--destructive))" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="optimized" 
                    stackId="1" 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.6}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="hsl(var(--success))" 
                    strokeWidth={3}
                    strokeDasharray="5 5"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}