import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Settings, 
  Palette, 
  Bell, 
  Accessibility, 
  Monitor, 
  Download, 
  Upload,
  RotateCcw
} from 'lucide-react';
import { useUserPreferences } from '@/contexts/UserPreferencesContext';
import { toast } from '@/hooks/use-toast';

export default function UserPreferencesPanel() {
  const { preferences, updatePreferences, resetPreferences, exportPreferences, importPreferences } = useUserPreferences();
  const [importData, setImportData] = useState('');

  const handleExport = () => {
    const data = exportPreferences();
    navigator.clipboard.writeText(data);
    toast({
      title: "Đã sao chép",
      description: "Cài đặt đã được sao chép vào clipboard"
    });
  };

  const handleImport = () => {
    if (importPreferences(importData)) {
      toast({
        title: "Thành công",
        description: "Cài đặt đã được nhập thành công"
      });
      setImportData('');
    } else {
      toast({
        title: "Lỗi",
        description: "Không thể nhập cài đặt. Vui lòng kiểm tra dữ liệu.",
        variant: "destructive"
      });
    }
  };

  const handleReset = () => {
    resetPreferences();
    toast({
      title: "Đã đặt lại",
      description: "Tất cả cài đặt đã được đặt về mặc định"
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="w-6 h-6" />
        <h1 className="text-2xl font-bold">Cài đặt người dùng</h1>
      </div>

      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Giao diện
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Chủ đề</Label>
              <Select
                value={preferences.theme}
                onValueChange={(value) => updatePreferences({ theme: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Sáng</SelectItem>
                  <SelectItem value="dark">Tối</SelectItem>
                  <SelectItem value="system">Theo hệ thống</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Ngôn ngữ</Label>
              <Select
                value={preferences.language}
                onValueChange={(value) => updatePreferences({ language: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vi">Tiếng Việt</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Bố cục Dashboard</Label>
            <Select
              value={preferences.dashboardLayout}
              onValueChange={(value) => updatePreferences({ dashboardLayout: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Mặc định</SelectItem>
                <SelectItem value="compact">Gọn</SelectItem>
                <SelectItem value="detailed">Chi tiết</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Thông báo
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="browser-notifications">Trình duyệt</Label>
              <Switch
                id="browser-notifications"
                checked={preferences.notifications.browser}
                onCheckedChange={(checked) => 
                  updatePreferences({ 
                    notifications: { ...preferences.notifications, browser: checked }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications">Email</Label>
              <Switch
                id="email-notifications"
                checked={preferences.notifications.email}
                onCheckedChange={(checked) => 
                  updatePreferences({ 
                    notifications: { ...preferences.notifications, email: checked }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="sms-notifications">SMS</Label>
              <Switch
                id="sms-notifications"
                checked={preferences.notifications.sms}
                onCheckedChange={(checked) => 
                  updatePreferences({ 
                    notifications: { ...preferences.notifications, sms: checked }
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Danh mục thông báo</Label>
            <div className="flex flex-wrap gap-2">
              {['system', 'traffic', 'environment', 'security', 'reports'].map((category) => (
                <Badge
                  key={category}
                  variant={preferences.notifications.categories.includes(category) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => {
                    const categories = preferences.notifications.categories.includes(category)
                      ? preferences.notifications.categories.filter(c => c !== category)
                      : [...preferences.notifications.categories, category];
                    updatePreferences({
                      notifications: { ...preferences.notifications, categories }
                    });
                  }}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Accessibility className="w-5 h-5" />
            Khả năng tiếp cận
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="reduce-motion">Giảm chuyển động</Label>
              <Switch
                id="reduce-motion"
                checked={preferences.accessibility.reduceMotion}
                onCheckedChange={(checked) => 
                  updatePreferences({ 
                    accessibility: { ...preferences.accessibility, reduceMotion: checked }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="high-contrast">Độ tương phản cao</Label>
              <Switch
                id="high-contrast"
                checked={preferences.accessibility.highContrast}
                onCheckedChange={(checked) => 
                  updatePreferences({ 
                    accessibility: { ...preferences.accessibility, highContrast: checked }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="large-text">Chữ lớn</Label>
              <Switch
                id="large-text"
                checked={preferences.accessibility.largeText}
                onCheckedChange={(checked) => 
                  updatePreferences({ 
                    accessibility: { ...preferences.accessibility, largeText: checked }
                  })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dashboard Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="auto-refresh">Tự động làm mới</Label>
            <Switch
              id="auto-refresh"
              checked={preferences.dashboard.autoRefresh}
              onCheckedChange={(checked) => 
                updatePreferences({ 
                  dashboard: { ...preferences.dashboard, autoRefresh: checked }
                })
              }
            />
          </div>

          {preferences.dashboard.autoRefresh && (
            <div className="space-y-2">
              <Label>Khoảng thời gian làm mới (giây): {preferences.dashboard.refreshInterval}</Label>
              <Slider
                value={[preferences.dashboard.refreshInterval]}
                onValueChange={([value]) => 
                  updatePreferences({ 
                    dashboard: { ...preferences.dashboard, refreshInterval: value }
                  })
                }
                max={300}
                min={10}
                step={10}
                className="w-full"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Import/Export Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Sao lưu & Khôi phục</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={handleExport} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Xuất cài đặt
            </Button>
            <Button onClick={handleReset} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Đặt lại mặc định
            </Button>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Nhập cài đặt</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Dán dữ liệu cài đặt..."
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
              />
              <Button onClick={handleImport} disabled={!importData.trim()}>
                <Upload className="w-4 h-4 mr-2" />
                Nhập
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}