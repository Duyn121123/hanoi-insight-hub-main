import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { 
  Globe, 
  Play, 
  Pause, 
  RefreshCw, 
  Clock, 
  CheckCircle, 
  XCircle, 
  ExternalLink,
  Calendar,
  Tag,
  AlertTriangle,
  TrendingUp,
  Eye,
  Download,
  Settings,
  Plus
} from 'lucide-react';

interface CrawlJob {
  id: string;
  name: string;
  target_url: string;
  schedule_cron: string | null;
  is_active: boolean;
  last_run: string | null;
  next_run: string | null;
  run_count: number;
  success_count: number;
  error_count: number;
  last_error: string | null;
  config: any;
  created_at: string;
}

interface CrawledContent {
  id: string;
  url: string;
  title: string | null;
  content: string | null;
  summary: string | null;
  category: string | null;
  published_date: string | null;
  crawled_at: string;
  status: string;
  priority: number;
  tags: string[] | null;
  is_important: boolean;
  metadata: any;
}

export default function CrawlDataPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [jobs, setJobs] = useState<CrawlJob[]>([]);
  const [content, setContent] = useState<CrawledContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [crawling, setCrawling] = useState(false);
  const [manualUrl, setManualUrl] = useState('');
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  // Load data on component mount
  useEffect(() => {
    loadJobs();
    loadContent();
  }, []);

  const loadJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('crawl_jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Lỗi tải công việc crawl",
        description: error.message,
      });
    }
  };

  const loadContent = async () => {
    try {
      const { data, error } = await supabase
        .from('crawled_content')
        .select('*')
        .order('crawled_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setContent(data || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Lỗi tải nội dung",
        description: error.message,
      });
    }
  };

  const runCrawl = async (jobId?: string, url?: string) => {
    setCrawling(true);
    setProgress(0);
    
    try {
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90));
      }, 1000);

      const { data, error } = await supabase.functions.invoke('crawl-hanoi-data', {
        body: { 
          job_id: jobId,
          manual_url: url 
        }
      });

      clearInterval(progressInterval);
      setProgress(100);

      if (error) throw error;

      toast({
        title: "Crawl thành công",
        description: `Đã crawl được ${data.total_results} nội dung mới`,
      });

      // Reload data
      await loadContent();
      await loadJobs();
      
      if (url) setManualUrl('');

    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Lỗi crawl dữ liệu",
        description: error.message,
      });
    } finally {
      setCrawling(false);
      setProgress(0);
    }
  };

  const toggleJob = async (jobId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('crawl_jobs')
        .update({ is_active: !isActive })
        .eq('id', jobId);

      if (error) throw error;

      toast({
        title: "Cập nhật thành công",
        description: `Công việc crawl đã được ${!isActive ? 'kích hoạt' : 'tạm dừng'}`,
      });

      await loadJobs();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Lỗi cập nhật",
        description: error.message,
      });
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Chưa chạy';
    return new Date(dateString).toLocaleString('vi-VN');
  };

  const getCategoryBadge = (category: string | null) => {
    if (!category) return <Badge variant="outline">Chưa phân loại</Badge>;
    
    const categoryColors: { [key: string]: string } = {
      'văn bản pháp luật': 'bg-red-500 text-white',
      'tin tức': 'bg-blue-500 text-white',
      'dịch vụ công': 'bg-green-500 text-white',
      'môi trường': 'bg-emerald-500 text-white',
      'giao thông': 'bg-yellow-500 text-white',
      'y tế': 'bg-pink-500 text-white',
      'giáo dục': 'bg-purple-500 text-white'
    };

    return (
      <Badge className={categoryColors[category] || 'bg-gray-500 text-white'}>
        {category}
      </Badge>
    );
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Crawl dữ liệu Hà Nội
          </h1>
          <p className="text-muted-foreground">
            Thu thập và quản lý dữ liệu mới nhất từ trang chính thống của Hà Nội
          </p>
        </div>

        {/* Manual Crawl */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Crawl thủ công
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Input
                placeholder="https://hanoi.gov.vn/..."
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                className="flex-1"
              />
              <Button 
                onClick={() => runCrawl(undefined, manualUrl)}
                disabled={crawling || !manualUrl}
              >
                {crawling ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Đang crawl...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Crawl ngay
                  </>
                )}
              </Button>
            </div>
            
            {crawling && (
              <div className="space-y-2">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-muted-foreground">
                  Đang thu thập dữ liệu... {progress}%
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Tổng quan
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <Settings className="w-4 h-4" />
              Công việc crawl
            </TabsTrigger>
            <TabsTrigger value="content" className="gap-2">
              <Eye className="w-4 h-4" />
              Nội dung đã crawl
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tổng công việc</p>
                      <p className="text-2xl font-bold text-primary">{jobs.length}</p>
                      <p className="text-sm text-muted-foreground">
                        {jobs.filter(j => j.is_active).length} đang hoạt động
                      </p>
                    </div>
                    <Settings className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Nội dung đã crawl</p>
                      <p className="text-2xl font-bold text-green-600">{content.length}</p>
                      <p className="text-sm text-green-600">
                        {content.filter(c => c.is_important).length} quan trọng
                      </p>
                    </div>
                    <Eye className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Crawl thành công</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {jobs.reduce((sum, job) => sum + job.success_count, 0)}
                      </p>
                      <p className="text-sm text-blue-600">Tổng số lần chạy</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Lỗi crawl</p>
                      <p className="text-2xl font-bold text-red-600">
                        {jobs.reduce((sum, job) => sum + job.error_count, 0)}
                      </p>
                      <p className="text-sm text-red-600">Cần kiểm tra</p>
                    </div>
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Hành động nhanh</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <Button 
                    onClick={() => runCrawl()}
                    disabled={crawling}
                    className="flex-1"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Chạy tất cả công việc
                  </Button>
                  <Button variant="outline" onClick={loadContent} className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Tải lại dữ liệu
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Danh sách công việc crawl</h3>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Thêm công việc mới
              </Button>
            </div>

            <div className="grid gap-4">
              {jobs.map((job) => (
                <Card key={job.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold">{job.name}</h4>
                          <Badge variant={job.is_active ? "default" : "secondary"}>
                            {job.is_active ? 'Hoạt động' : 'Tạm dừng'}
                          </Badge>
                          {job.last_error && (
                            <Badge variant="destructive">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              Có lỗi
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">URL mục tiêu</p>
                            <div className="flex items-center gap-1">
                              <ExternalLink className="w-3 h-3" />
                              <a 
                                href={job.target_url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-primary hover:underline truncate"
                              >
                                {job.target_url}
                              </a>
                            </div>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Lịch chạy</p>
                            <p className="font-medium">
                              {job.schedule_cron || 'Chạy thủ công'}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Chạy lần cuối</p>
                            <p className="font-medium">
                              {formatDate(job.last_run)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="mt-4 flex gap-6 text-sm">
                          <div className="flex items-center gap-1">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span>{job.success_count} thành công</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <XCircle className="w-4 h-4 text-red-600" />
                            <span>{job.error_count} lỗi</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-blue-600" />
                            <span>{job.run_count} tổng lần chạy</span>
                          </div>
                        </div>

                        {job.last_error && (
                          <Alert variant="destructive" className="mt-4">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                              <strong>Lỗi gần nhất:</strong> {job.last_error}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => runCrawl(job.id)}
                          disabled={crawling}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleJob(job.id, job.is_active)}
                        >
                          {job.is_active ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Nội dung đã crawl ({content.length})</h3>
            </div>

            <div className="grid gap-4">
              {content.map((item) => (
                <Card key={item.id} className={item.is_important ? 'border-l-4 border-l-orange-500' : ''}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-lg">{item.title || 'Không có tiêu đề'}</h4>
                            {item.is_important && (
                              <Badge variant="destructive">
                                <AlertTriangle className="w-3 h-3 mr-1" />
                                Quan trọng
                              </Badge>
                            )}
                            {getCategoryBadge(item.category)}
                          </div>
                          
                          {item.summary && (
                            <p className="text-muted-foreground mb-3">
                              {item.summary}
                            </p>
                          )}
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>Crawl: {formatDate(item.crawled_at)}</span>
                            </div>
                            {item.published_date && (
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>Xuất bản: {formatDate(item.published_date)}</span>
                              </div>
                            )}
                          </div>
                          
                          {item.tags && item.tags.length > 0 && (
                            <div className="flex items-center gap-2 mt-3">
                              <Tag className="w-3 h-3" />
                              <div className="flex gap-1 flex-wrap">
                                {item.tags.slice(0, 5).map((tag, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                                {item.tags.length > 5 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{item.tags.length - 5} khác
                                  </Badge>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(item.url, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}