-- Create table for storing crawled content from hanoi.gov.vn
CREATE TABLE public.crawled_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  title TEXT,
  content TEXT,
  summary TEXT,
  category TEXT,
  published_date TIMESTAMP WITH TIME ZONE,
  crawled_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'active',
  priority INTEGER DEFAULT 1,
  tags TEXT[],
  metadata JSONB DEFAULT '{}',
  created_by UUID REFERENCES auth.users(id),
  is_important BOOLEAN DEFAULT false
);

-- Enable Row Level Security
ALTER TABLE public.crawled_content ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view crawled content" 
ON public.crawled_content 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "System can manage crawled content" 
ON public.crawled_content 
FOR ALL 
USING (true);

-- Create indexes for better performance
CREATE INDEX idx_crawled_content_url ON public.crawled_content(url);
CREATE INDEX idx_crawled_content_category ON public.crawled_content(category);
CREATE INDEX idx_crawled_content_crawled_at ON public.crawled_content(crawled_at DESC);
CREATE INDEX idx_crawled_content_published_date ON public.crawled_content(published_date DESC);
CREATE INDEX idx_crawled_content_is_important ON public.crawled_content(is_important);

-- Create table for crawl jobs and scheduling
CREATE TABLE public.crawl_jobs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  target_url TEXT NOT NULL,
  schedule_cron TEXT, -- For scheduling (e.g., '0 */6 * * *' for every 6 hours)
  is_active BOOLEAN DEFAULT true,
  last_run TIMESTAMP WITH TIME ZONE,
  next_run TIMESTAMP WITH TIME ZONE,
  run_count INTEGER DEFAULT 0,
  success_count INTEGER DEFAULT 0,
  error_count INTEGER DEFAULT 0,
  last_error TEXT,
  config JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);

-- Enable RLS for crawl jobs
ALTER TABLE public.crawl_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage crawl jobs" 
ON public.crawl_jobs 
FOR ALL 
USING (auth.uid() IS NOT NULL);

-- Create trigger for updating updated_at
CREATE TRIGGER update_crawled_content_updated_at
BEFORE UPDATE ON public.crawled_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_crawl_jobs_updated_at
BEFORE UPDATE ON public.crawl_jobs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default crawl job for Hanoi government website
INSERT INTO public.crawl_jobs (name, target_url, schedule_cron, config) VALUES 
('Hà Nội - Trang chủ chính thống', 'https://hanoi.gov.vn/', '0 */2 * * *', '{"max_pages": 10, "include_subdomains": true, "priority_keywords": ["tin tức", "thông báo", "quyết định", "chỉ thị", "nghị quyết"]}'),
('Hà Nội - Tin tức', 'https://hanoi.gov.vn/tin-tuc-su-kien', '0 */1 * * *', '{"max_pages": 5, "priority_keywords": ["khẩn cấp", "quan trọng", "mới nhất"]}'),
('Hà Nội - Văn bản pháp luật', 'https://hanoi.gov.vn/van-ban-phap-luat', '0 */4 * * *', '{"max_pages": 3, "priority_keywords": ["quyết định", "chỉ thị", "nghị quyết", "thông tư"]}')