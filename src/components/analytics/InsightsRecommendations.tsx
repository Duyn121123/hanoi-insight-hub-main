import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  Lightbulb, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Target,
  Brain,
  Zap,
  ArrowRight,
  Clock,
  Users,
  MapPin,
  Activity,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Star,
  Bookmark,
  Filter,
  Settings,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

interface Insight {
  id: string;
  type: 'trend' | 'performance' | 'anomaly' | 'prediction' | 'optimization';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  recommendation: string;
  actionable: boolean;
  priority: number;
  category: string;
  location?: string;
  timeframe: string;
  estimatedValue?: string;
  successRate?: number;
  implementationTime?: string;
  resources?: string[];
  dependencies?: string[];
  riskLevel: 'low' | 'medium' | 'high';
  supportingData?: any[];
  relatedInsights?: string[];
  status: 'new' | 'reviewed' | 'in_progress' | 'completed' | 'dismissed';
  createdAt: Date;
  updatedAt: Date;
  votes?: { up: number; down: number };
}

const mockInsights: Insight[] = [
  {
    id: 'insight1',
    type: 'trend',
    title: 'Xu hướng tăng ô nhiễm không khí tại quận trung tâm',
    description: 'AI phát hiện chất lượng không khí tại Hoàn Kiếm và Ba Đình có xu hướng xấu đi 15% trong 2 tuần qua, đặc biệt vào khung giờ 7-9h và 17-19h',
    impact: 'high',
    confidence: 94,
    priority: 1,
    category: 'Môi trường',
    location: 'Hoàn Kiếm, Ba Đình',
    timeframe: '2 tuần',
    estimatedValue: 'Giảm 15% AQI nếu thực hiện',
    successRate: 78,
    implementationTime: '1-2 tháng',
    resources: ['Đội kiểm tra khí thải', 'Hệ thống cảm biến', 'Phần mềm phân tích'],
    dependencies: ['Phê duyệt ngân sách', 'Phối hợp với CSGT'],
    riskLevel: 'medium',
    recommendation: 'Tăng cường kiểm tra khí thải phương tiện, hạn chế xe cá nhân trong giờ cao điểm, và triển khai thêm 5 trạm quan trắc không khí',
    actionable: true,
    status: 'new',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000),
    votes: { up: 15, down: 2 },
    supportingData: [
      { time: '7h', aqi: 85, traffic: 90 },
      { time: '8h', aqi: 95, traffic: 95 },
      { time: '9h', aqi: 88, traffic: 85 },
      { time: '17h', aqi: 92, traffic: 88 },
      { time: '18h', aqi: 98, traffic: 92 },
      { time: '19h', aqi: 90, traffic: 80 }
    ],
    relatedInsights: ['insight3']
  },
  {
    id: 'insight2',
    type: 'performance',
    title: 'Hiệu suất vượt trội của hệ thống giáo dục phía Tây',
    description: 'Các trường THPT tại Cầu Giấy và Thanh Xuân đạt điểm trung bình cao hơn 8.2% so với cùng kỳ năm trước, vượt xa mức trung bình toàn thành phố',
    impact: 'medium',
    confidence: 87,
    priority: 3,
    category: 'Giáo dục',
    location: 'Cầu Giấy, Thanh Xuân',
    timeframe: '1 năm học',
    estimatedValue: 'Nâng điểm TB toàn TP 3-5%',
    successRate: 85,
    implementationTime: '6 tháng',
    resources: ['Đội nghiên cứu giáo dục', 'Phân tích dữ liệu học sinh'],
    dependencies: ['Hợp tác với các trường'],
    riskLevel: 'low',
    recommendation: 'Nghiên cứu phương pháp giảng dạy và quản lý của các trường này để nhân rộng mô hình ra toàn thành phố',
    actionable: true,
    status: 'reviewed',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    votes: { up: 12, down: 1 },
    supportingData: [
      { month: 'T9', district1: 7.8, district2: 7.9, average: 7.5 },
      { month: 'T10', district1: 8.1, district2: 8.2, average: 7.6 },
      { month: 'T11', district1: 8.3, district2: 8.4, average: 7.7 },
      { month: 'T12', district1: 8.5, district2: 8.6, average: 7.8 }
    ]
  },
  {
    id: 'insight3',
    type: 'anomaly',
    title: 'Pattern bất thường lưu lượng giao thông ngã tư Hàng Bài',
    description: 'Hệ thống AI phát hiện lưu lượng tại ngã tư Hàng Bài tăng đột biến 40% vào khung 14-16h, không theo quy luật thông thường',
    impact: 'medium',
    confidence: 76,
    priority: 2,
    category: 'Giao thông',
    location: 'Ngã tư Hàng Bài',
    timeframe: '1 tuần',
    estimatedValue: 'Giảm 25% thời gian chờ',
    successRate: 72,
    implementationTime: '2 tuần',
    resources: ['Hệ thống đèn thông minh', 'CSGT điều tiết'],
    dependencies: ['Xác minh nguyên nhân'],
    riskLevel: 'low',
    recommendation: 'Điều chỉnh thời gian đèn tín hiệu thông minh và bổ sung biển chỉ dẫn phân luồng giao thông',
    actionable: true,
    status: 'in_progress',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    votes: { up: 8, down: 3 },
    supportingData: [
      { hour: 12, normal: 45, current: 48 },
      { hour: 13, normal: 50, current: 52 },
      { hour: 14, normal: 55, current: 77 },
      { hour: 15, normal: 60, current: 84 },
      { hour: 16, normal: 58, current: 81 },
      { hour: 17, normal: 65, current: 68 }
    ]
  },
  {
    id: 'insight4',
    type: 'prediction',
    title: 'Dự báo tăng nhu cầu Y tế trong mùa đông',
    description: 'Model AI dự đoán nhu cầu khám chữa bệnh tại các bệnh viện quận sẽ tăng 35% trong 2 tháng tới do thời tiết thay đổi',
    impact: 'high',
    confidence: 91,
    priority: 1,
    category: 'Y tế',
    location: 'Toàn thành phố',
    timeframe: '2 tháng',
    estimatedValue: 'Tránh quá tải 15-20%',
    successRate: 88,
    implementationTime: '3 tuần',
    resources: ['Nhân lực y tế dự phòng', 'Thuốc men dự trữ'],
    dependencies: ['Phê duyệt bổ sung ngân sách'],
    riskLevel: 'medium',
    recommendation: 'Chuẩn bị thêm nhân lực y tế, tăng cường tuyên truyền phòng bệnh và mở rộng dịch vụ khám online',
    actionable: true,
    status: 'new',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    votes: { up: 20, down: 1 },
    supportingData: [
      { month: 'T10', patients: 1200, predicted: 1250 },
      { month: 'T11', patients: 1350, predicted: 1400 },
      { month: 'T12', patients: null, predicted: 1620 },
      { month: 'T1', patients: null, predicted: 1580 }
    ]
  },
  {
    id: 'insight5',
    type: 'optimization',
    title: 'Tối ưu hóa tuyến xe buýt số 18',
    description: 'Phân tích dữ liệu hành khách cho thấy có thể giảm 15% thời gian di chuyển tuyến 18 bằng cách điều chỉnh lộ trình và tần suất',
    impact: 'medium',
    confidence: 83,
    priority: 4,
    category: 'Giao thông',
    location: 'Tuyến xe buýt 18',
    timeframe: '3 tháng',
    estimatedValue: 'Tiết kiệm 200 triệu/năm',
    successRate: 75,
    implementationTime: '1 tháng',
    resources: ['Điều chỉnh lộ trình', 'Thông báo hành khách'],
    dependencies: ['Thống nhất với nhà xe'],
    riskLevel: 'low',
    recommendation: 'Điều chỉnh lộ trình tránh 2 đoạn đường thường xuyên tắc nghẽn và tăng tần suất vào giờ cao điểm',
    actionable: true,
    status: 'reviewed',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    votes: { up: 7, down: 2 }
  }
];

export default function InsightsRecommendations() {
  const [selectedTab, setSelectedTab] = useState('all');
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);
  const [sortBy, setSortBy] = useState('priority');
  const [filterBy, setFilterBy] = useState('all');

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-primary/10 text-primary';
      case 'reviewed': return 'bg-warning/10 text-warning';
      case 'in_progress': return 'bg-accent/10 text-accent-foreground';
      case 'completed': return 'bg-success/10 text-success';
      case 'dismissed': return 'bg-muted/20 text-muted-foreground';
      default: return 'bg-muted/20 text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'trend': return TrendingUp;
      case 'performance': return Target;
      case 'anomaly': return AlertTriangle;
      case 'prediction': return Brain;
      case 'optimization': return Zap;
      default: return Lightbulb;
    }
  };

  const filteredInsights = mockInsights
    .filter(insight => filterBy === 'all' || insight.category === filterBy)
    .sort((a, b) => {
      switch (sortBy) {
        case 'priority': return a.priority - b.priority;
        case 'confidence': return b.confidence - a.confidence;
        case 'impact': return a.impact === 'high' ? -1 : 1;
        case 'created': return b.createdAt.getTime() - a.createdAt.getTime();
        default: return 0;
      }
    });

  const stats = {
    total: mockInsights.length,
    actionable: mockInsights.filter(i => i.actionable).length,
    implemented: mockInsights.filter(i => i.status === 'completed').length,
    highImpact: mockInsights.filter(i => i.impact === 'high').length
  };

  const handleAdvancedFilter = () => {
    toast({
      title: "Lọc nâng cao",
      description: "Mở cài đặt bộ lọc nâng cao",
    });
  };

  const handleRefresh = () => {
    toast({
      title: "Làm mới",
      description: "Đang cập nhật thông tin chi tiết mới nhất",
    });
  };

  const handleAISettings = () => {
    toast({
      title: "Cài đặt AI",
      description: "Mở cài đặt cấu hình AI insights",
    });
  };

  const handleInsightAction = (insightId: string, action: string) => {
    toast({
      title: `${action} insight`,
      description: `Thực hiện ${action} cho insight ${insightId}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="hover:shadow-medium transition-elegant">
          <CardContent className="p-6 text-center">
            <Brain className="w-10 h-10 text-primary mx-auto mb-3 animate-float" />
            <div className="text-3xl font-bold text-primary">{stats.total}</div>
            <p className="text-sm text-muted-foreground">Thông tin chi tiết AI</p>
            <Badge variant="outline" className="mt-2">
              +{Math.floor(stats.total * 0.15)} tuần này
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-medium transition-elegant">
          <CardContent className="p-6 text-center">
            <Lightbulb className="w-10 h-10 text-warning mx-auto mb-3 animate-glow" />
            <div className="text-3xl font-bold text-warning">{stats.actionable}</div>
            <p className="text-sm text-muted-foreground">Khuyến nghị khả thi</p>
            <Badge variant="outline" className="mt-2">
              {Math.round((stats.actionable / stats.total) * 100)}% tổng số
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-medium transition-elegant">
          <CardContent className="p-6 text-center">
            <CheckCircle className="w-10 h-10 text-success mx-auto mb-3" />
            <div className="text-3xl font-bold text-success">{stats.implemented}</div>
            <p className="text-sm text-muted-foreground">Đã triển khai</p>
            <Badge variant="outline" className="mt-2">
              {Math.round((stats.implemented / stats.total) * 100)}% hoàn thành
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-medium transition-elegant">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-10 h-10 text-destructive mx-auto mb-3" />
            <div className="text-3xl font-bold text-destructive">{stats.highImpact}</div>
            <p className="text-sm text-muted-foreground">Tác động cao</p>
            <Badge variant="destructive" className="mt-2">
              Ưu tiên xử lý
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <select 
            value={filterBy} 
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm bg-background"
          >
            <option value="all">Tất cả lĩnh vực</option>
            <option value="Môi trường">Môi trường</option>
            <option value="Giáo dục">Giáo dục</option>
            <option value="Giao thông">Giao thông</option>
            <option value="Y tế">Y tế</option>
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm bg-background"
          >
            <option value="priority">Độ ưu tiên</option>
            <option value="confidence">Độ tin cậy</option>
            <option value="impact">Mức tác động</option>
            <option value="created">Mới nhất</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={handleAdvancedFilter}>
            <Filter className="w-4 h-4" />
            Lọc nâng cao
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4" />
            Làm mới
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleAISettings}>
            <Settings className="w-4 h-4" />
            Cài đặt AI
          </Button>
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {filteredInsights.map((insight) => {
          const IconComponent = getTypeIcon(insight.type);
          
          return (
            <Card key={insight.id} className="hover:shadow-medium transition-elegant border-l-4 border-l-primary/30">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${insight.impact === 'high' ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                        <IconComponent className={`w-5 h-5 ${insight.impact === 'high' ? 'text-destructive' : 'text-primary'}`} />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg leading-tight">{insight.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {insight.category}
                          </Badge>
                          <Badge variant={getImpactColor(insight.impact)} className="text-xs">
                            {insight.impact === 'high' ? 'Tác động cao' : 
                             insight.impact === 'medium' ? 'Tác động vừa' : 'Tác động thấp'}
                          </Badge>
                          <Badge className={`text-xs ${getStatusColor(insight.status)}`}>
                            {insight.status === 'new' ? 'Mới' :
                             insight.status === 'reviewed' ? 'Đã xem' :
                             insight.status === 'in_progress' ? 'Đang thực hiện' :
                             insight.status === 'completed' ? 'Hoàn thành' : 'Đã bỏ qua'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">{insight.description}</p>
                    
                    <div className="bg-accent/20 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                        <Lightbulb className="w-4 h-4" />
                        Khuyến nghị từ AI
                      </h4>
                      <p className="text-sm leading-relaxed">{insight.recommendation}</p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Vị trí</p>
                        <p className="font-medium flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {insight.location}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Thời gian thực hiện</p>
                        <p className="font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {insight.implementationTime}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Tỷ lệ thành công</p>
                        <p className="font-medium text-success">
                          {insight.successRate}%
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Giá trị ước tính</p>
                        <p className="font-medium text-primary">
                          {insight.estimatedValue}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {insight.actionable && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="gap-2">
                              <ArrowRight className="w-3 h-3" />
                              Thực hiện ngay
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Target className="w-5 h-5 text-primary" />
                                Thực hiện khuyến nghị: {insight.title}
                              </DialogTitle>
                              <DialogDescription>
                                Xác nhận và triển khai khuyến nghị AI được đề xuất
                              </DialogDescription>
                            </DialogHeader>
                            
                            <div className="space-y-6">
                              {/* Implementation Steps */}
                              <div className="space-y-4">
                                <h4 className="font-semibold flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4 text-primary" />
                                  Các bước thực hiện
                                </h4>
                                
                                <div className="space-y-3">
                                  {insight.resources?.map((resource, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                                        {index + 1}
                                      </div>
                                      <span className="text-sm">{resource}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Dependencies Check */}
                              {insight.dependencies && insight.dependencies.length > 0 && (
                                <div className="space-y-4">
                                  <h4 className="font-semibold flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-warning" />
                                    Yêu cầu tiên quyết
                                  </h4>
                                  
                                  <div className="space-y-2">
                                    {insight.dependencies.map((dep, index) => (
                                      <div key={index} className="flex items-center gap-3 p-2 bg-warning/10 rounded">
                                        <AlertTriangle className="w-4 h-4 text-warning" />
                                        <span className="text-sm">{dep}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Risk Assessment */}
                              <div className="space-y-4">
                                <h4 className="font-semibold flex items-center gap-2">
                                  <AlertCircle className="w-4 h-4" />
                                  Đánh giá rủi ro
                                </h4>
                                
                                <div className="grid grid-cols-3 gap-4 text-sm">
                                  <div className="text-center p-3 border rounded">
                                    <p className="text-muted-foreground">Mức độ rủi ro</p>
                                    <Badge 
                                      variant={
                                        insight.riskLevel === 'high' ? 'destructive' :
                                        insight.riskLevel === 'medium' ? 'secondary' : 'outline'
                                      }
                                      className="mt-1"
                                    >
                                      {insight.riskLevel === 'high' ? 'Cao' :
                                       insight.riskLevel === 'medium' ? 'Trung bình' : 'Thấp'}
                                    </Badge>
                                  </div>
                                  <div className="text-center p-3 border rounded">
                                    <p className="text-muted-foreground">Tỷ lệ thành công</p>
                                    <p className="font-bold text-success mt-1">{insight.successRate}%</p>
                                  </div>
                                  <div className="text-center p-3 border rounded">
                                    <p className="text-muted-foreground">Thời gian thực hiện</p>
                                    <p className="font-bold mt-1">{insight.implementationTime}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Implementation Options */}
                              <div className="space-y-4">
                                <h4 className="font-semibold">Tùy chọn triển khai</h4>
                                
                                <div className="space-y-3">
                                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-accent/50">
                                    <input type="radio" name="implementation" value="immediate" defaultChecked />
                                    <div>
                                      <p className="font-medium">Triển khai ngay lập tức</p>
                                      <p className="text-sm text-muted-foreground">Áp dụng khuyến nghị ngay bây giờ</p>
                                    </div>
                                  </label>
                                  
                                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-accent/50">
                                    <input type="radio" name="implementation" value="scheduled" />
                                    <div>
                                      <p className="font-medium">Lên lịch triển khai</p>
                                      <p className="text-sm text-muted-foreground">Đặt thời gian thực hiện sau</p>
                                    </div>
                                  </label>
                                  
                                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-accent/50">
                                    <input type="radio" name="implementation" value="pilot" />
                                    <div>
                                      <p className="font-medium">Thử nghiệm thí điểm</p>
                                      <p className="text-sm text-muted-foreground">Triển khai quy mô nhỏ trước</p>
                                    </div>
                                  </label>
                                </div>
                              </div>

                              {/* Expected Results */}
                              <div className="bg-success/10 p-4 rounded-lg">
                                <h4 className="font-semibold flex items-center gap-2 mb-2">
                                  <TrendingUp className="w-4 h-4 text-success" />
                                  Kết quả dự kiến
                                </h4>
                                <p className="text-sm mb-2">{insight.estimatedValue}</p>
                                <div className="flex items-center gap-4 text-xs">
                                  <span>Độ tin cậy: {insight.confidence}%</span>
                                  <span>Thời gian thấy kết quả: {insight.timeframe}</span>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-3 pt-4 border-t">
                                <DialogTrigger asChild>
                                  <Button variant="outline" className="flex-1">
                                    Hủy bỏ
                                  </Button>
                                </DialogTrigger>
                                <Button 
                                  className="flex-1 gap-2"
                                  onClick={() => {
                                    toast({
                                      title: "Đã khởi tạo triển khai",
                                      description: `Khuyến nghị "${insight.title}" đang được thực hiện. Bạn sẽ nhận được thông báo khi hoàn tất.`,
                                      duration: 5000,
                                    });
                                  }}
                                >
                                  <Zap className="w-4 h-4" />
                                  Xác nhận thực hiện
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="gap-2">
                            <Eye className="w-3 h-3" />
                            Xem chi tiết
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <IconComponent className="w-5 h-5" />
                              {insight.title}
                            </DialogTitle>
                          </DialogHeader>
                          
                          <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <h4 className="font-semibold mb-2">Thông tin chi tiết</h4>
                                <div className="space-y-2 text-sm">
                                  <div><strong>Mức độ rủi ro:</strong> 
                                    <Badge variant="outline" className="ml-2">
                                      {insight.riskLevel === 'low' ? 'Thấp' : 
                                       insight.riskLevel === 'medium' ? 'Trung bình' : 'Cao'}
                                    </Badge>
                                  </div>
                                  <div><strong>Ưu tiên:</strong> {insight.priority}/5</div>
                                  <div><strong>Khung thời gian:</strong> {insight.timeframe}</div>
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-semibold mb-2">Tài nguyên cần thiết</h4>
                                <ul className="space-y-1 text-sm">
                                  {insight.resources?.map((resource, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                      <CheckCircle className="w-3 h-3 text-success" />
                                      {resource}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {insight.supportingData && (
                              <div>
                                <h4 className="font-semibold mb-3">Dữ liệu hỗ trợ</h4>
                                <ResponsiveContainer width="100%" height={250}>
                                  {insight.type === 'trend' ? (
                                    <LineChart data={insight.supportingData}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="time" />
                                      <YAxis />
                                      <Tooltip />
                                      <Line type="monotone" dataKey="aqi" stroke="hsl(var(--destructive))" name="AQI" />
                                      <Line type="monotone" dataKey="traffic" stroke="hsl(var(--primary))" name="Giao thông" />
                                    </LineChart>
                                  ) : insight.type === 'performance' ? (
                                    <BarChart data={insight.supportingData}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="month" />
                                      <YAxis />
                                      <Tooltip />
                                      <Bar dataKey="district1" fill="hsl(var(--primary))" name="Quận 1" />
                                      <Bar dataKey="district2" fill="hsl(var(--success))" name="Quận 2" />
                                      <Bar dataKey="average" fill="hsl(var(--muted-foreground))" name="Trung bình" />
                                    </BarChart>
                                  ) : (
                                    <AreaChart data={insight.supportingData}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="hour" />
                                      <YAxis />
                                      <Tooltip />
                                      <Area type="monotone" dataKey="normal" stackId="1" stroke="hsl(var(--muted-foreground))" fill="hsl(var(--muted) / 0.3)" name="Bình thường" />
                                      <Area type="monotone" dataKey="current" stackId="2" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.3)" name="Hiện tại" />
                                    </AreaChart>
                                  )}
                                </ResponsiveContainer>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" variant="outline" className="gap-2">
                        <Bookmark className="w-3 h-3" />
                        Lưu
                      </Button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/30">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {insight.createdAt.toLocaleString('vi-VN')}
                        </span>
                        {insight.votes && (
                          <div className="flex items-center gap-3">
                            <button className="flex items-center gap-1 hover:text-success transition-colors">
                              <ThumbsUp className="w-3 h-3" />
                              {insight.votes.up}
                            </button>
                            <button className="flex items-center gap-1 hover:text-destructive transition-colors">
                              <ThumbsDown className="w-3 h-3" />
                              {insight.votes.down}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right ml-6">
                    <div className="mb-4">
                      <div className="text-2xl font-bold text-primary">{insight.confidence}%</div>
                      <p className="text-xs text-muted-foreground">Độ tin cậy AI</p>
                      <Progress value={insight.confidence} className="h-2 w-20 mt-1" />
                    </div>
                    
                    <div className="space-y-1 text-xs">
                      <Badge variant="outline" className="text-xs">
                        Ưu tiên {insight.priority}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}