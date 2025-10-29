import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Users, 
  Plus, 
  Search, 
  Shield,
  UserCheck,
  UserX,
  Settings,
  Eye,
  Edit,
  Trash,
  Key,
  Lock,
  Unlock,
  Calendar,
  Mail,
  Phone,
  AlertTriangle,
  Clock,
  History,
  Smartphone,
  Globe,
  Download
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'operator' | 'viewer';
  department: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
  createdAt: string;
  permissions: string[];
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isSystemRole: boolean;
}

const permissions = [
  'dashboard.view',
  'data.view',
  'data.edit',
  'data.delete',
  'analytics.view',
  'map.view',
  'reports.view',
  'reports.create',
  'alerts.view',
  'alerts.manage',
  'settings.view',
  'settings.edit',
  'users.view',
  'users.manage'
];

const roles: Role[] = [
  {
    id: 'admin',
    name: 'Quản trị viên',
    description: 'Toàn quyền quản lý hệ thống',
    permissions: permissions,
    userCount: 3,
    isSystemRole: true
  },
  {
    id: 'manager',
    name: 'Quản lý cấp cao',
    description: 'Quản lý dữ liệu và báo cáo',
    permissions: permissions.filter(p => !p.includes('users') && !p.includes('settings.edit')),
    userCount: 8,
    isSystemRole: true
  },
  {
    id: 'operator',
    name: 'Nhân viên vận hành',
    description: 'Xem và chỉnh sửa dữ liệu',
    permissions: ['dashboard.view', 'data.view', 'data.edit', 'analytics.view', 'map.view', 'alerts.view'],
    userCount: 15,
    isSystemRole: false
  },
  {
    id: 'viewer',
    name: 'Người xem',
    description: 'Chỉ xem thông tin',
    permissions: ['dashboard.view', 'data.view', 'analytics.view', 'map.view'],
    userCount: 23,
    isSystemRole: false
  }
];

const users: User[] = [
  {
    id: 'user001',
    name: 'Nguyễn Văn An',
    email: 'admin@hanoi.gov.vn',
    phone: '+84 912 345 678',
    role: 'admin',
    department: 'UBND TP Hà Nội',
    status: 'active',
    lastLogin: '2024-08-05T15:30:00Z',
    createdAt: '2024-01-15T08:00:00Z',
    permissions: permissions
  },
  {
    id: 'user002',
    name: 'Trần Thị Bình',
    email: 'binh.tran@hanoi.gov.vn',
    phone: '+84 913 456 789',
    role: 'manager',
    department: 'Sở TT&TT',
    status: 'active',
    lastLogin: '2024-08-05T14:20:00Z',
    createdAt: '2024-02-01T09:00:00Z',
    permissions: roles.find(r => r.id === 'manager')?.permissions || []
  },
  {
    id: 'user003',
    name: 'Lê Văn Cường',
    email: 'cuong.le@hanoi.gov.vn',
    phone: '+84 914 567 890',
    role: 'operator',
    department: 'Sở GTVT',
    status: 'active',
    lastLogin: '2024-08-05T13:15:00Z',
    createdAt: '2024-03-10T10:30:00Z',
    permissions: roles.find(r => r.id === 'operator')?.permissions || []
  },
  {
    id: 'user004',
    name: 'Phạm Thị Diệp',
    email: 'diep.pham@hanoi.gov.vn',
    phone: '+84 915 678 901',
    role: 'viewer',
    department: 'Sở Y tế',
    status: 'inactive',
    lastLogin: '2024-08-03T16:45:00Z',
    createdAt: '2024-04-05T14:00:00Z',
    permissions: roles.find(r => r.id === 'viewer')?.permissions || []
  }
];

export default function UserManagement() {
  const [selectedTab, setSelectedTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [userList, setUserList] = useState(users);
  
  // Security settings state
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    passwordComplexity: 'high',
    sessionTimeout: 30,
    loginAttempts: 5,
    requireEmailVerification: true,
    allowPasswordReset: true,
    auditLogging: true,
    ipWhitelist: false,
    deviceTracking: true
  });
  
  const [passwordPolicy, setPasswordPolicy] = useState({
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    expireDays: 90,
    historyCount: 12
  });

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-red-500 text-white">Quản trị viên</Badge>;
      case 'manager':
        return <Badge className="bg-blue-500 text-white">Quản lý</Badge>;
      case 'operator':
        return <Badge className="bg-green-500 text-white">Vận hành</Badge>;
      case 'viewer':
        return <Badge variant="outline">Xem</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 text-white">Hoạt động</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Không hoạt động</Badge>;
      case 'suspended':
        return <Badge variant="destructive">Tạm khóa</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const filteredUsers = userList.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Quản lý người dùng & phân quyền
            </h1>
            <p className="text-muted-foreground">
              Quản lý tài khoản người dùng, phân quyền và bảo mật hệ thống
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Shield className="w-4 h-4" />
              Kiểm tra bảo mật
            </Button>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Thêm người dùng
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tổng người dùng</p>
                  <p className="text-2xl font-bold text-blue-600">{userList.length}</p>
                  <p className="text-sm text-success">+3 tuần này</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500/10 to-green-600/10 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Đang hoạt động</p>
                  <p className="text-2xl font-bold text-green-600">
                    {userList.filter(u => u.status === 'active').length}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {Math.round((userList.filter(u => u.status === 'active').length / userList.length) * 100)}% tổng số
                  </p>
                </div>
                <UserCheck className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Vai trò</p>
                  <p className="text-2xl font-bold text-orange-600">{roles.length}</p>
                  <p className="text-sm text-muted-foreground">
                    {roles.filter(r => r.isSystemRole).length} hệ thống
                  </p>
                </div>
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Đăng nhập hôm nay</p>
                  <p className="text-2xl font-bold text-purple-600">87</p>
                  <p className="text-sm text-success">+12% so với hôm qua</p>
                </div>
                <Key className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users" className="gap-2">
              <Users className="w-4 h-4" />
              Người dùng
            </TabsTrigger>
            <TabsTrigger value="roles" className="gap-2">
              <Shield className="w-4 h-4" />
              Vai trò & Quyền
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Lock className="w-4 h-4" />
              Bảo mật
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Tìm kiếm người dùng..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant={selectedRole === 'all' ? 'default' : 'outline'}
                      onClick={() => setSelectedRole('all')}
                    >
                      Tất cả
                    </Button>
                    {roles.map((role) => (
                      <Button
                        key={role.id}
                        variant={selectedRole === role.id ? 'default' : 'outline'}
                        onClick={() => setSelectedRole(role.id)}
                      >
                        {role.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Users List */}
            <Card>
              <CardHeader>
                <CardTitle>Danh sách người dùng ({filteredUsers.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold">{user.name}</h4>
                              {getRoleBadge(user.role)}
                              {getStatusBadge(user.status)}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Liên hệ</p>
                                <p className="flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  {user.email}
                                </p>
                                <p className="flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  {user.phone}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Phòng ban</p>
                                <p className="font-medium">{user.department}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Đăng nhập gần nhất</p>
                                <p className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {new Date(user.lastLogin).toLocaleString('vi-VN')}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            {user.status === 'active' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roles" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quản lý vai trò và quyền hạn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {roles.map((role) => (
                    <Card key={role.id} className="transition-all duration-300 hover:shadow-medium">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{role.name}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                          </div>
                          <div className="flex gap-2">
                            {role.isSystemRole && (
                              <Badge variant="outline">Hệ thống</Badge>
                            )}
                            <Badge variant="secondary">{role.userCount} người</Badge>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-sm font-medium mb-2">
                            Quyền hạn ({role.permissions.length})
                          </p>
                          <div className="max-h-32 overflow-y-auto space-y-1">
                            {role.permissions.map((permission, index) => (
                              <div key={index} className="text-xs bg-accent/20 px-2 py-1 rounded">
                                {permission}
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Edit className="w-4 h-4 mr-1" />
                            Chỉnh sửa
                          </Button>
                          {!role.isSystemRole && (
                            <Button size="sm" variant="outline">
                              <Trash className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            {/* Security Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-green-200 bg-green-50/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Trạng thái bảo mật</p>
                      <p className="text-2xl font-bold text-green-600">Tốt</p>
                      <p className="text-sm text-green-600">87/100 điểm</p>
                    </div>
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-orange-200 bg-orange-50/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Đăng nhập thất bại</p>
                      <p className="text-2xl font-bold text-orange-600">23</p>
                      <p className="text-sm text-orange-600">24h qua</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-blue-200 bg-blue-50/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Sessions hoạt động</p>
                      <p className="text-2xl font-bold text-blue-600">142</p>
                      <p className="text-sm text-blue-600">Hiện tại</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Authentication Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5" />
                  Cài đặt xác thực
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Xác thực 2 yếu tố (2FA)</p>
                          <p className="text-sm text-muted-foreground">Bắt buộc cho tất cả tài khoản admin</p>
                        </div>
                      </div>
                      <Switch 
                        checked={securitySettings.twoFactorAuth}
                        onCheckedChange={(value) => setSecuritySettings(prev => ({...prev, twoFactorAuth: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Xác thực email</p>
                        <p className="text-sm text-muted-foreground">Yêu cầu xác thực email khi đăng ký</p>
                      </div>
                      <Switch 
                        checked={securitySettings.requireEmailVerification}
                        onCheckedChange={(value) => setSecuritySettings(prev => ({...prev, requireEmailVerification: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Cho phép đặt lại mật khẩu</p>
                        <p className="text-sm text-muted-foreground">Người dùng có thể tự đặt lại mật khẩu</p>
                      </div>
                      <Switch 
                        checked={securitySettings.allowPasswordReset}
                        onCheckedChange={(value) => setSecuritySettings(prev => ({...prev, allowPasswordReset: value}))}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Thời gian timeout phiên (phút)</Label>
                      <Input 
                        type="number" 
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings(prev => ({...prev, sessionTimeout: parseInt(e.target.value)}))}
                        min="5"
                        max="480"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Số lần đăng nhập thất bại tối đa</Label>
                      <Input 
                        type="number" 
                        value={securitySettings.loginAttempts}
                        onChange={(e) => setSecuritySettings(prev => ({...prev, loginAttempts: parseInt(e.target.value)}))}
                        min="3"
                        max="10"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Mức độ phức tạp mật khẩu</Label>
                      <Select 
                        value={securitySettings.passwordComplexity}
                        onValueChange={(value) => setSecuritySettings(prev => ({...prev, passwordComplexity: value}))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Thấp - Chỉ yêu cầu 6 ký tự</SelectItem>
                          <SelectItem value="medium">Trung bình - 8 ký tự, có số</SelectItem>
                          <SelectItem value="high">Cao - 8 ký tự, số, chữ hoa, ký tự đặc biệt</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Password Policy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5" />
                  Chính sách mật khẩu
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Độ dài tối thiểu</Label>
                      <Input 
                        type="number" 
                        value={passwordPolicy.minLength}
                        onChange={(e) => setPasswordPolicy(prev => ({...prev, minLength: parseInt(e.target.value)}))}
                        min="6"
                        max="20"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Thời gian hết hạn (ngày)</Label>
                      <Input 
                        type="number" 
                        value={passwordPolicy.expireDays}
                        onChange={(e) => setPasswordPolicy(prev => ({...prev, expireDays: parseInt(e.target.value)}))}
                        min="30"
                        max="365"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Số mật khẩu cũ nhớ</Label>
                      <Input 
                        type="number" 
                        value={passwordPolicy.historyCount}
                        onChange={(e) => setPasswordPolicy(prev => ({...prev, historyCount: parseInt(e.target.value)}))}
                        min="3"
                        max="24"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Yêu cầu chữ hoa</p>
                      <Switch 
                        checked={passwordPolicy.requireUppercase}
                        onCheckedChange={(value) => setPasswordPolicy(prev => ({...prev, requireUppercase: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Yêu cầu chữ thường</p>
                      <Switch 
                        checked={passwordPolicy.requireLowercase}
                        onCheckedChange={(value) => setPasswordPolicy(prev => ({...prev, requireLowercase: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Yêu cầu số</p>
                      <Switch 
                        checked={passwordPolicy.requireNumbers}
                        onCheckedChange={(value) => setPasswordPolicy(prev => ({...prev, requireNumbers: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Yêu cầu ký tự đặc biệt</p>
                      <Switch 
                        checked={passwordPolicy.requireSpecialChars}
                        onCheckedChange={(value) => setPasswordPolicy(prev => ({...prev, requireSpecialChars: value}))}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Monitoring */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="w-5 h-5" />
                  Giám sát hệ thống
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Globe className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Ghi log audit</p>
                          <p className="text-sm text-muted-foreground">Ghi lại tất cả hoạt động của người dùng</p>
                        </div>
                      </div>
                      <Switch 
                        checked={securitySettings.auditLogging}
                        onCheckedChange={(value) => setSecuritySettings(prev => ({...prev, auditLogging: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Theo dõi thiết bị</p>
                        <p className="text-sm text-muted-foreground">Theo dõi thiết bị đăng nhập</p>
                      </div>
                      <Switch 
                        checked={securitySettings.deviceTracking}
                        onCheckedChange={(value) => setSecuritySettings(prev => ({...prev, deviceTracking: value}))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Danh sách IP cho phép</p>
                        <p className="text-sm text-muted-foreground">Chỉ cho phép IP trong danh sách</p>
                      </div>
                      <Switch 
                        checked={securitySettings.ipWhitelist}
                        onCheckedChange={(value) => setSecuritySettings(prev => ({...prev, ipWhitelist: value}))}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Cảnh báo bảo mật gần đây:</strong>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• 15:30 - Phát hiện 5 lần đăng nhập thất bại từ IP 192.168.1.100</li>
                          <li>• 14:22 - Tài khoản admin@hanoi.gov.vn đăng nhập từ thiết bị mới</li>
                          <li>• 12:15 - Phát hiện truy cập bất thường từ quốc gia nước ngoài</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        Xuất audit log
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        Xem chi tiết
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Save Settings */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Lưu cài đặt bảo mật</h4>
                    <p className="text-sm text-muted-foreground">
                      Các thay đổi sẽ có hiệu lực ngay lập tức
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">Khôi phục mặc định</Button>
                    <Button>Lưu thay đổi</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}