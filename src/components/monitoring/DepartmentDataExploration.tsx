import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  BarChart3, 
  FileText, 
  Database,
  Network,
  Target,
  ArrowUpRight,
  Download,
  Filter,
  Calendar,
  PieChart,
  Shield,
  Scale,
  CheckCircle,
  AlertTriangle,
  Clock,
  BookOpen,
  Award,
  Activity,
  DollarSign,
  UserCheck,
  Briefcase,
  ChevronRight,
  Info
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, RadialBarChart, RadialBar } from 'recharts';

interface Department {
  id: string;
  name: string;
  shortName: string;
  category: string;
  units: string[];
  keyMetrics: string[];
  coreFunctions: CoreFunction[];
  regulations: Regulation[];
  legalFramework: string[];
}

interface CoreFunction {
  id: string;
  name: string;
  description: string;
  kpis: KPI[];
  status: 'excellent' | 'good' | 'average' | 'poor';
  completion: number;
  lastUpdated: string;
  responsibleUnit: string;
}

interface KPI {
  id: string;
  name: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  status: 'on-track' | 'warning' | 'critical';
  description: string;
  measurementMethod: string;
}

interface Regulation {
  id: string;
  name: string;
  type: 'law' | 'decree' | 'circular' | 'decision';
  number: string;
  issueDate: string;
  complianceRate: number;
  status: 'compliant' | 'partial' | 'non-compliant';
  lastAudit: string;
  nextReview: string;
}

const departments: Department[] = [
  {
    id: 'home-affairs',
    name: 'Sở Nội vụ',
    shortName: 'SNV',
    category: 'Hành chính',
    units: ['Phòng Tổ chức cán bộ', 'Phòng Pháp chế', 'Chi cục KSHT', 'Phòng Hành chính sự nghiệp'],
    keyMetrics: ['Số lượng cán bộ', 'Tỷ lệ hoàn thành nhiệm vụ', 'Chỉ số hài lòng'],
    coreFunctions: [
      {
        id: 'organization',
        name: 'Tổ chức bộ máy',
        description: 'Quản lý tổ chức bộ máy, biên chế và cơ cấu tổ chức',
        status: 'good',
        completion: 87,
        lastUpdated: '2024-01-15',
        responsibleUnit: 'Phòng Tổ chức cán bộ',
        kpis: [
          {
            id: 'staff-ratio',
            name: 'Tỷ lệ biên chế/thực có',
            value: 95.2,
            target: 100,
            unit: '%',
            trend: 'up',
            status: 'on-track',
            description: 'Tỷ lệ người làm việc so với biên chế được giao',
            measurementMethod: 'Thống kê hàng tháng từ hệ thống quản lý cán bộ'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-1',
        name: 'Nghị định 56/2019/NĐ-CP',
        type: 'decree',
        number: '56/2019/NĐ-CP',
        issueDate: '2019-06-24',
        complianceRate: 95.5,
        status: 'compliant',
        lastAudit: '2023-12-15',
        nextReview: '2024-06-15'
      }
    ],
    legalFramework: [
      'Luật Tổ chức chính quyền địa phương 2015',
      'Luật Cán bộ, công chức 2008',
      'Nghị định 56/2019/NĐ-CP về bổ nhiệm, miễn nhiệm'
    ]
  },
  {
    id: 'finance',
    name: 'Sở Tài chính',
    shortName: 'STC',
    category: 'Tài chính',
    units: ['Phòng Ngân sách', 'Phòng Kế toán', 'Chi cục Thuế', 'Phòng Đầu tư'],
    keyMetrics: ['Thu ngân sách', 'Chi ngân sách', 'Nợ công'],
    coreFunctions: [
      {
        id: 'budget-management',
        name: 'Quản lý ngân sách',
        description: 'Xây dựng, phân bổ và giám sát thực hiện ngân sách',
        status: 'good',
        completion: 89,
        lastUpdated: '2024-01-20',
        responsibleUnit: 'Phòng Ngân sách',
        kpis: [
          {
            id: 'budget-execution',
            name: 'Tỷ lệ giải ngân',
            value: 87.3,
            target: 90,
            unit: '%',
            trend: 'up',
            status: 'warning',
            description: 'Tỷ lệ giải ngân ngân sách được giao',
            measurementMethod: 'Theo Luật Ngân sách nhà nước 2015'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-2',
        name: 'Luật Ngân sách nhà nước 2015',
        type: 'law',
        number: '83/2015/QH13',
        issueDate: '2015-06-25',
        complianceRate: 92.8,
        status: 'compliant',
        lastAudit: '2023-11-30',
        nextReview: '2024-05-30'
      }
    ],
    legalFramework: [
      'Luật Ngân sách nhà nước 2015',
      'Luật Quản lý nợ công 2017',
      'Nghị định 163/2016/NĐ-CP về quản lý tài chính'
    ]
  },
  {
    id: 'construction',
    name: 'Sở Xây dựng',
    shortName: 'SXD',
    category: 'Chuyên môn',
    units: ['Phòng Quản lý đô thị', 'Phòng Quản lý xây dựng', 'Chi cục Quản lý chất lượng công trình', 'Thanh tra xây dựng'],
    keyMetrics: ['Số dự án được cấp phép', 'Tỷ lệ vi phạm xây dựng', 'Chất lượng công trình'],
    coreFunctions: [
      {
        id: 'construction-management',
        name: 'Quản lý hoạt động xây dựng',
        description: 'Cấp phép và giám sát các hoạt động xây dựng trên địa bàn',
        status: 'good',
        completion: 85,
        lastUpdated: '2024-01-18',
        responsibleUnit: 'Phòng Quản lý xây dựng',
        kpis: [
          {
            id: 'permit-processing',
            name: 'Thời gian xử lý cấp phép',
            value: 18,
            target: 15,
            unit: 'ngày',
            trend: 'down',
            status: 'warning',
            description: 'Thời gian trung bình xử lý hồ sơ cấp phép xây dựng',
            measurementMethod: 'Theo Nghị định 15/2021/NĐ-CP về thủ tục hành chính'
          },
          {
            id: 'violation-rate',
            name: 'Tỷ lệ vi phạm xây dựng',
            value: 12.5,
            target: 10,
            unit: '%',
            trend: 'down',
            status: 'critical',
            description: 'Tỷ lệ công trình vi phạm quy hoạch, giấy phép',
            measurementMethod: 'Thanh tra định kỳ và báo cáo từ quận/huyện'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-3',
        name: 'Luật Xây dựng 2014',
        type: 'law',
        number: '50/2014/QH13',
        issueDate: '2014-06-18',
        complianceRate: 88.5,
        status: 'partial',
        lastAudit: '2023-10-15',
        nextReview: '2024-04-15'
      }
    ],
    legalFramework: [
      'Luật Xây dựng 2014',
      'Luật Quy hoạch 2017',
      'Nghị định 15/2021/NĐ-CP về thủ tục hành chính xây dựng'
    ]
  },
  {
    id: 'transport',
    name: 'Sở Giao thông Vận tải',
    shortName: 'SGTVT',
    category: 'Chuyên môn',
    units: ['Phòng Quản lý đường bộ', 'Phòng Vận tải', 'Chi cục Đăng kiểm', 'Thanh tra giao thông'],
    keyMetrics: ['Chỉ số tắc nghẽn', 'Tỷ lệ tai nạn', 'Chất lượng đường'],
    coreFunctions: [
      {
        id: 'traffic-management',
        name: 'Quản lý giao thông vận tải',
        description: 'Tổ chức, điều phối và quản lý hoạt động giao thông',
        status: 'average',
        completion: 78,
        lastUpdated: '2024-01-16',
        responsibleUnit: 'Phòng Vận tải',
        kpis: [
          {
            id: 'congestion-index',
            name: 'Chỉ số tắc nghẽn giao thông',
            value: 3.2,
            target: 2.5,
            unit: 'điểm',
            trend: 'up',
            status: 'critical',
            description: 'Chỉ số đánh giá mức độ tắc nghẽn trung bình',
            measurementMethod: 'Hệ thống giám sát giao thông thông minh'
          },
          {
            id: 'accident-rate',
            name: 'Tỷ lệ tai nạn giao thông',
            value: 0.85,
            target: 0.7,
            unit: 'vụ/1000 phương tiện',
            trend: 'down',
            status: 'warning',
            description: 'Số vụ tai nạn trên 1000 phương tiện đăng ký',
            measurementMethod: 'Báo cáo từ Cảnh sát giao thông và bệnh viện'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-4',
        name: 'Luật Giao thông đường bộ 2008',
        type: 'law',
        number: '23/2008/QH12',
        issueDate: '2008-11-13',
        complianceRate: 91.2,
        status: 'compliant',
        lastAudit: '2023-09-20',
        nextReview: '2024-03-20'
      }
    ],
    legalFramework: [
      'Luật Giao thông đường bộ 2008',
      'Luật Đường sắt 2017',
      'Nghị định 100/2019/NĐ-CP về xử phạt vi phạm giao thông'
    ]
  },
  {
    id: 'health',
    name: 'Sở Y tế',
    shortName: 'SYT',
    category: 'Xã hội',
    units: ['Phòng Khám chữa bệnh', 'Phòng Y tế dự phòng', 'Chi cục An toàn thực phẩm', 'Thanh tra y tế'],
    keyMetrics: ['Tỷ lệ bao phủ BHYT', 'Chỉ số sức khỏe', 'Số ca khám chữa bệnh'],
    coreFunctions: [
      {
        id: 'healthcare-management',
        name: 'Quản lý y tế công cộng',
        description: 'Tổ chức và quản lý hoạt động khám chữa bệnh, y tế dự phòng',
        status: 'good',
        completion: 92,
        lastUpdated: '2024-01-22',
        responsibleUnit: 'Phòng Khám chữa bệnh',
        kpis: [
          {
            id: 'insurance-coverage',
            name: 'Tỷ lệ bao phủ BHYT',
            value: 96.8,
            target: 95,
            unit: '%',
            trend: 'up',
            status: 'on-track',
            description: 'Tỷ lệ người dân tham gia bảo hiểm y tế',
            measurementMethod: 'Báo cáo từ BHXH và các đơn vị y tế'
          },
          {
            id: 'patient-satisfaction',
            name: 'Chỉ số hài lòng người bệnh',
            value: 4.2,
            target: 4.5,
            unit: 'điểm/5',
            trend: 'up',
            status: 'warning',
            description: 'Đánh giá mức độ hài lòng của người bệnh',
            measurementMethod: 'Khảo sát định kỳ tại các cơ sở y tế'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-5',
        name: 'Luật Khám bệnh, chữa bệnh 2009',
        type: 'law',
        number: '40/2009/QH12',
        issueDate: '2009-11-23',
        complianceRate: 94.1,
        status: 'compliant',
        lastAudit: '2023-12-10',
        nextReview: '2024-06-10'
      }
    ],
    legalFramework: [
      'Luật Khám bệnh, chữa bệnh 2009',
      'Luật Y tế dự phòng 2007',
      'Nghị định 75/2017/NĐ-CP về cơ chế tài chính y tế'
    ]
  },
  {
    id: 'education',
    name: 'Sở Giáo dục và Đào tạo',
    shortName: 'SGDĐT',
    category: 'Xã hội',
    units: ['Phòng Giáo dục mầm non', 'Phòng Giáo dục phổ thông', 'Phòng Đào tạo nghề', 'Thanh tra giáo dục'],
    keyMetrics: ['Tỷ lệ học sinh ra trường', 'Chất lượng giáo dục', 'Tỷ lệ phổ cập'],
    coreFunctions: [
      {
        id: 'education-management',
        name: 'Quản lý giáo dục và đào tạo',
        description: 'Tổ chức, quản lý hoạt động giáo dục các cấp học',
        status: 'excellent',
        completion: 94,
        lastUpdated: '2024-01-25',
        responsibleUnit: 'Phòng Giáo dục phổ thông',
        kpis: [
          {
            id: 'enrollment-rate',
            name: 'Tỷ lệ học sinh đến trường',
            value: 98.5,
            target: 98,
            unit: '%',
            trend: 'stable',
            status: 'on-track',
            description: 'Tỷ lệ học sinh đi học đều đặn trong năm học',
            measurementMethod: 'Báo cáo từ các trường học hàng tháng'
          },
          {
            id: 'graduation-rate',
            name: 'Tỷ lệ tốt nghiệp THPT',
            value: 95.2,
            target: 96,
            unit: '%',
            trend: 'down',
            status: 'warning',
            description: 'Tỷ lệ học sinh tốt nghiệp trung học phổ thông',
            measurementMethod: 'Kết quả kỳ thi tốt nghiệp THPT quốc gia'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-6',
        name: 'Luật Giáo dục 2019',
        type: 'law',
        number: '43/2019/QH14',
        issueDate: '2019-06-14',
        complianceRate: 96.7,
        status: 'compliant',
        lastAudit: '2023-11-15',
        nextReview: '2024-05-15'
      }
    ],
    legalFramework: [
      'Luật Giáo dục 2019',
      'Luật Giáo dục nghề nghiệp 2014',
      'Nghị định 81/2021/NĐ-CP về cơ chế tài chính giáo dục'
    ]
  },
  {
    id: 'culture-sports',
    name: 'Sở Văn hóa và Thể thao',
    shortName: 'SVHTT',
    category: 'Xã hội',
    units: ['Phòng Văn hóa', 'Phòng Thể thao', 'Phòng Du lịch', 'Thanh tra văn hóa'],
    keyMetrics: ['Số sự kiện văn hóa', 'Tỷ lệ tham gia thể thao', 'Doanh thu du lịch'],
    coreFunctions: [
      {
        id: 'culture-management',
        name: 'Quản lý văn hóa thể thao',
        description: 'Tổ chức và phát triển các hoạt động văn hóa, thể thao, du lịch',
        status: 'good',
        completion: 86,
        lastUpdated: '2024-01-20',
        responsibleUnit: 'Phòng Văn hóa',
        kpis: [
          {
            id: 'cultural-events',
            name: 'Số sự kiện văn hóa tổ chức',
            value: 124,
            target: 120,
            unit: 'sự kiện',
            trend: 'up',
            status: 'on-track',
            description: 'Số lượng sự kiện văn hóa được tổ chức trong năm',
            measurementMethod: 'Báo cáo từ các đơn vị tổ chức sự kiện'
          },
          {
            id: 'tourism-revenue',
            name: 'Doanh thu du lịch',
            value: 85.6,
            target: 90,
            unit: 'nghìn tỷ',
            trend: 'up',
            status: 'warning',
            description: 'Tổng doanh thu từ hoạt động du lịch',
            measurementMethod: 'Báo cáo từ các doanh nghiệp du lịch'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-7',
        name: 'Luật Di sản văn hóa 2001',
        type: 'law',
        number: '28/2001/QH10',
        issueDate: '2001-06-29',
        complianceRate: 89.3,
        status: 'partial',
        lastAudit: '2023-08-25',
        nextReview: '2024-02-25'
      }
    ],
    legalFramework: [
      'Luật Di sản văn hóa 2001',
      'Luật Thể dục, thể thao 2006',
      'Luật Du lịch 2017'
    ]
  },
  {
    id: 'labor-social',
    name: 'Sở Lao động - Thương binh và Xã hội',
    shortName: 'SLĐTBXH',
    category: 'Xã hội',
    units: ['Phòng Việc làm', 'Phòng Bảo trợ xã hội', 'Chi cục Thanh tra lao động', 'Phòng Chính sách xã hội'],
    keyMetrics: ['Tỷ lệ thất nghiệp', 'Số người được hỗ trợ', 'An toàn lao động'],
    coreFunctions: [
      {
        id: 'labor-management',
        name: 'Quản lý lao động và xã hội',
        description: 'Quản lý việc làm, bảo trợ xã hội và an toàn lao động',
        status: 'good',
        completion: 88,
        lastUpdated: '2024-01-19',
        responsibleUnit: 'Phòng Việc làm',
        kpis: [
          {
            id: 'unemployment-rate',
            name: 'Tỷ lệ thất nghiệp',
            value: 2.1,
            target: 2.5,
            unit: '%',
            trend: 'down',
            status: 'on-track',
            description: 'Tỷ lệ thất nghiệp trong độ tuổi lao động',
            measurementMethod: 'Khảo sát lao động việc làm định kỳ'
          },
          {
            id: 'social-support',
            name: 'Số hộ được hỗ trợ xã hội',
            value: 15420,
            target: 18000,
            unit: 'hộ',
            trend: 'up',
            status: 'warning',
            description: 'Số hộ gia đình được nhận hỗ trợ chính sách xã hội',
            measurementMethod: 'Hệ thống quản lý hộ nghèo và cận nghèo'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-8',
        name: 'Bộ luật Lao động 2019',
        type: 'law',
        number: '45/2019/QH14',
        issueDate: '2019-11-20',
        complianceRate: 93.4,
        status: 'compliant',
        lastAudit: '2023-10-30',
        nextReview: '2024-04-30'
      }
    ],
    legalFramework: [
      'Bộ luật Lao động 2019',
      'Luật An toàn, vệ sinh lao động 2015',
      'Luật Việc làm 2013'
    ]
  },
  {
    id: 'industry-trade',
    name: 'Sở Công Thương',
    shortName: 'SCT',
    category: 'Kinh tế',
    units: ['Phòng Công nghiệp', 'Phòng Thương mại', 'Chi cục Quản lý thị trường', 'Phòng Năng lượng'],
    keyMetrics: ['Sản lượng công nghiệp', 'Doanh thu thương mại', 'Tiêu thụ năng lượng'],
    coreFunctions: [
      {
        id: 'industry-trade-management',
        name: 'Quản lý công nghiệp và thương mại',
        description: 'Phát triển công nghiệp, thương mại và quản lý năng lượng',
        status: 'good',
        completion: 84,
        lastUpdated: '2024-01-17',
        responsibleUnit: 'Phòng Công nghiệp',
        kpis: [
          {
            id: 'industrial-production',
            name: 'Tăng trưởng sản xuất công nghiệp',
            value: 7.8,
            target: 8.5,
            unit: '%',
            trend: 'up',
            status: 'warning',
            description: 'Tỷ lệ tăng trưởng sản xuất công nghiệp so với cùng kỳ',
            measurementMethod: 'Báo cáo từ các doanh nghiệp công nghiệp'
          },
          {
            id: 'trade-revenue',
            name: 'Doanh thu bán lẻ',
            value: 145.2,
            target: 140,
            unit: 'nghìn tỷ',
            trend: 'up',
            status: 'on-track',
            description: 'Tổng doanh thu bán lẻ hàng hóa và dịch vụ',
            measurementMethod: 'Báo cáo từ các doanh nghiệp thương mại'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-9',
        name: 'Luật Thương mại 2005',
        type: 'law',
        number: '36/2005/QH11',
        issueDate: '2005-06-14',
        complianceRate: 90.7,
        status: 'compliant',
        lastAudit: '2023-09-10',
        nextReview: '2024-03-10'
      }
    ],
    legalFramework: [
      'Luật Thương mại 2005',
      'Luật Tiết kiệm năng lượng và sử dụng năng lượng hiệu quả 2010',
      'Nghị định 52/2013/NĐ-CP về thương mại điện tử'
    ]
  },
  {
    id: 'agriculture-environment',
    name: 'Sở Nông nghiệp và Môi trường',
    shortName: 'SNNMT',
    category: 'Chuyên môn',
    units: ['Phòng Nông nghiệp', 'Phòng Môi trường', 'Chi cục BVTV', 'Phòng Thú y'],
    keyMetrics: ['Diện tích canh tác', 'Chỉ số môi trường', 'Sản lượng nông sản'],
    coreFunctions: [
      {
        id: 'agriculture',
        name: 'Phát triển nông nghiệp',
        description: 'Quản lý và phát triển sản xuất nông nghiệp bền vững',
        status: 'good',
        completion: 85,
        lastUpdated: '2024-01-18',
        responsibleUnit: 'Phòng Nông nghiệp',
        kpis: [
          {
            id: 'crop-yield',
            name: 'Năng suất cây trồng',
            value: 6.8,
            target: 7.0,
            unit: 'tấn/ha',
            trend: 'stable',
            status: 'warning',
            description: 'Năng suất bình quân cây lúa',
            measurementMethod: 'Thống kê sản xuất nông nghiệp theo mùa vụ'
          },
          {
            id: 'air-quality',
            name: 'Chỉ số chất lượng không khí',
            value: 65,
            target: 50,
            unit: 'AQI',
            trend: 'down',
            status: 'critical',
            description: 'Chỉ số chất lượng không khí trung bình',
            measurementMethod: 'Hệ thống quan trắc tự động 24/7'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-10',
        name: 'Luật Bảo vệ môi trường 2020',
        type: 'law',
        number: '72/2020/QH14',
        issueDate: '2020-11-17',
        complianceRate: 88.2,
        status: 'partial',
        lastAudit: '2023-10-20',
        nextReview: '2024-04-20'
      }
    ],
    legalFramework: [
      'Luật Bảo vệ môi trường 2020',
      'Luật Đất đai 2013',
      'Nghị định 08/2022/NĐ-CP về quản lý chất thải'
    ]
  },
  {
    id: 'science-technology',
    name: 'Sở Khoa học và Công nghệ',
    shortName: 'SKHCN',
    category: 'Khoa học',
    units: ['Phòng Khoa học', 'Phòng Công nghệ', 'Trung tâm HTQD', 'Phòng Sở hữu trí tuệ'],
    keyMetrics: ['Dự án KHCN', 'Ứng dụng công nghệ', 'Đào tạo kỹ thuật'],
    coreFunctions: [
      {
        id: 'innovation',
        name: 'Đổi mới sáng tạo',
        description: 'Thúc đẩy nghiên cứu khoa học và đổi mới công nghệ',
        status: 'excellent',
        completion: 92,
        lastUpdated: '2024-01-22',
        responsibleUnit: 'Phòng Khoa học',
        kpis: [
          {
            id: 'research-projects',
            name: 'Dự án KHCN cấp thành phố',
            value: 45,
            target: 40,
            unit: 'dự án',
            trend: 'up',
            status: 'on-track',
            description: 'Số dự án nghiên cứu khoa học được triển khai',
            measurementMethod: 'Hệ thống quản lý dự án KHCN'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-11',
        name: 'Luật Khoa học và Công nghệ 2013',
        type: 'law',
        number: '29/2013/QH13',
        issueDate: '2013-06-18',
        complianceRate: 96.1,
        status: 'compliant',
        lastAudit: '2023-09-15',
        nextReview: '2024-03-15'
      }
    ],
    legalFramework: [
      'Luật Khoa học và Công nghệ 2013',
      'Luật Chuyển giao công nghệ 2017',
      'Nghị định 95/2014/NĐ-CP về đầu tư phát triển KHCN'
    ]
  },
  {
    id: 'justice',
    name: 'Sở Tư pháp',
    shortName: 'STP',
    category: 'Pháp lý',
    units: ['Phòng Phổ biến pháp luật', 'Phòng Công chứng', 'Chi cục Thi hành án dân sự', 'Phòng Hòa giải'],
    keyMetrics: ['Số vụ hòa giải', 'Tỷ lệ thi hành án', 'Phổ biến pháp luật'],
    coreFunctions: [
      {
        id: 'legal-services',
        name: 'Dịch vụ pháp lý',
        description: 'Cung cấp dịch vụ pháp lý, hòa giải và thi hành án',
        status: 'good',
        completion: 91,
        lastUpdated: '2024-01-21',
        responsibleUnit: 'Phòng Hòa giải',
        kpis: [
          {
            id: 'mediation-success',
            name: 'Tỷ lệ hòa giải thành công',
            value: 87.5,
            target: 85,
            unit: '%',
            trend: 'up',
            status: 'on-track',
            description: 'Tỷ lệ các vụ việc được hòa giải thành công',
            measurementMethod: 'Báo cáo từ các tổ hòa giải cơ sở'
          },
          {
            id: 'enforcement-rate',
            name: 'Tỷ lệ thi hành án',
            value: 82.3,
            target: 90,
            unit: '%',
            trend: 'up',
            status: 'warning',
            description: 'Tỷ lệ các bản án được thi hành đúng hạn',
            measurementMethod: 'Hệ thống quản lý thi hành án'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-12',
        name: 'Luật Tổ chức Tòa án nhân dân 2014',
        type: 'law',
        number: '62/2014/QH13',
        issueDate: '2014-11-24',
        complianceRate: 94.8,
        status: 'compliant',
        lastAudit: '2023-11-05',
        nextReview: '2024-05-05'
      }
    ],
    legalFramework: [
      'Luật Tổ chức Tòa án nhân dân 2014',
      'Luật Thi hành án dân sự 2008',
      'Luật Hòa giải, đối thoại tại Tòa án 2020'
    ]
  },
  {
    id: 'planning-architecture',
    name: 'Sở Quy hoạch - Kiến trúc',
    shortName: 'SQHKT',
    category: 'Quy hoạch',
    units: ['Phòng Quy hoạch đô thị', 'Phòng Kiến trúc', 'Phòng Quản lý quy hoạch', 'Thanh tra quy hoạch'],
    keyMetrics: ['Tỷ lệ quy hoạch được duyệt', 'Chất lượng kiến trúc', 'Vi phạm quy hoạch'],
    coreFunctions: [
      {
        id: 'urban-planning',
        name: 'Quy hoạch đô thị',
        description: 'Lập và quản lý quy hoạch đô thị, kiến trúc cảnh quan',
        status: 'good',
        completion: 83,
        lastUpdated: '2024-01-14',
        responsibleUnit: 'Phòng Quy hoạch đô thị',
        kpis: [
          {
            id: 'planning-approval',
            name: 'Tỷ lệ dự án tuân thủ quy hoạch',
            value: 89.2,
            target: 95,
            unit: '%',
            trend: 'up',
            status: 'warning',
            description: 'Tỷ lệ dự án xây dựng tuân thủ quy hoạch được duyệt',
            measurementMethod: 'Kiểm tra tuân thủ quy hoạch khi cấp phép'
          },
          {
            id: 'planning-violation',
            name: 'Số vụ vi phạm quy hoạch',
            value: 23,
            target: 15,
            unit: 'vụ',
            trend: 'down',
            status: 'critical',
            description: 'Số vụ vi phạm quy hoạch đô thị được phát hiện',
            measurementMethod: 'Thanh tra định kỳ và báo cáo từ quận/huyện'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-13',
        name: 'Luật Quy hoạch 2017',
        type: 'law',
        number: '21/2017/QH14',
        issueDate: '2017-11-24',
        complianceRate: 91.6,
        status: 'compliant',
        lastAudit: '2023-08-15',
        nextReview: '2024-02-15'
      }
    ],
    legalFramework: [
      'Luật Quy hoạch 2017',
      'Luật Kiến trúc 2017',
      'Nghị định 37/2019/NĐ-CP về quy hoạch xây dựng'
    ]
  },
  {
    id: 'inspection',
    name: 'Thanh tra thành phố',
    shortName: 'TTTTP',
    category: 'Thanh tra',
    units: ['Phòng Thanh tra hành chính', 'Phòng Thanh tra chuyên ngành', 'Phòng Giải quyết khiếu nại', 'Phòng Phòng chống tham nhũng'],
    keyMetrics: ['Số cuộc thanh tra', 'Tỷ lệ vi phạm', 'Khiếu nại được giải quyết'],
    coreFunctions: [
      {
        id: 'inspection-control',
        name: 'Thanh tra kiểm soát',
        description: 'Thanh tra, kiểm tra việc thực hiện pháp luật của các cơ quan',
        status: 'good',
        completion: 87,
        lastUpdated: '2024-01-16',
        responsibleUnit: 'Phòng Thanh tra hành chính',
        kpis: [
          {
            id: 'inspection-completion',
            name: 'Tỷ lệ hoàn thành thanh tra',
            value: 94.5,
            target: 95,
            unit: '%',
            trend: 'stable',
            status: 'on-track',
            description: 'Tỷ lệ các cuộc thanh tra được hoàn thành đúng hạn',
            measurementMethod: 'Kế hoạch thanh tra và báo cáo thực hiện'
          },
          {
            id: 'complaint-resolution',
            name: 'Tỷ lệ giải quyết khiếu nại',
            value: 91.8,
            target: 95,
            unit: '%',
            trend: 'up',
            status: 'warning',
            description: 'Tỷ lệ khiếu nại được giải quyết đúng thời hạn',
            measurementMethod: 'Hệ thống quản lý khiếu nại tố cáo'
          }
        ]
      }
    ],
    regulations: [
      {
        id: 'reg-14',
        name: 'Luật Thanh tra 2010',
        type: 'law',
        number: '56/2010/QH12',
        issueDate: '2010-11-15',
        complianceRate: 96.3,
        status: 'compliant',
        lastAudit: '2023-12-01',
        nextReview: '2024-06-01'
      }
    ],
    legalFramework: [
      'Luật Thanh tra 2010',
      'Luật Khiếu nại 2011',
      'Luật Phòng, chống tham nhũng 2018'
    ]
  }
];

const mockDepartmentData = {
  performance: [
    { month: 'T1', efficiency: 85, budget: 120, satisfaction: 78 },
    { month: 'T2', efficiency: 88, budget: 115, satisfaction: 82 },
    { month: 'T3', efficiency: 92, budget: 108, satisfaction: 85 },
    { month: 'T4', efficiency: 87, budget: 125, satisfaction: 79 },
    { month: 'T5', efficiency: 95, budget: 102, satisfaction: 88 },
    { month: 'T6', efficiency: 90, budget: 118, satisfaction: 84 }
  ],
  interdepartmental: [
    { name: 'Hợp tác SNV-STC', value: 45, status: 'Tốt' },
    { name: 'Phối hợp SNNMT-SKHCN', value: 38, status: 'Khá' },
    { name: 'Liên kết SNV-SKHCN', value: 32, status: 'Trung bình' },
    { name: 'Tương tác STC-SNNMT', value: 28, status: 'Cần cải thiện' }
  ],
  unitPerformance: [
    { unit: 'Phòng Tổ chức cán bộ', score: 92, trend: 'up' },
    { unit: 'Phòng Pháp chế', score: 88, trend: 'up' },
    { unit: 'Chi cục KSHT', score: 85, trend: 'stable' },
    { unit: 'Phòng Hành chính', score: 79, trend: 'down' }
  ]
};

const colors = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--muted))'];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'excellent':
      return <Award className="h-4 w-4 text-green-600" />;
    case 'good':
      return <CheckCircle className="h-4 w-4 text-blue-600" />;
    case 'average':
      return <Clock className="h-4 w-4 text-yellow-600" />;
    case 'poor':
      return <AlertTriangle className="h-4 w-4 text-red-600" />;
    default:
      return <Info className="h-4 w-4 text-gray-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'excellent':
      return 'text-green-600 bg-green-50';
    case 'good':
      return 'text-blue-600 bg-blue-50';
    case 'average':
      return 'text-yellow-600 bg-yellow-50';
    case 'poor':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

const getKPIStatusBadge = (status: string) => {
  switch (status) {
    case 'on-track':
      return <Badge className="bg-green-100 text-green-600">Đạt mục tiêu</Badge>;
    case 'warning':
      return <Badge className="bg-yellow-100 text-yellow-600">Cần chú ý</Badge>;
    case 'critical':
      return <Badge className="bg-red-100 text-red-600">Nguy cơ</Badge>;
    default:
      return <Badge variant="outline">Không xác định</Badge>;
  }
};

const getComplianceStatusBadge = (status: string) => {
  switch (status) {
    case 'compliant':
      return <Badge className="bg-green-100 text-green-600">Tuân thủ</Badge>;
    case 'partial':
      return <Badge className="bg-yellow-100 text-yellow-600">Tuân thủ một phần</Badge>;
    case 'non-compliant':
      return <Badge className="bg-red-100 text-red-600">Không tuân thủ</Badge>;
    default:
      return <Badge variant="outline">Chưa đánh giá</Badge>;
  }
};

export const DepartmentDataExploration = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('6months');

  const currentDepartment = departments.find(d => d.id === selectedDepartment);

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Khai thác Dữ liệu Sở, Ngành</h3>
          <p className="text-muted-foreground">
            Phân tích dữ liệu chuyên sâu phục vụ chỉ đạo điều hành
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Chọn Sở/Ngành" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.id}>
                  <div className="flex items-center space-x-2">
                    <Building2 className="h-4 w-4" />
                    <span>{dept.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">3 tháng</SelectItem>
              <SelectItem value="6months">6 tháng</SelectItem>
              <SelectItem value="1year">1 năm</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {!selectedDepartment ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Chọn Sở/Ngành để bắt đầu</h3>
            <p className="text-muted-foreground text-center">
              Vui lòng chọn một Sở/Ngành để xem dữ liệu phân tích chi tiết
            </p>
          </CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Tổng quan</TabsTrigger>
            <TabsTrigger value="core-functions">Chức năng cốt lõi</TabsTrigger>
            <TabsTrigger value="kpis">Chỉ số KPI</TabsTrigger>
            <TabsTrigger value="regulations">Tuân thủ pháp lý</TabsTrigger>
            <TabsTrigger value="performance">Hiệu quả hoạt động</TabsTrigger>
            <TabsTrigger value="reports">Báo cáo chuyên sâu</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Department Overview with Legal Framework */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Building2 className="h-5 w-5" />
                      <span>{currentDepartment?.name}</span>
                    </CardTitle>
                    <CardDescription>
                      Mã: {currentDepartment?.shortName} | Loại: {currentDepartment?.category}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{currentDepartment?.units.length} đơn vị trực thuộc</Badge>
                    <Badge variant="outline">{currentDepartment?.coreFunctions.length} chức năng cốt lõi</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Legal Framework Overview */}
                <div>
                  <h4 className="flex items-center space-x-2 font-medium mb-3">
                    <Scale className="h-4 w-4" />
                    <span>Khung pháp lý điều chỉnh</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentDepartment?.legalFramework.map((law, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-muted/30 rounded-lg">
                        <BookOpen className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">{law}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Functions Summary */}
                <div>
                  <h4 className="flex items-center space-x-2 font-medium mb-3">
                    <Target className="h-4 w-4" />
                    <span>Chức năng nhiệm vụ cốt lõi</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentDepartment?.coreFunctions.map((func, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(func.status)}
                            <span className="font-medium">{func.name}</span>
                          </div>
                          <Badge className={getStatusColor(func.status)}>
                            {func.completion}%
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{func.description}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Phụ trách: {func.responsibleUnit}</span>
                          <span>Cập nhật: {func.lastUpdated}</span>
                        </div>
                        <Progress value={func.completion} className="mt-2" />
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Nhiệm vụ hoàn thành</p>
                      <p className="text-2xl font-bold">94.2%</p>
                    </div>
                    <Target className="h-8 w-8 text-green-600" />
                  </div>
                  <Progress value={94.2} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Hiệu quả ngân sách</p>
                      <p className="text-2xl font-bold">87.5%</p>
                    </div>
                    <PieChart className="h-8 w-8 text-blue-600" />
                  </div>
                  <Progress value={87.5} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Chỉ số hài lòng</p>
                      <p className="text-2xl font-bold">8.4/10</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <Progress value={84} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Đổi mới sáng tạo</p>
                      <p className="text-2xl font-bold">76.8%</p>
                    </div>
                    <ArrowUpRight className="h-8 w-8 text-orange-600" />
                  </div>
                  <Progress value={76.8} className="mt-2" />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Biểu đồ Hiệu quả Hoạt động</CardTitle>
                <CardDescription>
                  Theo dõi các chỉ số hiệu quả theo thời gian
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockDepartmentData.performance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="efficiency" stroke={colors[0]} strokeWidth={2} />
                    <Line type="monotone" dataKey="budget" stroke={colors[1]} strokeWidth={2} />
                    <Line type="monotone" dataKey="satisfaction" stroke={colors[2]} strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Phân tích Xu hướng</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Hiệu quả công việc</span>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 font-medium">+5.2%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sử dụng ngân sách</span>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-blue-600" />
                        <span className="text-blue-600 font-medium">+2.1%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Hài lòng của dân</span>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-purple-600" />
                        <span className="text-purple-600 font-medium">+7.8%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Điểm mạnh & Cần cải thiện</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-green-600 mb-2">Điểm mạnh</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Hiệu quả công việc cao và ổn định</li>
                        <li>• Sự hài lòng của người dân tăng đều</li>
                        <li>• Đội ngũ cán bộ chuyên nghiệp</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-orange-600 mb-2">Cần cải thiện</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Tối ưu hóa sử dụng ngân sách</li>
                        <li>• Tăng cường ứng dụng công nghệ</li>
                        <li>• Cải thiện quy trình nội bộ</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="units" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hiệu quả Đơn vị Trực thuộc</CardTitle>
                <CardDescription>
                  Đánh giá hiệu quả hoạt động của các đơn vị con
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDepartmentData.unitPerformance.map((unit, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="font-medium">{unit.unit}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-bold">{unit.score}/100</div>
                          <div className="text-xs text-muted-foreground">Điểm hiệu quả</div>
                        </div>
                        <div className="flex items-center">
                          {unit.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                          {unit.trend === 'down' && <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />}
                          {unit.trend === 'stable' && <div className="w-4 h-0.5 bg-gray-400"></div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>So sánh Hiệu quả theo Đơn vị</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={mockDepartmentData.unitPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="unit" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill={colors[0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="interdepartmental" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Phối hợp Liên ngành</CardTitle>
                <CardDescription>
                  Phân tích mức độ hợp tác và tương tác giữa các Sở/Ngành
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDepartmentData.interdepartmental.map((collab, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Network className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">{collab.name}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Progress value={collab.value} className="w-24" />
                        <Badge 
                          variant={collab.status === 'Tốt' ? 'default' : 
                                  collab.status === 'Khá' ? 'secondary' : 'destructive'}
                        >
                          {collab.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Mạng lưới Hợp tác</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Network className="h-16 w-16 mx-auto text-blue-600 mb-4" />
                    <h3 className="font-medium mb-2">Sơ đồ mạng lưới</h3>
                    <p className="text-sm text-muted-foreground">
                      Hiển thị mối quan hệ và tương tác giữa các Sở/Ngành
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Đánh giá Tác động</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Tác động tích cực</span>
                      <span className="font-bold text-green-600">73%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Hiệu quả phối hợp</span>
                      <span className="font-bold text-blue-600">68%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Mức độ tương tác</span>
                      <span className="font-bold text-purple-600">81%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Chia sẻ thông tin</span>
                      <span className="font-bold text-orange-600">59%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* Performance Analytics Enhanced */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hiệu quả theo Chức năng Cốt lõi</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" 
                      data={currentDepartment?.coreFunctions.map(func => ({
                        name: func.name,
                        completion: func.completion,
                        fill: func.status === 'excellent' ? '#22c55e' : 
                              func.status === 'good' ? '#3b82f6' : 
                              func.status === 'average' ? '#f59e0b' : '#ef4444'
                      }))}
                    >
                      <RadialBar dataKey="completion" cornerRadius={10} />
                      <Tooltip />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tuân thủ Pháp lý theo Thời gian</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={[
                      { month: 'T1', compliance: 89.5 },
                      { month: 'T2', compliance: 91.2 },
                      { month: 'T3', compliance: 88.8 },
                      { month: 'T4', compliance: 93.1 },
                      { month: 'T5', compliance: 92.6 },
                      { month: 'T6', compliance: 94.3 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[80, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="compliance" stroke="#3b82f6" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Performance Alerts */}
            <div className="space-y-4">
              <h4 className="font-medium">Cảnh báo Hiệu quả</h4>
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Chỉ số AQI vượt mức cho phép tại 3 điểm quan trắc. Cần có biện pháp khẩn cấp để cải thiện chất lượng không khí.
                </AlertDescription>
              </Alert>
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Tỷ lệ giải ngân ngân sách đạt 87.3%, cần đẩy mạnh để đạt mục tiêu 90% trong quý này.
                </AlertDescription>
              </Alert>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Target className="h-8 w-8 text-blue-600" />
                    <div>
                      <h3 className="font-medium">Báo cáo Chức năng Cốt lõi</h3>
                      <p className="text-sm text-muted-foreground">Chi tiết theo nhiệm vụ</p>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Tải xuống
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Scale className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="font-medium">Báo cáo Tuân thủ Pháp lý</h3>
                      <p className="text-sm text-muted-foreground">Theo từng quy định</p>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Tải xuống
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-8 w-8 text-purple-600" />
                    <div>
                      <h3 className="font-medium">Ma trận KPI</h3>
                      <p className="text-sm text-muted-foreground">Tổng hợp tất cả chỉ số</p>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Tải xuống
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-8 w-8 text-orange-600" />
                    <div>
                      <h3 className="font-medium">Báo cáo Đơn vị Trực thuộc</h3>
                      <p className="text-sm text-muted-foreground">Theo cơ cấu mới</p>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Tải xuống
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Briefcase className="h-8 w-8 text-red-600" />
                    <div>
                      <h3 className="font-medium">Phân tích Rủi ro</h3>
                      <p className="text-sm text-muted-foreground">Đánh giá & khuyến nghị</p>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Tải xuống
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Filter className="h-8 w-8 text-teal-600" />
                    <div>
                      <h3 className="font-medium">Báo cáo Tùy chỉnh</h3>
                      <p className="text-sm text-muted-foreground">Tạo theo yêu cầu</p>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full" variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Tạo báo cáo
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Integration Notice */}
            <Card>
              <CardHeader>
                <CardTitle>Tích hợp Hệ thống Quản lý Toàn diện</CardTitle>
                <CardDescription>
                  Kết nối với các hệ thống quản lý chuyên ngành và cơ sở dữ liệu tập trung
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-medium">Đã tích hợp</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Hệ thống quản lý cán bộ</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Hệ thống tài chính kế toán</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Hệ thống văn bản pháp lý</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium">Đang phát triển</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">Cơ sở dữ liệu hành chính dùng chung (2026)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">Hệ thống BI tích hợp</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};