import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AIAssistant from "@/components/digitalTransformation/AIAssistant";
import { 
  BarChart3, 
  Clock, 
  FileText, 
  Target, 
  TrendingUp, 
  Users, 
  CheckCircle,
  AlertCircle,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Brain
} from "lucide-react";

interface Indicator {
  id: string;
  framework: string;
  pillar: string;
  code: string;
  name: string;
  description?: string;
  unit?: string;
}

interface IndicatorScore {
  id: string;
  indicator_id: string;
  period: string;
  score: number;
  raw_value?: number;
  benchmark_national_median?: number;
}

interface ProjectProposal {
  id: string;
  name: string;
  description?: string;
  category: "quick" | "mid" | "long" | string;
  status: string;
  priority?: number;
  lead_agency?: string;
  budget_estimate?: number;
}

interface EvidenceItem {
  id: string;
  indicator_id?: string | null;
  project_id?: string | null;
  title: string;
  evidence_type?: string;
  status: string;
  due_date?: string;
}

const categoryLabel: Record<string, string> = {
  quick: "Nhanh (6–9 tháng)",
  mid: "Trung hạn (12–24 tháng)",
  long: "Dài hạn (36 tháng+)",
};

export default function DigitalTransformationPlanner() {
  const [indicators, setIndicators] = useState<Indicator[]>([]);
  const [scores, setScores] = useState<IndicatorScore[]>([]);
  const [projects, setProjects] = useState<ProjectProposal[]>([]);
  const [evidence, setEvidence] = useState<EvidenceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    document.title = "CĐS Hà Nội: Hiện trạng & Nhiệm vụ | Smart Hanoi";
    const metaDesc = document.querySelector('meta[name="description"]');
    const desc =
      "Bảng điều khiển CĐS Hà Nội: hiện trạng PII/DTI, nhiệm vụ ưu tiên, KPI, minh chứng và tiến độ.";
    if (metaDesc) metaDesc.setAttribute("content", desc);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = desc;
      document.head.appendChild(m);
    }
  }, []);

  const loadData = async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true);
    else setLoading(true);
    
    const [indRes, scoreRes, projRes, evRes] = await Promise.all([
      supabase.from("indicators").select("id, framework, pillar, code, name, description, unit"),
      supabase.from("indicator_scores").select("id, indicator_id, period, score, raw_value, benchmark_national_median"),
      supabase.from("project_proposals").select("id, name, description, category, status, priority, lead_agency, budget_estimate"),
      supabase.from("evidence_items").select("id, indicator_id, project_id, title, evidence_type, status, due_date"),
    ]);

    setIndicators(indRes.data ?? []);
    setScores(scoreRes.data ?? []);
    setProjects(projRes.data ?? []);
    setEvidence(evRes.data ?? []);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const latestScoreByIndicator = useMemo(() => {
    const map = new Map<string, IndicatorScore>();
    for (const s of scores) {
      const prev = map.get(s.indicator_id);
      if (!prev) map.set(s.indicator_id, s);
      else {
        // Simple: prefer lexicographically larger period as latest (e.g., 2024 > 2023, 2024Q4 > 2024Q3)
        if (s.period > prev.period) map.set(s.indicator_id, s);
      }
    }
    return map;
  }, [scores]);

  const pendingEvidence = useMemo(
    () => evidence.filter((e) => e.status !== "approved" && e.status !== "done"),
    [evidence]
  );

  const quick = projects.filter((p) => p.category === "quick").length;
  const mid = projects.filter((p) => p.category === "mid").length;
  const long = projects.filter((p) => p.category === "long").length;
  
  const avgScore = useMemo(() => {
    const validScores = Array.from(latestScoreByIndicator.values()).filter(s => s.score != null);
    return validScores.length > 0 ? validScores.reduce((sum, s) => sum + s.score, 0) / validScores.length : 0;
  }, [latestScoreByIndicator]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "approved": case "done": case "completed": return "default";
      case "pending": case "draft": return "secondary";
      case "in_progress": case "active": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              CĐS Hà Nội: Hiện trạng & Nhiệm vụ
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Theo khung PII/DTI: theo dõi chỉ số, ưu tiên dự án, KPI và minh chứng phục vụ đánh giá chuyển đổi số.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadData(true)}
              disabled={refreshing}
              className="gap-2"
            >
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
              Làm mới
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Xuất báo cáo
            </Button>
          </div>
        </div>
        
        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Điểm trung bình PII/DTI</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={cn("text-2xl font-bold", getScoreColor(avgScore))}>
                {avgScore.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <Progress value={avgScore} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Tổng dự án</span>
            </div>
            <div className="text-2xl font-bold">{projects.length}</div>
            <div className="text-sm text-muted-foreground">
              {projects.filter(p => p.status === "active").length} đang triển khai
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Minh chứng</span>
            </div>
            <div className="text-2xl font-bold">{evidence.length}</div>
            <div className="text-sm text-muted-foreground">
              {pendingEvidence.length} cần xử lý
            </div>
          </div>
        </div>
      </header>

      <section>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Tổng quan</TabsTrigger>
            <TabsTrigger value="indicators">Chỉ số PII/DTI</TabsTrigger>
            <TabsTrigger value="projects">Nhiệm vụ/Dự án</TabsTrigger>
            <TabsTrigger value="evidence">Minh chứng</TabsTrigger>
            <TabsTrigger value="ai-assistant" className="gap-2">
              <Brain className="h-4 w-4" />
              AI Assistant
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Chỉ số theo dõi</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{indicators.length}</div>
                  <p className="text-xs text-muted-foreground">PII/DTI indicators</p>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Nhiệm vụ nhanh</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{quick}</div>
                  <p className="text-xs text-muted-foreground">6–9 tháng</p>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-yellow-500 hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Nhiệm vụ trung hạn</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">{mid}</div>
                  <p className="text-xs text-muted-foreground">12–24 tháng</p>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Minh chứng cần xử lý</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">{pendingEvidence.length}</div>
                  <p className="text-xs text-muted-foreground">Chờ duyệt/đang xử lý</p>
                </CardContent>
              </Card>
            </div>

            <Separator className="my-6" />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <Card className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Điểm chỉ số mới nhất
                    </CardTitle>
                    <Badge variant="secondary">{indicators.length} chỉ số</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-muted-foreground bg-muted/50">
                          <th className="py-3 px-4 font-medium">Mã</th>
                          <th className="py-3 px-4 font-medium">Tên chỉ số</th>
                          <th className="py-3 px-4 font-medium">Khung</th>
                          <th className="py-3 px-4 font-medium">Kỳ</th>
                          <th className="py-3 px-4 font-medium">Điểm</th>
                          <th className="py-3 px-4 font-medium">So sánh QG</th>
                        </tr>
                      </thead>
                      <tbody>
                        {indicators.slice(0, 6).map((ind) => {
                          const s = latestScoreByIndicator.get(ind.id);
                          const score = s?.score;
                          const benchmark = s?.benchmark_national_median;
                          return (
                            <tr key={ind.id} className="border-t hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-4 font-medium">{ind.code}</td>
                              <td className="py-3 px-4 font-medium">{ind.name}</td>
                              <td className="py-3 px-4">
                                <Badge variant="outline" className="text-xs">{ind.framework}</Badge>
                              </td>
                              <td className="py-3 px-4">{s?.period ?? "—"}</td>
                              <td className="py-3 px-4">
                                {score ? (
                                  <span className={cn("font-bold", getScoreColor(score))}>
                                    {score}
                                  </span>
                                ) : "—"}
                              </td>
                              <td className="py-3 px-4">
                                {score && benchmark ? (
                                  <div className="flex items-center gap-1">
                                    <span className="text-xs">{benchmark}</span>
                                    {score > benchmark ? (
                                      <TrendingUp className="h-3 w-3 text-green-500" />
                                    ) : (
                                      <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
                                    )}
                                  </div>
                                ) : "—"}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-4 py-3 border-t bg-muted/20">
                    <Button variant="ghost" size="sm" className="w-full">
                      Xem tất cả chỉ số →
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-orange-500/5 to-orange-500/10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Hạn minh chứng sắp tới
                    </CardTitle>
                    <Badge variant="secondary">{pendingEvidence.length} cần xử lý</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {pendingEvidence
                      .slice()
                      .sort((a, b) => (a.due_date || '').localeCompare(b.due_date || ''))
                      .slice(0, 6)
                      .map((ev) => (
                        <div key={ev.id} className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition-shadow">
                          <div className="flex-1">
                            <div className="font-medium text-sm">{ev.title}</div>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant={getStatusVariant(ev.status)} className="text-xs">
                                {ev.status}
                              </Badge>
                              {ev.evidence_type && (
                                <span className="text-xs text-muted-foreground">
                                  {ev.evidence_type}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">
                              {ev.due_date ? new Date(ev.due_date).toLocaleDateString('vi-VN') : "—"}
                            </div>
                            {ev.due_date && (
                              <div className="text-xs text-muted-foreground">
                                {Math.ceil((new Date(ev.due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} ngày
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                  {pendingEvidence.length > 6 && (
                    <div className="mt-4 pt-3 border-t">
                      <Button variant="ghost" size="sm" className="w-full">
                        Xem tất cả minh chứng →
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="indicators">
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Danh mục chỉ số PII/DTI
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Filter className="h-4 w-4" />
                      Bộ lọc
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      Xuất Excel
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-muted-foreground bg-muted/50">
                        <th className="py-3 px-4 font-medium">Mã</th>
                        <th className="py-3 px-4 font-medium">Tên chỉ số</th>
                        <th className="py-3 px-4 font-medium">Pillar</th>
                        <th className="py-3 px-4 font-medium">Khung</th>
                        <th className="py-3 px-4 font-medium">Điểm mới nhất</th>
                        <th className="py-3 px-4 font-medium">Xu hướng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {indicators.map((ind) => {
                        const s = latestScoreByIndicator.get(ind.id);
                        const score = s?.score;
                        return (
                          <tr key={ind.id} className="border-t hover:bg-muted/30 transition-colors">
                            <td className="py-3 px-4 font-mono font-medium">{ind.code}</td>
                            <td className="py-3 px-4">
                              <div>
                                <div className="font-medium">{ind.name}</div>
                                {ind.description && (
                                  <div className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                    {ind.description}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant="outline" className="text-xs">
                                {ind.pillar}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant="secondary" className="text-xs">
                                {ind.framework}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              {score ? (
                                <div className="flex items-center gap-2">
                                  <span className={cn("font-bold", getScoreColor(score))}>
                                    {score}
                                  </span>
                                  {ind.unit && (
                                    <span className="text-xs text-muted-foreground">
                                      {ind.unit}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {score ? (
                                <div className="flex items-center gap-1">
                                  {score >= 70 ? (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                  ) : (
                                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                                  )}
                                  <span className="text-xs text-muted-foreground">
                                    {s?.period}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Danh mục nhiệm vụ/Dự án</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-muted-foreground">
                        <th className="py-2 pr-4">Tên</th>
                        <th className="py-2 pr-4">Nhóm</th>
                        <th className="py-2 pr-4">Độ ưu tiên</th>
                        <th className="py-2 pr-4">Cơ quan chủ trì</th>
                        <th className="py-2 pr-4">Ngân sách (ước)</th>
                        <th className="py-2 pr-4">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((p) => (
                        <tr key={p.id} className="border-t">
                          <td className="py-2 pr-4 font-medium">{p.name}</td>
                          <td className="py-2 pr-4">{categoryLabel[p.category] ?? p.category}</td>
                          <td className="py-2 pr-4">{p.priority ?? "—"}</td>
                          <td className="py-2 pr-4">{p.lead_agency ?? "—"}</td>
                          <td className="py-2 pr-4">{p.budget_estimate ? p.budget_estimate.toLocaleString("vi-VN") : "—"}</td>
                           <td className="py-2 pr-4">
                             <Badge variant={getStatusVariant(p.status)} className="capitalize">
                               {p.status}
                             </Badge>
                           </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="evidence">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Nhật ký minh chứng</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-muted-foreground">
                        <th className="py-2 pr-4">Tiêu đề</th>
                        <th className="py-2 pr-4">Loại</th>
                        <th className="py-2 pr-4">Trạng thái</th>
                        <th className="py-2 pr-4">Hạn nộp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {evidence.map((ev) => (
                        <tr key={ev.id} className="border-t">
                          <td className="py-2 pr-4 font-medium">{ev.title}</td>
                          <td className="py-2 pr-4">{ev.evidence_type ?? "—"}</td>
                           <td className="py-2 pr-4">
                             <Badge variant={getStatusVariant(ev.status)} className="capitalize">
                               {ev.status}
                             </Badge>
                           </td>
                          <td className="py-2 pr-4">{ev.due_date ? new Date(ev.due_date).toLocaleDateString() : "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-assistant">
            <AIAssistant 
              indicators={indicators}
              scores={scores}
              projects={projects}
              evidence={evidence}
            />
          </TabsContent>
        </Tabs>
      </section>

      {loading && (
        <p className="text-muted-foreground text-sm">Đang tải dữ liệu demo…</p>
      )}
    </div>
  );
}
