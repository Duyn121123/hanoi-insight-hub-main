import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { 
  Heart, 
  GraduationCap, 
  ShoppingCart, 
  Camera, 
  MapPin, 
  Calendar, 
  Users, 
  TrendingUp,
  Star,
  Clock,
  DollarSign,
  Building,
  Phone,
  MessageSquare,
  FileText,
  Award,
  ChevronRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for digital social services
const serviceCategories = [
  { id: 'health', name: 'Y tế Số', icon: Heart, users: 245000, services: 23, satisfaction: 4.2, growth: '+15%' },
  { id: 'education', name: 'Giáo dục Số', icon: GraduationCap, users: 180000, services: 18, satisfaction: 4.5, growth: '+22%' },
  { id: 'commerce', name: 'Thương mại Số', icon: ShoppingCart, users: 320000, services: 45, satisfaction: 4.1, growth: '+28%' },
  { id: 'tourism', name: 'Du lịch Thông minh', icon: Camera, users: 125000, services: 12, satisfaction: 4.7, growth: '+35%' }
];

const healthServices = [
  { name: 'Đặt lịch khám online', users: 89000, avgTime: '3 phút', satisfaction: 4.3 },
  { name: 'Tư vấn sức khỏe từ xa', users: 67000, avgTime: '15 phút', satisfaction: 4.5 },
  { name: 'Tra cứu kết quả xét nghiệm', users: 156000, avgTime: '1 phút', satisfaction: 4.1 },
  { name: 'Hồ sơ sức khỏe điện tử', users: 234000, avgTime: '2 phút', satisfaction: 4.4 },
  { name: 'Tiêm chủng điện tử', users: 145000, avgTime: '5 phút', satisfaction: 4.6 }
];

const educationPrograms = [
  { name: 'Lớp học trực tuyến', students: 45000, courses: 120, completion: 85 },
  { name: 'Đào tạo nghề số', students: 23000, courses: 45, completion: 92 },
  { name: 'Khóa học kỹ năng số', students: 67000, courses: 89, completion: 78 },
  { name: 'Chứng chỉ điện tử', students: 34000, courses: 67, completion: 88 }
];

const commerceMetrics = [
  { month: 'T1', transactions: 125000, revenue: 2.5, newBusiness: 450 },
  { month: 'T2', transactions: 132000, revenue: 2.8, newBusiness: 520 },
  { month: 'T3', transactions: 145000, revenue: 3.2, newBusiness: 680 },
  { month: 'T4', transactions: 158000, revenue: 3.6, newBusiness: 720 },
  { month: 'T5', transactions: 167000, revenue: 4.1, newBusiness: 850 },
  { month: 'T6', transactions: 189000, revenue: 4.8, newBusiness: 920 }
];

const tourismData = [
  { attraction: 'Hồ Hoàn Kiếm', visitors: 245000, rating: 4.8, digitalServices: 8 },
  { attraction: 'Văn Miếu', visitors: 189000, rating: 4.6, digitalServices: 6 },
  { attraction: 'Phố cổ Hà Nội', visitors: 567000, rating: 4.7, digitalServices: 12 },
  { attraction: 'Lăng Bác', visitors: 423000, rating: 4.9, digitalServices: 10 },
  { attraction: 'Chùa Một Cột', visitors: 167000, rating: 4.5, digitalServices: 5 }
];

const citizenSatisfaction = [
  { service: 'Y tế', satisfaction: 84, trend: '+3%' },
  { service: 'Giáo dục', satisfaction: 88, trend: '+5%' },
  { service: 'Thương mại', satisfaction: 82, trend: '+7%' },
  { service: 'Du lịch', satisfaction: 91, trend: '+4%' },
  { service: 'Giao thông', satisfaction: 75, trend: '+2%' },
  { service: 'Hành chính', satisfaction: 79, trend: '+6%' }
];

const digitalInclusion = [
  { ageGroup: '18-30', adoption: 95, support: 12 },
  { ageGroup: '31-45', adoption: 88, support: 23 },
  { ageGroup: '46-60', adoption: 72, support: 45 },
  { ageGroup: '60+', adoption: 45, support: 78 }
];

export default function DigitalSocialServices() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedService, setSelectedService] = useState('health');

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getServiceIcon = (serviceId: string) => {
    const service = serviceCategories.find(s => s.id === serviceId);
    return service ? service.icon : Users;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dịch vụ Công tác Xã hội Số</h1>
          <p className="text-muted-foreground">Tích hợp sâu dịch vụ y tế, giáo dục, thương mại và du lịch thông minh</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Báo cáo
          </Button>
          <Button>
            <TrendingUp className="w-4 h-4 mr-2" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Service Categories Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {serviceCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.id} className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedService(category.id)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Icon className="h-8 w-8 text-primary" />
                  <Badge variant="outline" className="text-green-600">{category.growth}</Badge>
                </div>
                <CardTitle className="text-sm">{category.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Người dùng:</span>
                    <span className="font-medium">{formatNumber(category.users)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Dịch vụ:</span>
                    <span className="font-medium">{category.services}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Hài lòng:</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="font-medium">{category.satisfaction}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="health">Y tế Số</TabsTrigger>
          <TabsTrigger value="education">Giáo dục</TabsTrigger>
          <TabsTrigger value="commerce">Thương mại</TabsTrigger>
          <TabsTrigger value="tourism">Du lịch</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Mức độ Hài lòng Người dân</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={citizenSatisfaction}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="service" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="satisfaction" fill="#3B82F6" name="Điểm hài lòng" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Chỉ số Số hóa theo Độ tuổi</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={digitalInclusion}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="ageGroup" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="adoption" stroke="#10B981" strokeWidth={2} name="Tỷ lệ sử dụng (%)" />
                    <Line type="monotone" dataKey="support" stroke="#EF4444" strokeWidth={2} name="Cần hỗ trợ (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tổng Người dùng</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600">870K</div>
                <p className="text-sm text-muted-foreground">Đã đăng ký các dịch vụ số</p>
                <Badge variant="outline" className="mt-2 text-green-600">+23% tháng này</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Giao dịch/Tháng</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600">1.2M</div>
                <p className="text-sm text-muted-foreground">Lượt sử dụng dịch vụ</p>
                <Badge variant="outline" className="mt-2 text-green-600">+18% so với tháng trước</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tiết kiệm Chi phí</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-purple-600">45M</div>
                <p className="text-sm text-muted-foreground">VNĐ/tháng cho người dân</p>
                <Badge variant="outline" className="mt-2 text-purple-600">Ước tính</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="health" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dịch vụ Y tế Số</CardTitle>
              <CardDescription>Hệ thống chăm sóc sức khỏe tích hợp và thông minh</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {healthServices.map((service, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h4 className="font-semibold">{service.name}</h4>
                        <div className="grid grid-cols-3 gap-4 mt-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Người dùng: </span>
                            <span className="font-medium">{formatNumber(service.users)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Thời gian TB: </span>
                            <span className="font-medium">{service.avgTime}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-muted-foreground">Đánh giá: </span>
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-medium">{service.satisfaction}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Lợi ích Y tế Số</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Giảm thời gian chờ</span>
                    <Badge variant="default" className="bg-green-500">-65%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Tăng hiệu quả điều trị</span>
                    <Badge variant="default" className="bg-blue-500">+40%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Tiết kiệm chi phí</span>
                    <Badge variant="default" className="bg-purple-500">2.3M VNĐ/người</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Tỷ lệ hài lòng</span>
                    <Badge variant="default" className="bg-yellow-500">94%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân tích Sức khỏe Cộng đồng</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Khám tổng quát', value: 35, color: '#3B82F6' },
                        { name: 'Chuyên khoa', value: 28, color: '#10B981' },
                        { name: 'Xét nghiệm', value: 22, color: '#F59E0B' },
                        { name: 'Tiêm chủng', value: 15, color: '#EF4444' }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {[
                        { color: '#3B82F6' },
                        { color: '#10B981' },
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

        <TabsContent value="education" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Chương trình Giáo dục Số</CardTitle>
              <CardDescription>Nền tảng học tập trực tuyến và phát triển kỹ năng</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {educationPrograms.map((program, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h4 className="font-semibold">{program.name}</h4>
                        <div className="grid grid-cols-3 gap-4 mt-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Học viên: </span>
                            <span className="font-medium">{formatNumber(program.students)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Khóa học: </span>
                            <span className="font-medium">{program.courses}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Hoàn thành: </span>
                            <span className="font-medium">{program.completion}%</span>
                          </div>
                        </div>
                        <Progress value={program.completion} className="mt-2 h-2" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commerce" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng Thương mại Điện tử</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={commerceMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="transactions" stroke="#3B82F6" strokeWidth={2} name="Giao dịch" />
                  <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} name="Doanh thu (tỷ VNĐ)" />
                  <Line type="monotone" dataKey="newBusiness" stroke="#F59E0B" strokeWidth={2} name="Doanh nghiệp mới" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Doanh thu Tháng</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600">4.8B</div>
                <p className="text-sm text-muted-foreground">VNĐ qua nền tảng số</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Doanh nghiệp Mới</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600">920</div>
                <p className="text-sm text-muted-foreground">Đăng ký trong tháng</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Việc làm Tạo ra</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-purple-600">12.5K</div>
                <p className="text-sm text-muted-foreground">Cơ hội việc làm mới</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tourism" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Điểm tham quan Thông minh</CardTitle>
              <CardDescription>Dịch vụ du lịch số tại các điểm đến chính</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {tourismData.map((attraction, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h4 className="font-semibold">{attraction.attraction}</h4>
                        <div className="grid grid-cols-3 gap-4 mt-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Du khách: </span>
                            <span className="font-medium">{formatNumber(attraction.visitors)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-muted-foreground">Đánh giá: </span>
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-medium">{attraction.rating}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Dịch vụ số: </span>
                            <span className="font-medium">{attraction.digitalServices}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-1" />
                        Xem
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}