import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Building, Shield, Users, MapPin } from 'lucide-react';
import hanoiBackground from '@/assets/hanoi-background.jpg';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('signin');
  const { signIn, signUp, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const { error } = await signIn(email, password);
    
    if (error) {
      if (error.message === 'Invalid login credentials') {
        setError('Email hoặc mật khẩu không đúng');
      } else {
        setError(error.message);
      }
      toast({
        variant: "destructive",
        title: "Lỗi đăng nhập",
        description: error.message === 'Invalid login credentials' 
          ? 'Email hoặc mật khẩu không đúng' 
          : error.message
      });
    } else {
      toast({
        title: "Đăng nhập thành công",
        description: "Chào mừng bạn đến với Smart Hanoi!",
      });
      navigate('/');
    }
    
    setLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    
    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }
    
    setLoading(true);
    setError('');
    setMessage('');
    
    const { error } = await signUp(email, password);
    
    if (error) {
      if (error.message === 'User already registered') {
        setError('Email này đã được đăng ký');
        toast({
          variant: "destructive",
          title: "Lỗi đăng ký",
          description: "Email này đã được đăng ký. Vui lòng sử dụng email khác hoặc đăng nhập.",
        });
      } else {
        setError(error.message);
        toast({
          variant: "destructive",
          title: "Lỗi đăng ký",
          description: error.message,
        });
      }
    } else {
      setMessage('Kiểm tra email để xác nhận tài khoản của bạn');
      setActiveTab('signin');
      setPassword('');
      setConfirmPassword('');
      toast({
        title: "Đăng ký thành công",
        description: "Kiểm tra email để xác nhận tài khoản của bạn",
      });
    }
    
    setLoading(false);
  };

  const clearForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setMessage('');
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex items-center justify-center p-4"
      style={{
        backgroundImage: `url(${hanoiBackground})`,
      }}
    >
      {/* Overlay để tạo độ tương phản */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/20 backdrop-blur-[2px]"></div>
      
      <div className="relative w-full max-w-4xl z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full"></div>
              <div className="relative p-4 rounded-xl bg-gradient-to-br from-card/90 to-card/70 border border-primary/30 backdrop-blur-sm shadow-2xl">
                <Building className="w-10 h-10 text-primary drop-shadow-lg" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent drop-shadow-sm">
                Smart Hanoi
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-primary via-secondary to-transparent rounded-full mt-1 drop-shadow-sm"></div>
            </div>
          </div>
          <p className="text-foreground/90 text-lg max-w-md mx-auto font-medium drop-shadow-sm">
            Hệ thống quản lý thông minh cho thành phố Hà Nội
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="group flex items-center gap-3 p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border/30 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 shadow-lg">
            <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/25 transition-colors duration-300 shadow-inner">
              <Shield className="w-6 h-6 text-primary drop-shadow-sm" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground drop-shadow-sm">Bảo mật cao</h3>
              <p className="text-sm text-foreground/70">Dữ liệu được mã hóa và bảo vệ</p>
            </div>
          </div>
          <div className="group flex items-center gap-3 p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border/30 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 shadow-lg">
            <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/25 transition-colors duration-300 shadow-inner">
              <Users className="w-6 h-6 text-primary drop-shadow-sm" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground drop-shadow-sm">Quản lý người dùng</h3>
              <p className="text-sm text-foreground/70">Phân quyền linh hoạt</p>
            </div>
          </div>
          <div className="group flex items-center gap-3 p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border/30 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 shadow-lg">
            <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/25 transition-colors duration-300 shadow-inner">
              <MapPin className="w-6 h-6 text-primary drop-shadow-sm" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground drop-shadow-sm">Theo dõi thời gian thực</h3>
              <p className="text-sm text-foreground/70">Dữ liệu cập nhật liên tục</p>
            </div>
          </div>
        </div>

        {/* Auth Card */}
        <Card className="max-w-md mx-auto backdrop-blur-md bg-card/85 border border-border/40 shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <CardTitle className="text-2xl font-bold text-foreground drop-shadow-sm">Đăng nhập / Đăng ký</CardTitle>
            <p className="text-sm text-foreground/80">
              Truy cập vào hệ thống quản lý thông minh
            </p>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={(value) => {
              setActiveTab(value);
              clearForm();
            }} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted/50">
                <TabsTrigger value="signin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Đăng nhập
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Đăng ký
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="signin" className="space-y-4">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email" className="text-sm font-medium">Email</Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-11 bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signin-password" className="text-sm font-medium">Mật khẩu</Label>
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-11 bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  {error && (
                    <Alert variant="destructive" className="border-destructive/50">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  {message && (
                    <Alert className="border-primary/50 bg-primary/5">
                      <AlertDescription className="text-primary">{message}</AlertDescription>
                    </Alert>
                  )}
                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200" 
                    disabled={loading}
                  >
                    {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-email" className="text-sm font-medium">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-11 bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password" className="text-sm font-medium">Mật khẩu</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      className="h-11 bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password" className="text-sm font-medium">Xác nhận mật khẩu</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={6}
                      className="h-11 bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  {error && (
                    <Alert variant="destructive" className="border-destructive/50">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  {message && (
                    <Alert className="border-primary/50 bg-primary/5">
                      <AlertDescription className="text-primary">{message}</AlertDescription>
                    </Alert>
                  )}
                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200" 
                    disabled={loading}
                  >
                    {loading ? 'Đang tạo tài khoản...' : 'Đăng ký'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="text-center mt-8 space-y-2">
          <p className="text-sm text-foreground/70 drop-shadow-sm">
            Bằng việc đăng nhập, bạn đồng ý với điều khoản sử dụng của chúng tôi
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-foreground/60">
            <span>Powered by</span>
            <span className="font-semibold text-primary drop-shadow-sm">Smart Hanoi Platform</span>
          </div>
        </div>
      </div>
    </div>
  );
}