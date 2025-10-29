import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      indicators, 
      scores, 
      projects, 
      evidence, 
      analysisType 
    } = await req.json();

    let systemPrompt = "";
    let userPrompt = "";

    switch (analysisType) {
      case "overview_analysis":
        systemPrompt = `Bạn là chuyên gia chuyển đổi số của Hà Nội, phân tích dữ liệu PII/DTI và đưa ra insights chuyên sâu. Trả lời bằng tiếng Việt, ngắn gọn và thực tế.`;
        userPrompt = `Phân tích tổng quan dữ liệu chuyển đổi số Hà Nội:

CHỈ SỐ PII/DTI (${indicators?.length || 0} chỉ số):
${indicators?.map(ind => `- ${ind.code}: ${ind.name} (${ind.framework})`).join('\n') || "Không có dữ liệu"}

ĐIỂM SỐ GẦN NHẤT:
${scores?.map(s => {
  const indicator = indicators?.find(i => i.id === s.indicator_id);
  return `- ${indicator?.code || 'N/A'}: ${s.score} điểm (kỳ ${s.period})`;
}).join('\n') || "Không có dữ liệu"}

DỰ ÁN ĐANG TRIỂN KHAI (${projects?.length || 0} dự án):
${projects?.map(p => `- ${p.name} (${p.category}, trạng thái: ${p.status})`).join('\n') || "Không có dữ liệu"}

Hãy phân tích:
1. Điểm mạnh và yếu của hiện trạng CĐS Hà Nội
2. 3 vấn đề ưu tiên cần giải quyết
3. Đề xuất 2-3 hướng phát triển chiến lược`;
        break;

      case "project_recommendations":
        systemPrompt = `Bạn là chuyên gia lập kế hoạch dự án chuyển đổi số. Dựa trên dữ liệu hiện tại, đề xuất các dự án cụ thể và thực tế cho Hà Nội.`;
        userPrompt = `Dựa trên dữ liệu hiện tại, đề xuất 3-5 dự án CĐS ưu tiên cho Hà Nội:

ĐIỂM SỐ HIỆN TẠI:
${scores?.map(s => {
  const indicator = indicators?.find(i => i.id === s.indicator_id);
  return `- ${indicator?.name || 'N/A'}: ${s.score} điểm`;
}).join('\n') || "Không có dữ liệu"}

DỰ ÁN HIỆN TẠI:
${projects?.map(p => `- ${p.name} (${p.category})`).join('\n') || "Không có dự án"}

Đề xuất định dạng:
**Tên dự án** (Thời gian thực hiện)
- Mục tiêu: 
- Lý do ưu tiên:
- Ngân sách ước tính:
- Cơ quan chủ trì:`;
        break;

      case "risk_analysis":
        systemPrompt = `Bạn là chuyên gia phân tích rủi ro chuyển đổi số, đánh giá các thách thức và đề xuất giải pháp phòng ngừa.`;
        userPrompt = `Phân tích rủi ro cho quá trình CĐS Hà Nội:

TÌNH HÌNH HIỆN TẠI:
- Số chỉ số theo dõi: ${indicators?.length || 0}
- Điểm trung bình: ${scores?.length > 0 ? (scores.reduce((sum, s) => sum + s.score, 0) / scores.length).toFixed(1) : 'N/A'}
- Dự án đang triển khai: ${projects?.filter(p => p.status === 'active')?.length || 0}
- Minh chứng chờ xử lý: ${evidence?.filter(e => e.status === 'pending')?.length || 0}

Hãy phân tích:
1. 3 rủi ro lớn nhất đang đối mặt
2. Các dấu hiệu cảnh báo sớm
3. Biện pháp phòng ngừa và ứng phó`;
        break;

      case "performance_insights":
        systemPrompt = `Bạn là chuyên gia đánh giá hiệu suất chuyển đổi số, phân tích xu hướng và đưa ra insights cải thiện.`;
        userPrompt = `Đánh giá hiệu suất CĐS Hà Nội:

PHÂN BỔ DỰ ÁN:
- Nhanh (6-9 tháng): ${projects?.filter(p => p.category === 'quick')?.length || 0}
- Trung hạn (12-24 tháng): ${projects?.filter(p => p.category === 'mid')?.length || 0}  
- Dài hạn (36+ tháng): ${projects?.filter(p => p.category === 'long')?.length || 0}

TRẠNG THÁI THỰC HIỆN:
${['draft', 'active', 'completed'].map(status => 
  `- ${status}: ${projects?.filter(p => p.status === status)?.length || 0} dự án`
).join('\n')}

Đánh giá:
1. Hiệu suất hiện tại và điểm cần cải thiện
2. So sánh với thực tiễn quốc tế
3. Lộ trình tối ưu hóa 6 tháng tới`;
        break;

      default:
        throw new Error("Loại phân tích không hợp lệ");
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'OpenAI API error');
    }

    const analysis = data.choices[0].message.content;

    return new Response(JSON.stringify({ 
      analysis,
      analysisType,
      timestamp: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in digital-transformation-ai function:', error);
    return new Response(JSON.stringify({ 
      error: error.message 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});