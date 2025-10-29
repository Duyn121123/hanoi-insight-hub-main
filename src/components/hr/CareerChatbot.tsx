import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Send, Bot, User, BookOpen, Briefcase, TrendingUp, Target } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

const quickActions = [
  { icon: Briefcase, label: "Phân tích lộ trình nghề nghiệp", action: "Phân tích lộ trình nghề nghiệp của tôi dựa trên kỹ năng hiện tại" },
  { icon: TrendingUp, label: "Khuyến nghị kỹ năng", action: "Tôi nên phát triển những kỹ năng gì để thăng tiến?" },
  { icon: Target, label: "Tìm việc phù hợp", action: "Tìm những công việc phù hợp với hồ sơ của tôi" },
  { icon: BookOpen, label: "Chương trình đào tạo", action: "Khuyến nghị các chương trình đào tạo cho lĩnh vực của tôi" }
];

const sampleConversations = [
  {
    user: "Những ngành nghề nào có triển vọng tốt nhất tại Hà Nội?",
    bot: "Dựa trên xu hướng thị trường hiện tại, đây là những ngành nghề có triển vọng tốt nhất tại Hà Nội:\n\n🚀 **Kỹ sư AI/Học máy** - Nhu cầu cao, tăng trưởng tuyệt vời\n💻 **Lập trình viên Full Stack** - Đa năng, luôn được cần\n☁️ **Kiến trúc sư đám mây** - Phát triển nhanh với chuyển đổi số\n🔒 **Chuyên gia an ninh mạng** - Nhu cầu thiết yếu ở mọi ngành\n📊 **Chuyên gia khoa học dữ liệu** - Mang lại giá trị cao cho doanh nghiệp\n\nBạn có muốn tôi cung cấp thông tin cụ thể về ngành nghề nào không?"
  },
  {
    user: "Làm thế nào để chuyển từ marketing sang khoa học dữ liệu?",
    bot: "Đây là một câu hỏi tuyệt vời! Chuyển từ marketing sang khoa học dữ liệu là hoàn toàn khả thi. Đây là lộ trình có cấu trúc:\n\n**Tận dụng nền tảng Marketing:**\n• Kinh nghiệm phân tích khách hàng\n• Kiến thức về A/B testing\n• Hiểu biết về các chỉ số kinh doanh\n\n**Kỹ năng cần phát triển:**\n1. **Lập trình:** Python hoặc R (bắt đầu với Python)\n2. **Thống kê:** Thống kê mô tả và suy luận\n3. **Trực quan hóa dữ liệu:** Tableau, Power BI, hoặc matplotlib\n4. **Học máy:** Bắt đầu với scikit-learn\n\n**Thời gian khuyến nghị:** 6-12 tháng học tập tập trung\n\nBạn có muốn khuyến nghị khóa học cụ thể hoặc kế hoạch học chi tiết không?"
  }
];

export function CareerChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Xin chào! Tôi là AI Tư vấn nghề nghiệp của bạn. Tôi có thể giúp bạn lập kế hoạch nghề nghiệp, phát triển kỹ năng, chiến lược tìm việc và phát triển chuyên môn. Hôm nay tôi có thể hỗ trợ bạn điều gì?",
      timestamp: new Date(),
      suggestions: [
        "Phân tích triển vọng nghề nghiệp của tôi",
        "Những kỹ năng nào đang được săn đón?",
        "Giúp tôi tìm việc phù hợp",
        "Lập kế hoạch học tập của tôi"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateAIResponse(content),
        timestamp: new Date(),
        suggestions: generateSuggestions(content)
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('nghề nghiệp') || input.includes('lộ trình')) {
      return "Tôi rất vui được giúp bạn khám phá lộ trình nghề nghiệp! Để đưa ra khuyến nghị cá nhân hóa, bạn có thể cho tôi biết:\n\n• Vai trò hiện tại hoặc lĩnh vực của bạn\n• Sở thích và điểm mạnh của bạn\n• Mục tiêu nghề nghiệp (ngắn hạn và dài hạn)\n• Những ngành công nghiệp bạn quan tâm\n\nThông tin này sẽ giúp tôi đề xuất những cơ hội nghề nghiệp phù hợp nhất cho bạn.";
    }
    
    if (input.includes('kỹ năng') || input.includes('học')) {
      return "Câu hỏi tuyệt vời về phát triển kỹ năng! Đây là những kỹ năng được săn đón nhất năm 2024 tại Hà Nội:\n\n**Kỹ năng Kỹ thuật:**\n• AI/Học máy\n• Điện toán đám mây (AWS, Azure, GCP)\n• Phân tích và Trực quan hóa Dữ liệu\n• An ninh mạng\n• Phát triển Full-Stack\n\n**Kỹ năng Mềm:**\n• Trí tuệ cảm xúc\n• Tư duy phản biện\n• Khả năng thích ứng\n• Giao tiếp đa văn hóa\n\nLĩnh vực nào khiến bạn quan tâm nhất? Tôi có thể cung cấp tài nguyên học tập và lộ trình nghề nghiệp cụ thể.";
    }
    
    if (input.includes('việc làm') || input.includes('tuyển dụng')) {
      return "Tôi có thể giúp bạn tìm cơ hội việc làm phù hợp! Hãy cho tôi biết:\n\n• Ngành nghề hoặc loại vai trò bạn muốn\n• Trình độ kinh nghiệm của bạn\n• Sở thích về địa điểm làm việc\n• Mong đợi về mức lương\n• Ưu tiên về hình thức làm việc (tại văn phòng, từ xa, hybrid)\n\nTôi sẽ ghép đôi bạn với những vị trí phù hợp và cung cấp chiến lược ứng tuyển.";
    }
    
    return "Tôi hiểu bạn đang tìm kiếm hướng dẫn về nghề nghiệp. Bạn có thể cụ thể hơn về điều bạn muốn được hỗ trợ không? Tôi có thể giúp với:\n\n• Phân tích và lập kế hoạch lộ trình nghề nghiệp\n• Khuyến nghị phát triển kỹ năng\n• Chiến lược tìm kiếm việc làm\n• Chuẩn bị phỏng vấn\n• Mẹo đàm phán lương\n• Lời khuyên xây dựng mạng lưới chuyên môn\n\nĐiều gì sẽ hữu ích nhất cho bạn ngay bây giờ?";
  };

  const generateSuggestions = (userInput: string): string[] => {
    return [
      "Cho tôi biết thêm về xu hướng ngành",
      "Cơ hội làm việc từ xa thế nào?",
      "Làm thế nào để cải thiện CV?",
      "Mức lương mong đợi là bao nhiêu?"
    ];
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            Hành động nghề nghiệp nhanh
          </CardTitle>
          <CardDescription>Nhận hỗ trợ ngay lập tức cho các câu hỏi nghề nghiệp phổ biến</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center gap-2"
                  onClick={() => handleSendMessage(action.action)}
                >
                  <Icon className="w-6 h-6 text-primary" />
                  <span className="text-sm text-center">{action.label}</span>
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
                AI Tư vấn nghề nghiệp
              </CardTitle>
              <CardDescription>Nhận lời khuyên nghề nghiệp cá nhân hóa và hướng dẫn</CardDescription>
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
                            <Bot className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div className={`max-w-[70%] ${message.type === 'user' ? 'order-2' : ''}`}>
                        <div
                          className={`p-3 rounded-lg ${
                            message.type === 'user'
                              ? 'bg-primary text-primary-foreground ml-auto'
                              : 'bg-muted'
                          }`}
                        >
                          <p className="whitespace-pre-wrap">{message.content}</p>
                        </div>
                        
                        {message.suggestions && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                className="text-xs"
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
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Hỏi tôi về nghề nghiệp, kỹ năng hoặc cơ hội việc làm..."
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

        {/* Conversation Examples */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mẫu cuộc trò chuyện</CardTitle>
              <CardDescription>Ví dụ về cách tôi có thể hỗ trợ bạn</CardDescription>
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
                  Phân tích lộ trình nghề nghiệp
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Đánh giá khoảng cách kỹ năng
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Thông tin thị trường việc làm
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Khuyến nghị đào tạo
                </Badge>
                <Badge variant="secondary" className="block w-full justify-center">
                  Chuẩn bị phỏng vấn
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}