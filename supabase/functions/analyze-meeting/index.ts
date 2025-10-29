import "https://deno.land/x/xhr@0.1.0/mod.ts"
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { transcript } = await req.json()
    
    if (!transcript) {
      throw new Error('No transcript provided')
    }

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) {
      throw new Error('OpenAI API key not configured');
    }

    const analysisPrompt = `
Phân tích nội dung cuộc họp sau đây và tạo một tóm tắt chi tiết bằng tiếng Việt. 
Trả về kết quả dưới dạng JSON với cấu trúc sau:

{
  "keyPoints": ["điểm chính 1", "điểm chính 2", ...],
  "actionItems": [
    {
      "item": "công việc cần làm",
      "assignee": "người phụ trách (nếu có trong transcript)",
      "deadline": "hạn chót (nếu có)",
      "priority": "high/medium/low"
    }
  ],
  "decisions": ["quyết định 1", "quyết định 2", ...],
  "nextSteps": ["bước tiếp theo 1", "bước tiếp theo 2", ...],
  "sentiment": "positive/neutral/negative",
  "topics": [
    {
      "topic": "chủ đề",
      "timeSpent": 25,
      "importance": 80
    }
  ]
}

Nội dung cuộc họp:
${transcript}

Lưu ý: 
- Hãy phân tích tâm trạng tổng thể của cuộc họp
- Xác định các chủ đề chính và ước tính thời gian thảo luận (%)
- Tạo action items cụ thể và khả thi
- Ưu tiên những quyết định quan trọng
- Đánh giá mức độ quan trọng của từng chủ đề (1-100)
`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4.1-2025-04-14',
        messages: [
          {
            role: 'system',
            content: 'Bạn là một AI chuyên phân tích cuộc họp. Hãy tạo ra những tóm tắt chính xác, hữu ích và chi tiết bằng tiếng Việt. Luôn trả về JSON hợp lệ.'
          },
          {
            role: 'user',
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      }),
    })

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenAI API error: ${errorText}`)
    }

    const result = await response.json()
    const analysisText = result.choices[0].message.content

    let summary;
    try {
      // Try to parse the JSON response
      summary = JSON.parse(analysisText);
    } catch (parseError) {
      // If parsing fails, create a basic summary
      console.error('Failed to parse AI response as JSON:', parseError);
      summary = {
        keyPoints: ['Cuộc họp đã được ghi lại và phân tích'],
        actionItems: [],
        decisions: [],
        nextSteps: ['Xem lại nội dung cuộc họp'],
        sentiment: 'neutral',
        topics: [
          {
            topic: 'Thảo luận chung',
            timeSpent: 100,
            importance: 70
          }
        ]
      };
    }

    return new Response(
      JSON.stringify({ summary }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error in analyze-meeting function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})