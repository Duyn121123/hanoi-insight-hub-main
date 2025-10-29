import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const firecrawlApiKey = Deno.env.get('FIRECRAWL_API_KEY')!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface CrawlJob {
  id: string;
  name: string;
  target_url: string;
  config: any;
}

interface CrawlResult {
  url: string;
  title?: string;
  content?: string;
  summary?: string;
  category?: string;
  published_date?: string;
  tags?: string[];
  metadata?: any;
  is_important?: boolean;
}

// Extract important keywords and determine priority
function analyzeContent(content: string, title: string): { 
  summary: string; 
  category: string; 
  tags: string[]; 
  is_important: boolean;
  priority: number;
} {
  const importantKeywords = [
    'khẩn cấp', 'quan trọng', 'quyết định', 'chỉ thị', 'nghị quyết', 
    'thông báo', 'công bố', 'ban hành', 'phê duyệt', 'triển khai',
    'covid', 'dịch bệnh', 'cảnh báo', 'nguy hiểm', 'an toàn'
  ];

  const categories = {
    'văn bản pháp luật': ['quyết định', 'chỉ thị', 'nghị quyết', 'thông tư', 'văn bản'],
    'tin tức': ['tin tức', 'sự kiện', 'hoạt động', 'hội nghị'],
    'dịch vụ công': ['dịch vụ', 'thủ tục', 'giấy tờ', 'đăng ký'],
    'môi trường': ['môi trường', 'ô nhiễm', 'xanh', 'sạch'],
    'giao thông': ['giao thông', 'đường', 'phương tiện', 'tắc nghẽn'],
    'y tế': ['y tế', 'bệnh viện', 'sức khỏe', 'chăm sóc'],
    'giáo dục': ['giáo dục', 'trường học', 'học sinh', 'sinh viên']
  };

  const text = (title + ' ' + content).toLowerCase();
  let category = 'tin tức chung';
  let priority = 1;
  let is_important = false;
  
  // Determine category
  for (const [cat, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      category = cat;
      break;
    }
  }

  // Check for important keywords
  const foundImportantKeywords = importantKeywords.filter(keyword => text.includes(keyword));
  if (foundImportantKeywords.length > 0) {
    is_important = true;
    priority = Math.min(foundImportantKeywords.length + 2, 5);
  }

  // Extract tags (simple word frequency analysis)
  const words = text.split(/\s+/).filter(word => word.length > 3);
  const wordCount: { [key: string]: number } = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  const tags = Object.entries(wordCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);

  // Generate summary (first 300 characters)
  const summary = content.length > 300 ? content.substring(0, 300) + '...' : content;

  return { summary, category, tags, is_important, priority };
}

// Crawl a single URL using Firecrawl
async function crawlUrl(url: string): Promise<any> {
  console.log(`Starting crawl for: ${url}`);
  
  try {
    const response = await fetch('https://api.firecrawl.dev/v0/scrape', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${firecrawlApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: url,
        formats: ['markdown', 'html'],
        includeTags: ['title', 'h1', 'h2', 'h3', 'p', 'article', 'time'],
        excludeTags: ['nav', 'footer', 'aside', 'script', 'style'],
        waitFor: 3000,
        timeout: 30000
      }),
    });

    if (!response.ok) {
      throw new Error(`Firecrawl API error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    console.log(`Successfully crawled: ${url}`);
    return result;
  } catch (error) {
    console.error(`Error crawling ${url}:`, error);
    throw error;
  }
}

// Process crawled data and save to database
async function processCrawlResult(data: any, jobId: string): Promise<CrawlResult[]> {
  const results: CrawlResult[] = [];
  
  if (!data.success || !data.data) {
    console.log('No valid data returned from crawl');
    return results;
  }

  const crawledData = data.data;
  const title = crawledData.metadata?.title || 'Không có tiêu đề';
  const content = crawledData.markdown || crawledData.html || '';
  const url = crawledData.metadata?.sourceURL || crawledData.url;

  if (!content || content.length < 100) {
    console.log('Content too short, skipping');
    return results;
  }

  // Analyze content
  const analysis = analyzeContent(content, title);
  
  // Extract published date (try multiple formats)
  let published_date = null;
  const dateRegex = /(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4})|(\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2})/g;
  const dateMatch = content.match(dateRegex);
  if (dateMatch && dateMatch[0]) {
    try {
      published_date = new Date(dateMatch[0]).toISOString();
    } catch (e) {
      console.log('Could not parse date:', dateMatch[0]);
    }
  }

  const result: CrawlResult = {
    url,
    title,
    content: content.substring(0, 10000), // Limit content length
    summary: analysis.summary,
    category: analysis.category,
    published_date,
    tags: analysis.tags,
    metadata: {
      job_id: jobId,
      firecrawl_metadata: crawledData.metadata,
      word_count: content.split(/\s+/).length,
      crawl_timestamp: new Date().toISOString()
    },
    is_important: analysis.is_important
  };

  results.push(result);
  return results;
}

// Save crawl results to database
async function saveCrawlResults(results: CrawlResult[]): Promise<void> {
  if (results.length === 0) return;

  console.log(`Saving ${results.length} crawl results to database`);
  
  // Check for existing URLs to avoid duplicates
  const urls = results.map(r => r.url);
  const { data: existing } = await supabase
    .from('crawled_content')
    .select('url')
    .in('url', urls);

  const existingUrls = new Set(existing?.map(item => item.url) || []);
  const newResults = results.filter(r => !existingUrls.has(r.url));

  if (newResults.length === 0) {
    console.log('No new content to save (all URLs already exist)');
    return;
  }

  const { error } = await supabase
    .from('crawled_content')
    .insert(newResults);

  if (error) {
    console.error('Error saving crawl results:', error);
    throw error;
  }

  console.log(`Successfully saved ${newResults.length} new crawl results`);
}

// Update job statistics
async function updateJobStats(jobId: string, success: boolean, error?: string): Promise<void> {
  const updateData: any = {
    last_run: new Date().toISOString(),
    run_count: 1, // This would need to be incremented in a real implementation
  };

  if (success) {
    updateData.success_count = 1;
    updateData.last_error = null;
  } else {
    updateData.error_count = 1;
    updateData.last_error = error;
  }

  const { error: updateError } = await supabase
    .from('crawl_jobs')
    .update(updateData)
    .eq('id', jobId);

  if (updateError) {
    console.error('Error updating job stats:', updateError);
  }
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { job_id, manual_url } = await req.json();
    
    let jobsToProcess: CrawlJob[] = [];

    if (manual_url) {
      // Manual crawl of a specific URL
      jobsToProcess = [{
        id: 'manual',
        name: 'Manual crawl',
        target_url: manual_url,
        config: { max_pages: 1 }
      }];
    } else if (job_id) {
      // Specific job
      const { data: job, error } = await supabase
        .from('crawl_jobs')
        .select('*')
        .eq('id', job_id)
        .eq('is_active', true)
        .single();

      if (error || !job) {
        throw new Error(`Job not found: ${job_id}`);
      }
      jobsToProcess = [job];
    } else {
      // All active jobs
      const { data: jobs, error } = await supabase
        .from('crawl_jobs')
        .select('*')
        .eq('is_active', true);

      if (error) {
        throw new Error(`Error fetching jobs: ${error.message}`);
      }
      jobsToProcess = jobs || [];
    }

    console.log(`Processing ${jobsToProcess.length} crawl jobs`);
    
    const allResults: CrawlResult[] = [];
    const jobResults: any[] = [];

    for (const job of jobsToProcess) {
      try {
        console.log(`Processing job: ${job.name} - ${job.target_url}`);
        
        const crawlData = await crawlUrl(job.target_url);
        const results = await processCrawlResult(crawlData, job.id);
        
        allResults.push(...results);
        await updateJobStats(job.id, true);
        
        jobResults.push({
          job_id: job.id,
          job_name: job.name,
          url: job.target_url,
          success: true,
          results_count: results.length
        });
        
      } catch (error) {
        console.error(`Error processing job ${job.name}:`, error);
        await updateJobStats(job.id, false, error.message);
        
        jobResults.push({
          job_id: job.id,
          job_name: job.name,
          url: job.target_url,
          success: false,
          error: error.message
        });
      }
    }

    // Save all results to database
    if (allResults.length > 0) {
      await saveCrawlResults(allResults);
    }

    return new Response(JSON.stringify({
      success: true,
      message: `Processed ${jobsToProcess.length} jobs`,
      jobs_processed: jobResults,
      total_results: allResults.length,
      new_content_saved: allResults.length
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in crawl-hanoi-data function:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});