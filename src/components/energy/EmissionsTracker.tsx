import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Leaf, 
  TrendingDown, 
  Target, 
  Factory,
  Car,
  Home,
  Building,
  AlertCircle,
  CheckCircle,
  Calendar,
  BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data cho theo dõi phát thải carbon
const emissionTargets = {
  annualTarget: 1500000, // tấn CO2/năm
  currentEmissions: 980000, // tấn CO2 hiện tại
  reduction: 34.7, // % giảm so với năm trước
  renewableContribution: 42.3, // % đóng góp của năng lượng tái tạo
  targetDate: '2030-12-31'
};

const emissionsBySource = [
  {
    source: 'Điện than',
    current: 450000, // tấn CO2
    target: 200000,
    reduction: 55.6,
    icon: Factory,
    color: 'hsl(var(--destructive))'
  },
  {
    source: 'Giao thông',
    current: 320000,
    target: 180000,
    reduction: 43.8,
    icon: Car,
    color: 'hsl(var(--warning))'
  },
  {
    source: 'Công nghiệp',
    current: 130000,
    target: 90000,
    reduction: 30.8,
    icon: Building,
    color: 'hsl(var(--primary))'
  },
  {
    source: 'Dân dụng',
    current: 80000,
    target: 50000,
    reduction: 37.5,
    icon: Home,
    color: 'hsl(var(--success))'
  }
];

const monthlyEmissions = [
  { month: 'T1', emissions: 95000, renewable: 35000, target: 80000 },
  { month: 'T2', emissions: 88000, renewable: 38000, target: 78000 },
  { month: 'T3', emissions: 82000, renewable: 42000, target: 76000 },
  { month: 'T4', emissions: 78000, renewable: 45000, target: 74000 },
  { month: 'T5', emissions: 75000, renewable: 48000, target: 72000 },
  { month: 'T6', emissions: 72000, renewable: 52000, target: 70000 }
];

const carbonOffset = [
  { name: 'Năng lượng mặt trời', value: 180000, color: 'hsl(var(--warning))' },
  { name: 'Năng lượng gió', value: 120000, color: 'hsl(var(--primary))' },
  { name: 'Thủy điện', value: 200000, color: 'hsl(var(--success))' },
  { name: 'Tiết kiệm năng lượng', value: 80000, color: 'hsl(var(--secondary))' }
];

const reductionMeasures = [
  {
    id: 'RENEWABLE_EXPANSION',
    name: 'Mở rộng năng lượng tái tạo',
    description: 'Tăng cường đầu tư vào năng lượng mặt trời và gió',
    status: 'in_progress',
    progress: 68,
    expectedReduction: 350000, // tấn CO2/năm
    timeline: 'Q4 2024',
    investment: 2500000000 // VND
  },
  {
    id: 'SMART_GRID',
    name: 'Lưới điện thông minh',
    description: 'Triển khai hệ thống lưới điện thông minh toàn thành phố',
    status: 'completed',
    progress: 100,
    expectedReduction: 180000,
    timeline: 'Q2 2024',
    investment: 1800000000
  },
  {
    id: 'ELECTRIC_TRANSPORT',
    name: 'Giao thông điện hóa',
    description: 'Chuyển đổi phương tiện giao thông sang điện',
    status: 'planning',
    progress: 25,
    expectedReduction: 280000,
    timeline: 'Q2 2025',
    investment: 3200000000
  },
  {
    id: 'BUILDING_EFFICIENCY',
    name: 'Hiệu quả năng lượng tòa nhà',
    description: 'Cải thiện hiệu quả năng lượng cho các tòa nhà',
    status: 'in_progress',
    progress: 45,
    expectedReduction: 120000,
    timeline: 'Q3 2024',
    investment: 800000000
  }
];

export default function EmissionsTracker() {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <Badge className="bg-success">Hoàn thành</Badge>;
      case 'in_progress': return <Badge variant="default">Đang triển khai</Badge>;
      case 'planning': return <Badge variant="secondary">Lên kế hoạch</Badge>;
      case 'delayed': return <Badge variant="destructive">Chậm tiến độ</Badge>;
      default: return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getTargetProgress = () => {
    return ((emissionTargets.annualTarget - emissionTargets.currentEmissions) / emissionTargets.annualTarget) * 100;
  };

  const totalReduction = reductionMeasures.reduce((sum, measure) => sum + measure.expectedReduction, 0);
  const completedReduction = reductionMeasures
    .filter(m => m.status === 'completed')
    .reduce((sum, measure) => sum + measure.expectedReduction, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <TrendingDown className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Giảm phát thải</p>
                <p className="text-xl font-bold">{emissionTargets.reduction}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phát thải hiện tại</p>
                <p className="text-xl font-bold">{(emissionTargets.currentEmissions / 1000).toFixed(0)}K tấn</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Target className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Mục tiêu năm</p>
                <p className="text-xl font-bold">{(emissionTargets.annualTarget / 1000).toFixed(0)}K tấn</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Năng lượng tái tạo</p>
                <p className="text-xl font-bold">{emissionTargets.renewableContribution}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Target Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Tiến độ đạt mục tiêu giảm phát thải 2030
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Tiến độ hiện tại</span>
              <span className="text-sm text-muted-foreground">
                {(getTargetProgress()).toFixed(1)}% hoàn thành
              </span>
            </div>
            <Progress value={getTargetProgress()} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Phát thải hiện tại</span>
                <p className="font-medium">{emissionTargets.currentEmissions.toLocaleString()} tấn CO₂</p>
              </div>
              <div>
                <span className="text-muted-foreground">Mục tiêu 2030</span>
                <p className="font-medium">{emissionTargets.annualTarget.toLocaleString()} tấn CO₂</p>
              </div>
              <div>
                <span className="text-muted-foreground">Còn lại</span>
                <p className="font-medium">{(emissionTargets.currentEmissions - emissionTargets.annualTarget).toLocaleString()} tấn CO₂</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="sources" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sources">Nguồn phát thải</TabsTrigger>
          <TabsTrigger value="trends">Xu hướng</TabsTrigger>
          <TabsTrigger value="offset">Bù trừ carbon</TabsTrigger>
          <TabsTrigger value="measures">Biện pháp giảm thiểu</TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {emissionsBySource.map((source, index) => {
              const Icon = source.icon;
              const progress = ((source.current - source.target) / source.current) * 100;
              
              return (
                <Card key={index} className="border">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{source.source}</h4>
                          <p className="text-sm text-muted-foreground">
                            Giảm {source.reduction}% so với kế hoạch
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{(source.current / 1000).toFixed(0)}K</div>
                          <div className="text-xs text-muted-foreground">tấn CO₂</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Tiến độ giảm phát thải</span>
                          <span>{progress.toFixed(1)}%</span>
                        </div>
                        <Progress value={progress} />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Mục tiêu: {(source.target / 1000).toFixed(0)}K tấn</span>
                          <span>Giảm {((source.current - source.target) / 1000).toFixed(0)}K tấn</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng phát thải CO₂ theo tháng</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={monthlyEmissions}>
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
                    dataKey="emissions" 
                    stroke="hsl(var(--destructive))" 
                    fill="hsl(var(--destructive))" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="renewable" 
                    stroke="hsl(var(--success))" 
                    fill="hsl(var(--success))" 
                    fillOpacity={0.6}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    strokeDasharray="5 5"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="offset" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Bù trừ carbon theo nguồn</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={carbonOffset}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {carbonOffset.map((entry, index) => (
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
                <CardTitle>Tổng quan bù trừ carbon</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {carbonOffset.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{(item.value / 1000).toFixed(0)}K tấn</div>
                      <div className="text-xs text-muted-foreground">CO₂ bù trừ</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="measures" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {reductionMeasures.map((measure) => (
              <Card key={measure.id} className="border">
                <CardContent className="p-4">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{measure.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {measure.description}
                        </p>
                      </div>
                      {getStatusBadge(measure.status)}
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Tiến độ thực hiện</span>
                        <span>{measure.progress}%</span>
                      </div>
                      <Progress value={measure.progress} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Giảm phát thải</span>
                        <p className="font-medium">{(measure.expectedReduction / 1000).toFixed(0)}K tấn CO₂</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Hoàn thành</span>
                        <p className="font-medium">{measure.timeline}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Đầu tư</span>
                        <p className="font-medium">{(measure.investment / 1000000000).toFixed(1)} tỷ VND</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Tổng quan các biện pháp</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{totalReduction.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Tổng giảm phát thải dự kiến (tấn CO₂)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">{completedReduction.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Đã thực hiện (tấn CO₂)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-warning">
                    {reductionMeasures.filter(m => m.status === 'in_progress').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Biện pháp đang triển khai</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}