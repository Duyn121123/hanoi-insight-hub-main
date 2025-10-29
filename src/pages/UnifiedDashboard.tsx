import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CrawlDataPanel } from '@/components/monitoring/CrawlDataPanel';
import { SocialMediaPanel } from '@/components/monitoring/SocialMediaPanel';
import { IntegratedAnalysisPanel } from '@/components/monitoring/IntegratedAnalysisPanel';
import { CrisisManagementPanel } from '@/components/monitoring/CrisisManagementPanel';
import { CommunicationStrategyPanel } from '@/components/monitoring/CommunicationStrategyPanel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Database, 
  MessageSquare, 
  Brain, 
  Activity,
  TrendingUp,
  Users,
  BarChart3,
  AlertTriangle,
  Target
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

interface SocialData {
  socialPosts: any[];
  newsArticles: any[];
}

export const UnifiedDashboard = () => {
  const [crawledData, setCrawledData] = useState<CrawledContent[]>([]);
  const [socialData, setSocialData] = useState<SocialData>({ socialPosts: [], newsArticles: [] });
  const [activeTab, setActiveTab] = useState('overview');

  const handleCrawlDataUpdate = (data: CrawledContent[]) => {
    setCrawledData(data);
  };

  const handleSocialDataUpdate = (data: SocialData) => {
    setSocialData(data);
  };

  const getTotalEngagement = () => {
    return socialData.socialPosts.reduce((total, post) => 
      total + (post.engagement?.likes || 0) + (post.engagement?.shares || 0) + (post.engagement?.comments || 0), 0
    );
  };

  const getTotalReach = () => {
    const socialReach = socialData.socialPosts.reduce((total, post) => total + (post.reach || 0), 0);
    const newsReach = socialData.newsArticles.reduce((total, article) => total + (article.reach_estimate || 0), 0);
    return socialReach + newsReach;
  };

  const getSentimentDistribution = () => {
    const allContent = [...socialData.socialPosts, ...socialData.newsArticles];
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

  const getTopicOverlap = () => {
    const crawlTopics = crawledData.flatMap(item => item.tags || []);
    const socialTopics = socialData.socialPosts.flatMap(item => item.topics || []);
    
    const overlap = crawlTopics.filter(topic => 
      socialTopics.some(sTopic => 
        sTopic.toLowerCase().includes(topic.toLowerCase()) || 
        topic.toLowerCase().includes(sTopic.toLowerCase())
      )
    );
    
    return [...new Set(overlap)];
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard Tổng hợp</h2>
          <p className="text-muted-foreground">
            Quản lý crawl data, giám sát mạng xã hội và phân tích AI tích hợp
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-green-100 text-green-600">
            <Activity className="mr-1 h-3 w-3" />
            Hoạt động
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center">
            <BarChart3 className="mr-2 h-4 w-4" />
            Tổng quan
          </TabsTrigger>
          <TabsTrigger value="crawl" className="flex items-center">
            <Database className="mr-2 h-4 w-4" />
            Thu thập Data
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center">
            <MessageSquare className="mr-2 h-4 w-4" />
            Mạng xã hội
          </TabsTrigger>
          <TabsTrigger value="crisis" className="flex items-center">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Khủng hoảng
          </TabsTrigger>
          <TabsTrigger value="strategy" className="flex items-center">
            <Target className="mr-2 h-4 w-4" />
            Chiến lược
          </TabsTrigger>
          <TabsTrigger value="analysis" className="flex items-center">
            <Brain className="mr-2 h-4 w-4" />
            Phân tích AI
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Overview Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Dữ liệu Thu thập</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{crawledData.length}</div>
                <p className="text-xs text-muted-foreground">
                  Tài liệu từ hanoi.gov.vn
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tương tác MXH</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{getTotalEngagement().toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  Likes, shares, comments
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
                  Tổng người tiếp cận
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sentiment tích cực</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{getSentimentDistribution().positive}%</div>
                <p className="text-xs text-muted-foreground">
                  Phản ứng tích cực
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights Overview */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Hoạt động Thu thập Data</CardTitle>
                <CardDescription>Trạng thái crawl từ website chính thức</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tài liệu mới nhất</span>
                    <Badge variant="outline">
                      {crawledData.length > 0 ? 
                        new Date(crawledData[0]?.crawled_at).toLocaleDateString('vi-VN') : 
                        'Chưa có dữ liệu'
                      }
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Danh mục phổ biến</span>
                    <Badge variant="outline">
                      {crawledData.length > 0 ? 
                        crawledData[0]?.category || 'Tổng quát' : 
                        'N/A'
                      }
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Trạng thái hệ thống</span>
                    <Badge className="bg-green-100 text-green-600">Hoạt động tốt</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phản ứng Mạng xã hội</CardTitle>
                <CardDescription>Tương tác và sentiment từ công chúng</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Nền tảng hoạt động</span>
                    <div className="flex space-x-1">
                      <Badge variant="secondary">Facebook</Badge>
                      <Badge variant="secondary">Twitter</Badge>
                      <Badge variant="secondary">Instagram</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tỷ lệ tích cực</span>
                    <Badge className="bg-green-100 text-green-600">
                      {getSentimentDistribution().positive}%
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Engagement trung bình</span>
                    <Badge variant="outline">
                      {socialData.socialPosts.length > 0 ? 
                        Math.round(getTotalEngagement() / socialData.socialPosts.length) : 0
                      } per post
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Topics Overview */}
          {getTopicOverlap().length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Chủ đề Được quan tâm</CardTitle>
                <CardDescription>
                  Chủ đề xuất hiện cả trong tài liệu chính thức và thảo luận công chúng
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {getTopicOverlap().slice(0, 8).map((topic, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      🔥 #{topic}
                    </Badge>
                  ))}
                  {getTopicOverlap().length > 8 && (
                    <Badge variant="secondary">+{getTopicOverlap().length - 8} khác</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="crawl">
          <CrawlDataPanel onDataUpdate={handleCrawlDataUpdate} />
        </TabsContent>

        <TabsContent value="social">
          <SocialMediaPanel onDataUpdate={handleSocialDataUpdate} />
        </TabsContent>

        <TabsContent value="crisis">
          <CrisisManagementPanel />
        </TabsContent>

        <TabsContent value="strategy">
          <CommunicationStrategyPanel />
        </TabsContent>

        <TabsContent value="analysis">
          <IntegratedAnalysisPanel 
            crawledData={crawledData} 
            socialData={socialData}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};