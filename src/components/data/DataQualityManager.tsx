import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Activity,
  Database,
  FileText,
  Settings,
  Zap,
  Filter,
  Eye,
  X,
  Check,
  RotateCcw
} from 'lucide-react';

interface QualityMetric {
  id: string;
  name: string;
  description: string;
  value: number;
  target: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  status: 'good' | 'warning' | 'critical';
  category: 'completeness' | 'accuracy' | 'consistency' | 'timeliness' | 'validity';
}

interface QualityRule {
  id: string;
  name: string;
  description: string;
  field: string;
  condition: string;
  value: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
  violationCount: number;
  lastViolation?: string;
}

const mockQualityMetrics: QualityMetric[] = [
  {
    id: 'completeness',
    name: 'Tính đầy đủ',
    description: 'Tỷ lệ dữ liệu không bị thiếu',
    value: 94.2,
    target: 95,
    trend: 'up',
    trendValue: 2.1,
    status: 'warning',
    category: 'completeness'
  },
  {
    id: 'accuracy',
    name: 'Tính chính xác',
    description: 'Tỷ lệ dữ liệu đúng và chính xác',
    value: 87.5,
    target: 90,
    trend: 'down',
    trendValue: -1.8,
    status: 'warning',
    category: 'accuracy'
  },
  {
    id: 'consistency',
    name: 'Tính nhất quán',
    description: 'Tỷ lệ dữ liệu nhất quán giữa các nguồn',
    value: 91.3,
    target: 88,
    trend: 'up',
    trendValue: 3.2,
    status: 'good',
    category: 'consistency'
  },
  {
    id: 'timeliness',
    name: 'Tính kịp thời',
    description: 'Tỷ lệ dữ liệu được cập nhật đúng thời gian',
    value: 89.7,
    target: 85,
    trend: 'stable',
    trendValue: 0.3,
    status: 'good',
    category: 'timeliness'
  },
  {
    id: 'validity',
    name: 'Tính hợp lệ',
    description: 'Tỷ lệ dữ liệu tuân thủ quy tắc định dạng',
    value: 96.8,
    target: 95,
    trend: 'up',
    trendValue: 1.5,
    status: 'good',
    category: 'validity'
  }
];

interface QualityIssue {
  id: string;
  ruleName: string;
  ruleId: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  field: string;
  record: {
    id: string;
    source: string;
    table: string;
  };
  issue: string;
  value: string;
  suggestedFix?: string;
  detectedAt: string;
  status: 'new' | 'acknowledged' | 'fixed' | 'ignored';
}

const mockQualityRules: QualityRule[] = [
  {
    id: 'rule1',
    name: 'Email hợp lệ',
    description: 'Kiểm tra định dạng email đúng chuẩn',
    field: 'email',
    condition: 'matches_regex',
    value: '^[\\w\\.-]+@[\\w\\.-]+\\.\\w+$',
    enabled: true,
    severity: 'high',
    violationCount: 156,
    lastViolation: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 giờ trước
  },
  {
    id: 'rule2',
    name: 'Số điện thoại Việt Nam',
    description: 'Kiểm tra định dạng số điện thoại Việt Nam',
    field: 'phone',
    condition: 'matches_regex',
    value: '^(\\+84|0)[3|5|7|8|9][0-9]{8}$',
    enabled: true,
    severity: 'medium',
    violationCount: 89,
    lastViolation: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() // 3 giờ trước
  },
  {
    id: 'rule3',
    name: 'Tuổi hợp lệ',
    description: 'Tuổi phải trong khoảng 0-120',
    field: 'age',
    condition: 'between',
    value: '0,120',
    enabled: true,
    severity: 'critical',
    violationCount: 12,
    lastViolation: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() // 4 giờ trước
  },
  {
    id: 'rule4',
    name: 'Mã ZIP hợp lệ',
    description: 'Mã bưu điện phải có 6 chữ số',
    field: 'zipcode',
    condition: 'matches_regex',
    value: '^[0-9]{6}$',
    enabled: false,
    severity: 'low',
    violationCount: 0
  }
];

const mockQualityIssues: QualityIssue[] = [
  {
    id: 'issue1',
    ruleName: 'Email hợp lệ',
    ruleId: 'rule1',
    severity: 'high',
    field: 'email',
    record: {
      id: 'user_1234',
      source: 'Hệ thống giáo dục',
      table: 'students'
    },
    issue: 'Định dạng email không hợp lệ',
    value: 'invalid-email.com',
    suggestedFix: 'Thêm @ vào email: invalid@email.com',
    detectedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 giờ trước
    status: 'new'
  },
  {
    id: 'issue2',
    ruleName: 'Số điện thoại Việt Nam',
    ruleId: 'rule2',
    severity: 'medium',
    field: 'phone',
    record: {
      id: 'teacher_5678',
      source: 'Hệ thống nhân sự',
      table: 'teachers'
    },
    issue: 'Số điện thoại không đúng định dạng Việt Nam',
    value: '123456789',
    suggestedFix: 'Thêm mã vùng: 0123456789',
    detectedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 giờ trước
    status: 'acknowledged'
  },
  {
    id: 'issue3',
    ruleName: 'Tuổi hợp lệ',
    ruleId: 'rule3',
    severity: 'critical',
    field: 'age',
    record: {
      id: 'student_9999',
      source: 'Hệ thống tuyển sinh',
      table: 'applicants'
    },
    issue: 'Tuổi vượt quá giới hạn cho phép',
    value: '150',
    suggestedFix: 'Kiểm tra và cập nhật tuổi chính xác',
    detectedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 giờ trước
    status: 'new'
  },
  {
    id: 'issue4',
    ruleName: 'Email hợp lệ',
    ruleId: 'rule1',
    severity: 'high',
    field: 'email',
    record: {
      id: 'staff_4567',
      source: 'Hệ thống hành chính',
      table: 'staff'
    },
    issue: 'Email thiếu phần domain',
    value: 'user@',
    suggestedFix: 'Thêm domain: user@hanoi.edu.vn',
    detectedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 giờ trước
    status: 'fixed'
  },
  {
    id: 'issue5',
    ruleName: 'Số điện thoại Việt Nam',
    ruleId: 'rule2',
    severity: 'medium',
    field: 'phone',
    record: {
      id: 'parent_1111',
      source: 'Hệ thống phụ huynh',
      table: 'parents'
    },
    issue: 'Số điện thoại quá ngắn',
    value: '09123',
    suggestedFix: 'Kiểm tra và nhập đầy đủ số điện thoại',
    detectedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 giờ trước
    status: 'ignored'
  }
];

export default function DataQualityManager() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [issues, setIssues] = useState<QualityIssue[]>(mockQualityIssues);
  const [statusFilter, setStatusFilter] = useState<QualityIssue['status'] | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<QualityIssue['severity'] | 'all'>('all');

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'good':
        return { color: 'text-success', bg: 'bg-success/10', icon: CheckCircle };
      case 'warning':
        return { color: 'text-warning', bg: 'bg-warning/10', icon: AlertTriangle };
      case 'critical':
        return { color: 'text-destructive', bg: 'bg-destructive/10', icon: AlertTriangle };
      default:
        return { color: 'text-muted-foreground', bg: 'bg-muted/10', icon: Activity };
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return TrendingUp;
      case 'down':
        return TrendingDown;
      default:
        return Activity;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-destructive';
      case 'high':
        return 'text-orange-500';
      case 'medium':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const getIssueStatusConfig = (status: QualityIssue['status']) => {
    switch (status) {
      case 'new':
        return { color: 'text-destructive', bg: 'bg-destructive/10', label: 'Mới', icon: AlertTriangle };
      case 'acknowledged':
        return { color: 'text-warning', bg: 'bg-warning/10', label: 'Đã ghi nhận', icon: Eye };
      case 'fixed':
        return { color: 'text-success', bg: 'bg-success/10', label: 'Đã sửa', icon: Check };
      case 'ignored':
        return { color: 'text-muted-foreground', bg: 'bg-muted/10', label: 'Bỏ qua', icon: X };
    }
  };

  const updateIssueStatus = (issueId: string, newStatus: QualityIssue['status']) => {
    setIssues(issues.map(issue => 
      issue.id === issueId ? { ...issue, status: newStatus } : issue
    ));
  };

  const filteredIssues = issues.filter(issue => {
    const statusMatch = statusFilter === 'all' || issue.status === statusFilter;
    const severityMatch = severityFilter === 'all' || issue.severity === severityFilter;
    return statusMatch && severityMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Quản lý chất lượng dữ liệu</h3>
          <p className="text-sm text-muted-foreground">
            Giám sát và cải thiện chất lượng dữ liệu toàn hệ thống
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" />
            Cấu hình quy tắc
          </Button>
          <Button className="gap-2">
            <Zap className="w-4 h-4" />
            Chạy kiểm tra
          </Button>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="metrics">Chỉ số chất lượng</TabsTrigger>
          <TabsTrigger value="rules">Quy tắc kiểm tra</TabsTrigger>
          <TabsTrigger value="issues">Vấn đề phát hiện</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overall Score */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Điểm chất lượng tổng thể
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="91.85, 100"
                      className="text-primary"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="0, 100"
                      className="text-muted"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-3xl font-bold">91.8</p>
                      <p className="text-sm text-muted-foreground">Điểm</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-5 gap-4">
                {mockQualityMetrics.map((metric) => {
                  const statusConfig = getStatusConfig(metric.status);
                  const StatusIcon = statusConfig.icon;
                  
                  return (
                    <div key={metric.id} className="text-center">
                      <div className={`w-12 h-12 rounded-full ${statusConfig.bg} flex items-center justify-center mx-auto mb-2`}>
                        <StatusIcon className={`w-6 h-6 ${statusConfig.color}`} />
                      </div>
                      <p className="text-xs font-medium">{metric.name}</p>
                      <p className="text-lg font-bold">{metric.value}%</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quality Trends */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockQualityMetrics.slice(0, 3).map((metric) => {
              const TrendIcon = getTrendIcon(metric.trend);
              const trendColor = metric.trend === 'up' ? 'text-success' : metric.trend === 'down' ? 'text-destructive' : 'text-muted-foreground';
              
              return (
                <Card key={metric.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">{metric.name}</p>
                      <div className={`flex items-center gap-1 text-xs ${trendColor}`}>
                        <TrendIcon className="w-3 h-3" />
                        <span>{metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%</span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold mb-1">{metric.value}%</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Mục tiêu: {metric.target}%</span>
                      <span className={metric.value >= metric.target ? 'text-success' : 'text-warning'}>
                        {metric.value >= metric.target ? 'Đạt' : 'Chưa đạt'}
                      </span>
                    </div>
                    <Progress value={(metric.value / metric.target) * 100} className="mt-2 h-1" />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockQualityMetrics.map((metric) => {
              const statusConfig = getStatusConfig(metric.status);
              const StatusIcon = statusConfig.icon;
              const TrendIcon = getTrendIcon(metric.trend);
              const trendColor = metric.trend === 'up' ? 'text-success' : metric.trend === 'down' ? 'text-destructive' : 'text-muted-foreground';
              
              return (
                <Card key={metric.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${statusConfig.bg} flex items-center justify-center`}>
                          <StatusIcon className={`w-5 h-5 ${statusConfig.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-base">{metric.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{metric.description}</p>
                        </div>
                      </div>
                      <Badge variant={metric.status === 'good' ? 'default' : 'outline'}>
                        {metric.status === 'good' ? 'Tốt' : metric.status === 'warning' ? 'Cảnh báo' : 'Nghiêm trọng'}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-bold">{metric.value}%</p>
                        <p className="text-sm text-muted-foreground">Mục tiêu: {metric.target}%</p>
                      </div>
                      <div className={`flex items-center gap-1 ${trendColor}`}>
                        <TrendIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%
                        </span>
                      </div>
                    </div>
                    
                    <Progress value={metric.value} className="h-2" />
                    
                    <div className="text-xs text-muted-foreground">
                      Cập nhật lần cuối: {new Date().toLocaleString('vi-VN')}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <div className="space-y-4">
            {mockQualityRules.map((rule) => (
              <Card key={rule.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium">{rule.name}</h4>
                        <Badge variant={rule.enabled ? 'default' : 'secondary'}>
                          {rule.enabled ? 'Đang hoạt động' : 'Tắt'}
                        </Badge>
                        <Badge variant="outline" className={getSeverityColor(rule.severity)}>
                          {rule.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{rule.description}</p>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Trường dữ liệu</p>
                          <p className="font-medium">{rule.field}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Điều kiện</p>
                          <p className="font-medium">{rule.condition}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Vi phạm</p>
                          <p className="font-medium text-destructive">{rule.violationCount}</p>
                        </div>
                      </div>
                      
                      {rule.lastViolation && (
                        <p className="text-xs text-muted-foreground mt-2">
                          Vi phạm gần nhất: {new Date(rule.lastViolation).toLocaleString('vi-VN')}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Chỉnh sửa
                      </Button>
                      <Button size="sm" variant="outline">
                        {rule.enabled ? 'Tắt' : 'Bật'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="issues" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Lọc theo:</span>
                  </div>
                  
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="text-sm border rounded px-2 py-1 bg-background"
                  >
                    <option value="all">Tất cả trạng thái</option>
                    <option value="new">Mới</option>
                    <option value="acknowledged">Đã ghi nhận</option>
                    <option value="fixed">Đã sửa</option>
                    <option value="ignored">Bỏ qua</option>
                  </select>
                  
                  <select
                    value={severityFilter}
                    onChange={(e) => setSeverityFilter(e.target.value as any)}
                    className="text-sm border rounded px-2 py-1 bg-background"
                  >
                    <option value="all">Tất cả mức độ</option>
                    <option value="critical">Nghiêm trọng</option>
                    <option value="high">Cao</option>
                    <option value="medium">Trung bình</option>
                    <option value="low">Thấp</option>
                  </select>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  Hiển thị {filteredIssues.length} / {issues.length} vấn đề
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Issues List */}
          <div className="space-y-4">
            {filteredIssues.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Không có vấn đề nào</h3>
                  <p className="text-muted-foreground">
                    {statusFilter === 'all' && severityFilter === 'all' 
                      ? 'Chúc mừng! Dữ liệu của bạn đang trong tình trạng tốt.'
                      : 'Không tìm thấy vấn đề nào phù hợp với bộ lọc đã chọn.'
                    }
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredIssues.map((issue) => {
                const statusConfig = getIssueStatusConfig(issue.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <Card key={issue.id} className="transition-all duration-200 hover:shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-8 h-8 rounded-lg ${statusConfig.bg} flex items-center justify-center`}>
                              <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                            </div>
                            <div>
                              <h4 className="font-medium">{issue.ruleName}</h4>
                              <p className="text-sm text-muted-foreground">{issue.issue}</p>
                            </div>
                            <div className="flex gap-2 ml-auto">
                              <Badge variant="outline" className={statusConfig.color}>
                                {statusConfig.label}
                              </Badge>
                              <Badge variant="outline" className={getSeverityColor(issue.severity)}>
                                {issue.severity.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-4 gap-4 text-sm mb-4">
                            <div>
                              <p className="text-muted-foreground">Nguồn dữ liệu</p>
                              <p className="font-medium">{issue.record.source}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Bảng/Collection</p>
                              <p className="font-medium">{issue.record.table}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Trường dữ liệu</p>
                              <p className="font-medium">{issue.field}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Bản ghi</p>
                              <p className="font-medium">{issue.record.id}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                            <div>
                              <p className="text-muted-foreground">Giá trị hiện tại</p>
                              <code className="bg-muted/50 px-2 py-1 rounded text-xs">{issue.value}</code>
                            </div>
                            {issue.suggestedFix && (
                              <div>
                                <p className="text-muted-foreground">Đề xuất sửa</p>
                                <code className="bg-success/10 text-success px-2 py-1 rounded text-xs">{issue.suggestedFix}</code>
                              </div>
                            )}
                          </div>
                          
                          <p className="text-xs text-muted-foreground">
                            Phát hiện lúc: {new Date(issue.detectedAt).toLocaleString('vi-VN')}
                          </p>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-2 mt-4 pt-4 border-t">
                        {issue.status === 'new' && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateIssueStatus(issue.id, 'acknowledged')}
                              className="gap-2"
                            >
                              <Eye className="w-3 h-3" />
                              Ghi nhận
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateIssueStatus(issue.id, 'fixed')}
                              className="gap-2 text-success hover:text-success"
                            >
                              <Check className="w-3 h-3" />
                              Đánh dấu đã sửa
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateIssueStatus(issue.id, 'ignored')}
                              className="gap-2 text-muted-foreground"
                            >
                              <X className="w-3 h-3" />
                              Bỏ qua
                            </Button>
                          </>
                        )}
                        
                        {issue.status === 'acknowledged' && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateIssueStatus(issue.id, 'fixed')}
                              className="gap-2 text-success hover:text-success"
                            >
                              <Check className="w-3 h-3" />
                              Đánh dấu đã sửa
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateIssueStatus(issue.id, 'ignored')}
                              className="gap-2 text-muted-foreground"
                            >
                              <X className="w-3 h-3" />
                              Bỏ qua
                            </Button>
                          </>
                        )}
                        
                        {(issue.status === 'fixed' || issue.status === 'ignored') && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateIssueStatus(issue.id, 'new')}
                            className="gap-2"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Mở lại
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}