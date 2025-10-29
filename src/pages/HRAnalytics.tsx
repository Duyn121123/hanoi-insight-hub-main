import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HRTrendAnalysis } from "@/components/hr/HRTrendAnalysis";
import { JobDemandForecasting } from "@/components/hr/JobDemandForecasting";
import { SkillPredictionPanel } from "@/components/hr/SkillPredictionPanel";
import { CareerChatbot } from "@/components/hr/CareerChatbot";
import { JobMatchingSystem } from "@/components/hr/JobMatchingSystem";
import { HRDashboard } from "@/components/hr/HRDashboard";
import { RecruitmentAutomation } from "@/components/hr/RecruitmentAutomation";
import { TrendingUp, Users, Brain, MessageSquare, Target, BarChart3, Bot } from "lucide-react";

export default function HRAnalytics() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { title: "Người tìm việc đang hoạt động", value: "45.231", change: "+12%", icon: Users },
    { title: "Vị trí tuyển dụng mở", value: "8.947", change: "+8%", icon: Target },
    { title: "Tỷ lệ thiếu hụt kỹ năng", value: "23%", change: "-5%", icon: Brain },
    { title: "Tỷ lệ ghép đôi thành công", value: "78%", change: "+15%", icon: TrendingUp }
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">AI Phân tích Nguồn nhân lực Hà Nội</h1>
          <Badge variant="secondary" className="px-3 py-1">
            <Bot className="w-4 h-4 mr-2" />
            Hỗ trợ AI
          </Badge>
        </div>
        <p className="text-muted-foreground text-lg">
          Phân tích toàn diện về xu hướng lao động, dự báo việc làm và giải pháp tuyển dụng thông minh cho thành phố Hà Nội
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-primary">{stat.change} so với tháng trước</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="trends">Xu hướng</TabsTrigger>
          <TabsTrigger value="forecasting">Dự báo việc làm</TabsTrigger>
          <TabsTrigger value="skills">Dự đoán kỹ năng</TabsTrigger>
          <TabsTrigger value="matching">Ghép đôi việc làm</TabsTrigger>
          <TabsTrigger value="recruitment">Tự động hóa</TabsTrigger>
          <TabsTrigger value="chatbot">Tư vấn nghề nghiệp</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <HRDashboard />
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <HRTrendAnalysis />
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          <JobDemandForecasting />
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <SkillPredictionPanel />
        </TabsContent>

        <TabsContent value="matching" className="space-y-6">
          <JobMatchingSystem />
        </TabsContent>

        <TabsContent value="recruitment" className="space-y-6">
          <RecruitmentAutomation />
        </TabsContent>

        <TabsContent value="chatbot" className="space-y-6">
          <CareerChatbot />
        </TabsContent>
      </Tabs>
    </div>
  );
}