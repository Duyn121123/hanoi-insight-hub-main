import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  Globe, 
  MessageSquare, 
  BarChart3, 
  TrendingUp, 
  Users, 
  Eye, 
  Calendar,
  Lightbulb,
  AlertTriangle,
  Brain,
  Zap,
  Database,
  Activity
} from 'lucide-react';

interface CrawledContent {
  id: string;
  url: string;
  title: string;
  content: string;
  summary: string;
  crawled_at: string;
  category: string;
  tags: string[];
  status: string;
}

interface SocialPost {
  id: string;
  platform: string;
  author: string;
  content: string;
  timestamp: string;
  engagement: {
    likes: number;
    shares: number;
    comments: number;
  };
  sentiment: 'positive' | 'negative' | 'neutral';
  topics: string[];
}

interface AIInsight {
  id: string;
  type: 'correlation' | 'trend' | 'alert' | 'recommendation';
  title: string;
  description: string;
  confidence: number;
  sources: string[];
  priority: 'high' | 'medium' | 'low';
}

export const IntegratedMonitoring = () => {
  const { toast } = useToast();
  const [crawledData, setCrawledData] = useState<CrawledContent[]>([]);
  const [socialData, setSocialData] = useState<SocialPost[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load crawled content from database
      const { data: crawledContent, error: crawlError } = await supabase
        .from('crawled_content')
        .select('*')
        .order('crawled_at', { ascending: false })
        .limit(20);

      if (crawlError) throw crawlError;

      setCrawledData(crawledContent || []);
      
      // Load mock social media data (in real implementation, this would come from API)
      loadMockSocialData();
      
      // Generate initial insights
      generateInsights(crawledContent || []);
    } catch (error) {
      console.error('Error loading data:', error);
      toast({
        title: "Lỗi",
        description: "Không thể tải dữ liệu",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadMockSocialData = () => {
    // Mock social media data
    const mockSocial: SocialPost[] = [
      {
        id: '1',
        platform: 'Facebook',
        author: 'Hà Nội Review',
        content: 'Chính quyền Hà Nội vừa ban hành quy định mới về giao thông công cộng. Hy vọng sẽ cải thiện tình hình!',
        timestamp: '2024-01-08 14:30:00',
        engagement: { likes: 1200, shares: 150, comments: 89 },
        sentiment: 'positive',
        topics: ['giao thông', 'chính quyền', 'quy định']
      },
      {
        id: '2',
        platform: 'Twitter',
        author: '@HanoiCitizen',
        content: 'Văn bản pháp luật mới của Hà Nội về môi trường rất tích cực. Cần thực thi nghiêm túc!',
        timestamp: '2024-01-08 13:15:00',
        engagement: { likes: 456, shares: 78, comments: 34 },
        sentiment: 'positive',
        topics: ['môi trường', 'pháp luật', 'thực thi']
      }
    ];
    setSocialData(mockSocial);
  };

  const generateInsights = (crawledContent: CrawledContent[]) => {
    // Generate AI insights based on crawled content and social data
    const mockInsights: AIInsight[] = [
      {
        id: '1',
        type: 'correlation',
        title: 'Phản ứng tích cực về chính sách giao thông',
        description: 'Phát hiện tương quan cao giữa việc ban hành văn bản pháp luật về giao thông và phản ứng tích cực trên mạng xã hội',
        confidence: 85,
        sources: ['hanoi.gov.vn', 'Facebook', 'Twitter'],
        priority: 'medium'
      },
      {
        id: '2',
        type: 'trend',
        title: 'Xu hướng quan tâm về môi trường tăng cao',
        description: 'Các chủ đề về môi trường được đề cập nhiều hơn 40% trong tuần qua',
        confidence: 92,
        sources: ['hanoi.gov.vn', 'Social Media'],
        priority: 'high'
      },
      {
        id: '3',
        type: 'recommendation',
        title: 'Cơ hội truyền thông tích cực',
        description: 'Nên tăng cường truyền thông về các chính sách môi trường và giao thông để tận dụng sentiment tích cực',
        confidence: 78,
        sources: ['Integrated Analysis'],
        priority: 'medium'
      }
    ];
    
    setInsights(mockInsights);
  };

  const runIntegratedAnalysis = async () => {
    setIsAnalyzing(true);
    
    try {
      // Call AI analysis function
      const { data, error } = await supabase.functions.invoke('analyze-integrated-data', {
        body: {
          crawledData: crawledData.slice(0, 10), // Send recent data
          socialData: socialData,
          analysisType: 'comprehensive'
        }
      });

      if (error) throw error;

      toast({
        title: "Phân tích hoàn thành",
        description: "Đã tạo insights tích hợp từ dữ liệu crawl và mạng xã hội",
      });

      // Update insights with AI results
      if (data?.insights) {
        setInsights(data.insights);
      }
    } catch (error) {
      console.error('Error running analysis:', error);
      toast({
        title: "Lỗi phân tích",
        description: "Không thể thực hiện phân tích tích hợp",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getTopicOverlap = () => {
    const crawlTopics = crawledData.flatMap(item => item.tags || []);
    const socialTopics = socialData.flatMap(item => item.topics);
    
    const overlap = crawlTopics.filter(topic => 
      socialTopics.some(sTopic => 
        sTopic.toLowerCase().includes(topic.toLowerCase()) || 
        topic.toLowerCase().includes(sTopic.toLowerCase())
      )
    );
    
    return [...new Set(overlap)];
  };

  const getSentimentDistribution = () => {
    const total = socialData.length;
    if (total === 0) return { positive: 0, negative: 0, neutral: 0 };
    
    const positive = socialData.filter(item => item.sentiment === 'positive').length;
    const negative = socialData.filter(item => item.sentiment === 'negative').length;
    const neutral = total - positive - negative;
    
    return {
      positive: Math.round((positive / total) * 100),
      negative: Math.round((negative / total) * 100),
      neutral: Math.round((neutral / total) * 100)
    };
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-green-600 bg-green-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'correlation': return '🔗';
      case 'trend': return '📈';
      case 'alert': return '⚠️';
      case 'recommendation': return '💡';
      default: return '📊';
    }
  };

  if (loading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Activity className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p>Đang tải dữ liệu...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Giám sát Tích hợp</h2>
          <p className="text-muted-foreground">
            Kết hợp dữ liệu crawl chính thức và phân tích mạng xã hội
          </p>
        </div>
        <Button
          onClick={runIntegratedAnalysis}
          disabled={isAnalyzing}
          className="bg-primary text-primary-foreground"
        >
          {isAnalyzing ? <BarChart3 className="mr-2 h-4 w-4 animate-spin" /> : <Brain className="mr-2 h-4 w-4" />}
          {isAnalyzing ? 'Đang phân tích...' : 'Phân tích AI tích hợp'}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dữ liệu Crawl</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{crawledData.length}</div>
            <p className="text-xs text-muted-foreground">
              Tài liệu chính thức
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bài đăng MXH</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{socialData.length}</div>
            <p className="text-xs text-muted-foreground">
              Thảo luận công khai
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chủ đề chung</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTopicOverlap().length}</div>
            <p className="text-xs text-muted-foreground">
              Chủ đề được quan tâm
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Insights AI</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.length}</div>
            <p className="text-xs text-muted-foreground">
              Khuyến nghị từ AI
            </p>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="mr-2 h-5 w-5" />
            Insights AI Tích hợp
          </CardTitle>
          <CardDescription>
            Phân tích kết hợp dữ liệu chính thức và phản ứng công chúng
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight) => (
              <Alert key={insight.id} className={`border-l-4 ${
                insight.priority === 'high' ? 'border-l-red-500' :
                insight.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-lg mr-2">{getTypeIcon(insight.type)}</span>
                      <Badge className={getPriorityColor(insight.priority)}>
                        {insight.priority === 'high' ? 'Cao' : 
                         insight.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                      </Badge>
                      <Badge variant="outline" className="ml-2">
                        Độ tin cậy: {insight.confidence}%
                      </Badge>
                    </div>
                    <h4 className="font-semibold text-lg">{insight.title}</h4>
                    <AlertDescription className="mt-2 mb-3">
                      {insight.description}
                    </AlertDescription>
                    <div className="flex flex-wrap gap-1">
                      {insight.sources.map((source, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {source}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="crawl">Dữ liệu Crawl</TabsTrigger>
          <TabsTrigger value="social">Mạng xã hội</TabsTrigger>
          <TabsTrigger value="correlation">Tương quan</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Phân bố Sentiment MXH</CardTitle>
                <CardDescription>Tâm trạng công chúng về chính sách Hà Nội</CardDescription>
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
                <CardTitle>Chủ đề Hot</CardTitle>
                <CardDescription>Chủ đề được quan tâm trên cả hai kênh</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getTopicOverlap().slice(0, 5).map((topic, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <Badge variant="outline">#{topic}</Badge>
                      <span className="text-sm text-muted-foreground">Đồng bộ cao</span>
                    </div>
                  ))}
                  {getTopicOverlap().length === 0 && (
                    <p className="text-sm text-muted-foreground">Chưa có chủ đề chung</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="crawl" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dữ liệu Crawl từ hanoi.gov.vn</CardTitle>
              <CardDescription>Thông tin chính thức từ website Hà Nội</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {crawledData.map((item) => (
                    <Card key={item.id} className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{item.title || 'Không có tiêu đề'}</h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                            <span>{new Date(item.crawled_at).toLocaleString('vi-VN')}</span>
                            <Badge variant="outline">{item.category || 'Tổng quát'}</Badge>
                          </div>
                        </div>
                        <Badge className={item.status === 'active' ? 'bg-green-100 text-green-600' : ''}>
                          {item.status}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-3 text-sm">
                        {item.summary || item.content?.substring(0, 200) + '...'}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {item.tags?.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  ))}
                  {crawledData.length === 0 && (
                    <div className="text-center py-8">
                      <Database className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">Chưa có dữ liệu crawl</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Phản ứng Mạng xã hội</CardTitle>
              <CardDescription>Ý kiến công chúng về chính sách Hà Nội</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {socialData.map((post) => (
                    <Card key={post.id} className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div>
                            <p className="font-semibold">{post.author}</p>
                            <p className="text-sm text-muted-foreground">{post.platform} • {post.timestamp}</p>
                          </div>
                        </div>
                        <Badge className={
                          post.sentiment === 'positive' ? 'text-green-600 bg-green-100' :
                          post.sentiment === 'negative' ? 'text-red-600 bg-red-100' :
                          'text-yellow-600 bg-yellow-100'
                        }>
                          {post.sentiment === 'positive' ? 'Tích cực' : 
                           post.sentiment === 'negative' ? 'Tiêu cực' : 'Trung tính'}
                        </Badge>
                      </div>
                      
                      <p className="mb-3">{post.content}</p>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                        <div className="flex items-center space-x-4">
                          <span>👍 {post.engagement.likes}</span>
                          <span>🔄 {post.engagement.shares}</span>
                          <span>💬 {post.engagement.comments}</span>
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
                  {socialData.length === 0 && (
                    <div className="text-center py-8">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">Chưa có dữ liệu mạng xã hội</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="correlation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Phân tích Tương quan</CardTitle>
              <CardDescription>Mối liên hệ giữa chính sách chính thức và phản ứng công chúng</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Chính sách được phản ứng tích cực</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-sm font-medium">Giao thông công cộng</p>
                        <p className="text-xs text-muted-foreground">85% phản ứng tích cực</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-sm font-medium">Chính sách môi trường</p>
                        <p className="text-xs text-muted-foreground">78% phản ứng tích cực</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Vấn đề cần quan tâm</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm font-medium">Thực thi pháp luật</p>
                        <p className="text-xs text-muted-foreground">Cần minh bạch hơn</p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm font-medium">Tốc độ triển khai</p>
                        <p className="text-xs text-muted-foreground">Mong muốn nhanh hơn</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};