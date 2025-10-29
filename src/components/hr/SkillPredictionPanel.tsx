import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Clock, Target } from "lucide-react";

const skillGapData = [
  { skill: "AI/Học máy", current: 65, required: 90, gap: 25 },
  { skill: "Điện toán đám mây", current: 75, required: 85, gap: 10 },
  { skill: "Khoa học dữ liệu", current: 60, required: 95, gap: 35 },
  { skill: "An ninh mạng", current: 70, required: 88, gap: 18 },
  { skill: "Marketing số", current: 80, required: 85, gap: 5 },
  { skill: "Thiết kế UX/UI", current: 72, required: 82, gap: 10 }
];

const futureSkills = [
  {
    category: "Kỹ năng Kỹ thuật",
    skills: [
      { name: "Điện toán lượng tử", urgency: "Cao", timeframe: "2-3 năm", demand: 85 },
      { name: "Phát triển Blockchain", urgency: "Trung bình", timeframe: "1-2 năm", demand: 78 },
      { name: "Phát triển IoT", urgency: "Cao", timeframe: "1 năm", demand: 92 },
      { name: "Phát triển AR/VR", urgency: "Trung bình", timeframe: "2-3 năm", demand: 74 }
    ]
  },
  {
    category: "Kỹ năng Mềm",
    skills: [
      { name: "Trí tuệ cảm xúc", urgency: "Cao", timeframe: "Ngay lập tức", demand: 95 },
      { name: "Giao tiếp đa văn hóa", urgency: "Trung bình", timeframe: "6 tháng", demand: 82 },
      { name: "Khả năng thích ứng", urgency: "Cao", timeframe: "Ngay lập tức", demand: 88 },
      { name: "Giải quyết vấn đề sáng tạo", urgency: "Cao", timeframe: "6 tháng", demand: 90 }
    ]
  }
];

const skillRadarData = [
  { skill: "Kỹ thuật", current: 70, future: 90 },
  { skill: "Giao tiếp", current: 75, future: 85 },
  { skill: "Lãnh đạo", current: 65, future: 80 },
  { skill: "Sáng tạo", current: 60, future: 85 },
  { skill: "Phân tích", current: 80, future: 95 },
  { skill: "Thích ứng", current: 70, future: 90 }
];

const trainingRecommendations = [
  { 
    skill: "AI/Học máy", 
    priority: "Quan trọng",
    duration: "3-6 tháng",
    cost: "$$",
    roi: "Cao",
    providers: ["Coursera", "EdX", "Udacity"]
  },
  { 
    skill: "Phân tích dữ liệu", 
    priority: "Cao",
    duration: "2-4 tháng",
    cost: "$",
    roi: "Cao",
    providers: ["DataCamp", "Kaggle Learn", "Analytics Vidhya"]
  },
  { 
    skill: "Điện toán đám mây", 
    priority: "Cao",
    duration: "4-6 tháng",
    cost: "$$",
    roi: "Trung bình",
    providers: ["AWS Training", "Google Cloud", "Azure Learn"]
  }
];

export function SkillPredictionPanel() {
  return (
    <div className="space-y-6">
      {/* Skills Gap Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Phân tích khoảng cách kỹ năng hiện tại
          </CardTitle>
          <CardDescription>So sánh giữa kỹ năng lực lượng lao động hiện tại và yêu cầu thị trường</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={skillGapData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="skill" className="text-sm" angle={-45} textAnchor="end" height={80} />
              <YAxis className="text-sm" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--background))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }} 
              />
              <Bar dataKey="current" fill="hsl(var(--primary))" fillOpacity={0.6} name="Trình độ hiện tại" />
              <Bar dataKey="required" fill="hsl(var(--destructive))" fillOpacity={0.8} name="Trình độ yêu cầu" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Radar */}
        <Card>
          <CardHeader>
            <CardTitle>Biểu đồ phát triển kỹ năng</CardTitle>
            <CardDescription>Yêu cầu kỹ năng hiện tại vs tương lai</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillRadarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" className="text-sm" />
                <PolarRadiusAxis domain={[0, 100]} className="text-xs" />
                <Radar
                  name="Hiện tại"
                  dataKey="current"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Nhu cầu tương lai"
                  dataKey="future"
                  stroke="hsl(var(--destructive))"
                  fill="hsl(var(--destructive))"
                  fillOpacity={0.3}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skill Gap Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Tóm tắt phân tích khoảng cách</CardTitle>
            <CardDescription>Những kỹ năng quan trọng cần chú ý ngay</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {skillGapData.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{skill.skill}</span>
                    <Badge 
                      variant={skill.gap > 20 ? "destructive" : skill.gap > 10 ? "secondary" : "default"}
                    >
                      Thiếu {skill.gap}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={skill.current} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12">{skill.current}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Target className="w-3 h-3" />
                    Mục tiêu: {skill.required}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Future Skills Prediction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Dự đoán kỹ năng tương lai
          </CardTitle>
          <CardDescription>Những kỹ năng mới sẽ có nhu cầu cao trong tương lai</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="technical">
            <TabsList>
              <TabsTrigger value="technical">Kỹ năng Kỹ thuật</TabsTrigger>
              <TabsTrigger value="soft">Kỹ năng Mềm</TabsTrigger>
            </TabsList>
            
            {futureSkills.map((category, categoryIndex) => (
              <TabsContent 
                key={categoryIndex} 
                value={category.category.toLowerCase().includes('kỹ thuật') ? 'technical' : 'soft'}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.skills.map((skill, index) => (
                    <Card key={index} className="border border-primary/20">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-medium">{skill.name}</h4>
                          <Badge 
                            variant={skill.urgency === "Cao" ? "destructive" : "secondary"}
                          >
                            Độ ưu tiên {skill.urgency}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Thời gian:</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {skill.timeframe}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Nhu cầu:</span>
                            <span className="font-medium">{skill.demand}%</span>
                          </div>
                          <Progress value={skill.demand} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Training Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            Khuyến nghị đào tạo AI
          </CardTitle>
          <CardDescription>Lộ trình đào tạo cá nhân hóa dựa trên phân tích khoảng cách kỹ năng</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trainingRecommendations.map((training, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                    <div className="md:col-span-2">
                      <h4 className="font-medium">{training.skill}</h4>
                      <Badge 
                        variant={training.priority === "Quan trọng" ? "destructive" : "secondary"}
                        className="mt-1"
                      >
                        {training.priority}
                      </Badge>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Thời lượng</p>
                      <p className="font-medium">{training.duration}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Chi phí</p>
                      <p className="font-medium">{training.cost}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">ROI</p>
                      <Badge variant="outline">{training.roi}</Badge>
                    </div>
                    <div className="text-center">
                      <Button size="sm" className="w-full">
                        Xem khóa học
                      </Button>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm text-muted-foreground">
                      Nhà cung cấp khuyến nghị: {training.providers.join(", ")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}