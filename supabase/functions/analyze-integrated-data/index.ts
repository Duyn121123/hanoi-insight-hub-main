import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { crawledData, socialData, analysisType } = await req.json();
    
    console.log('Starting integrated analysis for', crawledData?.length, 'crawled items and', socialData?.length, 'social posts');

    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Prepare data for analysis
    const analysisContext = {
      officialContent: crawledData?.slice(0, 5).map(item => ({
        title: item.title,
        content: item.content?.substring(0, 1000),
        summary: item.summary,
        tags: item.tags,
        date: item.crawled_at
      })) || [],
      socialReactions: socialData?.map(post => ({
        content: post.content,
        sentiment: post.sentiment,
        topics: post.topics,
        platform: post.platform,
        engagement: post.engagement
      })) || []
    };

    let insights = [];

    if (openAIApiKey) {
      // Use OpenAI for advanced analysis
      const prompt = `
        Bạn là chuyên gia phân tích chính sách và dư luận công chúng của Hà Nội.
        
        DỮ LIỆU CHÍNH THỨC:
        ${JSON.stringify(analysisContext.officialContent, null, 2)}
        
        PHẢN ỨNG MẠNG XÃ HỘI:
        ${JSON.stringify(analysisContext.socialReactions, null, 2)}
        
        Hãy phân tích và đưa ra các insight về:
        1. Tương quan giữa chính sách chính thức và phản ứng công chúng
        2. Các chủ đề được quan tâm cao
        3. Sentiment về các chính sách cụ thể
        4. Khuyến nghị cho chiến lược truyền thông
        5. Cảnh báo về các vấn đề tiềm ẩn
        
        Trả về JSON format:
        {
          "insights": [
            {
              "id": "string",
              "type": "correlation|trend|alert|recommendation",
              "title": "string",
              "description": "string",
              "confidence": number (0-100),
              "sources": ["string"],
              "priority": "high|medium|low",
              "actionItems": ["string"]
            }
          ]
        }
      `;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openAIApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'Bạn là chuyên gia phân tích chính sách và dư luận công chúng. Trả về JSON hợp lệ.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 2000
        }),
      });

      if (response.ok) {
        const aiResult = await response.json();
        const aiContent = aiResult.choices[0].message.content;
        
        try {
          const parsedResult = JSON.parse(aiContent);
          insights = parsedResult.insights || [];
          console.log('AI analysis completed, generated', insights.length, 'insights');
        } catch (parseError) {
          console.error('Error parsing AI response:', parseError);
          // Fallback to rule-based analysis
          insights = generateRuleBasedInsights(analysisContext);
        }
      } else {
        console.error('OpenAI API error:', response.status);
        insights = generateRuleBasedInsights(analysisContext);
      }
    } else {
      console.log('No OpenAI API key, using rule-based analysis');
      insights = generateRuleBasedInsights(analysisContext);
    }

    // Save analysis results
    const { error: saveError } = await supabase
      .from('ai_analytics_results')
      .insert({
        analysis_type: 'integrated_monitoring',
        analysis_name: 'Crawl + Social Media Analysis',
        data_source: 'hanoi_gov_social_media',
        input_parameters: {
          crawled_items: crawledData?.length || 0,
          social_posts: socialData?.length || 0,
          analysis_type: analysisType
        },
        results: {
          insights: insights,
          summary: {
            total_insights: insights.length,
            high_priority: insights.filter(i => i.priority === 'high').length,
            correlations_found: insights.filter(i => i.type === 'correlation').length
          }
        },
        confidence_score: insights.length > 0 ? 
          insights.reduce((acc, i) => acc + (i.confidence || 0), 0) / insights.length : 0
      });

    if (saveError) {
      console.error('Error saving analysis results:', saveError);
    }

    return new Response(JSON.stringify({ 
      success: true, 
      insights: insights,
      summary: {
        total_insights: insights.length,
        analysis_completed_at: new Date().toISOString()
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in integrated analysis:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message,
      insights: generateRuleBasedInsights({
        officialContent: [],
        socialReactions: []
      })
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

function generateRuleBasedInsights(context: any) {
  const insights = [];
  
  // Analyze sentiment correlation
  const positivePosts = context.socialReactions.filter(post => post.sentiment === 'positive');
  const negativePosts = context.socialReactions.filter(post => post.sentiment === 'negative');
  
  if (positivePosts.length > negativePosts.length) {
    insights.push({
      id: 'sentiment-positive',
      type: 'trend',
      title: 'Phản ứng tích cực chiếm ưu thế',
      description: `${Math.round((positivePosts.length / context.socialReactions.length) * 100)}% bài đăng có sentiment tích cực về các chính sách Hà Nội`,
      confidence: 85,
      sources: ['Social Media Analysis'],
      priority: 'medium',
      actionItems: [
        'Tận dụng momentum tích cực để đẩy mạnh truyền thông',
        'Chia sẻ thêm success stories về các chính sách'
      ]
    });
  }

  // Analyze topic overlap
  const socialTopics = context.socialReactions.flatMap(post => post.topics || []);
  const officialTags = context.officialContent.flatMap(item => item.tags || []);
  
  const commonTopics = socialTopics.filter(topic => 
    officialTags.some(tag => tag.toLowerCase().includes(topic.toLowerCase()))
  );

  if (commonTopics.length > 0) {
    insights.push({
      id: 'topic-alignment',
      type: 'correlation',
      title: 'Sự đồng bộ về chủ đề quan tâm',
      description: `Phát hiện ${commonTopics.length} chủ đề được đề cập cả trong tài liệu chính thức và thảo luận công chúng`,
      confidence: 78,
      sources: ['Integrated Analysis'],
      priority: 'medium',
      actionItems: [
        'Tăng cường truyền thông về các chủ đề hot',
        'Tạo content tương tác về các chủ đề được quan tâm'
      ]
    });
  }

  // Check for high engagement topics
  const highEngagementPosts = context.socialReactions.filter(post => 
    (post.engagement?.likes || 0) + (post.engagement?.shares || 0) > 100
  );

  if (highEngagementPosts.length > 0) {
    insights.push({
      id: 'high-engagement',
      type: 'opportunity',
      title: 'Cơ hội từ topics có engagement cao',
      description: `${highEngagementPosts.length} bài đăng có tương tác cao, cho thấy sự quan tâm lớn của công chúng`,
      confidence: 90,
      sources: ['Social Media Metrics'],
      priority: 'high',
      actionItems: [
        'Phân tích sâu các topic có engagement cao',
        'Tạo nội dung chất lượng về các chủ đề này',
        'Tăng cường tương tác với cộng đồng'
      ]
    });
  }

  // Default insight if no data
  if (insights.length === 0) {
    insights.push({
      id: 'need-more-data',
      type: 'recommendation',
      title: 'Cần thu thập thêm dữ liệu',
      description: 'Cần có thêm dữ liệu để thực hiện phân tích tương quan hiệu quả',
      confidence: 60,
      sources: ['System Analysis'],
      priority: 'medium',
      actionItems: [
        'Mở rộng nguồn thu thập dữ liệu',
        'Tăng tần suất crawl nội dung',
        'Kết nối thêm các nền tảng mạng xã hội'
      ]
    });
  }

  return insights;
}