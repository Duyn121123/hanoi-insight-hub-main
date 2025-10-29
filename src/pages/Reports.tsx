import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  MapPin, 
  Settings,
  Calendar,
  History,
  Clock,
  Users,
  TrendingUp,
  BarChart3,
  Eye
} from 'lucide-react';
import ReportByWard from '@/components/reports/ReportByWard';
import ReportGenerator from '@/components/reports/ReportGenerator';
import ReportHistory from '@/components/reports/ReportHistory';
import ReportInfographic from '@/components/reports/ReportInfographic';

export default function Reports() {
  const [selectedTab, setSelectedTab] = useState('ward-reports');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Hệ thống Báo cáo
            </h1>
            <p className="text-muted-foreground">
              Báo cáo theo phường/xã với nhiều định dạng xem và xuất dữ liệu
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Lập lịch báo cáo
            </Button>
            <Button variant="outline" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Thống kê tổng quan
            </Button>
            <Button className="gap-2">
              <FileText className="w-4 h-4" />
              Tạo báo cáo mới
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Tổng báo cáo</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-500/10 to-green-600/10 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Phường/Xã theo dõi</p>
                  <p className="text-2xl font-bold">28</p>
                </div>
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Báo cáo tự động</p>
                  <p className="text-2xl font-bold">42</p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Người dùng</p>
                  <p className="text-2xl font-bold">89</p>
                </div>
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="ward-reports" className="gap-2">
              <MapPin className="w-4 h-4" />
              Báo cáo theo phường/xã
            </TabsTrigger>
            <TabsTrigger value="generator" className="gap-2">
              <Settings className="w-4 h-4" />
              Tạo báo cáo
            </TabsTrigger>
            <TabsTrigger value="infographic" className="gap-2">
              <Eye className="w-4 h-4" />
              Infographic
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History className="w-4 h-4" />
              Lịch sử báo cáo
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ward-reports" className="space-y-6">
            <ReportByWard />
          </TabsContent>

          <TabsContent value="generator" className="space-y-6">
            <ReportGenerator />
          </TabsContent>

          <TabsContent value="infographic" className="space-y-6">
            <ReportInfographic />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <ReportHistory />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}