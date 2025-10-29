import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Database, 
  Download, 
  Share2, 
  Code, 
  Users, 
  TrendingUp, 
  FileText, 
  Globe, 
  Search,
  Star,
  Clock,
  Tag,
  Eye,
  BarChart3,
  Settings
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for open data platform
const dataSets = [
  {
    id: 'DS001',
    name: 'Dữ liệu Giao thông Thời gian thực',
    description: 'Thông tin về lưu lượng xe, tốc độ trung bình và tình trạng ùn tắc trên các tuyến đường chính',
    category: 'Giao thông',
    format: ['JSON', 'CSV', 'XML'],
    updateFrequency: 'Thời gian thực',
    downloads: 15420,
    rating: 4.8,
    size: '125 MB',
    lastUpdate: '2024-01-22 14:30',
    apiEndpoint: '/api/v1/traffic',
    tags: ['giao-thong', 'thoi-gian-thuc', 'iot']
  },
  {
    id: 'DS002',
    name: 'Chất lượng Không khí',
    description: 'Dữ liệu về chỉ số AQI, nồng độ PM2.5, PM10 và các chất ô nhiễm khác từ các trạm quan trắc',
    category: 'Môi trường',
    format: ['JSON', 'CSV'],
    updateFrequency: 'Hàng giờ',
    downloads: 8934,
    rating: 4.6,
    size: '89 MB',
    lastUpdate: '2024-01-22 14:00',
    apiEndpoint: '/api/v1/air-quality',
    tags: ['moi-truong', 'khong-khi', 'aqi']
  },
  {
    id: 'DS003',
    name: 'Dân số và Nhân khẩu học',
    description: 'Thống kê dân số theo quận, phường, độ tuổi và các chỉ số nhân khẩu học quan trọng',
    category: 'Xã hội',
    format: ['CSV', 'Excel'],
    updateFrequency: 'Hàng năm',
    downloads: 12567,
    rating: 4.9,
    size: '45 MB',
    lastUpdate: '2024-01-01 00:00',
    apiEndpoint: '/api/v1/demographics',
    tags: ['dan-so', 'thong-ke', 'xa-hoi']
  },
  {
    id: 'DS004',
    name: 'Kinh tế và Tài chính Công',
    description: 'Dữ liệu về ngân sách, đầu tư công, thuế và các chỉ số kinh tế vĩ mô của thành phố',
    category: 'Kinh tế',
    format: ['JSON', 'CSV', 'PDF'],
    updateFrequency: 'Hàng tháng',
    downloads: 5823,
    rating: 4.4,
    size: '67 MB',
    lastUpdate: '2024-01-15 09:00',
    apiEndpoint: '/api/v1/economics',
    tags: ['kinh-te', 'tai-chinh', 'ngan-sach']
  }
];

const apiEndpoints = [
  {
    name: 'Traffic Data API',
    endpoint: '/api/v1/traffic',
    method: 'GET',
    description: 'Lấy dữ liệu giao thông thời gian thực',
    usage: 25640,
    responseTime: '120ms'
  },
  {
    name: 'Air Quality API',
    endpoint: '/api/v1/air-quality',
    method: 'GET',
    description: 'Dữ liệu chất lượng không khí',
    usage: 18920,
    responseTime: '95ms'
  },
  {
    name: 'Demographics API',
    endpoint: '/api/v1/demographics',
    method: 'GET',
    description: 'Thông tin dân số và nhân khẩu học',
    usage: 12450,
    responseTime: '85ms'
  },
  {
    name: 'Events API',
    endpoint: '/api/v1/events',
    method: 'GET',
    description: 'Sự kiện và hoạt động công cộng',
    usage: 8760,
    responseTime: '110ms'
  }
];

const usageStats = [
  { month: 'T1', apiCalls: 1250000, downloads: 4200, users: 850 },
  { month: 'T2', apiCalls: 1180000, downloads: 3980, users: 920 },
  { month: 'T3', apiCalls: 1420000, downloads: 4850, users: 1100 },
  { month: 'T4', apiCalls: 1380000, downloads: 4650, users: 1050 },
  { month: 'T5', apiCalls: 1520000, downloads: 5200, users: 1230 },
  { month: 'T6', apiCalls: 1680000, downloads: 5890, users: 1450 }
];

const userTypes = [
  { name: 'Doanh nghiệp', value: 45, color: '#3B82F6' },
  { name: 'Nhà phát triển', value: 35, color: '#10B981' },
  { name: 'Nghiên cứu', value: 15, color: '#F59E0B' },
  { name: 'Sinh viên', value: 5, color: '#EF4444' }
];

const categories = ['Tất cả', 'Giao thông', 'Môi trường', 'Xã hội', 'Kinh tế', 'Y tế', 'Giáo dục'];

export default function OpenDataPlatform() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [selectedTab, setSelectedTab] = useState('datasets');

  const filteredDataSets = dataSets.filter(dataset => {
    const matchesSearch = dataset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dataset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dataset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'Tất cả' || dataset.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getFrequencyBadge = (frequency: string) => {
    switch (frequency) {
      case 'Thời gian thực':
        return <Badge variant="default" className="bg-green-500">Thời gian thực</Badge>;
      case 'Hàng giờ':
        return <Badge variant="secondary" className="bg-blue-500">Hàng giờ</Badge>;
      case 'Hàng ngày':
        return <Badge variant="secondary" className="bg-yellow-500">Hàng ngày</Badge>;
      case 'Hàng tháng':
        return <Badge variant="outline">Hàng tháng</Badge>;
      case 'Hàng năm':
        return <Badge variant="outline">Hàng năm</Badge>;
      default:
        return <Badge variant="outline">{frequency}</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Nền tảng Dữ liệu Mở</h1>
          <p className="text-muted-foreground">Chia sẻ và truy cập dữ liệu công khai của thành phố</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            API Key
          </Button>
          <Button>
            <Share2 className="w-4 h-4 mr-2" />
            Đăng ký API
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng Dataset</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">+12 dataset mới tháng này</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Calls/Tháng</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.68M</div>
            <p className="text-xs text-muted-foreground">+10.5% so với tháng trước</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Người dùng</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,450</div>
            <p className="text-xs text-muted-foreground">+18% tăng trưởng</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Downloads</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42,744</div>
            <p className="text-xs text-muted-foreground">Tổng lượt tải xuống</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="datasets">Datasets</TabsTrigger>
          <TabsTrigger value="apis">APIs</TabsTrigger>
          <TabsTrigger value="analytics">Thống kê</TabsTrigger>
          <TabsTrigger value="community">Cộng đồng</TabsTrigger>
        </TabsList>

        <TabsContent value="datasets" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Tìm kiếm datasets..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Datasets Grid */}
          <div className="grid gap-6">
            {filteredDataSets.map((dataset) => (
              <Card key={dataset.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-xl">{dataset.name}</CardTitle>
                      <CardDescription className="mt-2">{dataset.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{dataset.rating}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Danh mục</p>
                      <Badge variant="outline">{dataset.category}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Cập nhật</p>
                      {getFrequencyBadge(dataset.updateFrequency)}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Kích thước</p>
                      <p className="font-medium">{dataset.size}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lượt tải</p>
                      <p className="font-medium">{dataset.downloads.toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {dataset.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      {dataset.format.map((format) => (
                        <Badge key={format} variant="outline" className="text-xs">{format}</Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Xem trước
                      </Button>
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Tải xuống
                      </Button>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground mt-2">
                    <Clock className="h-3 w-3 inline mr-1" />
                    Cập nhật cuối: {dataset.lastUpdate}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="apis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Endpoints</CardTitle>
              <CardDescription>Danh sách các API có sẵn cho nhà phát triển</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiEndpoints.map((api, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{api.name}</h4>
                          <Badge variant="outline">{api.method}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{api.description}</p>
                        <code className="text-xs bg-muted p-1 rounded">{api.endpoint}</code>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-sm">
                          <span className="text-muted-foreground">Usage:</span> {api.usage.toLocaleString()}
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Response:</span> {api.responseTime}
                        </p>
                        <Button size="sm">
                          <Code className="h-4 w-4 mr-1" />
                          Docs
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Xu hướng Sử dụng</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={usageStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="apiCalls" stroke="#3B82F6" name="API Calls" />
                    <Line type="monotone" dataKey="downloads" stroke="#10B981" name="Downloads" />
                    <Line type="monotone" dataKey="users" stroke="#F59E0B" name="Users" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân loại Người dùng</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={userTypes}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {userTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Datasets Phổ biến nhất</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dataSets}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="downloads" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="community" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Diễn đàn Cộng đồng</CardTitle>
                <CardDescription>Thảo luận và chia sẻ kinh nghiệm</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold">Hướng dẫn sử dụng Traffic API</h4>
                    <p className="text-sm text-muted-foreground">Được đăng bởi Admin • 2 ngày trước</p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline">Hướng dẫn</Badge>
                      <Badge variant="outline">API</Badge>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold">Ứng dụng phân tích giao thông mới</h4>
                    <p className="text-sm text-muted-foreground">Được đăng bởi DevCommunity • 5 ngày trước</p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline">Showcase</Badge>
                      <Badge variant="outline">Giao thông</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sự kiện & Hackathon</CardTitle>
                <CardDescription>Các sự kiện liên quan đến dữ liệu mở</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold">Smart City Hackathon 2024</h4>
                    <p className="text-sm text-muted-foreground">15-17 Tháng 3, 2024</p>
                    <p className="text-sm mt-1">Cuộc thi phát triển ứng dụng smart city sử dụng dữ liệu mở</p>
                    <Button size="sm" className="mt-2">Đăng ký</Button>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold">Workshop: Làm việc với Big Data</h4>
                    <p className="text-sm text-muted-foreground">25 Tháng 2, 2024</p>
                    <p className="text-sm mt-1">Hướng dẫn xử lý và phân tích dữ liệu lớn</p>
                    <Button size="sm" variant="outline" className="mt-2">Xem chi tiết</Button>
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