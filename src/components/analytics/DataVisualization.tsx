import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ComposedChart, 
  Line, 
  Bar, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
  ScatterChart,
  Scatter
} from 'recharts';
import { 
  BarChart3, 
  PieChart as PieChartIcon,
  TrendingUp,
  Map,
  Grid3X3,
  Layers,
  Filter,
  Download,
  Settings,
  Maximize
} from 'lucide-react';

// Mock data for different visualizations
const multiAxisData = Array.from({ length: 12 }, (_, i) => ({
  month: `Tháng ${i + 1}`,
  traffic: Math.floor(Math.random() * 100) + 50,
  airQuality: Math.floor(Math.random() * 50) + 30,
  education: Math.floor(Math.random() * 80) + 60,
  health: Math.floor(Math.random() * 70) + 40
}));

const departmentData = [
  { name: 'Giáo dục', value: 35, color: '#8884d8' },
  { name: 'Y tế', value: 25, color: '#82ca9d' },
  { name: 'Giao thông', value: 20, color: '#ffc658' },
  { name: 'Môi trường', value: 15, color: '#ff7300' },
  { name: 'Khác', value: 5, color: '#00ff88' }
];

const performanceRadar = [
  { metric: 'Độ chính xác', A: 120, B: 110, fullMark: 150 },
  { metric: 'Tốc độ', A: 98, B: 130, fullMark: 150 },
  { metric: 'Hiệu suất', A: 86, B: 130, fullMark: 150 },
  { metric: 'Độ tin cậy', A: 99, B: 100, fullMark: 150 },
  { metric: 'Khả năng mở rộng', A: 85, B: 90, fullMark: 150 },
  { metric: 'Bảo mật', A: 65, B: 85, fullMark: 150 }
];

const districtUsage = [
  { name: 'Hoàn Kiếm', size: 2400, usage: 85, requests: 1200 },
  { name: 'Ba Đình', size: 2100, usage: 78, requests: 980 },
  { name: 'Hai Bà Trưng', size: 1800, usage: 72, requests: 850 },
  { name: 'Đống Đa', size: 1600, usage: 68, requests: 720 },
  { name: 'Cầu Giấy', size: 1400, usage: 65, requests: 650 },
  { name: 'Thanh Xuân', size: 1200, usage: 60, requests: 580 }
];

const correlationData = Array.from({ length: 50 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  z: Math.random() * 400
}));

const heatmapData = Array.from({ length: 7 }, (_, day) => 
  Array.from({ length: 24 }, (_, hour) => ({
    day: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][day],
    hour,
    value: Math.floor(Math.random() * 100)
  }))
).flat();

export default function DataVisualization() {
  const [selectedChart, setSelectedChart] = useState('multi-axis');
  const [timeRange, setTimeRange] = useState('12m');
  const [dataSource, setDataSource] = useState('all');

  const handleFilterClick = () => {
    toast({
      title: "Bộ lọc",
      description: "Mở cài đặt bộ lọc nâng cao",
    });
  };

  const handleCustomizeClick = () => {
    toast({
      title: "Tùy chỉnh",
      description: "Mở cài đặt tùy chỉnh biểu đồ",
    });
  };

  const handleFullscreenClick = () => {
    toast({
      title: "Toàn màn hình",
      description: "Chuyển sang chế độ toàn màn hình",
    });
  };

  const handleExportClick = () => {
    toast({
      title: "Xuất file",
      description: "Bắt đầu xuất dữ liệu biểu đồ",
    });
  };

  const chartTypes = [
    { id: 'multi-axis', name: 'Biểu đồ đa trục', icon: BarChart3 },
    { id: 'pie', name: 'Biểu đồ tròn', icon: PieChartIcon },
    { id: 'radar', name: 'Biểu đồ radar', icon: Grid3X3 },
    { id: 'treemap', name: 'Treemap', icon: Layers },
    { id: 'scatter', name: 'Biểu đồ phân tán', icon: Map },
    { id: 'heatmap', name: 'Bản đồ nhiệt', icon: TrendingUp }
  ];

  const renderChart = () => {
    switch (selectedChart) {
      case 'multi-axis':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={multiAxisData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis yAxisId="left" className="text-xs" />
              <YAxis yAxisId="right" orientation="right" className="text-xs" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Bar yAxisId="left" dataKey="traffic" fill="hsl(var(--primary))" name="Giao thông" />
              <Line yAxisId="right" type="monotone" dataKey="airQuality" stroke="hsl(var(--destructive))" strokeWidth={2} name="Không khí" />
              <Area yAxisId="left" dataKey="education" fill="hsl(var(--success) / 0.3)" stroke="hsl(var(--success))" name="Giáo dục" />
            </ComposedChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'radar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={performanceRadar}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" className="text-xs" />
              <PolarRadiusAxis className="text-xs" />
              <Radar name="Hệ thống A" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.3)" fillOpacity={0.3} />
              <Radar name="Hệ thống B" dataKey="B" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.3)" fillOpacity={0.3} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        );

      case 'treemap':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <Treemap
              data={districtUsage}
              dataKey="size"
              aspectRatio={4/3}
              stroke="hsl(var(--border))"
              fill="hsl(var(--primary))"
            />
          </ResponsiveContainer>
        );

      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart data={correlationData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="x" name="Chỉ số X" className="text-xs" />
              <YAxis dataKey="y" name="Chỉ số Y" className="text-xs" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Scatter name="Tương quan" dataKey="z" fill="hsl(var(--primary))" />
            </ScatterChart>
          </ResponsiveContainer>
        );

      case 'heatmap':
        return (
          <div className="w-full h-96 bg-muted/20 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Map className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Bản đồ nhiệt</h3>
              <p className="text-muted-foreground">Visualization sẽ được tích hợp D3.js hoặc thư viện chuyên dụng</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Visualization Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Select value={selectedChart} onValueChange={setSelectedChart}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Chọn loại biểu đồ" />
            </SelectTrigger>
            <SelectContent>
              {chartTypes.map((chart) => {
                const IconComponent = chart.icon;
                return (
                  <SelectItem key={chart.id} value={chart.id}>
                    <div className="flex items-center gap-2">
                      <IconComponent className="w-4 h-4" />
                      <span>{chart.name}</span>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 ngày</SelectItem>
              <SelectItem value="1m">1 tháng</SelectItem>
              <SelectItem value="3m">3 tháng</SelectItem>
              <SelectItem value="12m">12 tháng</SelectItem>
              <SelectItem value="all">Tất cả</SelectItem>
            </SelectContent>
          </Select>

          <Select value={dataSource} onValueChange={setDataSource}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="education">Giáo dục</SelectItem>
              <SelectItem value="health">Y tế</SelectItem>
              <SelectItem value="traffic">Giao thông</SelectItem>
              <SelectItem value="environment">Môi trường</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={handleFilterClick}>
            <Filter className="w-4 h-4" />
            Bộ lọc
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleCustomizeClick}>
            <Settings className="w-4 h-4" />
            Tùy chỉnh
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleFullscreenClick}>
            <Maximize className="w-4 h-4" />
            Toàn màn hình
          </Button>
          <Button className="gap-2" onClick={handleExportClick}>
            <Download className="w-4 h-4" />
            Xuất file
          </Button>
        </div>
      </div>

      {/* Chart Information */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">2.4M</div>
              <p className="text-sm text-muted-foreground">Điểm dữ liệu</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">12</div>
              <p className="text-sm text-muted-foreground">Nguồn dữ liệu</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">5ms</div>
              <p className="text-sm text-muted-foreground">Thời gian render</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">99.9%</div>
              <p className="text-sm text-muted-foreground">Độ chính xác</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Visualization */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {(() => {
                const chart = chartTypes.find(c => c.id === selectedChart);
                const IconComponent = chart?.icon || BarChart3;
                return (
                  <>
                    <IconComponent className="w-5 h-5" />
                    {chart?.name || 'Biểu đồ'}
                  </>
                );
              })()}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Cập nhật: {new Date().toLocaleTimeString('vi-VN')}</Badge>
              <Badge variant="outline" className="gap-1">
                <TrendingUp className="w-3 h-3" />
                Thời gian thực
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {renderChart()}
        </CardContent>
      </Card>

      {/* Additional Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="w-5 h-5" />
              Phân bố theo phòng ban
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {departmentData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                  <span className="ml-auto font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Radar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="w-5 h-5" />
              Hiệu suất hệ thống
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={performanceRadar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" className="text-xs" />
                <PolarRadiusAxis className="text-xs" />
                <Radar 
                  name="Hiện tại" 
                  dataKey="A" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary) / 0.3)" 
                  fillOpacity={0.3} 
                />
                <Radar 
                  name="Mục tiêu" 
                  dataKey="B" 
                  stroke="hsl(var(--destructive))" 
                  fill="hsl(var(--destructive) / 0.3)" 
                  fillOpacity={0.3} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}