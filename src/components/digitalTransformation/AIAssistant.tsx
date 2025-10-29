import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import logger from '@/utils/logger';
import { getRandomAnalysisResult } from "@/data/mockAIAnalysis";
import { cn } from "@/lib/utils";
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Target,
  Lightbulb,
  Loader2,
  RefreshCw,
  Sparkles
} from "lucide-react";

interface AIAssistantProps {
  indicators: any[];
  scores: any[];
  projects: any[];
  evidence: any[];
}

interface AnalysisResult {
  analysis: string;
  analysisType: string;
  timestamp: string;
}

export default function AIAssistant({ indicators, scores, projects, evidence }: AIAssistantProps) {
  const [loading, setLoading] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const analysisTypes = [
    {
      id: "overview_analysis",
      label: "Phân tích tổng quan",
      icon: Brain,
      description: "Đánh giá tổng thể hiện trạng CĐS",
      color: "bg-blue-500"
    },
    {
      id: "project_recommendations", 
      label: "Đề xuất dự án",
      icon: Lightbulb,
      description: "Gợi ý dự án ưu tiên",
      color: "bg-green-500"
    },
    {
      id: "risk_analysis",
      label: "Phân tích rủi ro", 
      icon: AlertTriangle,
      description: "Nhận diện thách thức và rủi ro",
      color: "bg-red-500"
    },
    {
      id: "performance_insights",
      label: "Insights hiệu suất",
      icon: TrendingUp, 
      description: "Đánh giá hiệu quả thực hiện",
      color: "bg-purple-500"
    }
  ];

  const runAnalysis = async (analysisType: string) => {
    if (!indicators.length && !scores.length && !projects.length) {
      toast({
        title: "Không có dữ liệu",
        description: "Cần có dữ liệu để thực hiện phân tích AI",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      // Thử gọi API thực tế trước
      const { data, error } = await supabase.functions.invoke('digital-transformation-ai', {
        body: {
          indicators,
          scores,
          projects,
          evidence,
          analysisType
        }
      });

      if (error) {
        // Nếu API lỗi, sử dụng dữ liệu mock
        logger.warn('API unavailable, using mock data', { error: error.message });
        const mockAnalysis = getRandomAnalysisResult(analysisType);
        setCurrentAnalysis({
          analysis: mockAnalysis,
          analysisType,
          timestamp: new Date().toISOString()
        });
        
        toast({
          title: "Phân tích hoàn thành (Demo)",
          description: "Đang sử dụng dữ liệu mô phỏng do API chưa sẵn sàng"
        });
      } else {
        setCurrentAnalysis(data);
        toast({
          title: "Phân tích hoàn thành",
          description: "AI đã hoàn thành phân tích dữ liệu"
        });
      }

    } catch (error: any) {
      logger.apiError('AI Analysis', error);
      // Fallback to mock data
      const mockAnalysis = getRandomAnalysisResult(analysisType);
      setCurrentAnalysis({
        analysis: mockAnalysis,
        analysisType,
        timestamp: new Date().toISOString()
      });
      
      toast({
        title: "Phân tích hoàn thành (Demo)",
        description: "Đang sử dụng dữ liệu mô phỏng"
      });
    } finally {
      setLoading(false);
    }
  };

  const formatAnalysis = (text: string) => {
    return text.split('\n').map((line, index) => {
      // Bold headers
      if (line.match(/^\d+\./)) {
        return <div key={index} className="font-semibold text-foreground mt-3 mb-1">{line}</div>;
      }
      // Bold subheaders with **
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <div key={index} className="mt-2">
            {parts.map((part, i) => 
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part
            )}
          </div>
        );
      }
      // Bullet points
      if (line.startsWith('- ')) {
        return <div key={index} className="ml-4 text-muted-foreground">{line}</div>;
      }
      // Regular lines
      if (line.trim()) {
        return <div key={index} className="mb-2">{line}</div>;
      }
      return <div key={index} className="mb-1"></div>;
    });
  };

  return (
    <Card className="w-full">
      <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/50 dark:to-blue-950/50">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-600" />
          AI Assistant - Phân tích và Đề xuất
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Sử dụng AI để phân tích dữ liệu CĐS và đưa ra insights thông minh
        </p>
      </CardHeader>
      
      <CardContent className="p-6">
        {/* Analysis Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {analysisTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Button
                key={type.id}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start gap-2"
                onClick={() => runAnalysis(type.id)}
                disabled={loading}
              >
                <div className="flex items-center gap-2 w-full">
                  <div className={`p-1.5 rounded-md ${type.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium text-sm">{type.label}</span>
                </div>
                <p className="text-xs text-muted-foreground text-left">
                  {type.description}
                </p>
              </Button>
            );
          })}
        </div>

        {/* Data Summary */}
        <div className="bg-muted/50 rounded-lg p-4 mb-6">
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Target className="h-4 w-4" />
            Dữ liệu hiện tại
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Chỉ số PII/DTI</div>
              <div className="font-semibold">{indicators.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Điểm số</div>
              <div className="font-semibold">{scores.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Dự án</div>
              <div className="font-semibold">{projects.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Minh chứng</div>
              <div className="font-semibold">{evidence.length}</div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-2">
              <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
              <p className="text-sm text-muted-foreground">
                AI đang phân tích dữ liệu...
              </p>
            </div>
          </div>
        )}

        {/* Analysis Results */}
        {currentAnalysis && !loading && (
          <div className="space-y-4">
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1">
                  <Brain className="h-3 w-3" />
                  {analysisTypes.find(t => t.id === currentAnalysis.analysisType)?.label}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date(currentAnalysis.timestamp).toLocaleString('vi-VN')}
                </span>
              </div>
              
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => runAnalysis(currentAnalysis.analysisType)}
                className="gap-1"
                disabled={loading}
              >
                <RefreshCw className={cn("h-3 w-3", loading && "animate-spin")} />
                Làm mới
              </Button>
            </div>

            <div className="bg-gradient-to-br from-background to-muted/30 rounded-lg p-6 border">
              <div className="prose prose-sm max-w-none text-sm leading-relaxed">
                {formatAnalysis(currentAnalysis.analysis)}
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!currentAnalysis && !loading && (
          <div className="text-center py-8 text-muted-foreground">
            <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Chọn loại phân tích để bắt đầu</p>
            <p className="text-xs mt-1">AI sẽ phân tích dữ liệu và đưa ra insights chuyên sâu</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}