import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Users, 
  TrendingUp, 
  TrendingDown,
  Building, 
  DollarSign,
  Heart,
  GraduationCap,
  Car,
  TreePine,
  Zap,
  Shield,
  Eye,
  Download,
  Share2,
  Palette,
  BarChart3,
  PieChart,
  Activity,
  MapPin,
  Calendar,
  Clock,
  Award,
  Target,
  AlertCircle,
  CheckCircle2,
  Home,
  Factory,
  Copy,
  Mail,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronDown,
  Link,
  Smartphone,
  FileText,
  Code,
  Monitor,
  Tablet
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell,
  RadialBarChart,
  RadialBar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useToast } from '@/hooks/use-toast';

interface InfographicData {
  title: string;
  value: string | number;
  change: number;
  icon: any;
  color: string;
  bgColor: string;
  description: string;
}

interface ChartData {
  name: string;
  value: number;
  color: string;
  percentage?: number;
}

const cityOverviewData: InfographicData[] = [
  {
    title: 'Dân số thành phố',
    value: '8.2M',
    change: 1.2,
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    description: 'Tăng trưởng dân số ổn định'
  },
  {
    title: 'GDP per capita',
    value: '$4,250',
    change: 6.8,
    icon: DollarSign,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    description: 'Tăng trưởng kinh tế mạnh'
  },
  {
    title: 'Chỉ số hạnh phúc',
    value: '7.8/10',
    change: 2.1,
    icon: Heart,
    color: 'text-pink-600',
    bgColor: 'bg-pink-100',
    description: 'Người dân hài lòng với đời sống'
  },
  {
    title: 'Tỷ lệ học đại học',
    value: '42.5%',
    change: 3.4,
    icon: GraduationCap,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    description: 'Chất lượng giáo dục cao'
  },
  {
    title: 'Phương tiện công cộng',
    value: '89%',
    change: 5.2,
    icon: Car,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    description: 'Phủ sóng giao thông tốt'
  },
  {
    title: 'Độ phủ xanh',
    value: '38.2%',
    change: 1.8,
    icon: TreePine,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    description: 'Không gian xanh phát triển'
  }
];

const wardComparisonData: ChartData[] = [
  { name: 'Hoàn Kiếm', value: 92, color: '#3b82f6', percentage: 92 },
  { name: 'Ba Đình', value: 88, color: '#10b981', percentage: 88 },
  { name: 'Cầu Giấy', value: 85, color: '#f59e0b', percentage: 85 },
  { name: 'Đống Đa', value: 82, color: '#ef4444', percentage: 82 },
  { name: 'Hai Bà Trưng', value: 79, color: '#8b5cf6', percentage: 79 },
  { name: 'Thanh Xuân', value: 76, color: '#06b6d4', percentage: 76 }
];

const sectorData: ChartData[] = [
  { name: 'Dịch vụ', value: 45.8, color: '#3b82f6' },
  { name: 'Công nghiệp', value: 32.4, color: '#10b981' },
  { name: 'Xây dựng', value: 12.3, color: '#f59e0b' },
  { name: 'Nông nghiệp', value: 6.2, color: '#ef4444' },
  { name: 'Khác', value: 3.3, color: '#8b5cf6' }
];

const monthlyTrendData = [
  { month: 'T1', economy: 85, social: 78, environment: 72 },
  { month: 'T2', economy: 87, social: 80, environment: 74 },
  { month: 'T3', economy: 89, social: 82, environment: 76 },
  { month: 'T4', economy: 91, social: 84, environment: 78 },
  { month: 'T5', economy: 93, social: 85, environment: 79 },
  { month: 'T6', economy: 94, social: 87, environment: 81 }
];

const achievementData = [
  { 
    title: 'Thành phố thông minh',
    progress: 85,
    target: 90,
    status: 'Đang phát triển tốt',
    icon: Building,
    color: 'blue'
  },
  { 
    title: 'Năng lượng xanh',
    progress: 72,
    target: 80,
    status: 'Cần cải thiện',
    icon: Zap,
    color: 'green'
  },
  { 
    title: 'An ninh đô thị',
    progress: 92,
    target: 95,
    status: 'Xuất sắc',
    icon: Shield,
    color: 'red'
  },
  { 
    title: 'Chất lượng sống',
    progress: 88,
    target: 90,
    status: 'Tốt',
    icon: Heart,
    color: 'pink'
  }
];

export default function ReportInfographic() {
  const [selectedTheme, setSelectedTheme] = useState('modern');
  const [selectedPeriod, setSelectedPeriod] = useState('quarter');
  const [animationStep, setAnimationStep] = useState(0);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [embedSize, setEmbedSize] = useState({ width: '800', height: '600' });
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationStep(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleExport = (format: string) => {
    toast({
      title: "Xuất infographic thành công",
      description: `File ${format.toUpperCase()} đã được tải xuống`,
    });
  };

  const handleShare = () => {
    setShareDialogOpen(true);
  };

  const handleCopyLink = async () => {
    const currentUrl = window.location.href;
    const shareUrl = `${currentUrl}?report=infographic&period=${selectedPeriod}&theme=${selectedTheme}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Liên kết đã được sao chép",
        description: "Link chia sẻ infographic đã được sao chép vào clipboard",
      });
      setShareDialogOpen(false);
    } catch (err) {
      toast({
        title: "Lỗi sao chép",
        description: "Không thể sao chép link. Vui lòng thử lại.",
        variant: "destructive"
      });
    }
  };

  const handleSocialShare = (platform: string) => {
    const currentUrl = window.location.href;
    const shareUrl = `${currentUrl}?report=infographic&period=${selectedPeriod}&theme=${selectedTheme}`;
    const title = "Infographic Báo cáo Hà Nội - Thành phố thông minh";
    const description = "Khám phá dữ liệu phát triển bền vững của Hà Nội qua infographic trực quan";

    let shareLink = '';
    
    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'whatsapp':
        shareLink = `https://wa.me/?text=${encodeURIComponent(title + ' ' + shareUrl)}`;
        break;
      case 'email':
        shareLink = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description + '\n\n' + shareUrl)}`;
        break;
    }

    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400');
      toast({
        title: "Chia sẻ thành công",
        description: `Đã mở cửa sổ chia sẻ ${platform}`,
      });
      setShareDialogOpen(false);
    }
  };

  const generateEmbedCode = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const embedUrl = `${baseUrl}?embed=true&report=infographic&period=${selectedPeriod}&theme=${selectedTheme}`;
    
    return `<iframe 
  src="${embedUrl}" 
  width="${embedSize.width}" 
  height="${embedSize.height}" 
  frameborder="0" 
  scrolling="no"
  title="Infographic Báo cáo Hà Nội - Thành phố thông minh">
</iframe>`;
  };

  const handleCopyEmbedCode = async () => {
    const embedCode = generateEmbedCode();
    
    try {
      await navigator.clipboard.writeText(embedCode);
      toast({
        title: "Mã nhúng đã được sao chép",
        description: "Bạn có thể dán mã này vào website hoặc ứng dụng của mình",
      });
    } catch (err) {
      toast({
        title: "Lỗi sao chép",
        description: "Không thể sao chép mã nhúng. Vui lòng thử lại.",
        variant: "destructive"
      });
    }
  };

  const handleEmbedSizeChange = (type: 'width' | 'height', value: string) => {
    setEmbedSize(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const setPresetSize = (preset: string) => {
    switch (preset) {
      case 'small':
        setEmbedSize({ width: '600', height: '400' });
        break;
      case 'medium':
        setEmbedSize({ width: '800', height: '600' });
        break;
      case 'large':
        setEmbedSize({ width: '1200', height: '800' });
        break;
      case 'responsive':
        setEmbedSize({ width: '100%', height: '600' });
        break;
    }
  };
  const handleMobileShare = async () => {
    const currentUrl = window.location.href;
    const shareUrl = `${currentUrl}?report=infographic&period=${selectedPeriod}&theme=${selectedTheme}`;
    const title = "Infographic Báo cáo Hà Nội";
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: "Khám phá dữ liệu phát triển bền vững của Hà Nội",
          url: shareUrl,
        });
        toast({
          title: "Chia sẻ thành công",
          description: "Infographic đã được chia sẻ",
        });
        setShareDialogOpen(false);
      } catch (err) {
        console.log('Sharing failed:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const getColorByValue = (value: number) => {
    if (value >= 90) return 'text-green-600';
    if (value >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Xuất sắc': return 'bg-green-100 text-green-800';
      case 'Tốt': return 'bg-blue-100 text-blue-800';
      case 'Đang phát triển tốt': return 'bg-purple-100 text-purple-800';
      case 'Cần cải thiện': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Infographic - Báo cáo trực quan</h3>
          <p className="text-muted-foreground">
            Trình bày dữ liệu dưới dạng infographic sinh động và dễ hiểu
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={selectedTheme} onValueChange={setSelectedTheme}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Hiện đại</SelectItem>
              <SelectItem value="classic">Cổ điển</SelectItem>
              <SelectItem value="minimal">Tối giản</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm này</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Chia sẻ
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Chia sẻ Infographic
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="text-sm text-muted-foreground">
                  Chia sẻ báo cáo infographic này với đồng nghiệp và bạn bè
                </div>
                
                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={handleCopyLink} className="w-full">
                    <Copy className="w-4 h-4 mr-2" />
                    Sao chép link
                  </Button>
                  <Button variant="outline" onClick={handleMobileShare} className="w-full">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Chia sẻ mobile
                  </Button>
                </div>

                {/* Social Media */}
                <div className="space-y-2">
                  <div className="text-sm font-medium">Mạng xã hội</div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => handleSocialShare('facebook')}
                      className="w-full"
                    >
                      <Facebook className="w-4 h-4 mr-2" />
                      Facebook
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => handleSocialShare('twitter')}
                      className="w-full"
                    >
                      <Twitter className="w-4 h-4 mr-2" />
                      Twitter
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => handleSocialShare('linkedin')}
                      className="w-full"
                    >
                      <Linkedin className="w-4 h-4 mr-2" />
                      LinkedIn
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => handleSocialShare('whatsapp')}
                      className="w-full"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </div>

                {/* Email & Export */}
                <div className="space-y-2">
                  <div className="text-sm font-medium">Khác</div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => handleSocialShare('email')}
                      className="w-full"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full">
                          <Download className="w-4 h-4 mr-2" />
                          Xuất file
                          <ChevronDown className="w-3 h-3 ml-1" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleExport('png')}>
                          <FileText className="w-4 h-4 mr-2" />
                          Xuất PNG
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExport('pdf')}>
                          <FileText className="w-4 h-4 mr-2" />
                          Xuất PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExport('jpg')}>
                          <FileText className="w-4 h-4 mr-2" />
                          Xuất JPG
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Embed Code Section */}
                <div className="space-y-4">
                  <div className="text-sm font-medium flex items-center gap-2">
                    <Code className="w-4 h-4" />
                    Mã nhúng (Embed Code)
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-xs text-muted-foreground">
                      Sử dụng mã này để nhúng infographic vào website hoặc ứng dụng của bạn
                    </div>
                    
                    {/* Size Presets */}
                    <div className="flex flex-wrap gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setPresetSize('small')}
                        className="h-8"
                      >
                        <Smartphone className="w-3 h-3 mr-1" />
                        Nhỏ (600x400)
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setPresetSize('medium')}
                        className="h-8"
                      >
                        <Tablet className="w-3 h-3 mr-1" />
                        Vừa (800x600)
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setPresetSize('large')}
                        className="h-8"
                      >
                        <Monitor className="w-3 h-3 mr-1" />
                        Lớn (1200x800)
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setPresetSize('responsive')}
                        className="h-8"
                      >
                        Responsive
                      </Button>
                    </div>

                    {/* Custom Size Inputs */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="embed-width" className="text-xs">Chiều rộng</Label>
                        <div className="relative">
                          <input
                            id="embed-width"
                            type="text"
                            value={embedSize.width}
                            onChange={(e) => handleEmbedSizeChange('width', e.target.value)}
                            className="w-full px-2 py-1 text-sm border rounded"
                            placeholder="800"
                          />
                          <span className="absolute right-2 top-1 text-xs text-muted-foreground">px</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="embed-height" className="text-xs">Chiều cao</Label>
                        <div className="relative">
                          <input
                            id="embed-height"
                            type="text"
                            value={embedSize.height}
                            onChange={(e) => handleEmbedSizeChange('height', e.target.value)}
                            className="w-full px-2 py-1 text-sm border rounded"
                            placeholder="600"
                          />
                          <span className="absolute right-2 top-1 text-xs text-muted-foreground">px</span>
                        </div>
                      </div>
                    </div>

                    {/* Embed Code Display */}
                    <div className="space-y-2">
                      <Label className="text-xs">Mã nhúng:</Label>
                      <div className="relative">
                        <Textarea
                          value={generateEmbedCode()}
                          readOnly
                          className="text-xs font-mono bg-muted resize-none"
                          rows={6}
                        />
                        <Button
                          size="sm"
                          onClick={handleCopyEmbedCode}
                          className="absolute top-2 right-2 h-7"
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          Sao chép
                        </Button>
                      </div>
                    </div>

                    {/* Preview */}
                    <div className="space-y-2">
                      <Label className="text-xs">Xem trước:</Label>
                      <div className="border rounded p-2 bg-gray-50">
                        <div 
                          className="bg-white border rounded shadow-sm flex items-center justify-center text-xs text-muted-foreground"
                          style={{ 
                            width: embedSize.width === '100%' ? '100%' : `${Math.min(parseInt(embedSize.width) || 800, 400)}px`,
                            height: `${Math.min(parseInt(embedSize.height) || 600, 200)}px`
                          }}
                        >
                          Infographic Embed ({embedSize.width} × {embedSize.height})
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button onClick={() => handleExport('png')}>
            <Download className="w-4 h-4 mr-2" />
            Xuất PNG
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="comparison">So sánh</TabsTrigger>
          <TabsTrigger value="trends">Xu hướng</TabsTrigger>
          <TabsTrigger value="achievements">Thành tựu</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Hero Section */}
          <Card className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold">Hà Nội - Thành phố thông minh</h2>
                  <p className="text-blue-100 text-lg">Báo cáo phát triển bền vững Q2/2024</p>
                  <div className="flex items-center gap-4 mt-4">
                    <Badge variant="secondary" className="text-blue-600">
                      <Calendar className="w-3 h-3 mr-1" />
                      Cập nhật: {new Date().toLocaleDateString('vi-VN')}
                    </Badge>
                    <Badge variant="secondary" className="text-blue-600">
                      <MapPin className="w-3 h-3 mr-1" />
                      30 phường/xã
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">82.5</div>
                  <div className="text-blue-100">Chỉ số phát triển</div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">+2.3% so với quý trước</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cityOverviewData.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index} 
                  className={`relative overflow-hidden transition-all duration-500 hover:scale-105 ${
                    animationStep === index % 4 ? 'ring-2 ring-primary shadow-lg' : ''
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg ${item.bgColor}`}>
                        <Icon className={`w-6 h-6 ${item.color}`} />
                      </div>
                      <div className={`flex items-center gap-1 text-sm ${
                        item.change > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {item.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {Math.abs(item.change)}%
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="font-semibold text-sm text-muted-foreground">{item.title}</h3>
                      <p className="text-2xl font-bold">{item.value}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Stats Bar */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-2">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold">8.2M</div>
                  <div className="text-sm text-muted-foreground">Dân số</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <Building className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold">30</div>
                  <div className="text-sm text-muted-foreground">Phường/Xã</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-2">
                    <Factory className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold">2,450</div>
                  <div className="text-sm text-muted-foreground">Doanh nghiệp</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-2">
                    <Home className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold">3.2M</div>
                  <div className="text-sm text-muted-foreground">Hộ gia đình</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ward Comparison Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  So sánh theo phường/xã
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={wardComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Sector Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Cơ cấu kinh tế
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={(entry) => `${entry.name}: ${entry.value}%`}
                    >
                      {sectorData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle>Bảng so sánh chi tiết</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wardComparisonData.map((ward, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: ward.color }}></div>
                      <div>
                        <div className="font-semibold">{ward.name}</div>
                        <div className="text-sm text-muted-foreground">Chỉ số phát triển</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Progress value={ward.percentage} className="w-32" />
                      <div className={`text-lg font-bold ${getColorByValue(ward.value)}`}>
                        {ward.value}/100
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          {/* Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Xu hướng phát triển 6 tháng qua
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="economy" stroke="#3b82f6" strokeWidth={3} name="Kinh tế" />
                  <Line type="monotone" dataKey="social" stroke="#10b981" strokeWidth={3} name="Xã hội" />
                  <Line type="monotone" dataKey="environment" stroke="#f59e0b" strokeWidth={3} name="Môi trường" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Growth Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-10 h-10 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-600">+6.8%</div>
                <div className="text-sm text-muted-foreground">Tăng trưởng kinh tế</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-10 h-10 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-600">+2.1%</div>
                <div className="text-sm text-muted-foreground">Cải thiện xã hội</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-20 h-20 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <TreePine className="w-10 h-10 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-emerald-600">+1.8%</div>
                <div className="text-sm text-muted-foreground">Bảo vệ môi trường</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          {/* Achievement Progress */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievementData.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index} className="relative overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg bg-${achievement.color}-100`}>
                          <Icon className={`w-6 h-6 text-${achievement.color}-600`} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <Badge className={getStatusColor(achievement.status)}>
                            {achievement.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{achievement.progress}%</div>
                        <div className="text-sm text-muted-foreground">của {achievement.target}%</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Tiến độ hiện tại</span>
                        <span>{achievement.progress}/{achievement.target}%</span>
                      </div>
                      <Progress value={(achievement.progress / achievement.target) * 100} className="h-3" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Goals Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Mục tiêu phát triển 2024
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Hoàn thành số hóa 100% dịch vụ công</h4>
                    <p className="text-sm text-muted-foreground">Đã đạt 95% - dự kiến hoàn thành Q3/2024</p>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Sắp hoàn thành</Badge>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Triển khai 500 điểm IoT mới</h4>
                    <p className="text-sm text-muted-foreground">Đã triển khai 320 điểm - còn 180 điểm</p>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">Đang tiến hành</Badge>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Giảm 20% khí thải CO2</h4>
                    <p className="text-sm text-muted-foreground">Đã giảm 12% - cần đẩy mạnh năng lượng xanh</p>
                  </div>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">Cần tăng tốc</Badge>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Đạt top 10 thành phố thông minh ASEAN</h4>
                    <p className="text-sm text-muted-foreground">Hiện tại xếp hạng 12 - tiến bộ đáng kể</p>
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">Mục tiêu dài hạn</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}