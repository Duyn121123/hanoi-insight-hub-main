import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Database, 
  RefreshCw, 
  Settings, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Clock
} from 'lucide-react';

interface DataSourceCardProps {
  name: string;
  type: string;
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  lastSync: string;
  recordCount: number;
  syncProgress?: number;
  description?: string;
}

export default function DataSourceCard({
  name,
  type,
  status,
  lastSync,
  recordCount,
  syncProgress,
  description
}: DataSourceCardProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'connected':
        return {
          icon: CheckCircle,
          color: 'default',
          text: 'Đã kết nối',
          bgColor: 'bg-success/10 border-success/20'
        };
      case 'disconnected':
        return {
          icon: XCircle,
          color: 'secondary',
          text: 'Chưa kết nối',
          bgColor: 'bg-muted border-border'
        };
      case 'error':
        return {
          icon: AlertCircle,
          color: 'destructive',
          text: 'Lỗi kết nối',
          bgColor: 'bg-destructive/10 border-destructive/20'
        };
      case 'syncing':
        return {
          icon: RefreshCw,
          color: 'outline',
          text: 'Đang đồng bộ',
          bgColor: 'bg-primary/10 border-primary/20'
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  return (
    <Card className={`transition-all duration-300 hover:shadow-medium ${statusConfig.bgColor}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold">{name}</CardTitle>
              <p className="text-sm text-muted-foreground">{type}</p>
            </div>
          </div>
          
          <Badge variant={statusConfig.color as any} className="gap-1">
            <StatusIcon className={`w-3 h-3 ${status === 'syncing' ? 'animate-spin' : ''}`} />
            {statusConfig.text}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Số bản ghi</p>
            <p className="font-semibold">{recordCount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Cập nhật cuối</p>
            <p className="font-semibold">{lastSync}</p>
          </div>
        </div>
        
        {status === 'syncing' && syncProgress !== undefined && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tiến độ đồng bộ</span>
              <span className="font-medium">{syncProgress}%</span>
            </div>
            <Progress value={syncProgress} className="h-2" />
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          <Button size="sm" variant="outline" className="flex-1 gap-2">
            <RefreshCw className="w-4 h-4" />
            Đồng bộ
          </Button>
          <Button size="sm" variant="outline" className="gap-2">
            <Settings className="w-4 h-4" />
            Cấu hình
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}