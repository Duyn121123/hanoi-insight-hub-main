// Dữ liệu demo thực tiễn cho hệ thống quản lý dữ liệu thành phố Hà Nội

export interface School {
  id: string;
  name: string;
  district: string;
  students: number;
  avgScore: number;
  type: 'public' | 'private';
  address: string;
  coordinates: [number, number];
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  district: string;
  beds: number;
  status: 'active' | 'maintenance' | 'full';
  coordinates: [number, number];
  specialty: string[];
}

export interface AirQualityData {
  id: string;
  ward: string;
  district: string;
  timestamp: string;
  pm25: number;
  pm10: number;
  so2: number;
  no2: number;
  co: number;
  aqi: number;
  coordinates: [number, number];
}

export interface TrafficData {
  id: string;
  location: string;
  district: string;
  timestamp: string;
  vehicleCount: number;
  avgSpeed: number;
  congestionLevel: 'low' | 'medium' | 'high';
  coordinates: [number, number];
}

// Dữ liệu trường học (10 trường)
export const schools: School[] = [
  {
    id: "sch001",
    name: "Trường THPT Nguyễn Tất Thành",
    district: "Hoàn Kiếm",
    students: 1250,
    avgScore: 7.8,
    type: "public",
    address: "15 Phố Hàng Trống, Hoàn Kiếm",
    coordinates: [105.8542, 21.0285]
  },
  {
    id: "sch002", 
    name: "Trường THPT Chu Văn An",
    district: "Ba Đình",
    students: 1380,
    avgScore: 8.2,
    type: "public",
    address: "28 Đường Điện Biên Phủ, Ba Đình",
    coordinates: [105.8342, 21.0365]
  },
  {
    id: "sch003",
    name: "Trường THPT Marie Curie",
    district: "Hai Bà Trưng",
    students: 980,
    avgScore: 8.5,
    type: "private",
    address: "65 Đường Bà Triệu, Hai Bà Trưng",
    coordinates: [105.8642, 21.0185]
  },
  {
    id: "sch004",
    name: "Trường THPT Lê Quý Đôn",
    district: "Đống Đa",
    students: 1420,
    avgScore: 7.9,
    type: "public",
    address: "95 Đường Láng, Đống Đa",
    coordinates: [105.8142, 21.0465]
  },
  {
    id: "sch005",
    name: "Trường THPT Hanoi Academy",
    district: "Cầu Giấy",
    students: 850,
    avgScore: 8.7,
    type: "private",
    address: "120 Đường Hoàng Quốc Việt, Cầu Giấy",
    coordinates: [105.7942, 21.0565]
  },
  {
    id: "sch006",
    name: "Trường THPT Trần Phú",
    district: "Hoàn Kiếm",
    students: 1180,
    avgScore: 8.0,
    type: "public", 
    address: "42 Phố Tràng Tiền, Hoàn Kiếm",
    coordinates: [105.8592, 21.0235]
  },
  {
    id: "sch007",
    name: "Trường THPT Lương Thế Vinh",
    district: "Thanh Xuân",
    students: 1320,
    avgScore: 7.7,
    type: "public",
    address: "187 Đường Nguyễn Tuân, Thanh Xuân",
    coordinates: [105.8242, 21.0065]
  },
  {
    id: "sch008",
    name: "Trường THPT Newton",
    district: "Hai Bà Trưng",
    students: 720,
    avgScore: 8.9,
    type: "private",
    address: "88 Đường Trần Hưng Đạo, Hai Bà Trưng",
    coordinates: [105.8692, 21.0135]
  },
  {
    id: "sch009",
    name: "Trường THPT Nguyễn Hiền",
    district: "Ba Đình",
    students: 1090,
    avgScore: 7.6,
    type: "public",
    address: "156 Đường Kim Mã, Ba Đình",
    coordinates: [105.8292, 21.0415]
  },
  {
    id: "sch010",
    name: "Trường THPT Vinschool",
    district: "Cầu Giấy",
    students: 650,
    avgScore: 9.1,
    type: "private",
    address: "210 Đường Xuân Thủy, Cầu Giấy",
    coordinates: [105.7892, 21.0615]
  }
];

// Administrative Data
export const administrativeData = [
  { id: 1, ward: "Phúc Xá", district: "Ba Đình", coordinates: [105.8342, 21.0285], population: 12500, area: 2.1, density: 5952 },
  { id: 2, ward: "Trúc Bạch", district: "Ba Đình", coordinates: [105.8392, 21.0335], population: 8900, area: 1.8, density: 4944 },
  { id: 3, ward: "Vĩnh Phúc", district: "Ba Đình", coordinates: [105.8442, 21.0385], population: 15200, area: 2.5, density: 6080 },
  { id: 4, ward: "Cống Vị", district: "Ba Đình", coordinates: [105.8292, 21.0235], population: 11800, area: 1.9, density: 6211 },
  { id: 5, ward: "Liễu Giai", district: "Ba Đình", coordinates: [105.8492, 21.0435], population: 9600, area: 1.6, density: 6000 }
];

// Security & Safety Data
export const securityData = [
  { id: 1, name: "Công an Phường Phúc Xá", type: "police", coordinates: [105.8342, 21.0285], status: "active", officers: 25 },
  { id: 2, name: "Trạm PCCC Ba Đình", type: "fire", coordinates: [105.8392, 21.0335], status: "active", vehicles: 4 },
  { id: 3, name: "Camera ATGT Đường Láng", type: "camera", coordinates: [105.8442, 21.0385], status: "online", coverage: "high" },
  { id: 4, name: "Đèn tín hiệu Kim Mã", type: "traffic_light", coordinates: [105.8292, 21.0235], status: "working", lastMaintenance: "2024-01-15" },
  { id: 5, name: "Trạm Bảo vệ Dân phố", type: "guard", coordinates: [105.8492, 21.0435], status: "active", shifts: 3 }
];

// Infrastructure Data
export const infrastructureData = [
  { id: 1, name: "Trạm điện Ba Đình", type: "power", coordinates: [105.8342, 21.0285], capacity: "110kV", status: "operational" },
  { id: 2, name: "Trạm bơm nước số 3", type: "water", coordinates: [105.8392, 21.0335], capacity: "5000m³/day", pressure: "normal" },
  { id: 3, name: "Cột viễn thông Viettel", type: "telecom", coordinates: [105.8442, 21.0385], coverage: "4G/5G", signal: "strong" },
  { id: 4, name: "Trạm xử lý nước thải", type: "sewage", coordinates: [105.8292, 21.0235], capacity: "3000m³/day", status: "normal" },
  { id: 5, name: "Kho xăng dầu", type: "fuel", coordinates: [105.8492, 21.0435], capacity: "2000m³", level: "75%" }
];

// Economic Data
export const economicData = [
  { id: 1, name: "Chợ Đồng Xuân", type: "market", coordinates: [105.8342, 21.0285], status: "active", vendors: 1200, revenue: "high" },
  { id: 2, name: "Ngân hàng Vietcombank", type: "bank", coordinates: [105.8392, 21.0335], atm: true, services: "full", customers: 250 },
  { id: 3, name: "ATM Techcombank", type: "atm", coordinates: [105.8442, 21.0385], status: "working", cash: "available" },
  { id: 4, name: "Siêu thị BigC", type: "retail", coordinates: [105.8292, 21.0235], area: "5000m²", visitors: 800, status: "open" },
  { id: 5, name: "Khu thương mại Vincom", type: "mall", coordinates: [105.8492, 21.0435], floors: 8, shops: 150, occupancy: "95%" }
];

// Environment Data  
export const environmentData = [
  { id: 1, name: "Công viên Thống Nhất", type: "park", coordinates: [105.8342, 21.0285], area: "50ha", trees: 2500, maintenance: "good" },
  { id: 2, name: "Hồ Gươm", type: "water", coordinates: [105.8392, 21.0335], quality: "fair", pollution: "medium", monitoring: true },
  { id: 3, name: "Trạm rác Kim Mã", type: "waste", coordinates: [105.8442, 21.0385], capacity: "80%", collection: "daily", trucks: 3 },
  { id: 4, name: "Vườn hoa Kon Tum", type: "garden", coordinates: [105.8292, 21.0235], flowers: 15000, irrigation: "automatic" },
  { id: 5, name: "Cây xanh đường phố", type: "trees", coordinates: [105.8492, 21.0435], count: 850, health: "good", pruning: "quarterly" }
];

// Emergency Data
export const emergencyData = [
  { id: 1, location: "Đường Giải Phóng", type: "accident", coordinates: [105.8342, 21.0285], severity: "medium", status: "resolved", time: "2024-01-20 14:30" },
  { id: 2, location: "Cầu Long Biên", type: "congestion", coordinates: [105.8392, 21.0335], level: "high", duration: "45min", cause: "construction" },
  { id: 3, location: "Phường Trúc Bạch", type: "flood", coordinates: [105.8442, 21.0385], depth: "30cm", affected: 25, status: "monitoring" },
  { id: 4, location: "Chung cư CT5", type: "fire_alert", coordinates: [105.8292, 21.0235], level: "low", evacuated: 0, units: 2 },
  { id: 5, location: "Quảng trường Ba Đình", type: "event", coordinates: [105.8492, 21.0435], crowd: 5000, security: "high", duration: "3h" }
];

// Dữ liệu bệnh viện (5 bệnh viện)
export const hospitals: Hospital[] = [
  {
    id: "hos001",
    name: "Bệnh viện Bạch Mai",
    address: "78 Đường Giải Phóng, Hai Bà Trưng",
    district: "Hai Bà Trưng", 
    beds: 1800,
    status: "active",
    coordinates: [105.8442, 21.0085],
    specialty: ["Đa khoa", "Tim mạch", "Ung bướu", "Ngoại khoa"]
  },
  {
    id: "hos002",
    name: "Bệnh viện Việt Đức",
    address: "40 Phố Tràng Thi, Hoàn Kiếm",
    district: "Hoàn Kiếm",
    beds: 1200,
    status: "active", 
    coordinates: [105.8522, 21.0325],
    specialty: ["Ngoại khoa", "Chấn thương chỉnh hình", "Tiêu hóa"]
  },
  {
    id: "hos003",
    name: "Bệnh viện K",
    address: "43 Phố Quán Sứ, Hoàn Kiếm",
    district: "Hoàn Kiếm",
    beds: 800,
    status: "full",
    coordinates: [105.8572, 21.0255],
    specialty: ["Ung bướu", "Hóa trị", "Xạ trị"]
  },
  {
    id: "hos004", 
    name: "Bệnh viện Đại học Y Hà Nội",
    address: "1 Đường Tôn Thất Tùng, Đống Đa",
    district: "Đống Đa",
    beds: 950,
    status: "active",
    coordinates: [105.8192, 21.0435],
    specialty: ["Đa khoa", "Nghiên cứu", "Đào tạo"]
  },
  {
    id: "hos005",
    name: "Bệnh viện Vinmec Times City",
    address: "458 Đường Minh Khai, Hai Bà Trưng",
    district: "Hai Bà Trưng",
    beds: 600,
    status: "active",
    coordinates: [105.8742, 21.0015],
    specialty: ["Đa khoa", "Sản khoa", "Nhi khoa", "Thẩm mỹ"]
  }
];

// Dữ liệu chất lượng không khí (3 phường quận Hoàn Kiếm)
export const airQualityData: AirQualityData[] = [
  // Phường Tràng Tiền
  {
    id: "aq001",
    ward: "Tràng Tiền",
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 giờ trước
    pm25: 45,
    pm10: 78,
    so2: 15,
    no2: 32,
    co: 1.2,
    aqi: 85,
    coordinates: [105.8562, 21.0295]
  },
  {
    id: "aq002", 
    ward: "Tràng Tiền",
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 giờ trước
    pm25: 52,
    pm10: 85,
    so2: 18,
    no2: 38,
    co: 1.5,
    aqi: 95,
    coordinates: [105.8562, 21.0295]
  },
  {
    id: "aq003",
    ward: "Tràng Tiền", 
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 giờ trước
    pm25: 58,
    pm10: 92,
    so2: 22,
    no2: 45,
    co: 1.8,
    aqi: 108,
    coordinates: [105.8562, 21.0295]
  },
  // Phường Hàng Trống
  {
    id: "aq004",
    ward: "Hàng Trống",
    district: "Hoàn Kiếm", 
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 giờ trước
    pm25: 41,
    pm10: 72,
    so2: 13,
    no2: 28,
    co: 1.0,
    aqi: 78,
    coordinates: [105.8522, 21.0315]
  },
  {
    id: "aq005",
    ward: "Hàng Trống",
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 giờ trước
    pm25: 48,
    pm10: 81,
    so2: 16,
    no2: 35,
    co: 1.3,
    aqi: 88,
    coordinates: [105.8522, 21.0315]
  },
  {
    id: "aq006",
    ward: "Hàng Trống",
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 giờ trước
    pm25: 55,
    pm10: 89,
    so2: 20,
    no2: 42,
    co: 1.6,
    aqi: 102,
    coordinates: [105.8522, 21.0315]
  },
  // Phường Hàng Bồ
  {
    id: "aq007",
    ward: "Hàng Bồ", 
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 giờ trước
    pm25: 38,
    pm10: 68,
    so2: 11,
    no2: 25,
    co: 0.9,
    aqi: 72,
    coordinates: [105.8482, 21.0335]
  },
  {
    id: "aq008",
    ward: "Hàng Bồ",
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 giờ trước
    pm25: 44,
    pm10: 76,
    so2: 14,
    no2: 31,
    co: 1.1,
    aqi: 82,
    coordinates: [105.8482, 21.0335]
  },
  {
    id: "aq009",
    ward: "Hàng Bồ",
    district: "Hoàn Kiếm", 
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 giờ trước
    pm25: 51,
    pm10: 84,
    so2: 17,
    no2: 38,
    co: 1.4,
    aqi: 92,
    coordinates: [105.8482, 21.0335]
  }
];

// Dữ liệu giao thông
export const trafficData: TrafficData[] = [
  {
    id: "tr001",
    location: "Ngã tư Hàng Bài",
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 giờ trước
    vehicleCount: 1250,
    avgSpeed: 15,
    congestionLevel: "high",
    coordinates: [105.8552, 21.0275]
  },
  {
    id: "tr002",
    location: "Cầu Long Biên", 
    district: "Hoàn Kiếm",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 giờ trước
    vehicleCount: 2100,
    avgSpeed: 25,
    congestionLevel: "medium",
    coordinates: [105.8622, 21.0345]
  },
  {
    id: "tr003",
    location: "Ngã tư Trần Hưng Đạo",
    district: "Hai Bà Trưng",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 giờ trước
    vehicleCount: 890,
    avgSpeed: 35,
    congestionLevel: "low",
    coordinates: [105.8672, 21.0155]
  }
];

// Báo cáo động mẫu
export interface DynamicReport {
  id: string;
  title: string;
  type: 'education' | 'environment';
  description: string;
  data: any;
  generatedAt: string;
  district?: string;
}

export const dynamicReports: DynamicReport[] = [
  {
    id: "rpt001",
    title: "Báo cáo tình hình giáo dục quận Hoàn Kiếm",
    type: "education",
    description: "Phân tích chất lượng giáo dục và số lượng học sinh theo các trường THPT",
    data: {
      totalSchools: 2,
      totalStudents: 2430,
      avgScore: 7.9,
      publicSchools: 2,
      privateSchools: 0,
      topPerformingSchool: "Trường THPT Nguyễn Tất Thành"
    },
    generatedAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(), // 7 giờ trước
    district: "Hoàn Kiếm"
  },
  {
    id: "rpt002", 
    title: "Báo cáo chất lượng không khí hôm nay",
    type: "environment",
    description: "Tổng hợp và phân tích chất lượng không khí các phường quận Hoàn Kiếm",
    data: {
      avgAQI: 91,
      maxAQI: 108,
      minAQI: 72,
      wardsMonitored: 3,
      pollutionLevel: "Trung bình",
      criticalTimes: ["18:00-19:00"],
      recommendations: [
        "Hạn chế hoạt động ngoài trời vào giờ cao điểm",
        "Tăng cường kiểm tra khí thải xe máy",
        "Khuyến khích sử dụng phương tiện công cộng"
      ]
    },
    generatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 giờ trước
    district: "Hoàn Kiếm"
  }
];

// Phân tích nhân quả mẫu bằng Causal AI
export interface CausalAnalysis {
  id: string;
  title: string;
  scenario: string;
  intervention: string;
  outcome: string;
  confidence: number;
  data: {
    baseline: any;
    afterIntervention: any;
    causalFactors: string[];
    impact: string;
  };
  generatedAt: string;
}

export const causalAnalysis: CausalAnalysis = {
  id: "ca001",
  title: "Tác động điều chỉnh giao thông đến chất lượng không khí quận Ba Đình",
  scenario: "Phân tích tác động của việc hạn chế phương tiện cá nhân trong giờ cao điểm",
  intervention: "Cấm xe máy lưu thông trên đường Điện Biên Phủ từ 7h-9h và 17h-19h",
  outcome: "Giảm 23% mức độ ô nhiễm không khí PM2.5 trong khu vực",
  confidence: 87,
  data: {
    baseline: {
      pm25: 65,
      vehicleCount: 1800,
      avgSpeed: 12,
      aqiLevel: "Không tốt"
    },
    afterIntervention: {
      pm25: 50,
      vehicleCount: 980,
      avgSpeed: 28,
      aqiLevel: "Trung bình"
    },
    causalFactors: [
      "Giảm khí thải từ phương tiện giao thông",
      "Tăng tốc độ lưu thông, giảm tắc nghẽn",
      "Khuyến khích sử dụng phương tiện công cộng",
      "Cải thiện chất lượng không khí khu vực xung quanh"
    ],
    impact: "Tích cực - Giảm đáng kể ô nhiễm không khí và cải thiện giao thông"
  },
  generatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() // 3 giờ trước
};

// Dữ liệu realtime cho dashboard  
export const dashboardStats = {
  totalSchools: schools.length,
  totalStudents: schools.reduce((sum, school) => sum + school.students, 0),
  totalHospitals: hospitals.length,
  totalBeds: hospitals.reduce((sum, hospital) => sum + hospital.beds, 0),
  airQualityStatus: "Trung bình",
  currentAQI: 91,
  trafficStatus: "Cao điểm",
  activeAlerts: 3
};