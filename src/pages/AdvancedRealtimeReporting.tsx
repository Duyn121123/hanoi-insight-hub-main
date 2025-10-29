import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Filter, 
  Download, 
  Share2, 
  Eye, 
  Clock,
  Target,
  Award,
  Globe,
  FileText,
  Settings,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

// Mock data for advanced real-time reporting
const kpiCategories = [
  { id: 'traffic', name: 'Giao thông', current: 78, target: 85, trend: '+5.2%', status: 'improving' },
  { id: 'environment', name: 'Môi trường', current: 82, target: 80, trend: '+3.1%', status: 'good' },
  { id: 'public_services', name: 'Dịch vụ công', current: 75, target: 85, trend: '-2.3%', status: 'declining' },
  { id: 'economy', name: 'Kinh tế', current: 88, target: 90, trend: '+1.8%', status: 'good' },
  { id: 'safety', name: 'An toàn', current: 92, target: 95, trend: '+0.5%', status: 'stable' },
  { id: 'infrastructure', name: 'Hạ tầng', current: 86, target: 85, trend: '+4.2%', status: 'good' }
];

const cityComparisons = [
  { city: 'Hà Nội', traffic: 78, environment: 82, services: 75, economy: 88, safety: 92, infrastructure: 86 },
  { city: 'TP.HCM', traffic: 72, environment: 75, services: 80, economy: 92, safety: 85, infrastructure: 88 },
  { city: 'Đà Nẵng', traffic: 85, environment: 88, services: 82, economy: 80, safety: 90, infrastructure: 84 },
  { city: 'Singapore', traffic: 95, environment: 92, services: 98, economy: 96, safety: 98, infrastructure: 95 },
  { city: 'Bangkok', traffic: 65, environment: 70, services: 72, economy: 85, safety: 78, infrastructure: 80 },
  { city: 'Seoul', traffic: 88, environment: 85, services: 92, economy: 94, safety: 95, infrastructure: 90 }
];

const predictiveMetrics = [
  { month: 'T1', actual: 75, predicted: 78, confidence: 92 },
  { month: 'T2', actual: 78, predicted: 80, confidence: 89 },
  { month: 'T3', actual: 82, predicted: 83, confidence: 94 },
  { month: 'T4', actual: 85, predicted: 86, confidence: 91 },
  { month: 'T5', actual: 88, predicted: 89, confidence: 96 },
  { month: 'T6', actual: 90, predicted: 92, confidence: 88 },
  { month: 'T7', actual: null, predicted: 94, confidence: 85 },
  { month: 'T8', actual: null, predicted: 96, confidence: 82 },
  { month: 'T9', actual: null, predicted: 98, confidence: 80 }
];

const districtPerformance = [
  { district: 'Ba Đình', score: 92, population: 234000, area: 9.21 },
  { district: 'Hoàn Kiếm', score: 88, population: 166000, area: 5.29 },
  { district: 'Hai Bà Trưng', score: 85, population: 315000, area: 14.28 },
  { district: 'Đống Đa', score: 82, population: 343000, area: 9.95 },
  { district: 'Cầu Giấy', score: 87, population: 308000, area: 12.04 },
  { district: 'Tây Hồ', score: 90, population: 145000, area: 24.84 },
  { district: 'Thanh Xuân', score: 84, population: 295000, area: 9.12 },
  { district: 'Hoàng Mai', score: 79, population: 498000, area: 40.32 }
];

const benchmarkData = [
  { metric: 'Digital Government Index', hanoi: 78, average: 65, best: 95, unit: 'điểm' },
  { metric: 'Smart City Index', hanoi: 82, average: 70, best: 92, unit: 'điểm' },
  { metric: 'Urban Innovation', hanoi: 75, average: 68, best: 88, unit: 'điểm' },
  { metric: 'Sustainability Score', hanoi: 85, average: 72, best: 94, unit: 'điểm' },
  { metric: 'Quality of Life', hanoi: 80, average: 75, best: 90, unit: 'điểm' }
];

const reportTemplates = [
  { id: 'monthly', name: 'Báo cáo Tháng', frequency: 'Hàng tháng', nextRun: '01/02/2024', active: true },
  { id: 'quarterly', name: 'Báo cáo Quý', frequency: 'Hàng quý', nextRun: '01/04/2024', active: true },
  { id: 'annual', name: 'Báo cáo Năm', frequency: 'Hàng năm', nextRun: '01/01/2025', active: true },
  { id: 'incident', name: 'Báo cáo Sự cố', frequency: 'Theo sự kiện', nextRun: 'Khi có sự cố', active: true },
  { id: 'performance', name: 'Báo cáo Hiệu suất', frequency: 'Hàng tuần', nextRun: '26/01/2024', active: false }
];

export default function AdvancedRealtimeReporting() {
  const [selectedTab, setSelectedTab] = useState('kpi');
  const [selectedTimeRange, setSelectedTimeRange] = useState('month');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [isLive, setIsLive] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'improving': return 'text-blue-600';
      case 'stable': return 'text-yellow-600';
      case 'declining': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'improving': return <TrendingUp className="h-4 w-4 text-blue-600" />;
      case 'stable': return <Target className="h-4 w-4 text-yellow-600" />;
      case 'declining': return <AlertCircle className="h-4 w-4 text-red-600" />;
      default: return <BarChart3 className="h-4 w-4 text-gray-600" />;
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return '#10B981';
    if (score >= 80) return '#3B82F6';
    if (score >= 70) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Phân tích & Báo cáo Nâng cao</h1>
          <p className="text-muted-foreground">Dự báo, so sánh KPI và benchmark với các đô thị khác</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-48">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">7 ngày qua</SelectItem>
              <SelectItem value="month">30 ngày qua</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm này</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => setIsLive(!isLive)}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLive ? 'animate-spin text-green-500' : 'text-gray-500'}`} />
            {isLive ? 'Live' : 'Tạm dừng'}
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="kpi">KPI Dashboard</TabsTrigger>
          <TabsTrigger value="predictions">Dự báo</TabsTrigger>
          <TabsTrigger value="comparisons">So sánh</TabsTrigger>
          <TabsTrigger value="benchmarks">Benchmark</TabsTrigger>
          <TabsTrigger value="reports">Báo cáo</TabsTrigger>
        </TabsList>

        <TabsContent value="kpi" className="space-y-4">
          {/* KPI Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {kpiCategories.map((kpi) => (
              <Card key={kpi.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">{kpi.name}</CardTitle>
                    {getStatusIcon(kpi.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-bold">{kpi.current}</span>
                      <span className="text-sm text-muted-foreground">/ {kpi.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${(kpi.current / kpi.target) * 100}%` }}
                      ></div>
                    </div>
                    <div className={`text-xs ${getStatusColor(kpi.status)}`}>
                      {kpi.trend} so với kỳ trước
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* District Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Hiệu suất theo Quận/Huyện</CardTitle>
              <CardDescription>Đánh giá tổng hợp các chỉ số phát triển</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={districtPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="district" />
                  <YAxis />
                  <Tooltip />
                  <Bar 
                    dataKey="score" 
                    fill="#3B82F6"
                    name="Điểm số"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Real-time Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Xu hướng KPI Thời gian thực</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={predictiveMetrics.slice(0, 6)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="actual" stroke="#10B981" strokeWidth={2} name="Thực tế" />
                    <Line type="monotone" dataKey="predicted" stroke="#3B82F6" strokeDasharray="5 5" name="Dự báo" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân bố Hiệu suất</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Xuất sắc (90-100)', value: 2, color: '#10B981' },
                        { name: 'Tốt (80-89)', value: 4, color: '#3B82F6' },
                        { name: 'Trung bình (70-79)', value: 1, color: '#F59E0B' },
                        { name: 'Cần cải thiện (<70)', value: 1, color: '#EF4444' }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {[
                        { color: '#10B981' },
                        { color: '#3B82F6' },
                        { color: '#F59E0B' },
                        { color: '#EF4444' }
                      ].map((entry, index) => (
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

        <TabsContent value="predictions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mô hình Dự báo KPI</CardTitle>
              <CardDescription>Dự báo xu hướng phát triển dựa trên AI và machine learning</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={predictiveMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#10B981" 
                    strokeWidth={3} 
                    name="Dữ liệu thực tế"
                    connectNulls={false}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#3B82F6" 
                    strokeWidth={2} 
                    strokeDasharray="5 5" 
                    name="Dự báo"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="confidence" 
                    stroke="#F59E0B" 
                    strokeWidth={1} 
                    name="Độ tin cậy (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Dự báo 3 tháng tới</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600">96</div>
                <p className="text-sm text-muted-foreground">Điểm KPI trung bình</p>
                <Badge variant="outline" className="mt-2">Độ tin cậy: 82%</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Xu hướng Tăng trưởng</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600">+8.5%</div>
                <p className="text-sm text-muted-foreground">So với năm trước</p>
                <Badge variant="default" className="mt-2 bg-green-500">Tích cực</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Rủi ro Tiềm ẩn</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-yellow-600">2</div>
                <p className="text-sm text-muted-foreground">Lĩnh vực cần chú ý</p>
                <Badge variant="secondary" className="mt-2 bg-yellow-500">Cảnh báo</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparisons" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>So sánh với Các đô thị khác</CardTitle>
              <CardDescription>Benchmarking với các thành phố trong khu vực và quốc tế</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={cityComparisons}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="city" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Hà Nội" dataKey="traffic" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} />
                  <Radar name="Singapore" dataKey="traffic" stroke="#10B981" fill="#10B981" fillOpacity={0.1} />
                  <Radar name="Seoul" dataKey="traffic" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Thứ hạng Khu vực</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cityComparisons.slice(0, 4).map((city, index) => (
                    <div key={city.city} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold
                          ${index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-500' : 'bg-blue-500'}`}>
                          {index + 1}
                        </div>
                        <span className="font-medium">{city.city}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">
                          {Math.round((city.traffic + city.environment + city.services + city.economy + city.safety + city.infrastructure) / 6)}
                        </div>
                        <div className="text-xs text-muted-foreground">Điểm TB</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Điểm mạnh & Điểm yếu</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">Điểm mạnh</h4>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>An toàn công cộng</span>
                        <Badge variant="default" className="bg-green-500">92/100</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Phát triển kinh tế</span>
                        <Badge variant="default" className="bg-green-500">88/100</Badge>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Cần cải thiện</h4>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Dịch vụ công</span>
                        <Badge variant="destructive">75/100</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Giao thông đô thị</span>
                        <Badge variant="destructive">78/100</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="benchmarks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Benchmark Quốc tế</CardTitle>
              <CardDescription>So sánh với các chỉ số chuẩn quốc tế</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {benchmarkData.map((benchmark, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{benchmark.metric}</span>
                      <div className="flex gap-4 text-sm">
                        <span>Hà Nội: <strong>{benchmark.hanoi}</strong></span>
                        <span>TB Khu vực: <strong>{benchmark.average}</strong></span>
                        <span>Tốt nhất: <strong>{benchmark.best}</strong></span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-blue-600 h-3 rounded-full relative" 
                          style={{ width: `${(benchmark.hanoi / benchmark.best) * 100}%` }}
                        >
                          <span className="absolute right-0 top-0 transform translate-x-full -translate-y-1 text-xs font-medium">
                            {benchmark.hanoi}
                          </span>
                        </div>
                      </div>
                      <div 
                        className="absolute top-0 h-3 w-1 bg-yellow-500" 
                        style={{ left: `${(benchmark.average / benchmark.best) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0</span>
                      <span>Trung bình khu vực</span>
                      <span>{benchmark.best} {benchmark.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Báo cáo Tự động</CardTitle>
                <CardDescription>Quản lý các mẫu báo cáo và lịch trình</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reportTemplates.map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{template.name}</h4>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <span>{template.frequency}</span>
                          <span>Kế tiếp: {template.nextRun}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={template.active ? 'default' : 'outline'}>
                          {template.active ? 'Hoạt động' : 'Tạm dừng'}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Chia sẻ & Xuất báo cáo</CardTitle>
                <CardDescription>Tùy chọn chia sẻ và định dạng xuất</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      PowerPoint
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Tạo báo cáo Tùy chỉnh</h4>
                    <div className="space-y-2">
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn mẫu báo cáo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="executive">Báo cáo Điều hành</SelectItem>
                          <SelectItem value="technical">Báo cáo Kỹ thuật</SelectItem>
                          <SelectItem value="public">Báo cáo Công khai</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button className="w-full">
                        <FileText className="h-4 w-4 mr-2" />
                        Tạo báo cáo
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}