import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, Send, Bot, User, Database, Search, BarChart3, FileText, Brain, Zap } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  queryType?: string;
  suggestions?: string[];
}

const quickQueries = [
  { icon: Database, label: "Tổng quan dữ liệu", query: "Cho tôi biết tổng quan về dữ liệu hiện tại trong hệ thống" },
  { icon: BarChart3, label: "Phân tích xu hướng", query: "Phân tích xu hướng dữ liệu trong 30 ngày qua" },
  { icon: Search, label: "Tìm bất thường", query: "Tìm các bất thường trong dữ liệu gần đây" },
  { icon: FileText, label: "Báo cáo chất lượng", query: "Tạo báo cáo chất lượng dữ liệu chi tiết" }
];

const sampleConversations = [
  {
    user: "Dữ liệu khách hàng có bao nhiều bản ghi trùng lặp?",
    bot: "Tôi đã phân tích dữ liệu khách hàng và phát hiện:\n\n📊 **Thống kê trùng lặp:**\n• Tổng số bản ghi: 45,230\n• Bản ghi trùng lặp: 1,247 (2.8%)\n• Trùng lặp theo email: 892 bản ghi\n• Trùng lặp theo SĐT: 355 bản ghi\n\n🔧 **Khuyến nghị:**\n• Thiết lập unique constraint cho email\n• Implement data validation rules\n• Chạy deduplication job hàng tuần\n\nBạn có muốn tôi tạo script làm sạch dữ liệu không?"
  },
  {
    user: "Những trường dữ liệu nào có tỷ lệ null cao nhất?",
    bot: "Dựa trên phân tích AI, đây là các trường có tỷ lệ null cao:\n\n⚠️ **Top các trường thiếu dữ liệu:**\n1. **avatar_url**: 67% null (30,450/45,230)\n2. **phone_backup**: 45% null (20,354/45,230)\n3. **company_name**: 23% null (10,403/45,230)\n4. **birth_date**: 18% null (8,141/45,230)\n\n💡 **Tác động chất lượng:**\n• Ảnh hưởng đến phân tích demographic\n• Hạn chế personalization\n• Giảm hiệu quả marketing campaigns\n\nTôi có thể đề xuất strategy để thu thập dữ liệu thiếu này!"
  }
];

const dataMetrics = [
  { label: "Tổng số bảng", value: "127", status: "active" },
  { label: "Records tổng", value: "2.3M", status: "processing" },
  { label: "Chất lượng trung bình", value: "94.2%", status: "good" },
  { label: "API calls hôm nay", value: "15.7K", status: "active" }
];

export function DataQueryChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Xin chào! Tôi là AI Data Assistant. Tôi có thể giúp bạn truy vấn, phân tích và hiểu dữ liệu của bạn. Bạn muốn biết điều gì về dữ liệu hôm nay?",
      timestamp: new Date(),
      suggestions: [
        "Kiểm tra chất lượng dữ liệu",
        "Phân tích xu hướng dữ liệu",
        "Tìm dữ liệu trùng lặp",
        "Tạo báo cáo tổng quan"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [queryType, setQueryType] = useState("general");

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date(),
      queryType
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateAIResponse(content, queryType),
        timestamp: new Date(),
        suggestions: generateSuggestions(content)
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1500);
  };

  const generateAIResponse = (userInput: string, type: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('chất lượng') || input.includes('quality')) {
      return "📊 **Báo cáo chất lượng dữ liệu:**\n\n🟢 **Tình trạng tổng thể:** Tốt (94.2%)\n\n**Chi tiết theo chiều:**\n• Tính chính xác: 96.8% ✅\n• Tính đầy đủ: 91.5% ⚠️\n• Tính nhất quán: 95.1% ✅\n• Tính kịp thời: 93.8% ✅\n\n**Vấn đề cần chú ý:**\n• 3,240 records thiếu thông tin liên lạc\n• 1,580 records có format ngày không chuẩn\n• 892 records email không hợp lệ\n\n**Khuyến nghị AI:**\n1. Implement validation rules\n2. Setup data cleansing pipeline\n3. Create data quality monitoring alerts";
    }
    
    if (input.includes('xu hướng') || input.includes('trend')) {
      return "📈 **Phân tích xu hướng dữ liệu 30 ngày:**\n\n**Volume Trends:**\n• Tăng trưởng: +15.2% so với tháng trước\n• Peak hours: 9-11h sáng, 14-16h chiều\n• Dữ liệu mới: ~2,340 records/ngày\n\n**Pattern phát hiện:**\n• Spike vào thứ 2-3 hàng tuần\n• Giảm 40% vào cuối tuần\n• Tăng đột biến vào ngày 15, 30 (lương)\n\n**Seasonal insights:**\n• Q4: Tăng 25% dữ liệu giao dịch\n• Tết: Giảm 60% activity\n• Back-to-school: Tăng 30% user registration\n\n**Dự báo AI:** Tháng tới dự kiến tăng 8-12% volume dữ liệu.";
    }
    
    if (input.includes('trùng lặp') || input.includes('duplicate')) {
      return "🔍 **Phân tích dữ liệu trùng lặp:**\n\n**Thống kê tổng quan:**\n• Tổng records kiểm tra: 2,345,678\n• Records trùng lặp: 23,456 (1.0%)\n• Mức độ: Trong giới hạn cho phép\n\n**Phân tích chi tiết:**\n• Email trùng: 8,920 cases\n• Phone trùng: 5,670 cases\n• Full name trùng: 8,866 cases\n\n**Nguồn gốc trùng lặp:**\n• Import data: 45%\n• User tự tạo: 30%\n• System sync: 25%\n\n**Action plan AI:**\n1. Enable unique constraints\n2. Setup deduplication job\n3. Implement fuzzy matching\n4. Create merge workflow";
    }
    
    if (input.includes('báo cáo') || input.includes('report')) {
      return "📋 **Báo cáo tổng quan hệ thống dữ liệu:**\n\n**Infrastructure:**\n• Database size: 847 GB\n• Tables: 127 active\n• Indexes: 445 optimized\n• Connections: 89/200 active\n\n**Performance:**\n• Query response: 12ms avg\n• Uptime: 99.97%\n• Backup status: ✅ Daily\n• Replication lag: <1s\n\n**Data flow:**\n• Ingestion rate: 15.7K records/hour\n• Processing lag: 3.2 minutes\n• ETL jobs: 23/25 successful\n• API usage: 95K calls today\n\n**Alerts:**\n• 2 minor warnings (disk space)\n• 0 critical issues\n• Next maintenance: Chủ nhật 2AM";
    }
    
    return "Tôi hiểu bạn đang muốn tìm hiểu về dữ liệu. Tôi có thể giúp bạn với:\n\n🔍 **Truy vấn & Tìm kiếm:**\n• SQL query assistance\n• Data discovery\n• Field analysis\n\n📊 **Phân tích & Báo cáo:**\n• Performance metrics\n• Quality assessment\n• Trend analysis\n\n🛠️ **Tối ưu & Bảo trì:**\n• Query optimization\n• Data cleansing\n• Schema recommendations\n\nBạn có thể hỏi cụ thể hơn về khía cạnh nào bạn quan tâm!";
  };

  const generateSuggestions = (userInput: string): string[] => {
    return [
      "Tạo SQL query cho yêu cầu này",
      "Phân tích sâu hơn về vấn đề",
      "Đề xuất giải pháp tối ưu",
      "Export báo cáo chi tiết"
    ];
  };

  return (
    <div className="space-y-6">
      {/* Data Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {dataMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                </div>
                <div className={`w-3 h-3 rounded-full ${
                  metric.status === 'active' ? 'bg-green-500' :
                  metric.status === 'processing' ? 'bg-yellow-500 animate-pulse' :
                  metric.status === 'good' ? 'bg-blue-500' : 'bg-gray-500'
                }`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Query Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Truy vấn nhanh
          </CardTitle>
          <CardDescription>Các câu hỏi phổ biến về dữ liệu</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickQueries.map((query, index) => {
              const Icon = query.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center gap-2"
                  onClick={() => handleSendMessage(query.query)}
                >
                  <Icon className="w-6 h-6 text-primary" />
                  <span className="text-sm text-center">{query.label}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                AI Data Assistant
              </CardTitle>
              <CardDescription>
                Hỏi đáp về dữ liệu, phân tích và truy vấn thông minh
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.type === 'bot' && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Brain className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : ''}`}>
                        <div
                          className={`p-3 rounded-lg ${
                            message.type === 'user'
                              ? 'bg-primary text-primary-foreground ml-auto'
                              : 'bg-muted'
                          }`}
                        >
                          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                        </div>
                        
                        {message.suggestions && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                className="text-xs h-7"
                                onClick={() => handleSendMessage(suggestion)}
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {message.type === 'user' && (
                        <Avatar className="w-8 h-8 order-3">
                          <AvatarFallback>
                            <User className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              
              <div className="p-4 border-t">
                <div className="flex gap-2 mb-2">
                  <Select value={queryType} onValueChange={setQueryType}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">Tổng quát</SelectItem>
                      <SelectItem value="sql">SQL Query</SelectItem>
                      <SelectItem value="analysis">Phân tích</SelectItem>
                      <SelectItem value="performance">Performance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Hỏi về dữ liệu, SQL query, hoặc phân tích..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                  />
                  <Button onClick={() => handleSendMessage(inputValue)}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sample Conversations & AI Capabilities */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mẫu câu hỏi</CardTitle>
              <CardDescription>Ví dụ những gì AI có thể trả lời</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sampleConversations.map((conversation, index) => (
                <div key={index} className="border rounded-lg p-3">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <User className="w-4 h-4 mt-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{conversation.user}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Bot className="w-4 h-4 mt-1 text-primary" />
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {conversation.bot.substring(0, 100)}...
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-2"
                    onClick={() => handleSendMessage(conversation.user)}
                  >
                    Thử câu hỏi này
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Khả năng AI</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Badge variant="secondary" className="block w-full justify-center">
                  SQL Query Generation
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Data Quality Analysis
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Performance Optimization
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Anomaly Detection
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Trend Analysis
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Schema Recommendations
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}