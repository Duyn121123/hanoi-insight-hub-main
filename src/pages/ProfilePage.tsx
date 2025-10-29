import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { useProfile } from '@/hooks/useProfile';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Phone, Building, MapPin, FileText, Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { profile, loading: profileLoading, updateProfile } = useProfile();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    display_name: profile?.display_name || '',
    phone: profile?.phone || '',
    position: profile?.position || '',
    department: profile?.department || '',
    bio: profile?.bio || ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Update form data when profile loads
  React.useEffect(() => {
    if (profile) {
      setFormData({
        display_name: profile.display_name || '',
        phone: profile.phone || '',
        position: profile.position || '',
        department: profile.department || '',
        bio: profile.bio || ''
      });
    }
  }, [profile]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data, error } = await updateProfile(formData);

    if (error) {
      setError(error.message);
      toast({
        variant: "destructive",
        title: "Lỗi cập nhật",
        description: error.message,
      });
    } else {
      toast({
        title: "Cập nhật thành công",
        description: "Thông tin hồ sơ đã được lưu",
      });
    }

    setLoading(false);
  };

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8">
          <CardContent className="flex items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Đang tải thông tin hồ sơ...</span>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Thông tin cá nhân
          </h1>
          <p className="text-muted-foreground">
            Quản lý thông tin hồ sơ và cài đặt tài khoản của bạn
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Overview */}
          <Card className="lg:col-span-1">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                <User className="w-12 h-12 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">
                {profile?.display_name || user?.email?.split('@')[0] || 'Người dùng'}
              </CardTitle>
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                {user?.email}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              
              {profile?.position && (
                <div className="flex items-center gap-3">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{profile.position}</p>
                    {profile.department && (
                      <p className="text-xs text-muted-foreground">{profile.department}</p>
                    )}
                  </div>
                </div>
              )}
              
              {profile?.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm">{profile.phone}</p>
                </div>
              )}
              
              <div className="pt-4 text-xs text-muted-foreground">
                <p>Tài khoản được tạo: {new Date(profile?.created_at || '').toLocaleDateString('vi-VN')}</p>
                <p>Cập nhật lần cuối: {new Date(profile?.updated_at || '').toLocaleDateString('vi-VN')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Profile Form */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Chỉnh sửa thông tin
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="display_name">Tên hiển thị *</Label>
                    <Input
                      id="display_name"
                      placeholder="Nhập tên hiển thị"
                      value={formData.display_name}
                      onChange={(e) => handleInputChange('display_name', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="0123 456 789"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="position">Chức vụ</Label>
                    <Input
                      id="position"
                      placeholder="Nhập chức vụ"
                      value={formData.position}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="department">Phòng ban</Label>
                    <Input
                      id="department"
                      placeholder="Nhập phòng ban"
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Giới thiệu</Label>
                  <Textarea
                    id="bio"
                    placeholder="Viết một vài dòng giới thiệu về bản thân..."
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={4}
                  />
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex justify-end gap-3 pt-4">
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => {
                      setFormData({
                        display_name: profile?.display_name || '',
                        phone: profile?.phone || '',
                        position: profile?.position || '',
                        department: profile?.department || '',
                        bio: profile?.bio || ''
                      });
                    }}
                  >
                    Đặt lại
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="min-w-[120px]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Đang lưu...
                      </>
                    ) : (
                      'Lưu thay đổi'
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}