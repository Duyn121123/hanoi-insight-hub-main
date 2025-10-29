import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  Database, 
  Settings, 
  TestTube, 
  PlayCircle,
  PauseCircle,
  Trash2,
  Edit,
  Copy,
  Wifi,
  WifiOff,
  AlertCircle,
  CheckCircle,
  Clock,
  Activity
} from 'lucide-react';

interface DataSource {
  id: string;
  name: string;
  category?: string;
  description?: string;
  type: 'mysql' | 'postgresql' | 'mongodb' | 'api' | 'csv' | 'excel' | 'json' | 'xml';
  status: 'connected' | 'disconnected' | 'error' | 'syncing' | 'testing';
  config: {
    host?: string;
    port?: number;
    database?: string;
    username?: string;
    password?: string;
    url?: string;
    apiKey?: string;
    filePath?: string;
  };
  schedule: {
    enabled: boolean;
    frequency: 'realtime' | 'hourly' | 'daily' | 'weekly' | 'monthly';
    time?: string;
    lastRun?: string;
    nextRun?: string;
  };
  metadata: {
    recordCount: number;
    tableCount?: number;
    lastSync: string;
    dataSize: string;
    syncDuration?: number;
  };
  validation: {
    rules: string[];
    passRate: number;
    failedRecords: number;
  };
}

const defaultDataSource: Partial<DataSource> = {
  name: '',
  type: 'mysql',
  status: 'disconnected',
  config: {},
  schedule: {
    enabled: false,
    frequency: 'daily'
  },
  metadata: {
    recordCount: 0,
    lastSync: '',
    dataSize: '0 MB'
  },
  validation: {
    rules: [],
    passRate: 100,
    failedRecords: 0
  }
};

const dataSourceTypes = [
  { value: 'mysql', label: 'MySQL Database', icon: '🗄️' },
  { value: 'postgresql', label: 'PostgreSQL', icon: '🐘' },
  { value: 'mongodb', label: 'MongoDB', icon: '🍃' },
  { value: 'api', label: 'REST API', icon: '🔗' },
  { value: 'csv', label: 'CSV File', icon: '📊' },
  { value: 'excel', label: 'Excel File', icon: '📈' },
  { value: 'json', label: 'JSON File', icon: '📄' },
  { value: 'xml', label: 'XML File', icon: '📋' }
];

interface DataSourceManagerProps {
  dataSources: DataSource[];
  onUpdate: (sources: DataSource[]) => void;
}

export default function DataSourceManager({ dataSources, onUpdate }: DataSourceManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<DataSource | null>(null);
  const [formData, setFormData] = useState<Partial<DataSource>>(defaultDataSource);
  const [testingConnections, setTestingConnections] = useState<Set<string>>(new Set());

  const getStatusConfig = (status: DataSource['status']) => {
    switch (status) {
      case 'connected':
        return { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', label: 'Đã kết nối' };
      case 'disconnected':
        return { icon: WifiOff, color: 'text-muted-foreground', bg: 'bg-muted', label: 'Chưa kết nối' };
      case 'error':
        return { icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Lỗi' };
      case 'syncing':
        return { icon: Activity, color: 'text-primary', bg: 'bg-primary/10', label: 'Đang đồng bộ' };
      case 'testing':
        return { icon: TestTube, color: 'text-warning', bg: 'bg-warning/10', label: 'Đang kiểm tra' };
    }
  };

  const testConnection = async (sourceId: string) => {
    setTestingConnections(prev => new Set(prev).add(sourceId));
    
    // Update source status to testing
    const testingSources = dataSources.map(source => 
      source.id === sourceId ? { ...source, status: 'testing' as const } : source
    );
    onUpdate(testingSources);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Update source status
    const newStatus: DataSource['status'] = Math.random() > 0.3 ? 'connected' : 'error';
    const updatedSources = dataSources.map(source => 
      source.id === sourceId 
        ? { ...source, status: newStatus }
        : source
    );
    onUpdate(updatedSources);
    
    setTestingConnections(prev => {
      const newSet = new Set(prev);
      newSet.delete(sourceId);
      return newSet;
    });
  };

  const handleSave = () => {
    if (editingSource) {
      // Update existing source
      const updatedSources = dataSources.map(source =>
        source.id === editingSource.id ? { ...formData, id: editingSource.id } as DataSource : source
      );
      onUpdate(updatedSources);
    } else {
      // Add new source
      const newSource: DataSource = {
        ...formData,
        id: `source_${Date.now()}`,
      } as DataSource;
      onUpdate([...dataSources, newSource]);
    }
    
    setIsDialogOpen(false);
    setEditingSource(null);
    setFormData(defaultDataSource);
  };

  const handleEdit = (source: DataSource) => {
    setEditingSource(source);
    setFormData(source);
    setIsDialogOpen(true);
  };

  const handleDelete = (sourceId: string) => {
    const updatedSources = dataSources.filter(source => source.id !== sourceId);
    onUpdate(updatedSources);
  };

  const handleClone = (source: DataSource) => {
    const clonedSource: DataSource = {
      ...source,
      id: `source_${Date.now()}`,
      name: `${source.name} (Copy)`,
      status: 'disconnected'
    };
    onUpdate([...dataSources, clonedSource]);
  };

  const renderConfigFields = () => {
    const type = formData.type;
    
    if (type === 'mysql' || type === 'postgresql') {
      return (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="host">Host</Label>
            <Input
              id="host"
              value={formData.config?.host || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, host: e.target.value }
              }))}
              placeholder="localhost"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="port">Port</Label>
            <Input
              id="port"
              type="number"
              value={formData.config?.port || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, port: parseInt(e.target.value) }
              }))}
              placeholder="3306"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="database">Database</Label>
            <Input
              id="database"
              value={formData.config?.database || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, database: e.target.value }
              }))}
              placeholder="hanoi_data"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              value={formData.config?.username || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, username: e.target.value }
              }))}
              placeholder="admin"
            />
          </div>
          <div className="space-y-2 col-span-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={formData.config?.password || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, password: e.target.value }
              }))}
              placeholder="••••••••"
            />
          </div>
        </div>
      );
    }
    
    if (type === 'api') {
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">API URL</Label>
            <Input
              id="url"
              value={formData.config?.url || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, url: e.target.value }
              }))}
              placeholder="https://api.hanoi.gov.vn/data"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="apiKey">API Key</Label>
            <Input
              id="apiKey"
              type="password"
              value={formData.config?.apiKey || ''}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                config: { ...prev.config, apiKey: e.target.value }
              }))}
              placeholder="your-api-key"
            />
          </div>
        </div>
      );
    }
    
    return (
      <div className="space-y-2">
        <Label htmlFor="filePath">File Path</Label>
        <Input
          id="filePath"
          value={formData.config?.filePath || ''}
          onChange={(e) => setFormData(prev => ({
            ...prev,
            config: { ...prev.config, filePath: e.target.value }
          }))}
          placeholder="/path/to/data/file.csv"
        />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Quản lý nguồn dữ liệu</h3>
          <p className="text-sm text-muted-foreground">
            Cấu hình và giám sát các nguồn dữ liệu
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Thêm nguồn dữ liệu
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingSource ? 'Chỉnh sửa nguồn dữ liệu' : 'Thêm nguồn dữ liệu mới'}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Tên nguồn dữ liệu</Label>
                  <Input
                    id="name"
                    value={formData.name || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Hệ thống giáo dục Hà Nội"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="type">Loại nguồn dữ liệu</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData(prev => ({ 
                      ...prev, 
                      type: value as DataSource['type'],
                      config: {} // Reset config when type changes
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn loại nguồn dữ liệu" />
                    </SelectTrigger>
                    <SelectContent>
                      {dataSourceTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <span>{type.icon}</span>
                            <span>{type.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Connection Config */}
              <div className="space-y-4">
                <h4 className="font-medium">Cấu hình kết nối</h4>
                {renderConfigFields()}
              </div>

              {/* Schedule Config */}
              <div className="space-y-4">
                <h4 className="font-medium">Lịch đồng bộ</h4>
                <div className="flex items-center justify-between">
                  <Label htmlFor="schedule-enabled">Bật đồng bộ tự động</Label>
                  <Switch
                    id="schedule-enabled"
                    checked={formData.schedule?.enabled || false}
                    onCheckedChange={(checked) => setFormData(prev => ({
                      ...prev,
                      schedule: { ...prev.schedule, enabled: checked }
                    }))}
                  />
                </div>
                
                {formData.schedule?.enabled && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="frequency">Tần suất</Label>
                      <Select
                        value={formData.schedule?.frequency}
                        onValueChange={(value) => setFormData(prev => ({
                          ...prev,
                          schedule: { ...prev.schedule, frequency: value as any }
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="realtime">Thời gian thực</SelectItem>
                          <SelectItem value="hourly">Mỗi giờ</SelectItem>
                          <SelectItem value="daily">Hàng ngày</SelectItem>
                          <SelectItem value="weekly">Hàng tuần</SelectItem>
                          <SelectItem value="monthly">Hàng tháng</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {formData.schedule?.frequency !== 'realtime' && (
                      <div className="space-y-2">
                        <Label htmlFor="time">Thời gian</Label>
                        <Input
                          id="time"
                          type="time"
                          value={formData.schedule?.time || ''}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            schedule: { ...prev.schedule, time: e.target.value }
                          }))}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Hủy
                </Button>
                <Button onClick={handleSave}>
                  {editingSource ? 'Cập nhật' : 'Thêm mới'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Data Sources Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {dataSources.map((source) => {
          const statusConfig = getStatusConfig(source.status);
          const StatusIcon = statusConfig.icon;
          const isTestingConnection = testingConnections.has(source.id);
          
          return (
            <Card key={source.id} className={`transition-all duration-300 hover:shadow-medium ${statusConfig.bg}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{source.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {dataSourceTypes.find(t => t.value === source.type)?.label}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="gap-1">
                      <StatusIcon className={`w-3 h-3 ${statusConfig.color}`} />
                      {statusConfig.label}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Sync Progress */}
                {source.status === 'syncing' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Đang đồng bộ dữ liệu</span>
                      <span>65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                )}

                {/* Metadata */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground">Bản ghi</p>
                    <p className="font-semibold">{source.metadata.recordCount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Dung lượng</p>
                    <p className="font-semibold">{source.metadata.dataSize}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Chất lượng</p>
                    <p className="font-semibold">{source.validation.passRate}%</p>
                  </div>
                </div>

                {/* Schedule Info */}
                {source.schedule.enabled && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground p-2 bg-accent/20 rounded">
                    <Clock className="w-3 h-3" />
                    <span>
                      Đồng bộ {source.schedule.frequency === 'realtime' ? 'thời gian thực' : source.schedule.frequency}
                      {source.schedule.nextRun && ` - Lần tới: ${new Date(source.schedule.nextRun).toLocaleString('vi-VN')}`}
                    </span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2 flex-1"
                    onClick={() => testConnection(source.id)}
                    disabled={isTestingConnection}
                  >
                    <TestTube className={`w-4 h-4 ${isTestingConnection ? 'animate-pulse' : ''}`} />
                    {isTestingConnection ? 'Đang kiểm tra...' : 'Kiểm tra'}
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2"
                    onClick={() => handleEdit(source)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2"
                    onClick={() => handleClone(source)}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2 text-destructive hover:text-destructive"
                    onClick={() => handleDelete(source.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {dataSources.length === 0 && (
        <Card className="p-12 text-center">
          <Database className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Chưa có nguồn dữ liệu</h3>
          <p className="text-muted-foreground mb-4">
            Thêm nguồn dữ liệu đầu tiên để bắt đầu thu thập và quản lý dữ liệu
          </p>
          <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Thêm nguồn dữ liệu
          </Button>
        </Card>
      )}
    </div>
  );
}