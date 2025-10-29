import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  Database, 
  Play, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  RefreshCw,
  Plus,
  Trash2,
  Eye
} from 'lucide-react';

interface CrawlJob {
  id: string;
  name: string;
  target_url: string;
  is_active: boolean;
  last_run: string | null;
  next_run: string | null;
  run_count: number;
  success_count: number;
  error_count: number;
  schedule_cron: string | null;
}

interface CrawledContent {
  id: string;
  url: string;
  title: string;
  content: string;
  summary: string;
  crawled_at: string;
  category: string;
  tags: string[];
  status: string;
}

interface CrawlDataPanelProps {
  onDataUpdate?: (data: CrawledContent[]) => void;
}

export const CrawlDataPanel = ({ onDataUpdate }: CrawlDataPanelProps) => {
  const { toast } = useToast();
  const [jobs, setJobs] = useState<CrawlJob[]>([]);
  const [crawledContent, setCrawledContent] = useState<CrawledContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningJob, setRunningJob] = useState<string | null>(null);

  useEffect(() => {
    loadJobs();
    loadCrawledContent();
  }, []);

  const loadJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('crawl_jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error('Error loading crawl jobs:', error);
      toast({
        title: "Lỗi",
        description: "Không thể tải danh sách crawl jobs",
        variant: "destructive",
      });
    }
  };

  const loadCrawledContent = async () => {
    try {
      const { data, error } = await supabase
        .from('crawled_content')
        .select('*')
        .order('crawled_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setCrawledContent(data || []);
      
      // Notify parent component about data update
      if (onDataUpdate) {
        onDataUpdate(data || []);
      }
    } catch (error) {
      console.error('Error loading crawled content:', error);
      toast({
        title: "Lỗi",
        description: "Không thể tải dữ liệu đã crawl",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const runCrawlJob = async (jobId: string) => {
    setRunningJob(jobId);
    
    try {
      const { data, error } = await supabase.functions.invoke('crawl-hanoi-data', {
        body: { jobId }
      });

      if (error) throw error;

      toast({
        title: "Thành công",
        description: "Đã khởi chạy crawl job",
      });

      // Reload data after a short delay
      setTimeout(() => {
        loadJobs();
        loadCrawledContent();
      }, 2000);

    } catch (error) {
      console.error('Error running crawl job:', error);
      toast({
        title: "Lỗi",
        description: "Không thể chạy crawl job",
        variant: "destructive",
      });
    } finally {
      setRunningJob(null);
    }
  };

  const runAllJobs = async () => {
    setRunningJob('all');
    
    try {
      const { data, error } = await supabase.functions.invoke('crawl-hanoi-data', {
        body: { runAll: true }
      });

      if (error) throw error;

      toast({
        title: "Thành công",
        description: "Đã khởi chạy tất cả crawl jobs",
      });

      setTimeout(() => {
        loadJobs();
        loadCrawledContent();
      }, 3000);

    } catch (error) {
      console.error('Error running all jobs:', error);
      toast({
        title: "Lỗi",
        description: "Không thể chạy tất cả jobs",
        variant: "destructive",
      });
    } finally {
      setRunningJob(null);
    }
  };

  const getJobStatusBadge = (job: CrawlJob) => {
    if (!job.is_active) {
      return <Badge variant="secondary">Không hoạt động</Badge>;
    }
    
    if (job.error_count > job.success_count) {
      return <Badge variant="destructive">Có lỗi</Badge>;
    }
    
    if (job.success_count > 0) {
      return <Badge variant="default" className="bg-green-100 text-green-600">Hoạt động tốt</Badge>;
    }
    
    return <Badge variant="outline">Chưa chạy</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Thu thập Dữ liệu</h3>
          <p className="text-muted-foreground">Crawl dữ liệu từ website chính thức Hà Nội</p>
        </div>
        <Button
          onClick={runAllJobs}
          disabled={runningJob !== null}
          className="bg-primary text-primary-foreground"
        >
          {runningJob === 'all' ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
          {runningJob === 'all' ? 'Đang chạy...' : 'Chạy tất cả'}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng Jobs</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobs.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đang hoạt động</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobs.filter(j => j.is_active).length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tài liệu</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{crawledContent.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tỷ lệ thành công</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {jobs.length > 0 ? 
                Math.round((jobs.reduce((acc, job) => acc + job.success_count, 0) / 
                           jobs.reduce((acc, job) => acc + job.run_count, 0) || 0) * 100) : 0}%
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Crawl Jobs */}
        <Card>
          <CardHeader>
            <CardTitle>Crawl Jobs</CardTitle>
            <CardDescription>Quản lý các job thu thập dữ liệu</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-3">
                {jobs.map((job) => (
                  <Card key={job.id} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{job.name}</h4>
                      {getJobStatusBadge(job)}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">{job.target_url}</p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                      <span>Chạy: {job.run_count} lần</span>
                      <span>Thành công: {job.success_count}</span>
                      <span>Lỗi: {job.error_count}</span>
                    </div>
                    
                    {job.last_run && (
                      <p className="text-xs text-muted-foreground mb-3">
                        Chạy cuối: {new Date(job.last_run).toLocaleString('vi-VN')}
                      </p>
                    )}
                    
                    <Button
                      size="sm"
                      onClick={() => runCrawlJob(job.id)}
                      disabled={runningJob !== null || !job.is_active}
                      className="w-full"
                    >
                      {runningJob === job.id ? <RefreshCw className="mr-2 h-3 w-3 animate-spin" /> : <Play className="mr-2 h-3 w-3" />}
                      {runningJob === job.id ? 'Đang chạy...' : 'Chạy ngay'}
                    </Button>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Recent Crawled Content */}
        <Card>
          <CardHeader>
            <CardTitle>Dữ liệu Thu thập Gần đây</CardTitle>
            <CardDescription>Nội dung mới nhất từ hanoi.gov.vn</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-3">
                {crawledContent.slice(0, 10).map((item) => (
                  <Card key={item.id} className="p-3">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-medium text-sm line-clamp-2">
                        {item.title || 'Không có tiêu đề'}
                      </h5>
                      <Badge variant="outline" className="text-xs">
                        {item.category || 'Tổng quát'}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                      {item.summary || item.content?.substring(0, 100) + '...'}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{new Date(item.crawled_at).toLocaleDateString('vi-VN')}</span>
                      <div className="flex flex-wrap gap-1">
                        {item.tags?.slice(0, 2).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};