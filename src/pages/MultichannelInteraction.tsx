import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  Globe, 
  Smartphone, 
  Bot, 
  Users, 
  Clock,
  TrendingUp,
  Star,
  Send,
  Headphones,
  FileText,
  BarChart3,
  Settings,
  Zap,
  Target,
  Award
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for multichannel interaction platform
const channels = [
  { id: 'website', name: 'Website', icon: Globe, users: 89000, satisfaction: 4.2, responseTime: '2 phút', availability: 99.8 },
  { id: 'mobile', name: 'Mobile App', icon: Smartphone, users: 156000, satisfaction: 4.5, responseTime: '1 phút', availability: 99.9 },
  { id: 'chatbot', name: 'AI Chatbot', icon: Bot, users: 234000, satisfaction: 4.1, responseTime: '10 giây', availability: 99.9 },
  { id: 'call', name: 'Hotline', icon: Phone, users: 45000, satisfaction: 4.3, responseTime: '30 giây', availability: 98.5 },
  { id: 'email', name: 'Email', icon: Mail, users: 67000, satisfaction: 4.0, responseTime: '4 giờ', availability: 99.5 },
  { id: 'social', name: 'Mạng xã hội', icon: MessageSquare, users: 123000, satisfaction: 4.4, responseTime: '15 phút', availability: 99.2 }
];

const chatbotServices = [
  { name: 'Hướng dẫn thủ tục hành chính', usage: 45000, accuracy: 92, category: 'Thủ tục' },
  { name: 'Tra cứu thông tin dịch vụ công', usage: 67000, accuracy: 88, category: 'Tra cứu' },
  { name: 'Hỗ trợ thanh toán trực tuyến', usage: 34000, accuracy: 95, category: 'Thanh toán' },
  { name: 'Giải đáp chính sách pháp luật', usage: 23000, accuracy: 85, category: 'Pháp luật' },
  { name: 'Hướng dẫn sử dụng dịch vụ số', usage: 56000, accuracy: 90, category: 'Hướng dẫn' }
];

const interactionMetrics = [
  { time: '08:00', website: 1200, mobile: 2300, chatbot: 3400, call: 450, email: 120, social: 890 },
  { time: '12:00', website: 2100, mobile: 3200, chatbot: 4500, call: 780, email: 200, social: 1200 },
  { time: '16:00', website: 1800, mobile: 2800, chatbot: 3800, call: 650, email: 180, social: 950 },
  { time: '20:00', website: 1000, mobile: 1900, chatbot: 2200, call: 200, email: 80, social: 600 }
];

const citizenJourney = [
  { step: 'Tìm hiểu thông tin', channels: ['website', 'social'], completion: 95 },
  { step: 'Đăng ký dịch vụ', channels: ['mobile', 'website'], completion: 88 },
  { step: 'Hoàn thành thủ tục', channels: ['mobile', 'chatbot'], completion: 92 },
  { step: 'Thanh toán', channels: ['mobile', 'website'], completion: 85 },
  { step: 'Nhận kết quả', channels: ['mobile', 'email'], completion: 97 },
  { step: 'Đánh giá dịch vụ', channels: ['mobile', 'website'], completion: 45 }
];

const aiAssistantPerformance = [
  { metric: 'Tỷ lệ hiểu đúng yêu cầu', value: 92, target: 95 },
  { metric: 'Giải quyết tự động', value: 78, target: 85 },
  { metric: 'Chuyển sang nhân viên', value: 22, target: 15 },
  { metric: 'Thời gian phản hồi', value: 2.3, target: 2.0 },
  { metric: 'Hài lòng của người dùng', value: 4.1, target: 4.5 }
];

const governmentEfficiency = [
  { department: 'Tài chính', beforeDigital: 45, afterDigital: 15, improvement: 67 },
  { department: 'Công an', beforeDigital: 30, afterDigital: 8, improvement: 73 },
  { department: 'Y tế', beforeDigital: 60, afterDigital: 12, improvement: 80 },
  { department: 'Giáo dục', beforeDigital: 40, afterDigital: 10, improvement: 75 },
  { department: 'Giao thông', beforeDigital: 35, afterDigital: 12, improvement: 66 }
];

export default function MultichannelInteraction() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [activeChannel, setActiveChannel] = useState('chatbot');
  const [chatMessage, setChatMessage] = useState('');

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getChannelIcon = (channelId: string) => {
    const channel = channels.find(c => c.id === channelId);
    return channel ? channel.icon : MessageSquare;
  };

  const getStatusColor = (value: number, target: number) => {
    const ratio = value / target;
    if (ratio >= 0.9) return 'text-green-600';
    if (ratio >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Tương tác Đa kênh & Đa nền tảng</h1>
          <p className="text-muted-foreground">Chatbot chuyên sâu và trợ lý ảo cho hiệu suất chính quyền</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Cấu hình
          </Button>
          <Button>
            <BarChart3 className="w-4 h-4 mr-2" />
            Phân tích
          </Button>
        </div>
      </div>

      {/* Channel Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <Card key={channel.id} className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setActiveChannel(channel.id)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Icon className="h-8 w-8 text-primary" />
                  <Badge variant="outline" className="text-green-600">{channel.availability}%</Badge>
                </div>
                <CardTitle className="text-sm">{channel.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Người dùng:</span>
                    <span className="font-medium">{formatNumber(channel.users)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Phản hồi:</span>
                    <span className="font-medium">{channel.responseTime}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Hài lòng:</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="font-medium">{channel.satisfaction}</span>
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
          <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
          <TabsTrigger value="assistant">Trợ lý ảo</TabsTrigger>
          <TabsTrigger value="journey">Hành trình</TabsTrigger>
          <TabsTrigger value="efficiency">Hiệu suất</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Lượng Tương tác theo Kênh</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={interactionMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="chatbot" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="mobile" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="website" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="social" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân bố Sử dụng Kênh</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'AI Chatbot', value: 32, color: '#3B82F6' },
                        { name: 'Mobile App', value: 28, color: '#10B981' },
                        { name: 'Website', value: 18, color: '#F59E0B' },
                        { name: 'Mạng xã hội', value: 12, color: '#EF4444' },
                        { name: 'Khác', value: 10, color: '#8B5CF6' }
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
                        { color: '#EF4444' },
                        { color: '#8B5CF6' }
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

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tổng Tương tác</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600">714K</div>
                <p className="text-sm text-muted-foreground">Lượt tương tác tháng này</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Thời gian Phản hồi</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600">1.2m</div>
                <p className="text-sm text-muted-foreground">Trung bình tất cả kênh</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tỷ lệ Hài lòng</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-purple-600">4.3</div>
                <p className="text-sm text-muted-foreground">Điểm đánh giá trung bình</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Độ Khả dụng</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-orange-600">99.4%</div>
                <p className="text-sm text-muted-foreground">Uptime tất cả hệ thống</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="chatbot" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Dịch vụ Chatbot Phổ biến</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {chatbotServices.map((service, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{service.name}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{service.category}</Badge>
                          <span className="text-sm text-muted-foreground">{service.accuracy}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>{formatNumber(service.usage)} lượt sử dụng</span>
                        <span>Độ chính xác: {service.accuracy}%</span>
                      </div>
                      <Progress value={service.accuracy} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Demo AI Chatbot</CardTitle>
                <CardDescription>Thử nghiệm trực tiếp với AI chatbot của hệ thống</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg h-64 p-4 mb-4 overflow-y-auto bg-muted/10">
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Bot className="h-6 w-6 text-blue-500 mt-1" />
                      <div className="bg-blue-100 rounded-lg p-2 text-sm">
                        Xin chào! Tôi là trợ lý ảo của thành phố Hà Nội. Tôi có thể giúp bạn:
                        <ul className="mt-2 list-disc list-inside text-xs">
                          <li>Hướng dẫn thủ tục hành chính</li>
                          <li>Tra cứu thông tin dịch vụ công</li>
                          <li>Hỗ trợ thanh toán trực tuyến</li>
                          <li>Giải đáp chính sách pháp luật</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Nhập câu hỏi của bạn..." 
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                  />
                  <Button size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Phân tích Hiệu suất Chatbot</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chatbotServices}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="usage" fill="#3B82F6" name="Lượt sử dụng" />
                  <Bar dataKey="accuracy" fill="#10B981" name="Độ chính xác (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assistant" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hiệu suất Trợ lý ảo Chính quyền</CardTitle>
              <CardDescription>Đánh giá hiệu quả của AI trong hỗ trợ công việc nội bộ</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                {aiAssistantPerformance.map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{metric.metric}</span>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${getStatusColor(metric.value, metric.target)}`}>
                          {metric.value}{metric.metric.includes('Thời gian') ? 's' : metric.metric.includes('Hài lòng') ? '/5' : '%'}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          / {metric.target}{metric.metric.includes('Thời gian') ? 's' : metric.metric.includes('Hài lòng') ? '/5' : '%'}
                        </span>
                      </div>
                    </div>
                    <Progress 
                      value={metric.metric.includes('Chuyển') ? (100 - (metric.value / metric.target * 100)) : (metric.value / metric.target * 100)} 
                      className="h-2" 
                    />
                    <div className="text-xs text-muted-foreground">
                      Mục tiêu: {metric.target}{metric.metric.includes('Thời gian') ? 's' : metric.metric.includes('Hài lòng') ? '/5' : '%'}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tự động hóa</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600">78%</div>
                <p className="text-sm text-muted-foreground">Công việc được tự động hóa</p>
                <Badge variant="outline" className="mt-2 text-green-600">+12% so với tháng trước</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tiết kiệm Thời gian</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600">245h</div>
                <p className="text-sm text-muted-foreground">Mỗi tháng cho toàn bộ hệ thống</p>
                <Badge variant="outline" className="mt-2 text-green-600">Hiệu quả cao</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Độ Chính xác</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-purple-600">92%</div>
                <p className="text-sm text-muted-foreground">Trong xử lý tài liệu</p>
                <Badge variant="outline" className="mt-2 text-purple-600">Đạt chuẩn</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="journey" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hành trình Người dân</CardTitle>
              <CardDescription>Theo dõi quá trình tương tác đa kênh của người dân</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {citizenJourney.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <h4 className="font-semibold">{step.step}</h4>
                      <div className="flex gap-2">
                        {step.channels.map((channelId) => {
                          const Icon = getChannelIcon(channelId);
                          return (
                            <Badge key={channelId} variant="outline" className="text-xs">
                              <Icon className="h-3 w-3 mr-1" />
                              {channels.find(c => c.id === channelId)?.name}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                    <div className="ml-12 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Tỷ lệ hoàn thành</span>
                        <span className="font-medium">{step.completion}%</span>
                      </div>
                      <Progress value={step.completion} className="h-2" />
                    </div>
                    {index < citizenJourney.length - 1 && (
                      <div className="absolute left-4 top-8 w-0.5 h-6 bg-gray-300"></div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="efficiency" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cải thiện Hiệu suất Chính quyền</CardTitle>
              <CardDescription>So sánh hiệu quả trước và sau khi áp dụng hệ thống số</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={governmentEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="beforeDigital" fill="#EF4444" name="Trước số hóa (phút)" />
                  <Bar dataKey="afterDigital" fill="#10B981" name="Sau số hóa (phút)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tổng quan Cải thiện</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {governmentEfficiency.map((dept, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{dept.department}</span>
                        <Badge variant="default" className="bg-green-500">
                          -{dept.improvement}%
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Từ {dept.beforeDigital} phút xuống {dept.afterDigital} phút
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lợi ích Tổng thể</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 border rounded-lg">
                    <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600">72%</div>
                    <p className="text-sm text-muted-foreground">Cải thiện hiệu suất TB</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Clock className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">28 phút</div>
                    <p className="text-sm text-muted-foreground">Tiết kiệm thời gian TB/giao dịch</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Target className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-600">4.3/5</div>
                    <p className="text-sm text-muted-foreground">Hài lòng của cán bộ</p>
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