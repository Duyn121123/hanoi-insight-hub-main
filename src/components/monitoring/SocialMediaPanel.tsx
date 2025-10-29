import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Heart, 
  Share2, 
  Eye,
  BarChart3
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

interface SocialMediaPanelProps {
  onDataUpdate?: (data: { socialPosts: SocialPost[], newsArticles: NewsArticle[] }) => void;
}

export const SocialMediaPanel = ({ onDataUpdate }: SocialMediaPanelProps) => {
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    generateMockData();
  }, []);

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

    setSocialPosts(mockPosts);
    setNewsArticles(mockNews);

    // Notify parent component
    if (onDataUpdate) {
      onDataUpdate({ socialPosts: mockPosts, newsArticles: mockNews });
    }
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
    if (total === 0) return { positive: 0, negative: 0, neutral: 0 };
    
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Lắng nghe Mạng xã hội</h3>
          <p className="text-muted-foreground">Theo dõi phản ứng công chúng về Hà Nội</p>
        </div>
        <Button
          onClick={() => setIsAnalyzing(!isAnalyzing)}
          className="bg-primary text-primary-foreground"
        >
          {isAnalyzing ? <BarChart3 className="mr-2 h-4 w-4 animate-spin" /> : <BarChart3 className="mr-2 h-4 w-4" />}
          Phân tích MXH
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tương tác</CardTitle>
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
            <CardTitle className="text-sm font-medium">Tiếp cận</CardTitle>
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
            <CardTitle className="text-sm font-medium">Tích cực</CardTitle>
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
            <CardTitle className="text-sm font-medium">Bài đăng</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{socialPosts.length + newsArticles.length}</div>
            <p className="text-xs text-muted-foreground">
              Tổng nội dung
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Social Media Posts */}
        <Card>
          <CardHeader>
            <CardTitle>Bài đăng MXH</CardTitle>
            <CardDescription>Thảo luận trên các nền tảng mạng xã hội</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-4">
                {socialPosts.map((post) => (
                  <Card key={post.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{getPlatformIcon(post.platform)}</span>
                        <div>
                          <p className="font-semibold text-sm">{post.author}</p>
                          <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                        </div>
                      </div>
                      <Badge className={getSentimentColor(post.sentiment)}>
                        {post.sentiment === 'positive' ? 'Tích cực' : 
                         post.sentiment === 'negative' ? 'Tiêu cực' : 'Trung tính'}
                      </Badge>
                    </div>
                    
                    <p className="text-sm mb-3">{post.content}</p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center">
                          <Heart className="h-3 w-3 mr-1" />
                          {post.engagement.likes}
                        </span>
                        <span className="flex items-center">
                          <Share2 className="h-3 w-3 mr-1" />
                          {post.engagement.shares}
                        </span>
                        <span className="flex items-center">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          {post.engagement.comments}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {post.topics.slice(0, 3).map((topic, index) => (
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

        {/* News Articles */}
        <Card>
          <CardHeader>
            <CardTitle>Tin tức Báo chí</CardTitle>
            <CardDescription>Bài báo từ các nguồn tin uy tín</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-4">
                {newsArticles.map((article) => (
                  <Card key={article.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-2 line-clamp-2">{article.title}</h4>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                          <span>{article.source}</span>
                          <span>{new Date(article.published_at).toLocaleDateString('vi-VN')}</span>
                        </div>
                      </div>
                      <Badge className={getSentimentColor(article.sentiment)}>
                        {article.sentiment === 'positive' ? 'Tích cực' : 
                         article.sentiment === 'negative' ? 'Tiêu cực' : 'Trung tính'}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {article.content_preview}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {article.topics.slice(0, 2).map((topic, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            #{topic}
                          </Badge>
                        ))}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {(article.reach_estimate / 1000).toFixed(0)}K reach
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Sentiment Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Phân tích Cảm xúc</CardTitle>
          <CardDescription>Tỷ lệ phản ứng của công chúng</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
};