import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { Brain, CheckCircle, AlertTriangle, TrendingUp, Sparkles, RefreshCw, FileSearch, Zap, Target } from "lucide-react";
import { useState } from "react";

const qualityMetrics = [
  {
    dimension: "Tính chính xác",
    score: 87,
    target: 95,
    issues: 145,
    recommendations: [
      "Chuẩn hóa định dạng ngày tháng",
      "Kiểm tra giá trị null trong trường bắt buộc",
      "Validate email format"
    ]
  },
  {
    dimension: "Tính đầy đủ",
    score: 92,
    target: 98,
    issues: 78,
    recommendations: [
      "Bổ sung dữ liệu thiếu từ nguồn khác",
      "Thiết lập quy trình validation",
      "Tự động điền giá trị mặc định"
    ]
  },
  {
    dimension: "Tính nhất quán",
    score: 94,
    target: 96,
    issues: 23,
    recommendations: [
      "Chuẩn hóa đơn vị đo lường",
      "Thống nhất format dữ liệu",
      "Đồng bộ schema giữa các hệ thống"
    ]
  },
  {
    dimension: "Tính kịp thời",
    score: 89,
    target: 95,
    issues: 67,
    recommendations: [
      "Tăng tần suất cập nhật",
      "Thiết lập pipeline realtime",
      "Optimize ETL process"
    ]
  }
];

const anomalyData = [
  { time: "00:00", normal: 1200, anomalies: 12 },
  { time: "04:00", normal: 980, anomalies: 8 },
  { time: "08:00", normal: 2340, anomalies: 45 },
  { time: "12:00", normal: 3200, anomalies: 23 },
  { time: "16:00", normal: 2890, anomalies: 67 },
  { time: "20:00", normal: 1670, anomalies: 15 }
];

const detectedAnomalies = [
  {
    id: 1,
    type: "Giá trị bất thường",
    field: "revenue",
    value: "0 VNĐ",
    expected: "10M - 50M VNĐ",
    confidence: 95,
    action: "Cần xác minh"
  },
  {
    id: 2,
    type: "Dữ liệu trùng lặp",
    field: "customer_id",
    value: "CUS_001",
    expected: "Unique",
    confidence: 100,
    action: "Tự động xử lý"
  },
  {
    id: 3,
    type: "Outlier",
    field: "age",
    value: "150",
    expected: "18-100",
    confidence: 98,
    action: "Cần kiểm tra"
  }
];

const insightData = [
  { category: "Khách hàng VIP", value: 28, color: "#8884d8" },
  { category: "Khách hàng thường", value: 52, color: "#82ca9d" },
  { category: "Khách hàng mới", value: 20, color: "#ffc658" }
];

const dataCategories = [
  { category: "Dữ liệu cá nhân", count: 2450, sensitive: true, aiProcessed: 2380 },
  { category: "Dữ liệu giao dịch", count: 8900, sensitive: false, aiProcessed: 8900 },
  { category: "Dữ liệu hành vi", count: 15600, sensitive: false, aiProcessed: 15200 },
  { category: "Dữ liệu địa lý", count: 3200, sensitive: false, aiProcessed: 3200 }
];

export function AIDataAnalytics() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(0);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 3000);
  };

  const getScoreColor = (score: number, target: number) => {
    const percentage = (score / target) * 100;
    if (percentage >= 95) return "text-green-600 bg-green-100";
    if (percentage >= 80) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="space-y-6">
      {/* AI Analysis Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            AI Phân tích Dữ liệu Thông minh
          </h2>
          <p className="text-muted-foreground">Đánh giá chất lượng, phát hiện bất thường và đưa ra insights tự động</p>
        </div>
        <Button onClick={handleRunAnalysis} disabled={isAnalyzing}>
          <Sparkles className={`w-4 h-4 mr-2 ${isAnalyzing ? 'animate-spin' : ''}`} />
          {isAnalyzing ? 'Đang phân tích...' : 'Chạy AI Analysis'}
        </Button>
      </div>

      <Tabs defaultValue="quality">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="quality">Chất lượng AI</TabsTrigger>
          <TabsTrigger value="anomaly">Phát hiện bất thường</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="classification">Phân loại dữ liệu</TabsTrigger>
        </TabsList>

        {/* AI Data Quality Assessment */}
        <TabsContent value="quality" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                Đánh giá chất lượng dữ liệu AI
              </CardTitle>
              <CardDescription>Phân tích tự động và đưa ra khuyến nghị cải thiện</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {qualityMetrics.map((metric, index) => (
                  <Card 
                    key={index} 
                    className={`cursor-pointer transition-all ${selectedMetric === index ? 'ring-2 ring-primary' : ''}`}
                    onClick={() => setSelectedMetric(index)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-sm">{metric.dimension}</h4>
                        <Badge className={getScoreColor(metric.score, metric.target)}>
                          {metric.score}%
                        </Badge>
                      </div>
                      <Progress value={(metric.score / metric.target) * 100} className="mb-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Mục tiêu: {metric.target}%</span>
                        <span>{metric.issues} vấn đề</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Detailed Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Khuyến nghị cải thiện: {qualityMetrics[selectedMetric].dimension}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {qualityMetrics[selectedMetric].recommendations.map((rec, index) => (
                      <Alert key={index}>
                        <Sparkles className="w-4 h-4" />
                        <AlertDescription className="ml-2">
                          <strong>AI Khuyến nghị {index + 1}:</strong> {rec}
                        </AlertDescription>
                      </Alert>
                    ))}
                  </div>
                  <Button className="mt-4">
                    <Target className="w-4 h-4 mr-2" />
                    Áp dụng tự động
                  </Button>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Anomaly Detection */}
        <TabsContent value="anomaly" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                  Phát hiện bất thường AI
                </CardTitle>
                <CardDescription>Theo dõi và cảnh báo dữ liệu bất thường realtime</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={anomalyData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="normal" stroke="#82ca9d" strokeWidth={2} name="Dữ liệu bình thường" />
                    <Line type="monotone" dataKey="anomalies" stroke="#ff7c7c" strokeWidth={2} name="Bất thường" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bất thường được phát hiện</CardTitle>
                <CardDescription>Danh sách các vấn đề AI đã tìm thấy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {detectedAnomalies.map((anomaly) => (
                    <div key={anomaly.id} className="border rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-sm">{anomaly.type}</span>
                        <Badge variant="outline">
                          {anomaly.confidence}% tin cậy
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p><strong>Trường:</strong> {anomaly.field}</p>
                        <p><strong>Giá trị:</strong> {anomaly.value}</p>
                        <p><strong>Kỳ vọng:</strong> {anomaly.expected}</p>
                      </div>
                      <Button size="sm" variant="outline" className="mt-2">
                        {anomaly.action}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Insights */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  AI Insights Dashboard
                </CardTitle>
                <CardDescription>Phân tích thông minh từ dữ liệu của bạn</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={insightData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ category, value }) => `${category}: ${value}%`}
                    >
                      {insightData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Thông tin chi tiết AI</CardTitle>
                <CardDescription>Những phát hiện quan trọng từ dữ liệu</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <Brain className="w-4 h-4" />
                    <AlertDescription>
                      <strong>Insight #1:</strong> Khách hàng VIP có xu hướng mua sắm vào cuối tuần với giá trị đơn hàng cao hơn 35% so với ngày thường.
                    </AlertDescription>
                  </Alert>
                  
                  <Alert>
                    <TrendingUp className="w-4 h-4" />
                    <AlertDescription>
                      <strong>Insight #2:</strong> Phát hiện mô hình mua sắm theo mùa với peak vào tháng 11-12, khuyến nghị tăng inventory 40%.
                    </AlertDescription>
                  </Alert>
                  
                  <Alert>
                    <Sparkles className="w-4 h-4" />
                    <AlertDescription>
                      <strong>Insight #3:</strong> Segment khách hàng 25-35 tuổi có tỷ lệ chuyển đổi cao nhất (23.5%) với sản phẩm công nghệ.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Data Classification */}
        <TabsContent value="classification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSearch className="w-5 h-5 text-primary" />
                Phân loại dữ liệu AI
              </CardTitle>
              <CardDescription>Tự động phân loại và gắn thẻ dữ liệu theo độ nhạy cảm</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dataCategories.map((category, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium">{category.category}</h4>
                        {category.sensitive && (
                          <Badge variant="destructive" className="text-xs">Nhạy cảm</Badge>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {category.count.toLocaleString()} records
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-green-600 font-medium">
                          {Math.round((category.aiProcessed / category.count) * 100)}% AI Processed
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Tổng records:</span>
                        <p className="font-medium">{category.count.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">AI đã xử lý:</span>
                        <p className="font-medium">{category.aiProcessed.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Độ chính xác:</span>
                        <p className="font-medium">98.{index + 2}%</p>
                      </div>
                    </div>
                    
                    <Progress 
                      value={(category.aiProcessed / category.count) * 100} 
                      className="mt-3"
                    />
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  AI Classification Rules
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Tự động phát hiện PII (Personally Identifiable Information)</li>
                  <li>• Phân loại dữ liệu theo GDPR và luật bảo vệ dữ liệu Việt Nam</li>
                  <li>• Gắn thẻ metadata và tracking lineage</li>
                  <li>• Đề xuất chính sách bảo mật phù hợp</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}