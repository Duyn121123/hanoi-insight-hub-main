import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import logger from '@/utils/logger';
import { 
  Upload, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Database,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Play,
  Pause,
  Eye,
  Settings
} from 'lucide-react';

interface ImportExportJob {
  id: string;
  name: string;
  type: 'import' | 'export';
  format: 'csv' | 'excel' | 'json' | 'xml' | 'sql' | 'pdf';
  status: 'pending' | 'running' | 'completed' | 'failed' | 'paused';
  progress: number;
  source_path?: string;
  destination_path?: string;
  total_records: number;
  processed_records: number;
  error_records: number;
  error_details?: any;
  configuration?: any;
  estimated_time_minutes?: number;
  created_at: string;
  started_at?: string;
  completed_at?: string;
  updated_at: string;
}

interface ImportTemplate {
  id: string;
  name: string;
  description: string;
  template_type: 'import' | 'export' | 'transformation';
  format: 'csv' | 'excel' | 'json' | 'xml';
  schema_definition: {
    fields: {
      name: string;
      type: 'string' | 'number' | 'date' | 'boolean' | 'integer' | 'decimal' | 'datetime' | 'object' | 'array';
      required: boolean;
      validation?: string;
    }[];
  };
  validation_rules?: any;
  sample_data?: any;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export default function DataImportExport() {
  const [selectedTab, setSelectedTab] = useState('jobs');
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);
  const [jobs, setJobs] = useState<ImportExportJob[]>([]);
  const [templates, setTemplates] = useState<ImportTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
    const cleanup = setupRealtime();
    return cleanup;
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load jobs
      const { data: jobsData, error: jobsError } = await supabase
        .from('data_jobs')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (jobsError) throw jobsError;
      setJobs(jobsData as ImportExportJob[] || []);

      // Load templates
      const { data: templatesData, error: templatesError } = await supabase
        .from('data_templates')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      
      if (templatesError) throw templatesError;
      setTemplates(templatesData as unknown as ImportTemplate[] || []);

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

  const setupRealtime = () => {
    const channel = supabase
      .channel('data-jobs-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'data_jobs'
        },
        (payload) => {
          logger.info('Job update received', payload);
          if (payload.eventType === 'INSERT') {
            setJobs(prev => [payload.new as ImportExportJob, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setJobs(prev => prev.map(job => 
              job.id === payload.new.id ? payload.new as ImportExportJob : job
            ));
          } else if (payload.eventType === 'DELETE') {
            setJobs(prev => prev.filter(job => job.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const getStatusConfig = (status: ImportExportJob['status']) => {
    switch (status) {
      case 'completed':
        return { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', label: 'Hoàn thành' };
      case 'running':
        return { icon: RefreshCw, color: 'text-primary', bg: 'bg-primary/10', label: 'Đang chạy' };
      case 'failed':
        return { icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Thất bại' };
      case 'paused':
        return { icon: Pause, color: 'text-warning', bg: 'bg-warning/10', label: 'Tạm dừng' };
      default:
        return { icon: RefreshCw, color: 'text-muted-foreground', bg: 'bg-muted/10', label: 'Chờ xử lý' };
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'csv':
        return FileText;
      case 'excel':
        return FileSpreadsheet;
      case 'json':
        return FileText;
      case 'sql':
        return Database;
      default:
        return FileText;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Import/Export dữ liệu</h3>
          <p className="text-sm text-muted-foreground">
            Quản lý việc nhập và xuất dữ liệu từ nhiều định dạng khác nhau
          </p>
        </div>
        
        <div className="flex gap-3">
          <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Upload className="w-4 h-4" />
                Import dữ liệu
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Import dữ liệu mới</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="import-name">Tên công việc</Label>
                  <Input id="import-name" placeholder="Import dữ liệu học sinh Q3" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="import-format">Định dạng file</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn định dạng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="excel">Excel (xlsx)</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="xml">XML</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="file-upload">Chọn file</Label>
                  <Input id="file-upload" type="file" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="template">Template (tùy chọn)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn template" />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>
                    Hủy
                  </Button>
                  <Button>Bắt đầu import</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isExportDialogOpen} onOpenChange={setIsExportDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Download className="w-4 h-4" />
                Export dữ liệu
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Export dữ liệu</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="export-name">Tên file xuất</Label>
                  <Input id="export-name" placeholder="education_report_2024" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="export-format">Định dạng xuất</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn định dạng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="excel">Excel (xlsx)</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="pdf">PDF</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="data-source">Nguồn dữ liệu</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn nguồn dữ liệu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="schools">Dữ liệu trường học</SelectItem>
                      <SelectItem value="hospitals">Dữ liệu bệnh viện</SelectItem>
                      <SelectItem value="students">Dữ liệu học sinh</SelectItem>
                      <SelectItem value="air_quality">Dữ liệu chất lượng không khí</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsExportDialogOpen(false)}>
                    Hủy
                  </Button>
                  <Button>Bắt đầu export</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">Công việc ({jobs.length})</h4>
          <Button variant="outline" size="sm" onClick={loadData} disabled={loading}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Làm mới
          </Button>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center p-8">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
        ) : jobs.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <FileSpreadsheet className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Chưa có công việc nào</h3>
              <p className="text-muted-foreground mb-4">Tạo công việc import hoặc export đầu tiên</p>
              <Button onClick={() => setIsImportDialogOpen(true)}>
                Tạo công việc mới
              </Button>
            </CardContent>
          </Card>
        ) : (
          jobs.map((job) => {
            const statusConfig = getStatusConfig(job.status);
            const StatusIcon = statusConfig.icon;
            const FormatIcon = getFormatIcon(job.format);
            
            return (
              <Card key={job.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        {job.type === 'import' ? 
                          <Upload className="w-5 h-5 text-primary" /> : 
                          <Download className="w-5 h-5 text-primary" />
                        }
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium">{job.name}</h4>
                          <Badge variant="outline" className="gap-1">
                            <StatusIcon className={`w-3 h-3 ${statusConfig.color} ${job.status === 'running' ? 'animate-spin' : ''}`} />
                            {statusConfig.label}
                          </Badge>
                          <Badge variant="secondary" className="gap-1">
                            <FormatIcon className="w-3 h-3" />
                            {job.format.toUpperCase()}
                          </Badge>
                        </div>
                        
                        {/* Progress Bar */}
                        {job.status === 'running' && (
                          <div className="space-y-2 mb-3">
                            <div className="flex justify-between text-sm">
                              <span>Tiến độ: {job.processed_records?.toLocaleString() || 0}/{job.total_records?.toLocaleString() || 0}</span>
                              <span>{job.progress || 0}%</span>
                            </div>
                            <Progress value={job.progress || 0} className="h-2" />
                            {job.estimated_time_minutes && (
                              <p className="text-xs text-muted-foreground">
                                Thời gian còn lại: {job.estimated_time_minutes} phút
                              </p>
                            )}
                          </div>
                        )}
                        
                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Tổng bản ghi</p>
                            <p className="font-semibold">{job.total_records?.toLocaleString() || 0}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Đã xử lý</p>
                            <p className="font-semibold">{job.processed_records?.toLocaleString() || 0}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Lỗi</p>
                            <p className={`font-semibold ${(job.error_records || 0) > 0 ? 'text-destructive' : 'text-success'}`}>
                              {job.error_records || 0}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                          <span>
                            {job.type === 'import' ? 'Nguồn:' : 'Đích:'} {job.source_path || job.destination_path || 'N/A'}
                          </span>
                          <span>
                            {job.completed_at ? 
                              `Hoàn thành: ${new Date(job.completed_at).toLocaleString('vi-VN')}` :
                              `Tạo: ${new Date(job.created_at).toLocaleString('vi-VN')}`
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {job.status === 'running' && (
                        <Button size="sm" variant="outline" className="gap-2">
                          <Pause className="w-4 h-4" />
                          Tạm dừng
                        </Button>
                      )}
                      {job.status === 'paused' && (
                        <Button size="sm" variant="outline" className="gap-2">
                          <Play className="w-4 h-4" />
                          Tiếp tục
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="gap-2">
                        <Eye className="w-4 h-4" />
                        Chi tiết
                      </Button>
                      {job.status === 'completed' && job.type === 'export' && (
                        <Button size="sm" className="gap-2">
                          <Download className="w-4 h-4" />
                          Tải về
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Templates Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">Templates ({templates.length})</h4>
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="w-4 h-4" />
            Quản lý templates
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((template) => {
            const FormatIcon = getFormatIcon(template.format);
            const schemaFields = template.schema_definition?.fields || [];
            
            return (
              <Card key={template.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-accent/50 rounded-lg flex items-center justify-center">
                      <FormatIcon className="w-5 h-5 text-foreground" />
                    </div>
                    
                    <div className="flex-1">
                      <h5 className="font-medium mb-1">{template.name}</h5>
                      <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                      
                      <div className="text-xs text-muted-foreground mb-3">
                        <p>{schemaFields.length} trường dữ liệu • Định dạng: {template.format.toUpperCase()}</p>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Xem trước
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2">
                          <Download className="w-3 h-3" />
                          Tải template
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}