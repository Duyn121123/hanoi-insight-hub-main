import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Shield, 
  AlertTriangle, 
  Lock, 
  Eye, 
  Network, 
  Cpu, 
  Database, 
  Globe, 
  Activity,
  TrendingUp,
  Download,
  RefreshCw
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for cybersecurity monitoring
const securityMetrics = [
  { name: 'Mức độ An toàn Tổng thể', value: 87, status: 'good', trend: '+2.3%' },
  { name: 'Phát hiện Mối đe dọa', value: 156, status: 'warning', trend: '+12%' },
  { name: 'Sự cố Bảo mật', value: 3, status: 'critical', trend: '-25%' },
  { name: 'Tường lửa Hoạt động', value: 99.8, status: 'good', trend: '+0.1%' }
];

const threats = [
  { id: 'T001', type: 'Malware', severity: 'high', source: '192.168.1.105', target: 'Web Server', time: '14:23:45', status: 'blocked' },
  { id: 'T002', type: 'Phishing', severity: 'medium', source: 'External', target: 'Email System', time: '14:18:32', status: 'quarantined' },
  { id: 'T003', type: 'DDoS', severity: 'critical', source: 'Multiple IPs', target: 'Main Gateway', time: '14:15:12', status: 'mitigating' },
  { id: 'T004', type: 'Unauthorized Access', severity: 'high', source: '10.0.0.45', target: 'Database', time: '14:10:28', status: 'investigating' }
];

const vulnerabilities = [
  { id: 'V001', system: 'Web Portal', type: 'SQL Injection', severity: 'high', discovered: '2024-01-20', status: 'patching' },
  { id: 'V002', system: 'IoT Sensors', type: 'Weak Authentication', severity: 'medium', discovered: '2024-01-19', status: 'planned' },
  { id: 'V003', system: 'Database', type: 'Privilege Escalation', severity: 'critical', discovered: '2024-01-18', status: 'patched' }
];

const networkTraffic = [
  { time: '00:00', normal: 2300, suspicious: 45, blocked: 12 },
  { time: '04:00', normal: 1800, suspicious: 32, blocked: 8 },
  { time: '08:00', normal: 4500, suspicious: 78, blocked: 23 },
  { time: '12:00', normal: 6200, suspicious: 134, blocked: 45 },
  { time: '16:00', normal: 5800, suspicious: 167, blocked: 67 },
  { time: '20:00', normal: 3900, suspicious: 89, blocked: 34 }
];

const incidentTypes = [
  { name: 'Malware', value: 35, color: '#EF4444' },
  { name: 'Phishing', value: 28, color: '#F59E0B' },
  { name: 'DDoS', value: 20, color: '#10B981' },
  { name: 'Data Breach', value: 12, color: '#3B82F6' },
  { name: 'Khác', value: 5, color: '#8B5CF6' }
];

const systemHealth = [
  { system: 'Firewall', status: 99.9, alerts: 2, lastUpdate: '2 phút trước' },
  { system: 'IDS/IPS', status: 98.5, alerts: 5, lastUpdate: '1 phút trước' },
  { system: 'Antivirus', status: 97.2, alerts: 8, lastUpdate: '3 phút trước' },
  { system: 'SIEM', status: 99.1, alerts: 3, lastUpdate: '1 phút trước' }
];

export default function CybersecurityMonitoring() {
  const [isLive, setIsLive] = useState(true);
  const [selectedTab, setSelectedTab] = useState('overview');

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Badge variant="destructive">Nghiêm trọng</Badge>;
      case 'high':
        return <Badge variant="destructive" className="bg-orange-500">Cao</Badge>;
      case 'medium':
        return <Badge variant="secondary" className="bg-yellow-500">Trung bình</Badge>;
      case 'low':
        return <Badge variant="outline">Thấp</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'blocked':
        return <Badge variant="default" className="bg-green-500">Đã chặn</Badge>;
      case 'quarantined':
        return <Badge variant="secondary" className="bg-blue-500">Cách ly</Badge>;
      case 'mitigating':
        return <Badge variant="secondary" className="bg-yellow-500">Đang xử lý</Badge>;
      case 'investigating':
        return <Badge variant="outline">Điều tra</Badge>;
      case 'patched':
        return <Badge variant="default" className="bg-green-500">Đã vá</Badge>;
      case 'patching':
        return <Badge variant="secondary" className="bg-blue-500">Đang vá</Badge>;
      case 'planned':
        return <Badge variant="outline">Đã lên kế hoạch</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getMetricColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Giám sát An ninh Mạng</h1>
          <p className="text-muted-foreground">Phát hiện và phòng chống mối đe dọa an ninh mạng</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsLive(!isLive)}>
            <Activity className={`w-4 h-4 mr-2 ${isLive ? 'text-green-500' : 'text-gray-500'}`} />
            {isLive ? 'Đang Live' : 'Tạm dừng'}
          </Button>
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Làm mới
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Báo cáo
          </Button>
        </div>
      </div>

      {/* Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {securityMetrics.map((metric, index) => {
          const icons = [Shield, AlertTriangle, Lock, Network];
          const Icon = icons[index];
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}{metric.name.includes('Mức độ') || metric.name.includes('Hoạt động') ? '%' : ''}</div>
                <p className={`text-xs ${getMetricColor(metric.status)}`}>
                  {metric.trend} so với tháng trước
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Critical Alerts */}
      {threats.some(t => t.severity === 'critical') && (
        <Alert className="border-red-500 bg-red-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Cảnh báo Mối đe dọa Nghiêm trọng!</AlertTitle>
          <AlertDescription>
            Phát hiện {threats.filter(t => t.severity === 'critical').length} mối đe dọa nghiêm trọng. 
            Cần xử lý ngay lập tức.
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="threats">Mối đe dọa</TabsTrigger>
          <TabsTrigger value="vulnerabilities">Lỗ hổng</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Lưu lượng Mạng Thời gian Thực</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={networkTraffic}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="normal" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="suspicious" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="blocked" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân loại Sự cố</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={incidentTypes}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {incidentTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Tình trạng Hệ thống Bảo mật</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {systemHealth.map((system, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{system.system}</h4>
                      <p className="text-sm text-muted-foreground">Cập nhật: {system.lastUpdate}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{system.status}%</p>
                        <p className="text-xs text-muted-foreground">Hoạt động</p>
                      </div>
                      <Badge variant="outline" className="text-yellow-600">
                        {system.alerts} cảnh báo
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="threats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mối đe dọa Phát hiện Gần đây</CardTitle>
              <CardDescription>Danh sách các mối đe dọa được phát hiện trong 24 giờ qua</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {threats.map((threat) => (
                  <Card key={threat.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{threat.type}</h4>
                          {getSeverityBadge(threat.severity)}
                          {getStatusBadge(threat.status)}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p><span className="font-medium">Nguồn:</span> {threat.source}</p>
                            <p><span className="font-medium">Đích:</span> {threat.target}</p>
                          </div>
                          <div>
                            <p><span className="font-medium">Thời gian:</span> {threat.time}</p>
                            <p><span className="font-medium">ID:</span> {threat.id}</p>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Chi tiết
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vulnerabilities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quản lý Lỗ hổng Bảo mật</CardTitle>
              <CardDescription>Theo dõi và khắc phục các lỗ hổng bảo mật được phát hiện</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vulnerabilities.map((vuln) => (
                  <Card key={vuln.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{vuln.type}</h4>
                          {getSeverityBadge(vuln.severity)}
                          {getStatusBadge(vuln.status)}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p><span className="font-medium">Hệ thống:</span> {vuln.system}</p>
                            <p><span className="font-medium">Phát hiện:</span> {vuln.discovered}</p>
                          </div>
                          <div>
                            <p><span className="font-medium">ID:</span> {vuln.id}</p>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Xử lý
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Xu hướng Mối đe dọa</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={networkTraffic}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="suspicious" stroke="#F59E0B" name="Khả nghi" />
                    <Line type="monotone" dataKey="blocked" stroke="#EF4444" name="Đã chặn" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hiệu quả Phòng thủ</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Tỷ lệ Phát hiện</span>
                    <span className="font-bold">94.2%</span>
                  </div>
                  <Progress value={94.2} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span>Tỷ lệ Chặn thành công</span>
                    <span className="font-bold">98.7%</span>
                  </div>
                  <Progress value={98.7} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span>Thời gian Phản ứng TB</span>
                    <span className="font-bold">2.3s</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}