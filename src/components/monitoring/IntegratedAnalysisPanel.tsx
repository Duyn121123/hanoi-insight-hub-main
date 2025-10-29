import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  Brain, 
  Lightbulb, 
  TrendingUp, 
  AlertTriangle,
  BarChart3,
  Zap,
  Target,
  Users
} from 'lucide-react';

interface AIInsight {
  id: string;
  type: 'correlation' | 'trend' | 'alert' | 'recommendation' | 'opportunity';
  title: string;
  description: string;
  confidence: number;
  sources: string[];
  priority: 'high' | 'medium' | 'low';
  actionItems?: string[];
}

interface IntegratedAnalysisPanelProps {
  crawledData?: any[];
  socialData?: any;
}

export const IntegratedAnalysisPanel = ({ crawledData = [], socialData }: IntegratedAnalysisPanelProps) => {
  const { toast } = useToast();
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastAnalysis, setLastAnalysis] = useState<string | null>(null);

  useEffect(() => {
    // Generate initial insights when data is available
    if (crawledData.length > 0 || (socialData?.socialPosts?.length > 0)) {
      generateInitialInsights();
    }
  }, [crawledData, socialData]);

  const generateInitialInsights = () => {
    // Generate basic insights from available data
    const mockInsights: AIInsight[] = [
      {
        id: '1',
        type: 'correlation',
        title: 'Tương quan dữ liệu chính thức và phản ứng MXH',
        description: `Phát hiện ${getTopicOverlap().length} chủ đề chung giữa thông tin chính thức và thảo luận công chúng`,
        confidence: 85,
        sources: ['Crawl Data', 'Social Media'],
        priority: 'medium',
        actionItems: [
          'Tăng cường truyền thông về các chủ đề được quan tâm',
          'Tạo content tương tác về các chủ đề hot'
        ]
      },
      {
        id: '2',
        type: 'trend',
        title: 'Xu hướng quan tâm tích cực',
        description: `${getSentimentDistribution().positive}% phản ứng tích cực về các chính sách Hà Nội`,
        confidence: 92,
        sources: ['Social Media Analysis'],
        priority: socialData?.socialPosts?.filter(p => p.sentiment === 'positive').length > 
                 socialData?.socialPosts?.filter(p => p.sentiment === 'negative').length ? 'high' : 'medium',
        actionItems: [
          'Tận dụng momentum tích cực để đẩy mạnh truyền thông',
          'Chia sẻ success stories về các chính sách thành công'
        ]
      },
      {
        id: '3',
        type: 'recommendation',
        title: 'Khuyến nghị chiến lược truyền thông',
        description: 'Nên tập trung vào các chủ đề có engagement cao và sentiment tích cực',
        confidence: 78,
        sources: ['Integrated Analysis'],
        priority: 'medium',
        actionItems: [
          'Phát triển content về các chủ đề được yêu thích',
          'Tăng tần suất đăng bài về các chính sách tích cực',
          'Kết hợp với KOL để mở rộng reach'
        ]
      }
    ];

    // Add risk insight if negative sentiment is high
    const negativePercentage = getSentimentDistribution().negative;
    if (negativePercentage > 30) {
      mockInsights.push({
        id: '4',
        type: 'alert',
        title: 'Cảnh báo: Sentiment tiêu cực cao',
        description: `${negativePercentage}% phản ứng tiêu cực cần được xử lý`,
        confidence: 88,
        sources: ['Risk Analysis'],
        priority: 'high',
        actionItems: [
          'Xác định nguyên nhân gây bức xúc',
          'Chuẩn bị thông tin giải thích rõ ràng',
          'Tăng cường đối thoại với công chúng'
        ]
      });
    }

    setInsights(mockInsights);
  };

  const runAdvancedAnalysis = async () => {
    setIsAnalyzing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-integrated-data', {
        body: {
          crawledData: crawledData.slice(0, 10),
          socialData: socialData,
          analysisType: 'comprehensive'
        }
      });

      if (error) throw error;

      if (data?.insights) {
        setInsights(data.insights);
        setLastAnalysis(new Date().toISOString());
        toast({
          title: "Phân tích hoàn thành",
          description: `Đã tạo ${data.insights.length} insights từ AI`,
        });
      }
    } catch (error) {
      console.error('Error running AI analysis:', error);
      toast({
        title: "Lỗi phân tích",
        description: "Không thể thực hiện phân tích AI. Sử dụng phân tích cơ bản.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getTopicOverlap = () => {
    if (!crawledData || !socialData?.socialPosts) return [];
    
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

  const getSentimentDistribution = () => {
    if (!socialData?.socialPosts && !socialData?.newsArticles) {
      return { positive: 0, negative: 0, neutral: 0 };
    }
    
    const allContent = [
      ...(socialData?.socialPosts || []),
      ...(socialData?.newsArticles || [])
    ];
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
      case 'opportunity': return '🎯';
      default: return '📊';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'correlation': return 'Tương quan';
      case 'trend': return 'Xu hướng';
      case 'alert': return 'Cảnh báo';
      case 'recommendation': return 'Khuyến nghị';
      case 'opportunity': return 'Cơ hội';
      default: return 'Phân tích';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Phân tích AI Tích hợp</h3>
          <p className="text-muted-foreground">
            Kết hợp dữ liệu crawl và mạng xã hội để tạo insights chiến lược
          </p>
        </div>
        <Button
          onClick={runAdvancedAnalysis}
          disabled={isAnalyzing}
          className="bg-primary text-primary-foreground"
        >
          {isAnalyzing ? <Brain className="mr-2 h-4 w-4 animate-spin" /> : <Brain className="mr-2 h-4 w-4" />}
          {isAnalyzing ? 'Đang phân tích...' : 'Phân tích AI nâng cao'}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Insights</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.length}</div>
            <p className="text-xs text-muted-foreground">
              Khuyến nghị từ AI
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ưu tiên cao</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {insights.filter(i => i.priority === 'high').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Cần xử lý ngay
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chủ đề chung</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTopicOverlap().length}</div>
            <p className="text-xs text-muted-foreground">
              Topics liên kết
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

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="mr-2 h-5 w-5" />
            AI Insights & Khuyến nghị
          </CardTitle>
          <CardDescription>
            Phân tích tự động kết hợp dữ liệu từ nhiều nguồn
            {lastAnalysis && (
              <span className="block mt-1 text-xs">
                Phân tích cuối: {new Date(lastAnalysis).toLocaleString('vi-VN')}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px]">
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
                          {getTypeLabel(insight.type)}
                        </Badge>
                        <Badge variant="outline" className="ml-2">
                          Độ tin cậy: {insight.confidence}%
                        </Badge>
                      </div>
                      <h4 className="font-semibold text-lg">{insight.title}</h4>
                      <AlertDescription className="mt-2 mb-3">
                        {insight.description}
                      </AlertDescription>
                      
                      {insight.actionItems && insight.actionItems.length > 0 && (
                        <div className="mt-3 mb-3">
                          <p className="text-sm font-medium mb-2">🎯 Hành động được khuyến nghị:</p>
                          <ul className="text-sm space-y-1">
                            {insight.actionItems.map((item, index) => (
                              <li key={index} className="flex items-start">
                                <span className="mr-2 text-primary">•</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-1">
                        {insight.sources.map((source, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            📊 {source}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Alert>
              ))}
              
              {insights.length === 0 && (
                <div className="text-center py-8">
                  <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Chưa có insights AI. Chạy phân tích để tạo khuyến nghị.
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      {getTopicOverlap().length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Chủ đề Được quan tâm</CardTitle>
            <CardDescription>Topics xuất hiện cả trong dữ liệu chính thức và thảo luận công chúng</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {getTopicOverlap().slice(0, 10).map((topic, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  🔥 #{topic}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};