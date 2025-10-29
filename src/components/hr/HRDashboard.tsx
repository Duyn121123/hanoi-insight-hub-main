import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { Users, Building, Briefcase, TrendingUp, TrendingDown, Target, Calendar, AlertTriangle } from "lucide-react";

const dashboardData = {
  citizen: {
    totalJobSeekers: 45231,
    activeApplications: 8947,
    successfulPlacements: 3421,
    averageMatchScore: 78,
    trends: [
      { month: "Jan", applications: 3200, placements: 280 },
      { month: "Feb", applications: 3800, placements: 320 },
      { month: "Mar", applications: 4200, placements: 380 },
      { month: "Apr", applications: 4800, placements: 420 },
      { month: "May", applications: 5200, placements: 460 },
      { month: "Jun", applications: 5800, placements: 520 }
    ]
  },
  business: {
    totalCompanies: 2847,
    activeJobPostings: 8947,
    candidatesHired: 3421,
    averageTimeToHire: 18,
    trends: [
      { month: "Jan", postings: 1200, hires: 180 },
      { month: "Feb", postings: 1350, hires: 220 },
      { month: "Mar", postings: 1500, hires: 260 },
      { month: "Apr", postings: 1650, hires: 300 },
      { month: "May", postings: 1800, hires: 340 },
      { month: "Jun", postings: 1950, hires: 380 }
    ]
  },
  government: {
    totalInitiatives: 47,
    budgetAllocated: "125.6 tỷ VNĐ",
    beneficiaries: 89420,
    successRate: 82,
    trends: [
      { month: "Jan", beneficiaries: 12000, budget: 18.5 },
      { month: "Feb", beneficiaries: 14500, budget: 20.2 },
      { month: "Mar", beneficiaries: 16800, budget: 22.1 },
      { month: "Apr", beneficiaries: 19200, budget: 24.8 },
      { month: "May", beneficiaries: 21600, budget: 26.5 },
      { month: "Jun", beneficiaries: 24000, budget: 28.9 }
    ]
  }
};

const skillsDistribution = [
  { name: "Technology", value: 35, color: "#8884d8" },
  { name: "Healthcare", value: 20, color: "#82ca9d" },
  { name: "Education", value: 15, color: "#ffc658" },
  { name: "Finance", value: 12, color: "#ff7c7c" },
  { name: "Manufacturing", value: 10, color: "#8dd1e1" },
  { name: "Others", value: 8, color: "#d084d0" }
];

const priorityAreas = [
  { area: "AI & Digital Skills Training", urgency: "High", impact: "Very High", budget: "25.2 tỷ VNĐ" },
  { area: "Rural Employment Programs", urgency: "Medium", impact: "High", budget: "18.7 tỷ VNĐ" },
  { area: "Youth Career Development", urgency: "High", impact: "High", budget: "22.1 tỷ VNĐ" },
  { area: "SME Support Initiative", urgency: "Medium", impact: "Medium", budget: "15.8 tỷ VNĐ" }
];

export function HRDashboard() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="citizen">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="citizen">Citizen View</TabsTrigger>
          <TabsTrigger value="business">Business View</TabsTrigger>
          <TabsTrigger value="government">Government View</TabsTrigger>
        </TabsList>

        {/* Citizen Dashboard */}
        <TabsContent value="citizen" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Job Seekers</p>
                    <p className="text-2xl font-bold">{dashboardData.citizen.totalJobSeekers.toLocaleString()}</p>
                    <p className="text-sm text-green-600">+12% from last month</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Applications</p>
                    <p className="text-2xl font-bold">{dashboardData.citizen.activeApplications.toLocaleString()}</p>
                    <p className="text-sm text-blue-600">+8% from last month</p>
                  </div>
                  <Briefcase className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Successful Placements</p>
                    <p className="text-2xl font-bold">{dashboardData.citizen.successfulPlacements.toLocaleString()}</p>
                    <p className="text-sm text-green-600">+15% from last month</p>
                  </div>
                  <Target className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Match Score</p>
                    <p className="text-2xl font-bold">{dashboardData.citizen.averageMatchScore}%</p>
                    <p className="text-sm text-green-600">+5% from last month</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Job Applications & Placements</CardTitle>
                <CardDescription>Monthly trends for citizen employment</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dashboardData.citizen.trends}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="applications" stroke="#8884d8" strokeWidth={2} name="Applications" />
                    <Line type="monotone" dataKey="placements" stroke="#82ca9d" strokeWidth={2} name="Placements" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skills in Demand</CardTitle>
                <CardDescription>Distribution of job opportunities by sector</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={skillsDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {skillsDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Business Dashboard */}
        <TabsContent value="business" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Companies</p>
                    <p className="text-2xl font-bold">{dashboardData.business.totalCompanies.toLocaleString()}</p>
                    <p className="text-sm text-green-600">+7% from last month</p>
                  </div>
                  <Building className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Job Postings</p>
                    <p className="text-2xl font-bold">{dashboardData.business.activeJobPostings.toLocaleString()}</p>
                    <p className="text-sm text-blue-600">+18% from last month</p>
                  </div>
                  <Briefcase className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Candidates Hired</p>
                    <p className="text-2xl font-bold">{dashboardData.business.candidatesHired.toLocaleString()}</p>
                    <p className="text-sm text-green-600">+22% from last month</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Time to Hire</p>
                    <p className="text-2xl font-bold">{dashboardData.business.averageTimeToHire} days</p>
                    <p className="text-sm text-green-600">-3 days improvement</p>
                  </div>
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Business Hiring Trends</CardTitle>
              <CardDescription>Job postings and successful hires over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dashboardData.business.trends}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="postings" fill="#8884d8" name="Job Postings" />
                  <Bar dataKey="hires" fill="#82ca9d" name="Successful Hires" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Government Dashboard */}
        <TabsContent value="government" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Initiatives</p>
                    <p className="text-2xl font-bold">{dashboardData.government.totalInitiatives}</p>
                    <p className="text-sm text-green-600">+3 new this quarter</p>
                  </div>
                  <Target className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Budget Allocated</p>
                    <p className="text-2xl font-bold">{dashboardData.government.budgetAllocated}</p>
                    <p className="text-sm text-blue-600">85% utilized</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Beneficiaries</p>
                    <p className="text-2xl font-bold">{dashboardData.government.beneficiaries.toLocaleString()}</p>
                    <p className="text-sm text-green-600">+28% from last year</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                    <p className="text-2xl font-bold">{dashboardData.government.successRate}%</p>
                    <p className="text-sm text-green-600">+4% from last quarter</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Program Impact Trends</CardTitle>
                <CardDescription>Government HR development program outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dashboardData.government.trends}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="beneficiaries" fill="#8884d8" name="Beneficiaries" />
                    <Line yAxisId="right" type="monotone" dataKey="budget" stroke="#82ca9d" strokeWidth={2} name="Budget (tỷ VNĐ)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Priority Areas</CardTitle>
                <CardDescription>Strategic HR development focus areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {priorityAreas.map((area, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{area.area}</h4>
                        <div className="flex gap-2">
                          <Badge 
                            variant={area.urgency === "High" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {area.urgency} Priority
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {area.impact} Impact
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">Budget: {area.budget}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}