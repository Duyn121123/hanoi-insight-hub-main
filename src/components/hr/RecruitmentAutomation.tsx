import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Bot, Users, Clock, CheckCircle, AlertCircle, FileText, Video, Brain, Settings, TrendingDown, BookOpen, Target, User } from "lucide-react";

const automationMetrics = [
  { metric: "Resume Screening", automation: 95, timeSaved: "80%" },
  { metric: "Initial Interviews", automation: 75, timeSaved: "60%" },
  { metric: "Skill Assessment", automation: 90, timeSaved: "70%" },
  { metric: "Background Checks", automation: 85, timeSaved: "85%" },
  { metric: "Reference Verification", automation: 70, timeSaved: "50%" },
  { metric: "Offer Generation", automation: 88, timeSaved: "75%" }
];

const processFlow = [
  { 
    step: "Job Posting", 
    status: "automated", 
    description: "AI generates optimized job descriptions",
    efficiency: 95 
  },
  { 
    step: "Resume Screening", 
    status: "automated", 
    description: "ML algorithms filter candidates",
    efficiency: 92 
  },
  { 
    step: "Skills Assessment", 
    status: "automated", 
    description: "Adaptive testing based on role requirements",
    efficiency: 88 
  },
  { 
    step: "Video Interview", 
    status: "semi-automated", 
    description: "AI-assisted interview scheduling & analysis",
    efficiency: 76 
  },
  { 
    step: "Final Interview", 
    status: "manual", 
    description: "Human recruiter final assessment",
    efficiency: 45 
  },
  { 
    step: "Offer & Onboarding", 
    status: "automated", 
    description: "Automated offer generation & onboarding",
    efficiency: 91 
  }
];

const candidatePipeline = [
  { stage: "Applications", count: 450, automated: 428 },
  { stage: "Screened", count: 180, automated: 171 },
  { stage: "Assessed", count: 85, automated: 78 },
  { stage: "Interviewed", count: 32, automated: 24 },
  { stage: "Offers", count: 12, automated: 11 },
  { stage: "Hired", count: 8, automated: 8 }
];

const aiModules = [
  {
    name: "Resume Parser AI",
    description: "Extracts and categorizes information from resumes",
    accuracy: 96,
    processedToday: 234,
    status: "active"
  },
  {
    name: "Skill Matcher AI",
    description: "Matches candidate skills with job requirements",
    accuracy: 89,
    processedToday: 156,
    status: "active"
  },
  {
    name: "Interview Bot",
    description: "Conducts initial screening interviews",
    accuracy: 82,
    processedToday: 67,
    status: "active"
  },
  {
    name: "Sentiment Analyzer",
    description: "Analyzes candidate communication sentiment",
    accuracy: 78,
    processedToday: 89,
    status: "training"
  }
];

const trainingPrograms = [
  {
    program: "JavaScript Bootcamp",
    participants: 45,
    completion: 78,
    placement: 92,
    status: "active"
  },
  {
    program: "Data Science Track",
    participants: 32,
    completion: 85,
    placement: 88,
    status: "active"
  },
  {
    program: "Digital Marketing Course",
    participants: 67,
    completion: 71,
    placement: 76,
    status: "active"
  },
  {
    program: "Cloud Computing Certification",
    participants: 28,
    completion: 89,
    placement: 94,
    status: "active"
  }
];

export function RecruitmentAutomation() {
  const [selectedModule, setSelectedModule] = useState("resume-parser");

  return (
    <div className="space-y-6">
      {/* Automation Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            AI Recruitment Automation Overview
          </CardTitle>
          <CardDescription>Automated processes improving recruitment efficiency</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {automationMetrics.map((metric, index) => (
              <Card key={index} className="border border-primary/20">
                <CardContent className="p-4">
                  <h4 className="font-medium text-sm mb-2">{metric.metric}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Automation</span>
                      <span>{metric.automation}%</span>
                    </div>
                    <Progress value={metric.automation} className="h-2" />
                    <Badge variant="secondary" className="text-xs">
                      {metric.timeSaved} time saved
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="process">
        <TabsList>
          <TabsTrigger value="process">Process Flow</TabsTrigger>
          <TabsTrigger value="pipeline">Candidate Pipeline</TabsTrigger>
          <TabsTrigger value="ai-modules">AI Modules</TabsTrigger>
          <TabsTrigger value="training">Training Automation</TabsTrigger>
        </TabsList>

        <TabsContent value="process" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Automated Recruitment Process</CardTitle>
              <CardDescription>End-to-end recruitment automation workflow</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {processFlow.map((step, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.status === 'automated' ? 'bg-green-100 text-green-600' :
                        step.status === 'semi-automated' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {step.status === 'automated' ? <Bot className="w-5 h-5" /> :
                         step.status === 'semi-automated' ? <Users className="w-5 h-5" /> :
                         <Users className="w-5 h-5" />}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{step.step}</h4>
                        <Badge 
                          variant={
                            step.status === 'automated' ? 'default' :
                            step.status === 'semi-automated' ? 'secondary' : 'outline'
                          }
                        >
                          {step.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Efficiency:</span>
                        <Progress value={step.efficiency} className="w-32 h-2" />
                        <span className="text-sm font-medium">{step.efficiency}%</span>
                      </div>
                    </div>
                    
                    {index < processFlow.length - 1 && (
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 text-muted-foreground">→</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pipeline" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Candidate Pipeline Analysis</CardTitle>
              <CardDescription>Automated vs manual processing at each stage</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={candidatePipeline}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="stage" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" name="Total Candidates" />
                  <Bar dataKey="automated" fill="#82ca9d" name="Automated Processing" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Processing Speed</p>
                    <p className="text-2xl font-bold">3.2x</p>
                    <p className="text-sm text-green-600">faster than manual</p>
                  </div>
                  <Clock className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Accuracy Rate</p>
                    <p className="text-2xl font-bold">94.2%</p>
                    <p className="text-sm text-blue-600">consistent performance</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Cost Reduction</p>
                    <p className="text-2xl font-bold">68%</p>
                    <p className="text-sm text-green-600">in recruitment costs</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ai-modules" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Module Performance</CardTitle>
              <CardDescription>Individual AI components powering the recruitment automation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aiModules.map((module, index) => (
                  <Card key={index} className="border border-primary/20">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium">{module.name}</h4>
                          <p className="text-sm text-muted-foreground">{module.description}</p>
                        </div>
                        <Badge 
                          variant={module.status === 'active' ? 'default' : 'secondary'}
                        >
                          {module.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Accuracy</span>
                            <span>{module.accuracy}%</span>
                          </div>
                          <Progress value={module.accuracy} className="h-2" />
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span>Processed Today:</span>
                          <span className="font-medium">{module.processedToday}</span>
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm" className="w-full mt-3">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Automated Training Programs</CardTitle>
              <CardDescription>AI-driven skill development and placement tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingPrograms.map((program, index) => (
                  <Card key={index} className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                        <div>
                          <h4 className="font-medium">{program.program}</h4>
                          <Badge variant="outline" className="mt-1">
                            {program.status}
                          </Badge>
                        </div>
                        
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Participants</p>
                          <p className="text-xl font-bold">{program.participants}</p>
                        </div>
                        
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Completion</p>
                          <p className="text-xl font-bold">{program.completion}%</p>
                          <Progress value={program.completion} className="w-16 h-2 mx-auto mt-1" />
                        </div>
                        
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Placement</p>
                          <p className="text-xl font-bold text-green-600">{program.placement}%</p>
                          <Progress value={program.placement} className="w-16 h-2 mx-auto mt-1" />
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <FileText className="w-4 h-4 mr-1" />
                            Report
                          </Button>
                          <Button size="sm">
                            <Brain className="w-4 h-4 mr-1" />
                            Optimize
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Programs</p>
                    <p className="text-2xl font-bold">24</p>
                    <p className="text-sm text-green-600">+3 this month</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Graduates</p>
                    <p className="text-2xl font-bold">1,247</p>
                    <p className="text-sm text-blue-600">this quarter</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Placement Rate</p>
                    <p className="text-2xl font-bold">87.5%</p>
                    <p className="text-sm text-green-600">above target</p>
                  </div>
                  <Target className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}