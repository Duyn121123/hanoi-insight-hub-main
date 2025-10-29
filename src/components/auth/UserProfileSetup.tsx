import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { User, Building, Phone } from 'lucide-react';

interface UserProfileSetupProps {
  onComplete: () => void;
}

export default function UserProfileSetup({ onComplete }: UserProfileSetupProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    display_name: '',
    phone: '',
    position: '',
    department: '',
    bio: ''
  });
  
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError('');

    try {
      const { error: updateError } = await supabase
        .from('profiles')
        .upsert({
          user_id: user.id,
          display_name: formData.display_name || user.email?.split('@')[0],
          phone: formData.phone,
          position: formData.position,
          department: formData.department,
          bio: formData.bio,
          updated_at: new Date().toISOString()
        });

      if (updateError) {
        throw updateError;
      }

      toast({
        title: "Hồ sơ đã được cập nhật",
        description: "Thông tin của bạn đã được lưu thành công!",
      });

      onComplete();
    } catch (error: any) {
      setError(error.message);
      toast({
        variant: "destructive",
        title: "Lỗi cập nhật hồ sơ",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background/95 to-primary/5">
      <Card className="w-full max-w-md backdrop-blur-md bg-card/90 border border-border/50 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto p-3 rounded-full bg-primary/10 w-fit">
            <User className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Hoàn thiện hồ sơ</CardTitle>
          <p className="text-sm text-muted-foreground">
            Vui lòng cung cấp thêm thông tin để hoàn thiện hồ sơ của bạn
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="display_name" className="text-sm font-medium">
                Tên hiển thị *
              </Label>
              <Input
                id="display_name"
                placeholder="Nguyễn Văn A"
                value={formData.display_name}
                onChange={(e) => handleInputChange('display_name', e.target.value)}
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                <div className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  Số điện thoại
                </div>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+84 xxx xxx xxx"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="position" className="text-sm font-medium">
                Chức vụ
              </Label>
              <Input
                id="position"
                placeholder="Kỹ sư phần mềm"
                value={formData.position}
                onChange={(e) => handleInputChange('position', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="department" className="text-sm font-medium">
                <div className="flex items-center gap-1">
                  <Building className="w-4 h-4" />
                  Phòng ban
                </div>
              </Label>
              <Input
                id="department"
                placeholder="Phòng Công nghệ thông tin"
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio" className="text-sm font-medium">
                Giới thiệu bản thân
              </Label>
              <Textarea
                id="bio"
                placeholder="Mô tả ngắn về bản thân và kinh nghiệm..."
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                className="min-h-[80px] resize-none"
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleSkip}
                className="flex-1"
                disabled={loading}
              >
                Bỏ qua
              </Button>
              <Button
                type="submit"
                className="flex-1"
                disabled={loading}
              >
                {loading ? 'Đang lưu...' : 'Lưu hồ sơ'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}