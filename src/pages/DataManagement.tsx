import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataMonitoringDashboard } from '@/components/data/DataMonitoringDashboard';
import { AIDataAnalytics } from '@/components/data/AIDataAnalytics';
import { DataQueryChatbot } from '@/components/data/DataQueryChatbot';
import DataSourceManager from '@/components/data/DataSourceManager';
import DataQualityManager from '@/components/data/DataQualityManager';
import DataImportExport from '@/components/data/DataImportExport';
import { DataGovernanceCompliance } from '@/components/data/DataGovernanceCompliance';
import RealTimeSensorMonitor from '@/components/data/RealTimeSensorMonitor';
import AIAnalyticsDashboard from '@/components/data/AIAnalyticsDashboard';
import EmergencyAlertCenter from '@/components/data/EmergencyAlertCenter';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  Filter, 
  Download,
  Upload,
  Database,
  Settings,
  Activity,
  BarChart3,
  FileSpreadsheet,
  Shield,
  Brain,
  MessageSquare
} from 'lucide-react';

// Type definition for categorized data sources
interface CategorizedDataSource {
  id: string;
  name: string;
  category: string;
  description: string;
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

// Định nghĩa các danh mục dữ liệu
const dataCategories = {
  "government": {
    name: "Dịch vụ công",
    icon: "🏛️",
    description: "Dữ liệu từ các cơ quan nhà nước"
  },
  "environment": {
    name: "Môi trường",
    icon: "🌱",
    description: "Dữ liệu giám sát môi trường"
  },
  "healthcare": {
    name: "Y tế",
    icon: "🏥",
    description: "Hệ thống y tế và sức khỏe cộng đồng"
  },
  "education": {
    name: "Giáo dục",
    icon: "🎓",
    description: "Hệ thống giáo dục và đào tạo"
  },
  "transport": {
    name: "Giao thông",
    icon: "🚗",
    description: "Hệ thống giao thông và logistics"
  },
  "finance": {
    name: "Tài chính",
    icon: "💰",
    description: "Dữ liệu tài chính và ngân sách"
  }
};

// Mock data sources được nhóm theo danh mục
const initialDataSources: CategorizedDataSource[] = [
  {
    id: "source001",
    name: "Hệ thống giáo dục Hà Nội",
    category: "education",
    type: "mysql" as const,
    status: "connected" as const,
    description: "Quản lý thông tin học sinh, giáo viên và cơ sở giáo dục",
    config: {
      host: "db.education.hanoi.gov.vn",
      port: 3306,
      database: "education_db",
      username: "admin"
    },
    schedule: {
      enabled: true,
      frequency: "daily" as const,
      time: "02:00",
      lastRun: "2024-08-05T02:00:00Z",
      nextRun: "2024-08-06T02:00:00Z"
    },
    metadata: {
      recordCount: 45230,
      tableCount: 12,
      lastSync: "2024-08-05T02:15:00Z",
      dataSize: "156 MB",
      syncDuration: 15
    },
    validation: {
      rules: ["email_format", "phone_format", "required_fields"],
      passRate: 94.2,
      failedRecords: 156
    }
  },
  {
    id: "source002", 
    name: "Cảm biến chất lượng không khí",
    category: "environment",
    type: "api" as const,
    status: "syncing" as const,
    description: "Dữ liệu realtime từ các trạm giám sát môi trường",
    config: {
      url: "https://api.environment.hanoi.gov.vn/air-quality",
      apiKey: "••••••••••••••••"
    },
    schedule: {
      enabled: true,
      frequency: "realtime" as const,
      lastRun: "2024-08-05T14:30:00Z"
    },
    metadata: {
      recordCount: 127800,
      lastSync: "2024-08-05T14:35:00Z",
      dataSize: "89 MB"
    },
    validation: {
      rules: ["range_validation", "sensor_calibration"],
      passRate: 98.5,
      failedRecords: 12
    }
  },
  {
    id: "source003",
    name: "Hệ thống y tế thành phố",
    category: "healthcare",
    type: "postgresql" as const,
    status: "connected" as const,
    description: "Dữ liệu bệnh viện, phòng khám và dịch vụ y tế",
    config: {
      host: "db.health.hanoi.gov.vn",
      port: 5432,
      database: "health_system",
      username: "health_admin"
    },
    schedule: {
      enabled: true,
      frequency: "hourly" as const,
      time: "00",
      lastRun: "2024-08-05T14:00:00Z",
      nextRun: "2024-08-05T15:00:00Z"
    },
    metadata: {
      recordCount: 89150,
      tableCount: 18,
      lastSync: "2024-08-05T14:05:00Z",
      dataSize: "234 MB"
    },
    validation: {
      rules: ["medical_record_format", "patient_privacy"],
      passRate: 96.7,
      failedRecords: 67
    }
  },
  {
    id: "source004",
    name: "Camera giám sát giao thông",
    category: "transport",
    type: "api" as const,
    status: "error" as const,
    description: "Hệ thống camera và cảm biến giao thông thông minh",
    config: {
      url: "https://api.traffic.hanoi.gov.vn/cameras",
      apiKey: "••••••••••••••••"
    },
    schedule: {
      enabled: false,
      frequency: "hourly" as const,
      lastRun: "2024-08-05T13:00:00Z"
    },
    metadata: {
      recordCount: 0,
      lastSync: "2024-08-05T13:00:00Z",
      dataSize: "0 MB"
    },
    validation: {
      rules: ["image_quality", "timestamp_validation"],
      passRate: 0,
      failedRecords: 0
    }
  },
  {
    id: "source005",
    name: "Dữ liệu dự án đầu tư công",
    category: "finance",
    type: "excel" as const,
    status: "connected" as const,
    description: "Quản lý ngân sách và các dự án đầu tư công",
    config: {
      filePath: "/data/public_investment/projects_2024.xlsx"
    },
    schedule: {
      enabled: true,
      frequency: "weekly" as const,
      time: "Monday 08:00",
      lastRun: "2024-08-05T08:00:00Z",
      nextRun: "2024-08-12T08:00:00Z"
    },
    metadata: {
      recordCount: 3420,
      lastSync: "2024-08-05T08:30:00Z",
      dataSize: "12 MB"
    },
    validation: {
      rules: ["budget_validation", "date_consistency"],
      passRate: 91.8,
      failedRecords: 28
    }
  },
  {
    id: "source006",
    name: "Cổng dịch vụ công trực tuyến",
    category: "government",
    type: "api" as const,
    status: "connected" as const,
    description: "Dữ liệu các thủ tục hành chính và dịch vụ công",
    config: {
      url: "https://api.hanoi.gov.vn/public-services",
      apiKey: "••••••••••••••••"
    },
    schedule: {
      enabled: true,
      frequency: "daily" as const,
      time: "03:00",
      lastRun: "2024-08-05T03:00:00Z",
      nextRun: "2024-08-06T03:00:00Z"
    },
    metadata: {
      recordCount: 67890,
      lastSync: "2024-08-05T03:15:00Z",
      dataSize: "98 MB"
    },
    validation: {
      rules: ["citizen_id_format", "document_validation"],
      passRate: 97.3,
      failedRecords: 45
    }
  }
];

export default function DataManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('sources');
  const [dataSources, setDataSources] = useState<CategorizedDataSource[]>(initialDataSources);

  const handleDataSourcesUpdate = (updatedSources: CategorizedDataSource[]) => {
    setDataSources(updatedSources);
  };

  // Statistics
  const connectedSources = dataSources.filter(s => s.status === 'connected').length;
  const totalRecords = dataSources.reduce((sum, s) => sum + s.metadata.recordCount, 0);
  const avgQuality = dataSources.reduce((sum, s) => sum + s.validation.passRate, 0) / dataSources.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Quản lý dữ liệu chuyên nghiệp
            </h1>
            <p className="text-muted-foreground">
              Nền tảng quản lý dữ liệu toàn diện với đầy đủ tính năng enterprise
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Upload className="w-4 h-4" />
              Bulk Import
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export All
            </Button>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              New Data Source
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nguồn dữ liệu</p>
                  <p className="text-2xl font-bold text-foreground">{dataSources.length}</p>
                  <p className="text-sm text-success">+{connectedSources} đang hoạt động</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Database className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tổng bản ghi</p>
                  <p className="text-2xl font-bold text-foreground">{totalRecords.toLocaleString()}</p>
                  <p className="text-sm text-primary">+15.3% tháng này</p>
                </div>
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Chất lượng dữ liệu</p>
                  <p className="text-2xl font-bold text-foreground">{avgQuality.toFixed(1)}%</p>
                  <p className="text-sm text-warning">Cần cải thiện</p>
                </div>
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tác vụ I/O hôm nay</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                  <p className="text-sm text-success">12 thành công</p>
                </div>
                <div className="w-12 h-12 bg-accent/50 rounded-lg flex items-center justify-center">
                  <FileSpreadsheet className="w-6 h-6 text-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-10">
            <TabsTrigger value="realtime" className="gap-2">
              <Activity className="w-4 h-4" />
              Real-time
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <Brain className="w-4 h-4" />
              AI Analytics
            </TabsTrigger>
            <TabsTrigger value="alerts" className="gap-2">
              <Activity className="w-4 h-4" />
              Emergency
            </TabsTrigger>
            <TabsTrigger value="sources" className="gap-2">
              <Database className="w-4 h-4" />
              Nguồn dữ liệu
            </TabsTrigger>
            <TabsTrigger value="quality" className="gap-2">
              <Activity className="w-4 h-4" />
              Chất lượng
            </TabsTrigger>
            <TabsTrigger value="import-export" className="gap-2">
              <FileSpreadsheet className="w-4 h-4" />
              Import/Export
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Giám sát
            </TabsTrigger>
            <TabsTrigger value="ai-analytics" className="gap-2">
              <Brain className="w-4 h-4" />
              AI Analytics
            </TabsTrigger>
            <TabsTrigger value="ai-chatbot" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              AI Assistant
            </TabsTrigger>
            <TabsTrigger value="governance" className="gap-2">
              <Settings className="w-4 h-4" />
              Quản trị
            </TabsTrigger>
          </TabsList>

          <TabsContent value="realtime" className="space-y-6">
            <RealTimeSensorMonitor />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <AIAnalyticsDashboard />
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <EmergencyAlertCenter />
          </TabsContent>

          <TabsContent value="sources" className="space-y-6">
            {/* Category Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {Object.entries(dataCategories).map(([key, category]) => {
                const categoryDataSources = dataSources.filter(ds => ds.category === key);
                const connectedCount = categoryDataSources.filter(ds => ds.status === 'connected').length;
                
                return (
                  <Card key={key} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{category.icon}</span>
                        <div>
                          <h3 className="font-semibold text-sm">{category.name}</h3>
                          <p className="text-xs text-muted-foreground">{categoryDataSources.length} nguồn dữ liệu</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">{category.description}</p>
                      <div className="flex justify-between items-center">
                        <Badge variant={connectedCount > 0 ? "default" : "secondary"} className="text-xs">
                          {connectedCount}/{categoryDataSources.length} hoạt động
                        </Badge>
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                          Xem chi tiết
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Grouped Data Sources */}
            <div className="space-y-8">
              {Object.entries(dataCategories).map(([categoryKey, category]) => {
                const categoryDataSources = dataSources.filter(ds => ds.category === categoryKey);
                
                if (categoryDataSources.length === 0) return null;
                
                return (
                  <div key={categoryKey} className="space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b">
                      <span className="text-2xl">{category.icon}</span>
                      <div>
                        <h2 className="text-xl font-semibold">{category.name}</h2>
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {categoryDataSources.length} nguồn
                      </Badge>
                    </div>
                    
                    <DataSourceManager 
                      dataSources={categoryDataSources as any} 
                      onUpdate={(updatedSources) => {
                        // Cập nhật lại danh sách với dữ liệu mới
                        const otherCategorySources = dataSources.filter(ds => ds.category !== categoryKey);
                        const newDataSources = [...otherCategorySources, ...updatedSources as CategorizedDataSource[]];
                        handleDataSourcesUpdate(newDataSources);
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="quality" className="space-y-6">
            <DataQualityManager />
          </TabsContent>

          <TabsContent value="import-export" className="space-y-6">
            <DataImportExport />
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <DataMonitoringDashboard />
          </TabsContent>

          <TabsContent value="ai-analytics" className="space-y-6">
            <AIDataAnalytics />
          </TabsContent>

          <TabsContent value="ai-chatbot" className="space-y-6">
            <DataQueryChatbot />
          </TabsContent>

          <TabsContent value="governance" className="space-y-6">
            <DataGovernanceCompliance />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}