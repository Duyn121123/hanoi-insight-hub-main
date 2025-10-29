import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { X, Send, Loader2, Brain, BarChart, MapPin } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface AIAnalysisPanelProps {
  visibleData: any;
  onClose: () => void;
  isFullscreen: boolean;
}

interface AnalysisMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export default function AIAnalysisPanel({ visibleData, onClose, isFullscreen }: AIAnalysisPanelProps) {
  const [messages, setMessages] = useState<AnalysisMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const generateDataSummary = () => {
    if (!visibleData) return 'Không có dữ liệu hiển thị';

    const summary = {
      schools: visibleData.schools?.length || 0,
      hospitals: visibleData.hospitals?.length || 0,
      airQuality: visibleData.airQuality?.length || 0,
      traffic: visibleData.traffic?.length || 0,
      center: visibleData.center,
      zoom: visibleData.zoom
    };

    let context = `Phân tích dữ liệu bản đồ khu vực hiện tại:\n`;
    context += `- Vị trí trung tâm: ${summary.center?.lat.toFixed(4)}, ${summary.center?.lng.toFixed(4)}\n`;
    context += `- Mức zoom: ${summary.zoom?.toFixed(1)}\n`;
    context += `- Số trường học: ${summary.schools}\n`;
    context += `- Số bệnh viện: ${summary.hospitals}\n`;
    context += `- Điểm quan trắc không khí: ${summary.airQuality}\n`;
    context += `- Điểm quan trắc giao thông: ${summary.traffic}\n`;

    if (visibleData.airQuality?.length > 0) {
      const avgAQI = visibleData.airQuality.reduce((sum: number, data: any) => sum + data.aqi, 0) / visibleData.airQuality.length;
      context += `- AQI trung bình: ${avgAQI.toFixed(1)}\n`;
    }

    if (visibleData.traffic?.length > 0) {
      const avgSpeed = visibleData.traffic.reduce((sum: number, data: any) => sum + data.avgSpeed, 0) / visibleData.traffic.length;
      context += `- Tốc độ giao thông trung bình: ${avgSpeed.toFixed(1)} km/h\n`;
    }

    return context;
  };

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: AnalysisMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const dataSummary = generateDataSummary();
      const fullPrompt = `${dataSummary}\n\nCâu hỏi người dùng: ${message}\n\nHãy phân tích và đưa ra insight về dữ liệu bản đồ này.`;

      const { data, error } = await supabase.functions.invoke('analyze-map-data', {
        body: { prompt: fullPrompt }
      });

      if (error) throw error;

      const aiMessage: AnalysisMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: data.analysis || 'Không thể phân tích dữ liệu.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error analyzing data:', error);
      toast({
        title: 'Lỗi phân tích',
        description: 'Không thể kết nối với AI để phân tích dữ liệu.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getQuickInsights = async () => {
    const dataSummary = generateDataSummary();
    const quickPrompt = `${dataSummary}\n\nHãy đưa ra 3-5 insight quan trọng nhất về khu vực này dựa trên dữ liệu hiện có.`;
    
    await sendMessage(quickPrompt);
  };

  return (
    <Card className={`absolute ${isFullscreen ? 'top-16 right-4 w-96 h-[calc(100vh-80px)]' : 'top-16 right-4 w-80 h-80'} bg-white/95 backdrop-blur-sm shadow-xl border-2`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Brain className="w-4 h-4 text-primary" />
            AI Phân tích bản đồ
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Data Summary */}
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <BarChart className="w-3 h-3" />
            <span>Dữ liệu hiện tại:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary" className="text-xs">
              Trường: {visibleData?.schools?.length || 0}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              BV: {visibleData?.hospitals?.length || 0}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              KK: {visibleData?.airQuality?.length || 0}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              GT: {visibleData?.traffic?.length || 0}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-3 space-y-3">
        {/* Quick Actions */}
        <div className="space-y-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={getQuickInsights}
            disabled={isLoading}
            className="w-full text-xs"
          >
            <MapPin className="w-3 h-3 mr-1" />
            Phân tích tổng quan khu vực
          </Button>
        </div>

        {/* Chat Messages */}
        <ScrollArea className={`${isFullscreen ? 'h-[calc(100vh-280px)]' : 'h-32'} border rounded-md p-2`}>
          <div className="space-y-2">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`text-xs ${
                  message.type === 'user' 
                    ? 'text-right bg-primary/10 p-2 rounded-lg' 
                    : 'text-left bg-muted p-2 rounded-lg'
                }`}
              >
                <div className={message.type === 'user' ? 'text-primary font-medium' : 'text-foreground'}>
                  {message.content}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="text-left bg-muted p-2 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span className="text-xs">AI đang phân tích...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="flex gap-2">
          <Textarea
            placeholder="Hỏi AI về dữ liệu bản đồ..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 text-xs resize-none"
            rows={2}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(inputMessage);
              }
            }}
          />
          <Button
            size="sm"
            onClick={() => sendMessage(inputMessage)}
            disabled={isLoading || !inputMessage.trim()}
            className="self-end"
          >
            <Send className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}