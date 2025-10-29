import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { 
  TrendingUp, 
  TrendingDown, 
  MessageSquare, 
  Share2, 
  Heart, 
  Eye,
  AlertTriangle,
  Lightbulb,
  Users,
  BarChart3,
  Calendar,
  Filter
} from 'lucide-react';

interface SocialPost {
  id: string;
  platform: 'facebook' | 'twitter' | 'instagram' | 'tiktok' | 'youtube';
  author: string;
  content: string;
  timestamp: string;
  engagement: {
    likes: number;
    shares: number;
    comments: number;
    views?: number;
  };
  sentiment: 'positive' | 'negative' | 'neutral';
  topics: string[];
  reach: number;
  influence_score: number;
}

interface NewsArticle {
  id: string;
  title: string;
  source: string;
  url: string;
  published_at: string;
  content_preview: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  topics: string[];
  reach_estimate: number;
}

interface AIInsight {
  id: string;
  type: 'trend' | 'risk' | 'opportunity' | 'recommendation';
  title: string;
  description: string;
  confidence: number;
  action_items: string[];
  priority: 'high' | 'medium' | 'low';
}

export const SocialMediaMonitoring = () => {
  const { toast } = useToast();
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  // Mock data generation
  useEffect(() => {
    generateMockData();
  }, [selectedTimeframe]);

  const generateMockData = () => {
    // Mock social media posts
    const mockPosts: SocialPost[] = [
      {
        id: '1',
        platform: 'facebook',
        author: 'Nguyễn Văn A',
        content: 'Hà Nội hôm nay thật đẹp! Hồ Gươm trong xanh, không khí se lạnh. Yêu thành phố này quá! 🏮',
        timestamp: '2024-01-08 14:30:00',
        engagement: { likes: 1250, shares: 89, comments: 156 },
        sentiment: 'positive',
        topics: ['du lịch', 'hồ gươm', 'thời tiết'],
        reach: 15000,
        influence_score: 7.5
      },
      {
        id: '2',
        platform: 'twitter',
        author: '@HanoiResident',
        content: 'Tình trạng kẹt xe ở đường Giải Phóng lúc giờ cao điểm quá kinh khủng. Cần có giải pháp gấp!',
        timestamp: '2024-01-08 12:15:00',
        engagement: { likes: 523, shares: 234, comments: 89 },
        sentiment: 'negative',
        topics: ['giao thông', 'kẹt xe', 'giải phóng'],
        reach: 8500,
        influence_score: 6.2
      },
      {
        id: '3',
        platform: 'instagram',
        author: 'hanoi_foodie',
        content: 'Phở Hà Nội ngon nhất thế giới! Đặc biệt là phở ở phố cổ 🍜 #HanoiFood #Pho',
        timestamp: '2024-01-08 11:45:00',
        engagement: { likes: 892, shares: 45, comments: 67, views: 12000 },
        sentiment: 'positive',
        topics: ['ẩm thực', 'phở', 'phố cổ'],
        reach: 12000,
        influence_score: 8.1
      },
      {
        id: '4',
        platform: 'tiktok',
        author: 'hanoi_youth',
        content: 'Các bạn trẻ Hà Nội đang rất hào hứng với chương trình văn hóa mới tại Văn Miếu!',
        timestamp: '2024-01-08 10:20:00',
        engagement: { likes: 2340, shares: 456, comments: 123, views: 45000 },
        sentiment: 'positive',
        topics: ['văn hóa', 'văn miếu', 'giới trẻ'],
        reach: 45000,
        influence_score: 9.2
      }
    ];

    // Mock news articles
    const mockNews: NewsArticle[] = [
      {
        id: '1',
        title: 'Hà Nội công bố kế hoạch phát triển giao thông công cộng 2024',
        source: 'VnExpress',
        url: '#',
        published_at: '2024-01-08 08:00:00',
        content_preview: 'Thành phố Hà Nội vừa công bố kế hoạch đầu tư 50 tỷ USD vào hệ thống giao thông công cộng...',
        sentiment: 'positive',
        topics: ['giao thông', 'đầu tư', 'phát triển'],
        reach_estimate: 500000
      },
      {
        id: '2',
        title: 'Ô nhiễm không khí Hà Nội: Cần biện pháp khẩn cấp',
        source: 'Tuổi Trẻ',
        url: '#',
        published_at: '2024-01-08 06:30:00',
        content_preview: 'Chỉ số AQI tại Hà Nội đã vượt ngưỡng nguy hiểm, các chuyên gia khuyến cáo...',
        sentiment: 'negative',
        topics: ['môi trường', 'ô nhiễm', 'sức khỏe'],
        reach_estimate: 300000
      },
      {
        id: '3',
        title: 'Festival Văn hóa Hà Nội 2024 thu hút hàng triệu du khách',
        source: 'Dân Trí',
        url: '#',
        published_at: '2024-01-07 20:15:00',
        content_preview: 'Sự kiện văn hóa lớn nhất năm của Hà Nội đã thu hút sự quan tâm của người dân...',
        sentiment: 'positive',
        topics: ['văn hóa', 'du lịch', 'festival'],
        reach_estimate: 750000
      }
    ];

    // Mock AI insights
    const mockInsights: AIInsight[] = [
      {
        id: '1',
        type: 'trend',
        title: 'Xu hướng tích cực về ẩm thực Hà Nội',
        description: 'Phát hiện sự gia tăng 35% các bài đăng tích cực về ẩm thực Hà Nội trong 24h qua',
        confidence: 87,
        action_items: [
          'Tăng cường quảng bá các món ăn đặc trưng',
          'Phối hợp với KOL ẩm thực để lan tỏa',
          'Tổ chức các festival ẩm thực'
        ],
        priority: 'medium'
      },
      {
        id: '2',
        type: 'risk',
        title: 'Vấn đề giao thông gây bức xúc',
        description: 'Phát hiện sự gia tăng 45% các bình luận tiêu cực về tình trạng giao thông',
        confidence: 92,
        action_items: [
          'Công bố kế hoạch cải thiện giao thông cụ thể',
          'Tăng cường thông tin về các dự án đang triển khai',
          'Tổ chức họp báo giải thích tình hình'
        ],
        priority: 'high'
      },
      {
        id: '3',
        type: 'opportunity',
        title: 'Sự kiện văn hóa được đón nhận tích cực',
        description: 'Các hoạt động văn hóa tại Văn Miếu nhận được phản hồi rất tích cực từ giới trẻ',
        confidence: 89,
        action_items: [
          'Mở rộng quy mô các sự kiện văn hóa',
          'Tạo hashtag chính thức để lan tỏa',
          'Kết hợp với influencer trong việc quảng bá'
        ],
        priority: 'medium'
      }
    ];

    setSocialPosts(mockPosts);
    setNewsArticles(mockNews);
    setAiInsights(mockInsights);
  };

  const runAIAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      toast({
        title: "Phân tích hoàn thành",
        description: "Đã cập nhật các insight và khuyến nghị mới nhất",
      });
    }, 3000);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100';
      case 'negative': return 'text-red-600 bg-red-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'facebook': return '📘';
      case 'twitter': return '🐦';
      case 'instagram': return '📷';
      case 'tiktok': return '🎵';
      case 'youtube': return '📺';
      default: return '💬';
    }
  };

  const getTotalEngagement = () => {
    return socialPosts.reduce((total, post) => 
      total + post.engagement.likes + post.engagement.shares + post.engagement.comments, 0
    );
  };

  const getTotalReach = () => {
    return socialPosts.reduce((total, post) => total + post.reach, 0) + 
           newsArticles.reduce((total, article) => total + article.reach_estimate, 0);
  };

  const getSentimentDistribution = () => {
    const allContent = [...socialPosts, ...newsArticles];
    const total = allContent.length;
    const positive = allContent.filter(item => item.sentiment === 'positive').length;
    const negative = allContent.filter(item => item.sentiment === 'negative').length;
    const neutral = total - positive - negative;
    
    return {
      positive: Math.round((positive / total) * 100),
      negative: Math.round((negative / total) * 100),
      neutral: Math.round((neutral / total) * 100)
    };
  };

  return (
    <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Lắng nghe Mạng xã hội & Báo chí</h2>
            <p className="text-muted-foreground">
              Theo dõi và phân tích thông tin về Hà Nội trên các nền tảng truyền thông
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              onClick={runAIAnalysis}
              disabled={isAnalyzing}
              className="bg-primary text-primary-foreground"
            >
              {isAnalyzing ? <BarChart3 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
              {isAnalyzing ? 'Đang phân tích...' : 'Phân tích AI'}
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tổng tương tác</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getTotalEngagement().toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12%</span> so với hôm qua
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tổng tiếp cận</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(getTotalReach() / 1000000).toFixed(1)}M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8%</span> so với hôm qua
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tỷ lệ tích cực</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getSentimentDistribution().positive}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+5%</span> so với hôm qua
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cảnh báo</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {aiInsights.filter(i => i.priority === 'high').length}
              </div>
              <p className="text-xs text-muted-foreground">
                Vấn đề cần xử lý ngay
              </p>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="mr-2 h-5 w-5" />
              Phân tích AI & Khuyến nghị
            </CardTitle>
            <CardDescription>
              Các insight và khuyến nghị từ AI dựa trên phân tích dữ liệu
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight) => (
                <Alert key={insight.id} className={`border-l-4 ${
                  insight.priority === 'high' ? 'border-l-red-500' :
                  insight.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Badge variant={insight.priority === 'high' ? 'destructive' : 'default'} className="mr-2">
                          {insight.type === 'trend' ? '📈' : 
                           insight.type === 'risk' ? '⚠️' : 
                           insight.type === 'opportunity' ? '💡' : '📋'} 
                          {insight.priority === 'high' ? 'Cao' : insight.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                        </Badge>
                        <Badge variant="outline">Độ tin cậy: {insight.confidence}%</Badge>
                      </div>
                      <h4 className="font-semibold text-lg">{insight.title}</h4>
                      <AlertDescription className="mt-2 mb-3">
                        {insight.description}
                      </AlertDescription>
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Khuyến nghị hành động:</p>
                        <ul className="text-sm space-y-1">
                          {insight.action_items.map((item, index) => (
                            <li key={index} className="flex items-start">
                              <span className="mr-2">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="social" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="social">Mạng xã hội</TabsTrigger>
            <TabsTrigger value="news">Báo chí</TabsTrigger>
            <TabsTrigger value="sentiment">Phân tích cảm xúc</TabsTrigger>
          </TabsList>

          <TabsContent value="social" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Bài đăng mạng xã hội</CardTitle>
                <CardDescription>
                  Theo dõi các bài đăng mention Hà Nội trên các nền tảng
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4">
                    {socialPosts.map((post) => (
                      <Card key={post.id} className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">{getPlatformIcon(post.platform)}</span>
                            <div>
                              <p className="font-semibold">{post.author}</p>
                              <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                            </div>
                          </div>
                          <Badge className={getSentimentColor(post.sentiment)}>
                            {post.sentiment === 'positive' ? 'Tích cực' : 
                             post.sentiment === 'negative' ? 'Tiêu cực' : 'Trung tính'}
                          </Badge>
                        </div>
                        
                        <p className="mb-3">{post.content}</p>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                          <div className="flex items-center space-x-4">
                            <span className="flex items-center">
                              <Heart className="h-4 w-4 mr-1" />
                              {post.engagement.likes}
                            </span>
                            <span className="flex items-center">
                              <Share2 className="h-4 w-4 mr-1" />
                              {post.engagement.shares}
                            </span>
                            <span className="flex items-center">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              {post.engagement.comments}
                            </span>
                            {post.engagement.views && (
                              <span className="flex items-center">
                                <Eye className="h-4 w-4 mr-1" />
                                {post.engagement.views}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">Reach: {(post.reach / 1000).toFixed(0)}K</Badge>
                            <Badge variant="outline">Influence: {post.influence_score}/10</Badge>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {post.topics.map((topic, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              #{topic}
                            </Badge>
                          ))}
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="news" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Tin tức báo chí</CardTitle>
                <CardDescription>
                  Các bài báo đề cập đến Hà Nội từ các nguồn tin uy tín
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4">
                    {newsArticles.map((article) => (
                      <Card key={article.id} className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                              <span>{article.source}</span>
                              <span>{article.published_at}</span>
                            </div>
                          </div>
                          <Badge className={getSentimentColor(article.sentiment)}>
                            {article.sentiment === 'positive' ? 'Tích cực' : 
                             article.sentiment === 'negative' ? 'Tiêu cực' : 'Trung tính'}
                          </Badge>
                        </div>
                        
                        <p className="text-muted-foreground mb-3">{article.content_preview}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {article.topics.map((topic, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                #{topic}
                              </Badge>
                            ))}
                          </div>
                          <Badge variant="outline">
                            Tiếp cận: {(article.reach_estimate / 1000).toFixed(0)}K
                          </Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sentiment" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Phân bố cảm xúc</CardTitle>
                  <CardDescription>
                    Tỷ lệ phần trăm các loại cảm xúc trong 24h qua
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-green-600">Tích cực</span>
                      <span className="text-sm">{getSentimentDistribution().positive}%</span>
                    </div>
                    <Progress value={getSentimentDistribution().positive} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-red-600">Tiêu cực</span>
                      <span className="text-sm">{getSentimentDistribution().negative}%</span>
                    </div>
                    <Progress value={getSentimentDistribution().negative} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-yellow-600">Trung tính</span>
                      <span className="text-sm">{getSentimentDistribution().neutral}%</span>
                    </div>
                    <Progress value={getSentimentDistribution().neutral} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Chủ đề hot</CardTitle>
                  <CardDescription>
                    Các chủ đề được đề cập nhiều nhất
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">#giao_thông</Badge>
                      <span className="text-sm">1,245 mentions</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">#ẩm_thực</Badge>
                      <span className="text-sm">892 mentions</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">#văn_hóa</Badge>
                      <span className="text-sm">756 mentions</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">#du_lịch</Badge>
                      <span className="text-sm">634 mentions</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">#môi_trường</Badge>
                      <span className="text-sm">523 mentions</span>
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