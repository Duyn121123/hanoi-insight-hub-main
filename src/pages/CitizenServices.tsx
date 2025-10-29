import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  BarChart3, 
  FileText, 
  Bot,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Zap,
  Eye,
  MessageSquare,
  Calendar,
  Target,
  Activity,
  Database,
  Cpu,
  Search,
  Filter,
  Download,
  RefreshCw,
  Settings
} from 'lucide-react';
import CitizenServicesPredictiveAnalytics from '@/components/analytics/CitizenServicesPredictiveAnalytics';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// Dữ liệu phân tích AI cho dịch vụ công Hà Nội
const aiProcessingData = [
  { time: '00:00', autoProcessed: 45, humanProcessed: 15, aiAccuracy: 94.2 },
  { time: '04:00', autoProcessed: 32, humanProcessed: 8, aiAccuracy: 95.1 },
  { time: '08:00', autoProcessed: 156, humanProcessed: 24, aiAccuracy: 93.8 },
  { time: '12:00', autoProcessed: 210, humanProcessed: 35, aiAccuracy: 96.3 },
  { time: '16:00', autoProcessed: 189, humanProcessed: 28, aiAccuracy: 95.7 },
  { time: '20:00', autoProcessed: 98, humanProcessed: 18, aiAccuracy: 94.9 }
];

const procedureAnalytics = [
  { procedure: 'Đăng ký tạm trú', total: 1247, aiProcessed: 1089, accuracy: 97.2, avgTime: '2.3 phút' },
  { procedure: 'Cấp giấy phép KD', total: 892, aiProcessed: 756, accuracy: 84.8, avgTime: '8.5 phút' },
  { procedure: 'Đăng ký xe máy', total: 654, aiProcessed: 598, accuracy: 91.4, avgTime: '4.1 phút' },
  { procedure: 'Xin giấy phép XD', total: 234, aiProcessed: 167, accuracy: 71.4, avgTime: '25.3 phút' },
  { procedure: 'Cấp thẻ BHYT', total: 1876, aiProcessed: 1734, accuracy: 92.4, avgTime: '3.8 phút' }
];

const citizenSatisfaction = [
  { month: 'T1', traditional: 3.2, aiAssisted: 4.1 },
  { month: 'T2', traditional: 3.4, aiAssisted: 4.3 },
  { month: 'T3', traditional: 3.3, aiAssisted: 4.2 },
  { month: 'T4', traditional: 3.6, aiAssisted: 4.4 },
  { month: 'T5', traditional: 3.5, aiAssisted: 4.5 },
  { month: 'T6', traditional: 3.7, aiAssisted: 4.6 }
];

const aiSystemStatus = [
  { system: 'Chatbot AI', status: 'active', uptime: 99.2, requests: 12547 },
  { system: 'Document OCR', status: 'active', uptime: 98.7, requests: 8934 },
  { system: 'Auto Classification', status: 'active', uptime: 97.8, requests: 15678 },
  { system: 'Sentiment Analysis', status: 'active', uptime: 99.5, requests: 6789 },
  { system: 'Predictive Queue', status: 'warning', uptime: 94.2, requests: 3456 }
];

const procedureComplexity = [
  { name: 'Đơn giản (AI 95%+)', value: 68, color: 'hsl(var(--success))' },
  { name: 'Trung bình (AI 80-95%)', value: 24, color: 'hsl(var(--warning))' },
  { name: 'Phức tạp (AI <80%)', value: 8, color: 'hsl(var(--destructive))' }
];

const realTimeMetrics = {
  totalRequests: 2847,
  aiProcessingRate: 87.3,
  averageProcessingTime: 4.2,
  citizenSatisfaction: 4.4,
  costSavings: 2.8,
  staffEfficiency: 156.7
};

export default function CitizenServices() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isLiveMode, setIsLiveMode] = useState(true);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success">Hoạt động</Badge>;
      case 'warning':
        return <Badge variant="destructive">Cảnh báo</Badge>;
      case 'maintenance':
        return <Badge variant="secondary">Bảo trì</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              AI Analytics - Dịch vụ công thông minh
            </h1>
            <p className="text-muted-foreground text-lg">
              Phân tích dữ liệu và ứng dụng AI trong tiếp nhận, xử lý thủ tục hành chính Hà Nội
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Xuất báo cáo
            </Button>
            <Button 
              variant={isLiveMode ? "default" : "outline"} 
              className="gap-2"
              onClick={() => setIsLiveMode(!isLiveMode)}
            >
              <Activity className="w-4 h-4" />
              {isLiveMode ? 'Live Mode' : 'Offline Mode'}
            </Button>
            <Button className="gap-2">
              <Settings className="w-4 h-4" />
              Cấu hình AI
            </Button>
          </div>
        </div>

        {/* Real-time Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tổng yêu cầu hôm nay</p>
                  <p className="text-2xl font-bold text-primary">{realTimeMetrics.totalRequests.toLocaleString()}</p>
                  <p className="text-sm text-success">+12.3% so với hôm qua</p>
                </div>
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-success/10 to-success/5 border-success/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tỷ lệ AI xử lý</p>
                  <p className="text-2xl font-bold text-success">{realTimeMetrics.aiProcessingRate}%</p>
                  <p className="text-sm text-muted-foreground">Tự động</p>
                </div>
                <Bot className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-warning/10 to-warning/5 border-warning/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Thời gian TB</p>
                  <p className="text-2xl font-bold text-warning">{realTimeMetrics.averageProcessingTime} phút</p>
                  <p className="text-sm text-success">-35.2% so với thủ công</p>
                </div>
                <Clock className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500/10 to-purple-600/5 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Hài lòng TB</p>
                  <p className="text-2xl font-bold text-purple-600">{realTimeMetrics.citizenSatisfaction}/5</p>
                  <p className="text-sm text-success">+0.3 điểm</p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/5 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tiết kiệm chi phí</p>
                  <p className="text-2xl font-bold text-blue-600">{realTimeMetrics.costSavings} tỷ</p>
                  <p className="text-sm text-success">VNĐ/năm</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Hiệu suất CB</p>
                  <p className="text-2xl font-bold text-emerald-600">{realTimeMetrics.staffEfficiency}%</p>
                  <p className="text-sm text-success">Tăng năng suất</p>
                </div>
                <Zap className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Analytics Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Tổng quan AI</TabsTrigger>
            <TabsTrigger value="procedures">Phân tích thủ tục</TabsTrigger>
            <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
            <TabsTrigger value="prediction">Dự báo</TabsTrigger>
            <TabsTrigger value="satisfaction">Hài lòng</TabsTrigger>
            <TabsTrigger value="systems">Hệ thống AI</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Xử lý AI vs Thủ công theo giờ
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={aiProcessingData}>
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
                        dataKey="autoProcessed" 
                        stackId="1" 
                        stroke="hsl(var(--success))" 
                        fill="hsl(var(--success))" 
                        fillOpacity={0.6}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="humanProcessed" 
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
                    <Target className="h-5 w-5" />
                    Phân loại độ phức tạp thủ tục
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={procedureComplexity}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {procedureComplexity.map((entry, index) => (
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

          <TabsContent value="procedures" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Phân tích chi tiết các thủ tục hành chính
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {procedureAnalytics.map((procedure, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{procedure.procedure}</h4>
                        <Badge variant={procedure.accuracy > 90 ? "default" : procedure.accuracy > 80 ? "secondary" : "destructive"}>
                          AI: {procedure.accuracy}%
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Tổng hồ sơ</span>
                          <p className="font-medium">{procedure.total}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">AI xử lý</span>
                          <p className="font-medium text-success">{procedure.aiProcessed}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Độ chính xác</span>
                          <p className="font-medium">{procedure.accuracy}%</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Thời gian TB</span>
                          <p className="font-medium">{procedure.avgTime}</p>
                        </div>
                      </div>
                      
                      <Progress value={(procedure.aiProcessed / procedure.total) * 100} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chatbot" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Hiệu suất AI Chatbot
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-primary">15,247</div>
                      <p className="text-sm text-muted-foreground">Cuộc hội thoại hôm nay</p>
                    </div>
                    <div className="text-center p-4 bg-success/10 rounded-lg">
                      <div className="text-2xl font-bold text-success">94.3%</div>
                      <p className="text-sm text-muted-foreground">Tỷ lệ giải quyết</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Câu hỏi đăng ký tạm trú</span>
                      <span className="text-sm font-medium">3,456 lượt</span>
                    </div>
                    <Progress value={85} />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Thủ tục kinh doanh</span>
                      <span className="text-sm font-medium">2,134 lượt</span>
                    </div>
                    <Progress value={65} />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Hướng dẫn nộp hồ sơ</span>
                      <span className="text-sm font-medium">1,876 lượt</span>
                    </div>
                    <Progress value={45} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Phản hồi thông minh AI
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm font-medium">Câu hỏi phổ biến:</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        "Tôi cần giấy tờ gì để đăng ký tạm trú?"
                      </p>
                    </div>
                    
                    <div className="p-3 bg-primary/5 rounded-lg border-l-4 border-primary">
                      <p className="text-sm font-medium">AI Response:</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Để đăng ký tạm trú tại Hà Nội, bạn cần: CCCD/CMND, hợp đồng thuê nhà, giấy xác nhận chủ nhà. Thời gian xử lý: 3-5 ngày. Miễn phí.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div>
                        <div className="font-bold text-success">2.3s</div>
                        <div className="text-muted-foreground">Thời gian phản hồi</div>
                      </div>
                      <div>
                        <div className="font-bold text-primary">97.2%</div>
                        <div className="text-muted-foreground">Độ chính xác</div>
                      </div>
                      <div>
                        <div className="font-bold text-warning">4.6/5</div>
                        <div className="text-muted-foreground">Đánh giá</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="satisfaction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  So sánh mức độ hài lòng: AI vs Truyền thống
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={citizenSatisfaction}>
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
                    <Line 
                      type="monotone" 
                      dataKey="traditional" 
                      stroke="hsl(var(--muted-foreground))" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="aiAssisted" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--primary))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="systems" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="h-5 w-5" />
                  Trạng thái các hệ thống AI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiSystemStatus.map((system, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{system.system}</h4>
                        {getStatusBadge(system.status)}
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Uptime</span>
                          <p className="font-medium">{system.uptime}%</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Requests hôm nay</span>
                          <p className="font-medium">{system.requests.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Tải hiện tại</span>
                          <Progress value={Math.random() * 100} className="mt-1" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prediction" className="space-y-6">
            <CitizenServicesPredictiveAnalytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}