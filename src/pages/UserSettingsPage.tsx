import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { 
  Settings, 
  Lock, 
  Bell, 
  Shield, 
  Globe, 
  Eye, 
  Smartphone, 
  Mail,
  Loader2,
  AlertTriangle
} from 'lucide-react';

export default function UserSettingsPage() {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: false,
    weeklyReports: true,
    emergencyAlerts: true
  });
  
  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    activityStatus: false,
    dataSharing: false
  });

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        variant: "destructive",
        title: "Lỗi",
        description: "Mật khẩu xác nhận không khớp"
      });
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      toast({
        variant: "destructive", 
        title: "Lỗi",
        description: "Mật khẩu mới phải có ít nhất 6 ký tự"
      });
      return;
    }

    setLoading(true);
    
    // Simulate password change API call
    setTimeout(() => {
      setLoading(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      
      toast({
        title: "Thành công",
        description: "Mật khẩu đã được cập nhật"
      });
    }, 1500);
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
    
    toast({
      title: "Cài đặt đã lưu",
      description: "Tùy chọn thông báo đã được cập nhật"
    });
  };

  const handlePrivacyChange = (key: string, value: boolean) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }));
    
    toast({
      title: "Cài đặt đã lưu", 
      description: "Tùy chọn quyền riêng tư đã được cập nhật"
    });
  };

  const handleAccountDeletion = () => {
    // This would typically show a confirmation dialog
    toast({
      variant: "destructive",
      title: "Chức năng chưa khả dụng",
      description: "Vui lòng liên hệ quản trị viên để xóa tài khoản"
    });
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Cài đặt tài khoản
          </h1>
          <p className="text-muted-foreground">
            Quản lý cài đặt cá nhân, bảo mật và quyền riêng tư
          </p>
        </div>

        <div className="grid gap-6">
          {/* Account Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Bảo mật tài khoản
              </CardTitle>
              <CardDescription>
                Thay đổi mật khẩu và cài đặt bảo mật
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Email đăng nhập</Label>
                <Input value={user?.email || ''} disabled className="bg-muted" />
                <p className="text-xs text-muted-foreground">
                  Email không thể thay đổi. Liên hệ quản trị viên nếu cần hỗ trợ.
                </p>
              </div>
              
              <Separator />
              
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <h4 className="font-medium">Đổi mật khẩu</h4>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData(prev => ({
                        ...prev,
                        currentPassword: e.target.value
                      }))}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">Mật khẩu mới</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData(prev => ({
                        ...prev,
                        newPassword: e.target.value
                      }))}
                      required
                      minLength={6}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData(prev => ({
                        ...prev,
                        confirmPassword: e.target.value
                      }))}
                      required
                      minLength={6}
                    />
                  </div>
                </div>
                
                <Button type="submit" disabled={loading} className="min-w-[120px]">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Đang cập nhật...
                    </>
                  ) : (
                    'Đổi mật khẩu'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Thông báo
              </CardTitle>
              <CardDescription>
                Cài đặt cách bạn nhận thông báo từ hệ thống
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Email thông báo</p>
                      <p className="text-sm text-muted-foreground">Nhận thông báo qua email</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.emailNotifications}
                    onCheckedChange={(value) => handleNotificationChange('emailNotifications', value)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Thông báo đẩy</p>
                      <p className="text-sm text-muted-foreground">Nhận thông báo trên trình duyệt</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.pushNotifications}
                    onCheckedChange={(value) => handleNotificationChange('pushNotifications', value)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">SMS thông báo</p>
                      <p className="text-sm text-muted-foreground">Nhận tin nhắn SMS quan trọng</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.smsNotifications}
                    onCheckedChange={(value) => handleNotificationChange('smsNotifications', value)}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Báo cáo hàng tuần</p>
                    <p className="text-sm text-muted-foreground">Nhận tóm tắt hoạt động hệ thống</p>
                  </div>
                  <Switch
                    checked={notifications.weeklyReports}
                    onCheckedChange={(value) => handleNotificationChange('weeklyReports', value)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Cảnh báo khẩn cấp</p>
                    <p className="text-sm text-muted-foreground">Thông báo sự cố và tình huống khẩn cấp</p>
                  </div>
                  <Switch
                    checked={notifications.emergencyAlerts}
                    onCheckedChange={(value) => handleNotificationChange('emergencyAlerts', value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Quyền riêng tư
              </CardTitle>
              <CardDescription>
                Kiểm soát thông tin cá nhân và dữ liệu
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Eye className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Hiển thị hồ sơ</p>
                      <p className="text-sm text-muted-foreground">Cho phép người khác xem thông tin cơ bản</p>
                    </div>
                  </div>
                  <Switch
                    checked={privacy.profileVisibility}
                    onCheckedChange={(value) => handlePrivacyChange('profileVisibility', value)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Trạng thái hoạt động</p>
                    <p className="text-sm text-muted-foreground">Hiển thị khi bạn đang trực tuyến</p>
                  </div>
                  <Switch
                    checked={privacy.activityStatus}
                    onCheckedChange={(value) => handlePrivacyChange('activityStatus', value)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Chia sẻ dữ liệu</p>
                    <p className="text-sm text-muted-foreground">Cho phép chia sẻ dữ liệu cho nghiên cứu</p>
                  </div>
                  <Switch
                    checked={privacy.dataSharing}
                    onCheckedChange={(value) => handlePrivacyChange('dataSharing', value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="w-5 h-5" />
                Vùng nguy hiểm
              </CardTitle>
              <CardDescription>
                Các hành động không thể hoàn tác
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="mb-3">
                  Việc xóa tài khoản sẽ xóa vĩnh viễn tất cả dữ liệu của bạn và không thể khôi phục.
                </AlertDescription>
                <Button 
                  variant="destructive" 
                  onClick={handleAccountDeletion}
                  className="mt-2"
                >
                  Xóa tài khoản
                </Button>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}