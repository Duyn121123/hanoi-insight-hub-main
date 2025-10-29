import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Target, 
  Users, 
  BarChart3,
  CheckCircle,
  Clock,
  TrendingUp,
  MessageSquare,
  Share2,
  Eye,
  ThumbsUp
} from 'lucide-react';

interface ContentPlan {
  id: string;
  title: string;
  content: string;
  platform: string[];
  scheduled_date: string;
  status: 'draft' | 'scheduled' | 'published' | 'archived';
  category: string;
  target_audience: string;
  expected_reach: number;
  engagement_goal: number;
}

interface CommunicationStrategy {
  id: string;
  campaign_name: string;
  objective: string;
  target_metrics: {
    reach: number;
    engagement: number;
    sentiment_improvement: number;
  };
  duration_days: number;
  status: 'planning' | 'active' | 'completed';
  progress: number;
}

interface CommunicationStrategyPanelProps {
  insights?: any[];
}

export const CommunicationStrategyPanel = ({ insights = [] }: CommunicationStrategyPanelProps) => {
  const [contentPlans, setContentPlans] = useState<ContentPlan[]>([]);
  const [strategies, setStrategies] = useState<CommunicationStrategy[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    const mockContentPlans: ContentPlan[] = [
      {
        id: '1',
        title: 'Thông báo cải thiện giao thông Giải Phóng',
        content: 'Hà Nội triển khai giải pháp thông minh giảm ùn tắc giao thông tại đường Giải Phóng...',
        platform: ['Facebook', 'Website', 'TV'],
        scheduled_date: '2024-01-09 08:00:00',
        status: 'scheduled',
        category: 'Giao thông',
        target_audience: 'Người dân khu vực Giải Phóng',
        expected_reach: 50000,
        engagement_goal: 2500
      },
      {
        id: '2',
        title: 'Làm rõ thông tin dự án Metro',
        content: 'Làm rõ thông tin chính xác về tiến độ và tác động của dự án Metro tuyến 3...',
        platform: ['Facebook', 'Twitter', 'YouTube'],
        scheduled_date: '2024-01-09 14:00:00',
        status: 'scheduled',
        category: 'Clarification',
        target_audience: 'Cộng đồng mạng',
        expected_reach: 100000,
        engagement_goal: 5000
      },
      {
        id: '3',
        title: 'Chia sẻ thành tựu môi trường',
        content: 'Báo cáo kết quả tích cực từ các chính sách cải thiện chất lượng không khí...',
        platform: ['Instagram', 'Facebook', 'Website'],
        scheduled_date: '2024-01-10 10:00:00',
        status: 'draft',
        category: 'Môi trường',
        target_audience: 'Giới trẻ và gia đình',
        expected_reach: 75000,
        engagement_goal: 4000
      }
    ];

    const mockStrategies: CommunicationStrategy[] = [
      {
        id: '1',
        campaign_name: 'Cải thiện hình ảnh giao thông',
        objective: 'Nâng cao nhận thức tích cực về các giải pháp giao thông',
        target_metrics: {
          reach: 200000,
          engagement: 15000,
          sentiment_improvement: 25
        },
        duration_days: 14,
        status: 'active',
        progress: 65
      },
      {
        id: '2',
        campaign_name: 'Minh bạch dự án Metro',
        objective: 'Cung cấp thông tin chính xác, giảm tin đồn thất thiệt',
        target_metrics: {
          reach: 500000,
          engagement: 25000,
          sentiment_improvement: 40
        },
        duration_days: 21,
        status: 'planning',
        progress: 15
      },
      {
        id: '3',
        campaign_name: 'Quảng bá thành tựu môi trường',
        objective: 'Lan tỏa các kết quả tích cực về môi trường',
        target_metrics: {
          reach: 300000,
          engagement: 18000,
          sentiment_improvement: 30
        },
        duration_days: 10,
        status: 'completed',
        progress: 100
      }
    ];

    setContentPlans(mockContentPlans);
    setStrategies(mockStrategies);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-600 bg-green-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'draft': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'published': return 'Đã đăng';
      case 'scheduled': return 'Đã lên lịch';
      case 'draft': return 'Bản nháp';
      default: return 'Lưu trữ';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Facebook': return '📘';
      case 'Twitter': return '🐦';
      case 'Instagram': return '📷';
      case 'YouTube': return '📺';
      case 'Website': return '🌐';
      case 'TV': return '📺';
      default: return '💬';
    }
  };

  const getCampaignStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'planning': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const getCampaignStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Đang triển khai';
      case 'planning': return 'Đang lên kế hoạch';
      case 'completed': return 'Đã hoàn thành';
      default: return 'Tạm dừng';
    }
  };

  const scheduledToday = contentPlans.filter(plan => {
    const planDate = new Date(plan.scheduled_date);
    const today = new Date();
    return planDate.toDateString() === today.toDateString();
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Chiến lược Truyền thông</h3>
          <p className="text-muted-foreground">Lập kế hoạch và triển khai nội dung truyền thông hiệu quả</p>
        </div>
        <Button className="bg-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Tạo Campaign mới
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nội dung hôm nay</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledToday.length}</div>
            <p className="text-xs text-muted-foreground">
              Đã lên lịch đăng
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campaign đang chạy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {strategies.filter(s => s.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Chiến dịch hoạt động
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiếp cận dự kiến</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(contentPlans.reduce((sum, plan) => sum + plan.expected_reach, 0) / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">
              Tuần này
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hiệu quả trung bình</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {Math.round(strategies.reduce((sum, s) => sum + s.progress, 0) / strategies.length)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Đạt mục tiêu
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="content-calendar" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="content-calendar">Lịch Nội dung</TabsTrigger>
          <TabsTrigger value="campaigns">Chiến dịch</TabsTrigger>
          <TabsTrigger value="performance">Hiệu quả</TabsTrigger>
        </TabsList>

        <TabsContent value="content-calendar" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Content Calendar */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Kế hoạch Nội dung</CardTitle>
                <CardDescription>Lịch đăng bài và nội dung sắp tới</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-4">
                    {contentPlans.map((plan) => (
                      <Card key={plan.id} className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <Badge className={getStatusColor(plan.status)}>
                                {getStatusLabel(plan.status)}
                              </Badge>
                              <Badge variant="outline" className="ml-2">
                                {plan.category}
                              </Badge>
                            </div>
                            <h4 className="font-semibold text-lg">{plan.title}</h4>
                            <p className="text-sm text-muted-foreground mt-2 mb-3 line-clamp-2">
                              {plan.content}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                          <span>📅 {new Date(plan.scheduled_date).toLocaleString('vi-VN')}</span>
                          <span>🎯 {plan.target_audience}</span>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-medium">Nền tảng:</span>
                            {plan.platform.map((platform, index) => (
                              <span key={index} className="text-sm">
                                {getPlatformIcon(platform)}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center space-x-4 text-xs">
                            <span className="flex items-center">
                              <Eye className="h-3 w-3 mr-1" />
                              {(plan.expected_reach / 1000).toFixed(0)}K
                            </span>
                            <span className="flex items-center">
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              {(plan.engagement_goal / 1000).toFixed(1)}K
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            Chỉnh sửa
                          </Button>
                          <Button size="sm" variant="outline">
                            Xem trước
                          </Button>
                          {plan.status === 'draft' && (
                            <Button size="sm" className="bg-blue-100 text-blue-600 hover:bg-blue-200">
                              Lên lịch
                            </Button>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Calendar View */}
            <Card>
              <CardHeader>
                <CardTitle>Lịch</CardTitle>
                <CardDescription>Xem lịch đăng bài theo ngày</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
                
                {selectedDate && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Nội dung ngày {selectedDate.toLocaleDateString('vi-VN')}
                    </h4>
                    <div className="space-y-2">
                      {contentPlans
                        .filter(plan => {
                          const planDate = new Date(plan.scheduled_date);
                          return planDate.toDateString() === selectedDate.toDateString();
                        })
                        .map(plan => (
                          <div key={plan.id} className="p-2 bg-accent/30 rounded text-xs">
                            <p className="font-medium">{plan.title}</p>
                            <p className="text-muted-foreground">
                              {new Date(plan.scheduled_date).toLocaleTimeString('vi-VN', {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        ))}
                      {contentPlans.filter(plan => {
                        const planDate = new Date(plan.scheduled_date);
                        return planDate.toDateString() === selectedDate.toDateString();
                      }).length === 0 && (
                        <p className="text-xs text-muted-foreground">Không có nội dung</p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Chiến dịch Truyền thông</CardTitle>
              <CardDescription>Quản lý các chiến dịch truyền thông đang triển khai</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {strategies.map((strategy) => (
                  <Card key={strategy.id} className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <Badge className={getCampaignStatusColor(strategy.status)}>
                            {getCampaignStatusLabel(strategy.status)}
                          </Badge>
                          <Badge variant="outline" className="ml-2">
                            {strategy.duration_days} ngày
                          </Badge>
                        </div>
                        <h4 className="font-semibold text-lg">{strategy.campaign_name}</h4>
                        <p className="text-sm text-muted-foreground mt-1 mb-3">
                          {strategy.objective}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{strategy.progress}%</div>
                        <p className="text-xs text-muted-foreground">Tiến độ</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-accent/30 rounded">
                        <div className="text-lg font-bold">{(strategy.target_metrics.reach / 1000).toFixed(0)}K</div>
                        <p className="text-xs text-muted-foreground">Mục tiêu tiếp cận</p>
                      </div>
                      <div className="text-center p-3 bg-accent/30 rounded">
                        <div className="text-lg font-bold">{(strategy.target_metrics.engagement / 1000).toFixed(0)}K</div>
                        <p className="text-xs text-muted-foreground">Mục tiêu tương tác</p>
                      </div>
                      <div className="text-center p-3 bg-accent/30 rounded">
                        <div className="text-lg font-bold">+{strategy.target_metrics.sentiment_improvement}%</div>
                        <p className="text-xs text-muted-foreground">Cải thiện sentiment</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        Xem chi tiết
                      </Button>
                      <Button size="sm" variant="outline">
                        Báo cáo
                      </Button>
                      {strategy.status === 'active' && (
                        <Button size="sm" className="bg-green-100 text-green-600 hover:bg-green-200">
                          Theo dõi
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Hiệu quả Chiến dịch</CardTitle>
                <CardDescription>Kết quả đạt được từ các chiến dịch</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {strategies.map((strategy) => (
                    <div key={strategy.id} className="p-3 bg-accent/30 rounded">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-sm">{strategy.campaign_name}</h5>
                        <Badge className={getCampaignStatusColor(strategy.status)}>
                          {strategy.progress}%
                        </Badge>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${strategy.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Khuyến nghị AI</CardTitle>
                <CardDescription>Gợi ý cải thiện chiến lược truyền thông</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded border-l-4 border-l-blue-500">
                    <p className="text-sm font-medium">💡 Tận dụng momentum tích cực</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Sentiment về môi trường đang tích cực, nên đẩy mạnh nội dung liên quan
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded border-l-4 border-l-orange-500">
                    <p className="text-sm font-medium">⚠️ Cần xử lý gấp về giao thông</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Tăng cường truyền thông về các giải pháp giao thông đang triển khai
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded border-l-4 border-l-green-500">
                    <p className="text-sm font-medium">✅ Hiệu quả content video</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Video content có engagement cao hơn 40% so với hình ảnh
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};