import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { 
  Command, 
  Search, 
  Zap,
  Database,
  FileText,
  Map,
  BarChart3,
  AlertTriangle,
  Settings,
  Plus,
  Download,
  Upload,
  RefreshCw
} from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  category: 'data' | 'analysis' | 'system' | 'reports';
  shortcut?: string;
}

const quickActions: QuickAction[] = [
  {
    id: 'refresh-data',
    label: 'Làm mới dữ liệu',
    description: 'Cập nhật tất cả nguồn dữ liệu',
    icon: RefreshCw,
    category: 'data',
    shortcut: 'Ctrl+R',
    action: () => console.log('Refresh data')
  },
  {
    id: 'new-report',
    label: 'Tạo báo cáo mới',
    description: 'Tạo báo cáo tự động',
    icon: FileText,
    category: 'reports',
    shortcut: 'Ctrl+N',
    action: () => console.log('New report')
  },
  {
    id: 'export-data',
    label: 'Xuất dữ liệu',
    description: 'Xuất dữ liệu Excel/CSV',
    icon: Download,
    category: 'data',
    action: () => console.log('Export data')
  },
  {
    id: 'import-data',
    label: 'Nhập dữ liệu',
    description: 'Nhập dữ liệu từ file',
    icon: Upload,
    category: 'data',
    action: () => console.log('Import data')
  },
  {
    id: 'add-source',
    label: 'Thêm nguồn dữ liệu',
    description: 'Kết nối nguồn dữ liệu mới',
    icon: Plus,
    category: 'data',
    action: () => console.log('Add source')
  },
  {
    id: 'view-map',
    label: 'Xem bản đồ',
    description: 'Mở bản đồ GIS tương tác',
    icon: Map,
    category: 'analysis',
    action: () => console.log('View map')
  }
];

const categoryLabels = {
  data: 'Dữ liệu',
  analysis: 'Phân tích',
  system: 'Hệ thống',
  reports: 'Báo cáo'
};

export default function QuickActionsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredActions = quickActions.filter(action =>
    action.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    action.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedActions = filteredActions.reduce((acc, action) => {
    if (!acc[action.category]) {
      acc[action.category] = [];
    }
    acc[action.category].push(action);
    return acc;
  }, {} as Record<string, QuickAction[]>);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Command className="w-4 h-4" />
          <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs">
            {quickActions.length}
          </Badge>
        </Button>
      </SheetTrigger>
      
      <SheetContent side="right" className="w-96 p-0">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Thao tác nhanh</h3>
            </div>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm thao tác..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Actions List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {Object.entries(groupedActions).map(([category, actions]) => (
              <div key={category}>
                <h4 className="font-medium text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                  {categoryLabels[category as keyof typeof categoryLabels]}
                </h4>
                
                <div className="space-y-2">
                  {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <Card 
                        key={action.id}
                        className="cursor-pointer transition-all duration-200 hover:shadow-medium hover:border-primary/20"
                        onClick={() => {
                          action.action();
                          setIsOpen(false);
                        }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-accent/50 rounded-lg flex items-center justify-center">
                              <Icon className="w-4 h-4 text-foreground" />
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-sm">{action.label}</h5>
                                {action.shortcut && (
                                  <Badge variant="secondary" className="text-xs">
                                    {action.shortcut}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">
                                {action.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-accent/20">
            <p className="text-xs text-muted-foreground text-center">
              Nhấn <kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+K</kbd> để mở nhanh
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}