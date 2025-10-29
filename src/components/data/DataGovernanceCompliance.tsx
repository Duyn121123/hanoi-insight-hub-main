import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import logger from '@/utils/logger';
import {
  Shield,
  AlertTriangle,
  FileText,
  Settings,
  Users,
  Eye,
  Lock,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Edit,
  Trash2,
  Download,
  Search,
  Filter,
  Activity,
  BarChart3,
  Calendar,
  Info
} from 'lucide-react';

interface DataPolicy {
  id: string;
  name: string;
  description: string;
  policy_type: 'privacy' | 'retention' | 'access' | 'quality' | 'security';
  status: 'active' | 'inactive' | 'draft';
  policy_document: any;
  effective_date: string;
  expiry_date?: string;
  created_at: string;
  updated_at: string;
}

interface AccessControl {
  id: string;
  user_id: string;
  data_source: string;
  access_level: 'read' | 'write' | 'admin' | 'none';
  granted_at: string;
  expires_at?: string;
  reason: string;
  is_active: boolean;
}

interface AuditLog {
  id: string;
  event_type: 'data_access' | 'data_modification' | 'policy_violation' | 'data_export' | 'data_deletion';
  user_id: string;
  data_source: string;
  description: string;
  metadata: any;
  ip_address: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  compliance_status: 'compliant' | 'violation' | 'warning';
  created_at: string;
}

interface QualityRule {
  id: string;
  name: string;
  description: string;
  data_source: string;
  rule_type: 'completeness' | 'accuracy' | 'consistency' | 'timeliness' | 'validity';
  rule_definition: any;
  threshold_value: number;
  is_active: boolean;
  created_at: string;
}

export function DataGovernanceCompliance() {
  const [policies, setPolicies] = useState<DataPolicy[]>([]);
  const [accessControls, setAccessControls] = useState<AccessControl[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [qualityRules, setQualityRules] = useState<QualityRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('policies');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load policies
      const { data: policiesData, error: policiesError } = await supabase
        .from('data_policies')
        .select('*')
        .order('created_at', { ascending: false });

      if (policiesError) throw policiesError;
      setPolicies(policiesData as DataPolicy[] || []);

      // Load access controls
      const { data: accessData, error: accessError } = await supabase
        .from('data_access_controls')
        .select('*')
        .order('created_at', { ascending: false });

      if (accessError) throw accessError;
      setAccessControls(accessData as AccessControl[] || []);

      // Load audit logs
      const { data: auditData, error: auditError } = await supabase
        .from('compliance_audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (auditError) throw auditError;
      setAuditLogs(auditData as AuditLog[] || []);

      // Load quality rules
      const { data: qualityData, error: qualityError } = await supabase
        .from('data_quality_rules')
        .select('*')
        .order('created_at', { ascending: false });

      if (qualityError) throw qualityError;
      setQualityRules(qualityData as QualityRule[] || []);

    } catch (error: any) {
      logger.apiError('loadData', error);
      toast({
        title: "Lỗi tải dữ liệu",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePolicy = async (policyData: Partial<DataPolicy>) => {
    try {
      const { data, error } = await supabase
        .from('data_policies')
        .insert([policyData as any])
        .select()
        .single();

      if (error) throw error;

      setPolicies(prev => [data as DataPolicy, ...prev]);
      toast({
        title: "Thành công",
        description: "Đã tạo chính sách mới"
      });

      // Log audit event
      await logAuditEvent('data_modification', `Created new policy: ${policyData.name}`, {
        policy_id: data.id,
        action: 'create_policy'
      });

    } catch (error: any) {
      logger.apiError('createPolicy', error);
      toast({
        title: "Lỗi tạo chính sách",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const logAuditEvent = async (
    eventType: AuditLog['event_type'],
    description: string,
    metadata: any = {},
    severity: AuditLog['severity'] = 'low',
    complianceStatus: AuditLog['compliance_status'] = 'compliant'
  ) => {
    try {
      await supabase
        .from('compliance_audit_logs')
        .insert([{
          event_type: eventType,
          description,
          metadata,
          severity,
          compliance_status: complianceStatus,
          data_source: 'governance_system',
          ip_address: '127.0.0.1' // In real app, get actual IP
        }]);
    } catch (error) {
      logger.apiError('logAuditEvent', error);
    }
  };

  const getPolicyTypeIcon = (type: string) => {
    switch (type) {
      case 'privacy': return <Shield className="w-4 h-4" />;
      case 'retention': return <Clock className="w-4 h-4" />;
      case 'access': return <Lock className="w-4 h-4" />;
      case 'quality': return <CheckCircle className="w-4 h-4" />;
      case 'security': return <AlertTriangle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || policy.policy_type === filterType;
    return matchesSearch && matchesFilter;
  });

  const complianceStats = {
    totalPolicies: policies.length,
    activePolicies: policies.filter(p => p.status === 'active').length,
    totalViolations: auditLogs.filter(log => log.compliance_status === 'violation').length,
    criticalIssues: auditLogs.filter(log => log.severity === 'critical').length,
    complianceRate: auditLogs.length > 0 ? 
      ((auditLogs.filter(log => log.compliance_status === 'compliant').length / auditLogs.length) * 100).toFixed(1) 
      : '100.0'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Chính sách</p>
                <p className="text-2xl font-bold">{complianceStats.totalPolicies}</p>
                <p className="text-sm text-success">{complianceStats.activePolicies} đang áp dụng</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tỷ lệ tuân thủ</p>
                <p className="text-2xl font-bold">{complianceStats.complianceRate}%</p>
                <p className="text-sm text-success">Xuất sắc</p>
              </div>
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Vi phạm</p>
                <p className="text-2xl font-bold">{complianceStats.totalViolations}</p>
                <p className="text-sm text-warning">Cần xem xét</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Vấn đề nghiêm trọng</p>
                <p className="text-2xl font-bold">{complianceStats.criticalIssues}</p>
                <p className="text-sm text-destructive">Ưu tiên cao</p>
              </div>
              <XCircle className="w-8 h-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Quy tắc chất lượng</p>
                <p className="text-2xl font-bold">{qualityRules.length}</p>
                <p className="text-sm text-primary">{qualityRules.filter(r => r.is_active).length} hoạt động</p>
              </div>
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Tìm kiếm chính sách, quy tắc..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Lọc theo loại" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            <SelectItem value="privacy">Quyền riêng tư</SelectItem>
            <SelectItem value="retention">Lưu trữ</SelectItem>
            <SelectItem value="access">Truy cập</SelectItem>
            <SelectItem value="quality">Chất lượng</SelectItem>
            <SelectItem value="security">Bảo mật</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Main Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="policies" className="gap-2">
            <FileText className="w-4 h-4" />
            Chính sách
          </TabsTrigger>
          <TabsTrigger value="access" className="gap-2">
            <Users className="w-4 h-4" />
            Phân quyền
          </TabsTrigger>
          <TabsTrigger value="audit" className="gap-2">
            <Activity className="w-4 h-4" />
            Audit Log
          </TabsTrigger>
          <TabsTrigger value="quality" className="gap-2">
            <BarChart3 className="w-4 h-4" />
            Chất lượng
          </TabsTrigger>
        </TabsList>

        <TabsContent value="policies" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Chính sách quản trị dữ liệu</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Tạo chính sách mới
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Tạo chính sách mới</DialogTitle>
                </DialogHeader>
                <PolicyForm onSubmit={handleCreatePolicy} />
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {filteredPolicies.map((policy) => (
              <Card key={policy.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getPolicyTypeIcon(policy.policy_type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{policy.name}</h4>
                          <Badge className={getStatusColor(policy.status)}>
                            {policy.status}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">
                          {policy.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Hiệu lực: {new Date(policy.effective_date).toLocaleDateString('vi-VN')}
                          </span>
                          {policy.expiry_date && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Hết hạn: {new Date(policy.expiry_date).toLocaleDateString('vi-VN')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="access" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Kiểm soát truy cập dữ liệu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accessControls.slice(0, 10).map((control) => (
                  <div key={control.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{control.data_source}</p>
                      <p className="text-sm text-muted-foreground">
                        Cấp quyền: {control.access_level} | Lý do: {control.reason}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(control.granted_at).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={control.is_active ? "default" : "secondary"}>
                        {control.is_active ? 'Hoạt động' : 'Vô hiệu'}
                      </Badge>
                      <Switch checked={control.is_active} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Nhật ký kiểm tra tuân thủ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLogs.slice(0, 20).map((log) => (
                  <div key={log.id} className="flex items-start gap-3 p-3 border-l-4 border-l-primary/20 bg-accent/5">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={getSeverityColor(log.severity)}>
                          {log.severity}
                        </Badge>
                        <Badge variant={log.compliance_status === 'violation' ? 'destructive' : 'secondary'}>
                          {log.compliance_status}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {log.event_type}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{log.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Nguồn: {log.data_source} | {new Date(log.created_at).toLocaleString('vi-VN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quy tắc chất lượng dữ liệu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {qualityRules.map((rule) => (
                  <div key={rule.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{rule.name}</h4>
                        <Badge variant="outline">{rule.rule_type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {rule.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Nguồn: {rule.data_source} | Ngưỡng: {rule.threshold_value}%
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={rule.is_active ? "default" : "secondary"}>
                        {rule.is_active ? 'Hoạt động' : 'Tạm dừng'}
                      </Badge>
                      <Switch checked={rule.is_active} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Policy Form Component
function PolicyForm({ onSubmit }: { onSubmit: (data: Partial<DataPolicy>) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    policy_type: 'privacy' as DataPolicy['policy_type'],
    status: 'draft' as DataPolicy['status'],
    policy_document: {},
    effective_date: new Date().toISOString().split('T')[0],
    expiry_date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      effective_date: new Date(formData.effective_date).toISOString(),
      expiry_date: formData.expiry_date ? new Date(formData.expiry_date).toISOString() : undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Tên chính sách</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Mô tả</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
        />
      </div>

      <div>
        <Label htmlFor="policy_type">Loại chính sách</Label>
        <Select 
          value={formData.policy_type} 
          onValueChange={(value) => setFormData(prev => ({ ...prev, policy_type: value as DataPolicy['policy_type'] }))}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="privacy">Quyền riêng tư</SelectItem>
            <SelectItem value="retention">Lưu trữ</SelectItem>
            <SelectItem value="access">Truy cập</SelectItem>
            <SelectItem value="quality">Chất lượng</SelectItem>
            <SelectItem value="security">Bảo mật</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="effective_date">Ngày hiệu lực</Label>
          <Input
            id="effective_date"
            type="date"
            value={formData.effective_date}
            onChange={(e) => setFormData(prev => ({ ...prev, effective_date: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label htmlFor="expiry_date">Ngày hết hạn (tùy chọn)</Label>
          <Input
            id="expiry_date"
            type="date"
            value={formData.expiry_date}
            onChange={(e) => setFormData(prev => ({ ...prev, expiry_date: e.target.value }))}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">Hủy</Button>
        <Button type="submit">Tạo chính sách</Button>
      </div>
    </form>
  );
}