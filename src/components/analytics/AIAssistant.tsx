import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Brain, 
  Sparkles,
  MessageSquare,
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  Database,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'text' | 'insight' | 'recommendation' | 'analysis';
}

const mockSuggestions = [
  "Phân tích xu hướng giao thông tuần này",
  "Dự đoán chất lượng không khí ngày mai", 
  "So sánh hiệu suất giáo dục giữa các quận",
  "Tìm anomaly trong dữ liệu y tế",
  "Đề xuất tối ưu hóa tuyến xe buýt"
];

const mockConversation: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Xin chào! Tôi là AI Assistant của Smart Hanoi. Tôi có thể giúp bạn phân tích dữ liệu, đưa ra insights và khuyến nghị thông minh. Bạn muốn tôi hỗ trợ gì hôm nay?',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    type: 'text'
  },
  {
    id: '2', 
    role: 'user',
    content: 'Phân tích tình hình giao thông hiện tại',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    type: 'text'
  },
  {
    id: '3',
    role: 'assistant',
    content: '📊 **Phân tích Giao thông Thời gian Thực**\n\n🚗 **Tình hình hiện tại:**\n- Mức độ tắc nghẽn: Trung bình (65/100)\n- Các điểm nóng: Ngã tư Hàng Bài, Cầu Long Biên\n- Tốc độ trung bình: 25 km/h (giảm 15% so với bình thường)\n\n📈 **Xu hướng:**\n- Lưu lượng tăng 8% so với cùng giờ tuần trước\n- Dự kiến cao điểm từ 17:30-18:30\n\n💡 **Khuyến nghị:**\n1. Điều chỉnh đèn tín hiệu tại 3 ngã tư chính\n2. Tăng cường CSGT tại Hàng Bài\n3. Khuyến nghị người dân sử dụng tuyến phụ',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    type: 'analysis'
  }
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(mockConversation);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(inputValue),
        timestamp: new Date(),
        type: inputValue.toLowerCase().includes('phân tích') ? 'analysis' : 
              inputValue.toLowerCase().includes('dự đoán') ? 'insight' : 'text'
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (query: string) => {
    if (query.toLowerCase().includes('không khí')) {
      return '🌬️ **Phân tích Chất lượng Không khí**\n\n📊 **Hiện tại:** AQI = 68 (Tạm chấp nhận)\n📈 **Xu hướng:** Tăng nhẹ (+8%) do thời tiết\n⚠️ **Cảnh báo:** Có thể đạt 85+ vào 18h\n\n💡 **Đề xuất:**\n- Hạn chế hoạt động ngoài trời\n- Tăng kiểm tra khí thải\n- Theo dõi chặt 3 quận trung tâm';
    }
    
    if (query.toLowerCase().includes('giáo dục')) {
      return '📚 **Báo cáo Giáo dục**\n\n📊 **Kết quả học tập:**\n- Điểm TB toàn thành phố: 7.85 (+0.3)\n- Tỷ lệ học sinh giỏi: 18.5% (+2.1%)\n- Quận dẫn đầu: Cầu Giấy (8.2 điểm)\n\n🎯 **Nhân tố thành công:**\n1. Ứng dụng công nghệ trong giảng dạy\n2. Chương trình đào tạo giáo viên\n3. Cơ sở vật chất được cải thiện';
    }

    return `🤖 Tôi đã phân tích yêu cầu "${query}" của bạn. Dựa trên dữ liệu hiện tại:\n\n📊 **Kết quả phân tích:**\n- Đã xử lý 2.4M điểm dữ liệu\n- Độ tin cậy: 92%\n- Thời gian phân tích: 0.8s\n\n💡 **Insights chính:**\n1. Xu hướng tích cực trong 2 tuần qua\n2. Cần chú ý 3 chỉ số quan trọng\n3. Khuyến nghị 2 hành động cụ thể\n\nBạn có muốn tôi đi sâu vào phân tích nào cụ thể không?`;
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    // Voice recognition logic would go here
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  if (isMinimized) {
    return (
      <Card className="fixed bottom-4 right-4 w-16 h-16 bg-gradient-primary shadow-glow border-primary/30 cursor-pointer z-50">
        <CardContent 
          className="p-0 h-full flex items-center justify-center"
          onClick={() => setIsMinimized(false)}
        >
          <Bot className="w-8 h-8 text-primary-foreground animate-pulse-soft" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-96 h-[600px] bg-card/95 backdrop-blur-sm shadow-large border-primary/20 z-50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span>AI Assistant</span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground font-normal">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
                Trực tuyến
              </div>
            </div>
          </CardTitle>
          
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsMinimized(true)}
            className="h-8 w-8"
          >
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col h-[500px] p-0">
        {/* Messages Area */}
        <ScrollArea className="flex-1 px-4" ref={scrollAreaRef}>
          <div className="space-y-4 pb-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${
                  message.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-l-lg rounded-tr-lg' 
                    : 'bg-muted rounded-r-lg rounded-tl-lg'
                } p-3`}>
                  {message.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-2">
                      <Bot className="w-4 h-4 text-primary" />
                      <Badge variant="outline" className="text-xs">
                        {message.type === 'analysis' ? 'Phân tích' :
                         message.type === 'insight' ? 'Insight' :
                         message.type === 'recommendation' ? 'Khuyến nghị' : 'Trả lời'}
                      </Badge>
                    </div>
                  )}
                  
                  <div className="text-sm whitespace-pre-line">
                    {message.content}
                  </div>
                  
                  <div className="text-xs opacity-70 mt-2">
                    {message.timestamp.toLocaleTimeString('vi-VN')}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-r-lg rounded-tl-lg p-3 max-w-[80%]">
                  <div className="flex items-center gap-2 mb-2">
                    <Bot className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Đang phân tích...</span>
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce animation-delay-100"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce animation-delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Quick Suggestions */}
        <div className="px-4 py-2 border-t border-border/30">
          <div className="text-xs text-muted-foreground mb-2">Gợi ý nhanh:</div>
          <div className="flex flex-wrap gap-1">
            {mockSuggestions.slice(0, 3).map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-xs bg-accent/50 hover:bg-accent px-2 py-1 rounded transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border/30">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Hỏi AI về dữ liệu, insights, khuyến nghị..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            
            <Button
              variant="outline"
              size="icon"
              onClick={toggleVoice}
              className={isListening ? 'bg-destructive text-destructive-foreground' : ''}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
            
            <Button onClick={handleSendMessage} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>AI-powered insights</span>
            </div>
            <div className="flex items-center gap-1">
              <Database className="w-3 h-3" />
              <span>Real-time data</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}