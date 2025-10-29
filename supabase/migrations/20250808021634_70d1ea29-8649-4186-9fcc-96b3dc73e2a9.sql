-- Digital Transformation Planning core schema
-- 1) Indicators definition
CREATE TABLE IF NOT EXISTS public.indicators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  framework text NOT NULL CHECK (framework IN ('PII','DTI')),
  pillar text NOT NULL,
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  weight numeric,
  unit text,
  owner_department text,
  evidence_required boolean NOT NULL DEFAULT true,
  evidence_guideline text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.indicators ENABLE ROW LEVEL SECURITY;

-- RLS policies for indicators
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'indicators' AND policyname = 'Users can view indicators'
  ) THEN
    CREATE POLICY "Users can view indicators" ON public.indicators
    FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'indicators' AND policyname = 'Users can manage indicators'
  ) THEN
    CREATE POLICY "Users can manage indicators" ON public.indicators
    FOR ALL USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

-- 2) Indicator scores per period
CREATE TABLE IF NOT EXISTS public.indicator_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  indicator_id uuid NOT NULL REFERENCES public.indicators(id) ON DELETE CASCADE,
  period text NOT NULL,
  score numeric NOT NULL,
  raw_value numeric,
  benchmark_national_median numeric,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT indicator_scores_unique_period UNIQUE (indicator_id, period)
);

ALTER TABLE public.indicator_scores ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'indicator_scores' AND policyname = 'Users can view indicator scores'
  ) THEN
    CREATE POLICY "Users can view indicator scores" ON public.indicator_scores
    FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'indicator_scores' AND policyname = 'Users can manage indicator scores'
  ) THEN
    CREATE POLICY "Users can manage indicator scores" ON public.indicator_scores
    FOR ALL USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

-- 3) Project proposals (tasks/initiatives)
CREATE TABLE IF NOT EXISTS public.project_proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  category text NOT NULL CHECK (category IN ('quick','mid','long')),
  status text NOT NULL DEFAULT 'draft',
  priority integer DEFAULT 3,
  expected_start_date date,
  expected_end_date date,
  budget_estimate numeric,
  lead_agency text,
  risks jsonb DEFAULT '[]'::jsonb,
  prerequisites text,
  policy_alignment text,
  evidence_plan text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.project_proposals ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'project_proposals' AND policyname = 'Users can view projects'
  ) THEN
    CREATE POLICY "Users can view projects" ON public.project_proposals
    FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'project_proposals' AND policyname = 'Users can manage projects'
  ) THEN
    CREATE POLICY "Users can manage projects" ON public.project_proposals
    FOR ALL USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

-- 4) Mapping project impacts to indicators & KPIs
CREATE TABLE IF NOT EXISTS public.project_indicator_impacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.project_proposals(id) ON DELETE CASCADE,
  indicator_id uuid NOT NULL REFERENCES public.indicators(id) ON DELETE CASCADE,
  expected_delta numeric,
  rationale text,
  kpi_name text,
  kpi_target numeric,
  kpi_unit text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.project_indicator_impacts ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'project_indicator_impacts' AND policyname = 'Users can view project impacts'
  ) THEN
    CREATE POLICY "Users can view project impacts" ON public.project_indicator_impacts
    FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'project_indicator_impacts' AND policyname = 'Users can manage project impacts'
  ) THEN
    CREATE POLICY "Users can manage project impacts" ON public.project_indicator_impacts
    FOR ALL USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

-- 5) Evidence checklist & submissions
CREATE TABLE IF NOT EXISTS public.evidence_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  indicator_id uuid REFERENCES public.indicators(id) ON DELETE SET NULL,
  project_id uuid REFERENCES public.project_proposals(id) ON DELETE SET NULL,
  title text NOT NULL,
  evidence_type text,
  status text NOT NULL DEFAULT 'pending',
  due_date date,
  submitted_at timestamptz,
  file_url text,
  notes text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.evidence_items ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'evidence_items' AND policyname = 'Users can view evidence'
  ) THEN
    CREATE POLICY "Users can view evidence" ON public.evidence_items
    FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'evidence_items' AND policyname = 'Users can manage evidence'
  ) THEN
    CREATE POLICY "Users can manage evidence" ON public.evidence_items
    FOR ALL USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

-- 6) Activity logs
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  action text NOT NULL,
  message text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'activity_logs' AND policyname = 'Users can view activity logs'
  ) THEN
    CREATE POLICY "Users can view activity logs" ON public.activity_logs
    FOR SELECT USING (auth.uid() IS NOT NULL);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'activity_logs' AND policyname = 'Users can insert activity logs'
  ) THEN
    CREATE POLICY "Users can insert activity logs" ON public.activity_logs
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

-- Triggers to update updated_at
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.triggers WHERE event_object_table = 'indicators' AND trigger_name = 'trg_indicators_updated_at'
  ) THEN
    CREATE TRIGGER trg_indicators_updated_at
    BEFORE UPDATE ON public.indicators
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.triggers WHERE event_object_table = 'indicator_scores' AND trigger_name = 'trg_indicator_scores_updated_at'
  ) THEN
    CREATE TRIGGER trg_indicator_scores_updated_at
    BEFORE UPDATE ON public.indicator_scores
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.triggers WHERE event_object_table = 'project_proposals' AND trigger_name = 'trg_project_proposals_updated_at'
  ) THEN
    CREATE TRIGGER trg_project_proposals_updated_at
    BEFORE UPDATE ON public.project_proposals
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.triggers WHERE event_object_table = 'evidence_items' AND trigger_name = 'trg_evidence_items_updated_at'
  ) THEN
    CREATE TRIGGER trg_evidence_items_updated_at
    BEFORE UPDATE ON public.evidence_items
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
END $$;

-- Seed demo data (idempotent-ish: use ON CONFLICT for indicators)
INSERT INTO public.indicators (framework, pillar, code, name, description, weight, unit, owner_department, evidence_required, evidence_guideline)
VALUES
  ('DTI', 'Hạ tầng số', 'DTI-01', 'Hạ tầng kết nối băng rộng', 'Tỷ lệ phủ băng rộng cố định/di động', 0.08, '%', 'Sở TT&TT', true, 'Báo cáo doanh nghiệp viễn thông, biên bản đối soát'),
  ('DTI', 'Nhân lực số', 'DTI-02', 'Kỹ năng số cơ bản', 'Tỷ lệ người dân có kỹ năng số cơ bản', 0.07, '%', 'Sở LĐ-TB&XH', true, 'Khảo sát hộ gia đình/nguồn Tổng cục Thống kê'),
  ('PII', 'Thể chế & Chính sách', 'PII-01', 'Khung chính sách đổi mới sáng tạo', 'Mức độ hoàn thiện cơ chế, chính sách hỗ trợ ĐMST', 0.10, 'điểm', 'Sở KH&CN', true, 'Văn bản quy phạm, quyết định, chương trình')
ON CONFLICT (code) DO NOTHING;

-- Indicator IDs for seeding related tables
WITH ids AS (
  SELECT id, code FROM public.indicators WHERE code IN ('DTI-01','DTI-02','PII-01')
)
INSERT INTO public.indicator_scores (indicator_id, period, score, raw_value, benchmark_national_median, notes)
SELECT i.id,
       v.period,
       v.score,
       v.raw_value,
       v.benchmark,
       v.notes
FROM ids i
JOIN (
  VALUES
    ('DTI-01','2024', 72.5, 85.0, 65.0, 'Dữ liệu quý IV/2024, đã đối soát'),
    ('DTI-02','2024', 61.0, 61.0, 58.0, 'Tổng hợp từ điều tra lao động - việc làm'),
    ('PII-01','2024', 68.0, 68.0, 60.0, 'Cập nhật văn bản QPPL 2023-2024')
) AS v(code, period, score, raw_value, benchmark, notes)
ON i.code = v.code
ON CONFLICT (indicator_id, period) DO NOTHING;

-- Seed projects
INSERT INTO public.project_proposals (name, description, category, status, priority, expected_start_date, expected_end_date, budget_estimate, lead_agency, risks, prerequisites, policy_alignment, evidence_plan)
VALUES
  ('Chuẩn hóa dữ liệu DTI cấp tỉnh', 'Rà soát quy trình nhập liệu, chuẩn API, dashboard vận hành', 'quick', 'in_review', 1, CURRENT_DATE, CURRENT_DATE + INTERVAL '6 months', 300000000, 'Sở TT&TT', '[{"risk":"Thiếu dữ liệu chuẩn","mitigation":"Hướng dẫn và tập huấn"}]', 'Phê duyệt biểu mẫu chuẩn', 'Bám Bộ chỉ số DTI', 'Checklist minh chứng theo từng chỉ số'),
  ('Nền tảng tích hợp minh chứng PII', 'Quản lý minh chứng, đối soát, phê duyệt tập trung', 'mid', 'draft', 2, CURRENT_DATE + INTERVAL '3 months', CURRENT_DATE + INTERVAL '18 months', 1500000000, 'Sở KH&CN', '[{"risk":"Phân tán nguồn","mitigation":"Kết nối liên thông"}]', 'Kết nối kho số liệu hiện hữu', 'Theo khung PII mới nhất', 'Quy trình nộp, duyệt, lưu vết'),
  ('Hồ sơ năng lực số Thành phố', 'Chương trình dài hạn nâng cao kỹ năng số', 'long', 'draft', 3, CURRENT_DATE + INTERVAL '6 months', CURRENT_DATE + INTERVAL '36 months', 5000000000, 'Sở LĐ-TB&XH', '[{"risk":"Nguồn lực phân bổ","mitigation":"Đa nguồn tài chính"}]', 'Khảo sát đường cơ sở', 'Chiến lược CĐS Hà Nội', 'Khung năng lực và CSDL minh chứng')
RETURNING id;

-- Map impacts (link some to indicators)
WITH p AS (
  SELECT id, name FROM public.project_proposals WHERE name IN ('Chuẩn hóa dữ liệu DTI cấp tỉnh','Nền tảng tích hợp minh chứng PII','Hồ sơ năng lực số Thành phố')
), i AS (
  SELECT id, code FROM public.indicators WHERE code IN ('DTI-01','DTI-02','PII-01')
)
INSERT INTO public.project_indicator_impacts (project_id, indicator_id, expected_delta, rationale, kpi_name, kpi_target, kpi_unit)
SELECT p1.id, i1.id, 5.0, 'Chuẩn hóa dữ liệu giúp tăng độ phủ đo lường', 'Hoàn thành chuẩn API DTI', 100, '%'
FROM p p1 JOIN i i1 ON p1.name = 'Chuẩn hóa dữ liệu DTI cấp tỉnh' AND i1.code = 'DTI-01'
UNION ALL
SELECT p2.id, i2.id, 7.0, 'Nền tảng minh chứng cải thiện điểm đánh giá', 'Tỷ lệ minh chứng đạt chuẩn', 90, '%'
FROM p p2 JOIN i i2 ON p2.name = 'Nền tảng tích hợp minh chứng PII' AND i2.code = 'PII-01'
UNION ALL
SELECT p3.id, i3.id, 8.0, 'Đào tạo kỹ năng số nâng điểm nhân lực số', 'Người dân đạt kỹ năng số cơ bản', 70, '%'
FROM p p3 JOIN i i3 ON p3.name = 'Hồ sơ năng lực số Thành phố' AND i3.code = 'DTI-02';

-- Seed evidence checklist
WITH i AS (
  SELECT id, code FROM public.indicators WHERE code IN ('DTI-01','DTI-02','PII-01')
), p AS (
  SELECT id, name FROM public.project_proposals WHERE name IN ('Chuẩn hóa dữ liệu DTI cấp tỉnh','Nền tảng tích hợp minh chứng PII')
)
INSERT INTO public.evidence_items (indicator_id, project_id, title, evidence_type, status, due_date, notes)
SELECT i1.id, p1.id, 'Biên bản đối soát DTI-01 Q4/2024', 'biên bản', 'pending', CURRENT_DATE + INTERVAL '14 days', 'Kèm chữ ký nhà mạng'
FROM i i1 JOIN p p1 ON i1.code = 'DTI-01' AND p1.name = 'Chuẩn hóa dữ liệu DTI cấp tỉnh'
UNION ALL
SELECT i2.id, NULL, 'Mẫu khảo sát kỹ năng số 2024', 'mẫu biểu', 'in_review', CURRENT_DATE + INTERVAL '21 days', 'Theo hướng dẫn Bộ TT&TT'
FROM i i2 WHERE i2.code = 'DTI-02'
UNION ALL
SELECT i3.id, p2.id, 'Danh mục văn bản PII-01 cập nhật', 'văn bản', 'pending', CURRENT_DATE + INTERVAL '30 days', 'Tổng hợp 2023-2024'
FROM i i3 JOIN p p2 ON i3.code = 'PII-01' AND p2.name = 'Nền tảng tích hợp minh chứng PII';
