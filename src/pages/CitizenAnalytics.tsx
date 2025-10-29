import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { 
  ResponsiveContainer, 
  LineChart, 
  AreaChart, 
  BarChart, 
  PieChart,
  Line, 
  Area, 
  Bar, 
  Cell,
  Pie,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import {
  Users,
  UserCheck,
  GraduationCap,
  Briefcase,
  Heart,
  Home,
  TrendingUp,
  TrendingDown,
  MapPin,
  Calendar,
  FileText,
  Download,
  Filter,
  Search,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Star
} from 'lucide-react';

// Mock data for demographics
const demographicsData = [
  { age_group: '0-15', male: 12.5, female: 11.8, total: 24.3 },
  { age_group: '16-30', male: 15.2, female: 14.7, total: 29.9 },
  { age_group: '31-45', male: 13.8, female: 13.1, total: 26.9 },
  { age_group: '46-60', male: 8.4, female: 8.2, total: 16.6 },
  { age_group: '60+', male: 1.1, female: 1.2, total: 2.3 }
];

// Mock data for education levels
const educationData = [
  { level: 'Tiểu học', count: 280000, percentage: 15.2, color: '#8884d8' },
  { level: 'THCS', count: 420000, percentage: 22.8, color: '#82ca9d' },
  { level: 'THPT', count: 650000, percentage: 35.3, color: '#ffc658' },
  { level: 'Cao đẳng', count: 290000, percentage: 15.7, color: '#ff7300' },
  { level: 'Đại học', count: 180000, percentage: 9.8, color: '#8dd1e1' },
  { level: 'Sau đại học', count: 22000, percentage: 1.2, color: '#d084d0' }
];

// Mock data for employment sectors
const employmentData = [
  { sector: 'Công nghệ thông tin', employed: 85000, percentage: 12.3, growth: 8.5 },
  { sector: 'Dịch vụ', employed: 140000, percentage: 20.2, growth: 5.2 },
  { sector: 'Sản xuất', employed: 120000, percentage: 17.3, growth: 3.1 },
  { sector: 'Giáo dục', employed: 95000, percentage: 13.7, growth: 2.8 },
  { sector: 'Y tế', employed: 75000, percentage: 10.8, growth: 6.2 },
  { sector: 'Nông nghiệp', employed: 45000, percentage: 6.5, growth: -2.1 },
  { sector: 'Khác', employed: 135000, percentage: 19.2, growth: 1.8 }
];

// Mock data for population trend
const populationTrendData = [
  { year: '2019', total: 8100000, growth: 2.1 },
  { year: '2020', total: 8250000, growth: 1.85 },
  { year: '2021', total: 8380000, growth: 1.58 },
  { year: '2022', total: 8520000, growth: 1.67 },
  { year: '2023', total: 8650000, growth: 1.53 },
  { year: '2024', total: 8780000, growth: 1.50 }
];

// Mock data for citizen services usage
const servicesUsageData = [
  { service: 'Thủ tục hành chính', usage: 89, satisfaction: 4.2 },
  { service: 'Y tế công cộng', usage: 76, satisfaction: 4.0 },
  { service: 'Giáo dục', usage: 94, satisfaction: 4.1 },
  { service: 'Giao thông', usage: 67, satisfaction: 3.8 },
  { service: 'Môi trường', usage: 58, satisfaction: 3.6 },
  { service: 'An ninh', usage: 82, satisfaction: 4.3 }
];

// Mock data for human resources analysis
const humanResourcesData = [
  { category: 'Kỹ năng cao', count: 125000, percentage: 18.1, demand: 'Cao' },
  { category: 'Kỹ năng trung bình', count: 380000, percentage: 54.9, demand: 'Trung bình' },
  { category: 'Lao động phổ thông', count: 187000, percentage: 27.0, demand: 'Thấp' }
];

// Mock data for migration patterns
const migrationData = [
  { month: 'T1', incoming: 12500, outgoing: 8300, net: 4200 },
  { month: 'T2', incoming: 11800, outgoing: 9100, net: 2700 },
  { month: 'T3', incoming: 13200, outgoing: 8800, net: 4400 },
  { month: 'T4', incoming: 14100, outgoing: 9500, net: 4600 },
  { month: 'T5', incoming: 12900, outgoing: 10200, net: 2700 },
  { month: 'T6', incoming: 13800, outgoing: 9800, net: 4000 }
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1', '#d084d0'];

export default function CitizenAnalytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('year');
  const [selectedWard, setSelectedWard] = useState('all');
  const [selectedTab, setSelectedTab] = useState('overview');

  const generateReport = () => {
    console.log('Generating comprehensive citizen analysis report...');
  };

  const exportData = () => {
    console.log('Exporting citizen analytics data...');
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Phân tích 360° Người dân & Nhân lực</h1>
          <p className="text-muted-foreground mt-2">
            Phân tích chuyên sâu về dân số, nhân khẩu học, nguồn nhân lực và dịch vụ công dân tại Hà Nội
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={generateReport}>
            <FileText className="w-4 h-4 mr-2" />
            Tạo báo cáo
          </Button>
          <Button onClick={exportData}>
            <Download className="w-4 h-4 mr-2" />
            Xuất dữ liệu
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 p-4 bg-card rounded-lg border">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Chọn thời gian" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm này</SelectItem>
              <SelectItem value="5years">5 năm</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <Select value={selectedWard} onValueChange={setSelectedWard}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Chọn quận/huyện" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toàn thành phố</SelectItem>
              <SelectItem value="bac-tu-liem">Bắc Từ Liêm</SelectItem>
              <SelectItem value="cau-giay">Cầu Giấy</SelectItem>
              <SelectItem value="dong-da">Đống Đa</SelectItem>
              <SelectItem value="hai-ba-trung">Hai Bà Trưng</SelectItem>
              <SelectItem value="hoan-kiem">Hoàn Kiếm</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng dân số</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.78M</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +1.5% so với năm trước
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lực lượng lao động</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.52M</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +2.3% so với năm trước
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tỷ lệ thất nghiệp</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.1%</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingDown className="w-3 h-3 mr-1 text-green-500" />
              -0.3% so với năm trước
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Độ hài lòng DV</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.1/5</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +0.2 điểm so với năm trước
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="demographics">Nhân khẩu học</TabsTrigger>
          <TabsTrigger value="education">Giáo dục</TabsTrigger>
          <TabsTrigger value="employment">Việc làm</TabsTrigger>
          <TabsTrigger value="services">Dịch vụ</TabsTrigger>
          <TabsTrigger value="migration">Di cư</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Population Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Xu hướng dân số</CardTitle>
                <CardDescription>Biến động dân số qua các năm</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={populationTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="total" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Human Resources Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Cơ cấu nguồn nhân lực</CardTitle>
                <CardDescription>Phân loại theo trình độ kỹ năng</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {humanResourcesData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{item.category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{item.count.toLocaleString()}</span>
                          <Badge variant={item.demand === 'Cao' ? 'destructive' : item.demand === 'Trung bình' ? 'default' : 'secondary'}>
                            {item.demand}
                          </Badge>
                        </div>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Services Usage Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Mức độ sử dụng dịch vụ công</CardTitle>
              <CardDescription>Tỷ lệ sử dụng và đánh giá hài lòng</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={servicesUsageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="service" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="usage" fill="#8884d8" name="Tỷ lệ sử dụng (%)" />
                  <Line yAxisId="right" type="monotone" dataKey="satisfaction" stroke="#82ca9d" name="Điểm hài lòng" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Demographics Tab */}
        <TabsContent value="demographics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cơ cấu tuổi và giới tính</CardTitle>
                <CardDescription>Phân bố dân số theo nhóm tuổi</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={demographicsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="age_group" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="male" fill="#8884d8" name="Nam (%)" />
                    <Bar dataKey="female" fill="#82ca9d" name="Nữ (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Thống kê nhân khẩu học</CardTitle>
                <CardDescription>Các chỉ số quan trọng</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-primary">51.2%</div>
                      <div className="text-sm text-muted-foreground">Nữ</div>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-primary">48.8%</div>
                      <div className="text-sm text-muted-foreground">Nam</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Tuổi trung bình</span>
                      <span className="font-medium">32.4 tuổi</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tỷ lệ phụ thuộc</span>
                      <span className="font-medium">42.1%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Mật độ dân số</span>
                      <span className="font-medium">2,738 người/km²</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tỷ lệ đô thị hóa</span>
                      <span className="font-medium">87.3%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Education Tab */}
        <TabsContent value="education" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cơ cấu trình độ học vấn</CardTitle>
                <CardDescription>Phân bố theo cấp độ giáo dục</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={educationData}
                      cx="50%"
                      cy="50%"
                      outerRadius={150}
                      fill="#8884d8"
                      dataKey="count"
                      label={({level, percentage}) => `${level}: ${percentage}%`}
                    >
                      {educationData.map((entry, index) => (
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
                <CardTitle>Chi tiết trình độ học vấn</CardTitle>
                <CardDescription>Số lượng và tỷ lệ chi tiết</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {educationData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{item.level}</span>
                        <div className="text-right">
                          <div className="text-sm font-medium">{item.count.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                        </div>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Employment Tab */}
        <TabsContent value="employment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Phân tích việc làm theo ngành</CardTitle>
              <CardDescription>Số lượng việc làm và tốc độ tăng trưởng</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={500}>
                <BarChart data={employmentData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="sector" type="category" width={120} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="employed" fill="#8884d8" name="Số lượng việc làm" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tốc độ tăng trưởng việc làm</CardTitle>
                <CardDescription>% tăng trưởng hàng năm theo ngành</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {employmentData.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm">{item.sector}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${item.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {item.growth > 0 ? '+' : ''}{item.growth}%
                        </span>
                        {item.growth > 0 ? (
                          <TrendingUp className="w-3 h-3 text-green-600" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-red-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Chỉ số lao động</CardTitle>
                <CardDescription>Các chỉ số quan trọng về việc làm</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Tỷ lệ tham gia lực lượng lao động</span>
                    <span className="font-medium">78.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tỷ lệ có việc làm</span>
                    <span className="font-medium">76.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thu nhập bình quân</span>
                    <span className="font-medium">8.2 triệu VNĐ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thời gian làm việc TB/tuần</span>
                    <span className="font-medium">42.3 giờ</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sử dụng dịch vụ công</CardTitle>
                <CardDescription>Tỷ lệ sử dụng theo từng dịch vụ</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={servicesUsageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="service" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="usage" fill="#8884d8" name="Tỷ lệ sử dụng (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Điểm hài lòng dịch vụ</CardTitle>
                <CardDescription>Đánh giá chất lượng dịch vụ (1-5 điểm)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {servicesUsageData.map((service, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{service.service}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{service.satisfaction}/5</span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3 h-3 ${
                                  star <= Math.floor(service.satisfaction)
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <Progress value={(service.satisfaction / 5) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Migration Tab */}
        <TabsContent value="migration" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng di cư</CardTitle>
              <CardDescription>Dòng di cư vào và ra khỏi thành phố</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={migrationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="incoming" stroke="#8884d8" name="Di cư đến" />
                  <Line type="monotone" dataKey="outgoing" stroke="#82ca9d" name="Di cư đi" />
                  <Line type="monotone" dataKey="net" stroke="#ffc658" name="Di cư thuần" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Di cư đến</CardTitle>
                <CardDescription>Số người đến định cư</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">78,300</div>
                <div className="text-sm text-muted-foreground">Trong 6 tháng đầu năm</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Di cư đi</CardTitle>
                <CardDescription>Số người rời khỏi thành phố</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">55,700</div>
                <div className="text-sm text-muted-foreground">Trong 6 tháng đầu năm</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Di cư thuần</CardTitle>
                <CardDescription>Chênh lệch di cư</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">+22,600</div>
                <div className="text-sm text-muted-foreground">Tăng trưởng dân số</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}