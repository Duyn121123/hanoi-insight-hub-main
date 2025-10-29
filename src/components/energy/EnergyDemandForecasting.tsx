import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  Brain, 
  Calendar, 
  Clock,
  Zap,
  AlertTriangle,
  Target,
  Activity,
  BarChart3,
  RefreshCw
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, ComposedChart } from 'recharts';

// Mock data cho dự báo nhu cầu năng lượng
const demandForecast = {
  next24Hours: [
    { time: '00:00', actual: 2800, predicted: 2750, confidence: 95.2 },
    { time: '04:00', actual: 2200, predicted: 2180, confidence: 96.8 },
    { time: '08:00', actual: 4500, predicted: 4480, confidence: 94.5 },
    { time: '12:00', actual: 5200, predicted: 5180, confidence: 92.3 },
    { time: '16:00', actual: 4800, predicted: 4820, confidence: 93.7 },
    { time: '20:00', actual: 5800, predicted: 5750, confidence: 91.5 },
    { time: '23:59', actual: 3600, predicted: 3580, confidence: 95.8 }
  ],
  next7Days: [
    { day: 'Thứ 2', predicted: 4200, renewableAvailable: 1800, shortage: 600, weather: 'sunny' },
    { day: 'Thứ 3', predicted: 4100, renewableAvailable: 2100, shortage: 200, weather: 'cloudy' },
    { day: 'Thứ 4', predicted: 4300, renewableAvailable: 1900, shortage: 500, weather: 'rainy' },
    { day: 'Thứ 5', predicted: 4250, renewableAvailable: 2200, shortage: 150, weather: 'sunny' },
    { day: 'Thứ 6', predicted: 4000, renewableAvailable: 2000, shortage: 0, weather: 'windy' },
    { day: 'Thứ 7', predicted: 3800, renewableAvailable: 1700, shortage: 300, weather: 'cloudy' },
    { day: 'Chủ nhật', predicted: 3600, renewableAvailable: 1900, shortage: 100, weather: 'sunny' }
  ],
  monthlyTrend: [
    { month: 'T1', consumption: 3800, predicted: 3750, renewable: 1600 },
    { month: 'T2', consumption: 3600, predicted: 3580, renewable: 1700 },
    { month: 'T3', consumption: 3900, predicted: 3920, renewable: 1800 },
    { month: 'T4', consumption: 4100, predicted: 4080, renewable: 1900 },
    { month: 'T5', consumption: 4300, predicted: 4280, renewable: 2000 },
    { month: 'T6', consumption: 4200, predicted: 4220, renewable: 2100 }
  ]
};

const forecastingModels = [
  {
    name: 'LSTM Neural Network',
    accuracy: 94.2,
    status: 'active',
    description: 'Mạng thần kinh học sâu cho dự báo chuỗi thời gian',
    updateFrequency: 'Mỗi giờ'
  },
  {
    name: 'Random Forest',
    accuracy: 91.8,
    status: 'active', 
    description: 'Thuật toán rừng ngẫu nhiên với nhiều yếu tố đầu vào',
    updateFrequency: '4 giờ'
  },
  {
    name: 'ARIMA',
    accuracy: 87.5,
    status: 'backup',
    description: 'Mô hình truyền thống cho chuỗi thời gian',
    updateFrequency: '12 giờ'
  },
  {
    name: 'Ensemble Model',
    accuracy: 96.3,
    status: 'primary',
    description: 'Kết hợp nhiều mô hình để tăng độ chính xác',
    updateFrequency: '30 phút'
  }
];

const criticalPeriods = [
  {
    period: 'Hôm nay 19:00-21:00',
    demand: 5800,
    supply: 5200,
    shortage: 600,
    severity: 'high',
    recommendations: [
      'Kích hoạt nguồn điện dự phòng',
      'Giảm tải không thiết yếu',
      'Tăng cường từ lưới điện liên kết'
    ]
  },
  {
    period: 'Mai 18:30-20:30',
    demand: 5650,
    supply: 5400,
    shortage: 250,
    severity: 'medium',
    recommendations: [
      'Sử dụng pin tích trữ',
      'Điều chỉnh giá điện theo giờ',
      'Thông báo khuyến khích tiết kiệm'
    ]
  }
];

const factorsInfluencing = [
  { factor: 'Nhiệt độ', impact: 45.2, trend: 'increasing' },
  { factor: 'Ngày trong tuần', impact: 23.8, trend: 'stable' },
  { factor: 'Sự kiện đặc biệt', impact: 15.6, trend: 'variable' },
  { factor: 'Hoạt động công nghiệp', impact: 12.4, trend: 'increasing' },
  { factor: 'Thời tiết', impact: 3.0, trend: 'variable' }
];

export default function EnergyDemandForecasting() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const [selectedModel, setSelectedModel] = useState('ensemble');
  const [isUpdating, setIsUpdating] = useState(false);

  const updateForecast = () => {
    setIsUpdating(true);
    setTimeout(() => setIsUpdating(false), 2000);
  };

  const getModelStatusBadge = (status: string) => {
    switch (status) {
      case 'primary': return <Badge className="bg-primary">Chính</Badge>;
      case 'active': return <Badge className="bg-success">Hoạt động</Badge>;
      case 'backup': return <Badge variant="secondary">Dự phòng</Badge>;
      case 'inactive': return <Badge variant="outline">Tạm dừng</Badge>;
      default: return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high': return <Badge variant="destructive">Cao</Badge>;
      case 'medium': return <Badge variant="default">Trung bình</Badge>;
      case 'low': return <Badge variant="outline">Thấp</Badge>;
      default: return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-3 w-3 text-destructive" />;
      case 'decreasing': return <TrendingUp className="h-3 w-3 text-success rotate-180" />;
      case 'stable': return <Activity className="h-3 w-3 text-muted-foreground" />;
      default: return <Activity className="h-3 w-3 text-warning" />;
    }
  };

  const averageAccuracy = forecastingModels.reduce((sum, model) => sum + model.accuracy, 0) / forecastingModels.length;
  const primaryModel = forecastingModels.find(m => m.status === 'primary');

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Dự báo nhu cầu năng lượng thông minh
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Khung thời gian</label>
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 giờ tới</SelectItem>
                  <SelectItem value="7d">7 ngày tới</SelectItem>
                  <SelectItem value="30d">30 ngày tới</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Mô hình AI</label>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ensemble">Ensemble Model</SelectItem>
                  <SelectItem value="lstm">LSTM Neural Network</SelectItem>
                  <SelectItem value="rf">Random Forest</SelectItem>
                  <SelectItem value="arima">ARIMA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Độ chính xác</label>
              <div className="text-2xl font-bold text-success">
                {primaryModel?.accuracy || averageAccuracy.toFixed(1)}%
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Button 
                onClick={updateForecast}
                disabled={isUpdating}
                className="gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${isUpdating ? 'animate-spin' : ''}`} />
                Cập nhật dự báo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="forecast" className="space-y-4">
        <TabsList>
          <TabsTrigger value="forecast">Dự báo</TabsTrigger>
          <TabsTrigger value="models">Mô hình AI</TabsTrigger>
          <TabsTrigger value="alerts">Cảnh báo</TabsTrigger>
          <TabsTrigger value="factors">Yếu tố ảnh hưởng</TabsTrigger>
        </TabsList>

        <TabsContent value="forecast" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Dự báo 24 giờ tới
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={demandForecast.next24Hours}>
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
                      dataKey="confidence" 
                      stroke="hsl(var(--muted))" 
                      fill="hsl(var(--muted))" 
                      fillOpacity={0.3}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--primary))' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="hsl(var(--success))" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: 'hsl(var(--success))' }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Dự báo 7 ngày tới
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={demandForecast.next7Days}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="predicted" fill="hsl(var(--primary))" />
                    <Bar dataKey="renewableAvailable" fill="hsl(var(--success))" />
                    <Bar dataKey="shortage" fill="hsl(var(--destructive))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Xu hướng tiêu thụ theo tháng</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={demandForecast.monthlyTrend}>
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
                  <Area 
                    type="monotone" 
                    dataKey="consumption" 
                    stackId="1" 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="renewable" 
                    stackId="1" 
                    stroke="hsl(var(--success))" 
                    fill="hsl(var(--success))" 
                    fillOpacity={0.6}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="hsl(var(--warning))" 
                    strokeWidth={3}
                    strokeDasharray="5 5"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="models" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {forecastingModels.map((model, index) => (
              <Card key={index} className="border">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{model.name}</h4>
                      {getModelStatusBadge(model.status)}
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {model.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Độ chính xác</span>
                        <p className="text-lg font-bold text-success">{model.accuracy}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cập nhật</span>
                        <p className="font-medium">{model.updateFrequency}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          {criticalPeriods.map((period, index) => (
            <Card key={index} className="border-l-4 border-l-destructive">
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                        {period.period}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Thiếu hụt điện năng dự kiến
                      </p>
                    </div>
                    {getSeverityBadge(period.severity)}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Nhu cầu</span>
                      <p className="font-medium">{period.demand} MW</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Cung cấp</span>
                      <p className="font-medium">{period.supply} MW</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Thiếu hụt</span>
                      <p className="font-medium text-destructive">{period.shortage} MW</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Biện pháp khuyến nghị:</p>
                    <ul className="space-y-1">
                      {period.recommendations.map((rec, recIndex) => (
                        <li key={recIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                          <Target className="h-3 w-3" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="factors">
          <Card>
            <CardHeader>
              <CardTitle>Các yếu tố ảnh hưởng đến nhu cầu năng lượng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {factorsInfluencing.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{factor.factor}</span>
                      {getTrendIcon(factor.trend)}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Tác động</div>
                        <div className="font-bold">{factor.impact}%</div>
                      </div>
                      <div className="w-24">
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${factor.impact}%` }}
                          />
                        </div>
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