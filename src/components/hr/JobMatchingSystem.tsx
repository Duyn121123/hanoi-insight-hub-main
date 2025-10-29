import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, MapPin, Clock, DollarSign, Star, Filter, Search, Heart, ExternalLink } from "lucide-react";

const jobMatches = [
  {
    id: 1,
    title: "Kỹ sư AI cấp cao",
    company: "FPT Software",
    location: "Dịch Vọng, Cầu Giấy, Hà Nội",
    salary: "50 - 80 triệu VNĐ",
    match: 95,
    type: "Toàn thời gian",
    remote: true,
    skills: ["Python", "TensorFlow", "Machine Learning", "Deep Learning"],
    description: "Dẫn dắt các sáng kiến AI và phát triển giải pháp học máy tiên tiến.",
    posted: "2 ngày trước",
    applicants: 15
  },
  {
    id: 2,
    title: "Chuyên gia phân tích dữ liệu",
    company: "Viettel Digital",
    location: "Điện Biên, Ba Đình, Hà Nội",
    salary: "35 - 65 triệu VNĐ",
    match: 88,
    type: "Toàn thời gian",
    remote: false,
    skills: ["R", "Python", "SQL", "Tableau", "Statistics"],
    description: "Phân tích bộ dữ liệu phức tạp để đưa ra những thông tin kinh doanh và chiến lược.",
    posted: "4 ngày trước",
    applicants: 23
  },
  {
    id: 3,
    title: "Lập trình viên Full Stack",
    company: "VNG Corporation",
    location: "Hàng Bạc, Hoàn Kiếm, Hà Nội",
    salary: "30 - 55 triệu VNĐ",
    match: 82,
    type: "Toàn thời gian",
    remote: true,
    skills: ["React", "Node.js", "PostgreSQL", "Docker"],
    description: "Xây dựng và duy trì ứng dụng web có thể mở rộng cho hàng triệu người dùng.",
    posted: "1 tuần trước",
    applicants: 31
  },
  {
    id: 4,
    title: "Kỹ sư DevOps",
    company: "Tiki Corporation",
    location: "Cát Linh, Đống Đa, Hà Nội",
    salary: "40 - 70 triệu VNĐ",
    match: 78,
    type: "Toàn thời gian",
    remote: true,
    skills: ["AWS", "Kubernetes", "Docker", "Jenkins", "Terraform"],
    description: "Quản lý hạ tầng đám mây và pipeline CI/CD.",
    posted: "5 ngày trước",
    applicants: 18
  },
  {
    id: 5,
    title: "Chuyên gia Marketing số",
    company: "Shopee Vietnam",
    location: "Bách Khoa, Hai Bà Trưng, Hà Nội",
    salary: "25 - 45 triệu VNĐ",
    match: 74,
    type: "Toàn thời gian",
    remote: false,
    skills: ["Google Ads", "Facebook Ads", "SEO", "Analytics", "Content Marketing"],
    description: "Phát triển và thực hiện chiến lược marketing số toàn diện.",
    posted: "3 ngày trước",
    applicants: 28
  }
];

const candidateProfile = {
  name: "Nguyễn Văn An",
  skills: ["Python", "JavaScript", "React", "Node.js", "SQL", "AWS"],
  experience: "3 năm",
  location: "Hà Nội",
  preferences: {
    salary: "40 - 70 triệu VNĐ",
    remote: true,
    type: "Toàn thời gian"
  }
};

const savedJobs = [1, 3];

export function JobMatchingSystem() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [likedJobs, setLikedJobs] = useState<number[]>([]);

  const handleLikeJob = (jobId: number) => {
    setLikedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return "bg-green-500";
    if (match >= 80) return "bg-blue-500";
    if (match >= 70) return "bg-yellow-500";
    return "bg-gray-500";
  };

  const filteredJobs = jobMatches.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = selectedLocation === "all" || job.location.includes(selectedLocation);
    const matchesType = selectedType === "all" || job.type === selectedType;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Profile Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Hồ sơ ứng viên của bạn
          </CardTitle>
          <CardDescription>Ghép đôi việc làm dựa trên AI và hồ sơ của bạn</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-medium mb-2">Kỹ năng</h4>
              <div className="flex flex-wrap gap-1">
                {candidateProfile.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2">Kinh nghiệm</h4>
              <p className="text-sm text-muted-foreground">{candidateProfile.experience}</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Địa điểm</h4>
              <p className="text-sm text-muted-foreground">{candidateProfile.location}</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Mức lương mong muốn</h4>
              <p className="text-sm text-muted-foreground">{candidateProfile.preferences.salary}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="matches">
        <TabsList>
          <TabsTrigger value="matches">Việc làm phù hợp</TabsTrigger>
          <TabsTrigger value="saved">Đã lưu ({savedJobs.length})</TabsTrigger>
          <TabsTrigger value="applications">Đơn ứng tuyển</TabsTrigger>
        </TabsList>

        <TabsContent value="matches" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Tìm kiếm việc làm..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Địa điểm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả địa điểm</SelectItem>
                    <SelectItem value="Hàng Bạc">Phường Hàng Bạc</SelectItem>
                    <SelectItem value="Điện Biên">Phường Điện Biên</SelectItem>
                    <SelectItem value="Dịch Vọng">Phường Dịch Vọng</SelectItem>
                    <SelectItem value="Cát Linh">Phường Cát Linh</SelectItem>
                    <SelectItem value="Bách Khoa">Phường Bách Khoa</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Loại công việc" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả loại</SelectItem>
                    <SelectItem value="Toàn thời gian">Toàn thời gian</SelectItem>
                    <SelectItem value="Bán thời gian">Bán thời gian</SelectItem>
                    <SelectItem value="Hợp đồng">Hợp đồng</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Bộ lọc khác
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Job Listings */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{job.title}</h3>
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-16 rounded-full ${getMatchColor(job.match)}`}>
                            <div 
                              className="h-full bg-white rounded-full"
                              style={{ width: `${100 - job.match}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-primary">{job.match}% phù hợp</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-2">{job.company}</p>
                      <p className="text-sm mb-3">{job.description}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                          {job.remote && <Badge variant="outline" className="ml-1 text-xs">Từ xa</Badge>}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.posted}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {job.skills.map((skill, index) => (
                          <Badge 
                            key={index} 
                            variant={candidateProfile.skills.includes(skill) ? "default" : "outline"}
                            className="text-xs"
                          >
                            {skill}
                            {candidateProfile.skills.includes(skill) && (
                              <Star className="w-3 h-3 ml-1 fill-current" />
                            )}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleLikeJob(job.id)}
                        className={likedJobs.includes(job.id) ? "text-red-500 border-red-500" : ""}
                      >
                        <Heart className={`w-4 h-4 ${likedJobs.includes(job.id) ? "fill-current" : ""}`} />
                      </Button>
                      <Button size="sm">Ứng tuyển ngay</Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-3 border-t">
                    <span className="text-sm text-muted-foreground">
                      {job.applicants} ứng viên
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Điểm phù hợp:</span>
                      <Progress value={job.match} className="w-20 h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="saved">
          <Card>
            <CardHeader>
              <CardTitle>Việc làm đã lưu</CardTitle>
              <CardDescription>Những công việc bạn đã đánh dấu để xem lại</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {jobMatches.filter(job => savedJobs.includes(job.id)).map((job) => (
                  <div key={job.id} className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{job.title}</h4>
                      <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm">Ứng tuyển</Button>
                      <Button variant="outline" size="sm">Xóa</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications">
          <Card>
            <CardHeader>
              <CardTitle>Đơn ứng tuyển</CardTitle>
              <CardDescription>Theo dõi trạng thái đơn ứng tuyển của bạn</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Kỹ sư AI cấp cao</h4>
                    <p className="text-sm text-muted-foreground">FPT Software</p>
                  </div>
                  <Badge variant="secondary">Đang xem xét</Badge>
                </div>
                <div className="flex justify-between items-center p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Chuyên gia phân tích dữ liệu</h4>
                    <p className="text-sm text-muted-foreground">Viettel Digital</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Đã lên lịch phỏng vấn</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}