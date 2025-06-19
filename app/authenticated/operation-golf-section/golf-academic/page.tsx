"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import {
  GraduationCap,
  BookOpen,
  Trophy,
  Clock,
  Users,
  Star,
  Download,
  Eye,
  Bookmark,
  Play,
  CheckCircle,
  RotateCcw,
  Filter,
  Search,
  Award,
  Target,
  TrendingUp,
  Calendar,
  FileText,
  Video,
} from "lucide-react"

// Mock data for training programs
const trainingPrograms = [
  {
    id: 1,
    title: "Golf Fundamentals",
    level: "Beginner",
    duration: "8 hours",
    lessons: 12,
    progress: 75,
    status: "in-progress",
    instructor: "Mike Johnson",
    description: "Master the basic techniques of golf including grip, stance, and swing fundamentals.",
    skills: ["Grip", "Stance", "Basic Swing", "Ball Position"],
    rating: 4.8,
    students: 234,
  },
  {
    id: 2,
    title: "Short Game Mastery",
    level: "Intermediate",
    duration: "6 hours",
    lessons: 10,
    progress: 100,
    status: "completed",
    instructor: "Sarah Williams",
    description: "Develop precision in chipping, pitching, and bunker play.",
    skills: ["Chipping", "Pitching", "Bunker Play", "Distance Control"],
    rating: 4.9,
    students: 189,
  },
  {
    id: 3,
    title: "Advanced Putting Techniques",
    level: "Advanced",
    duration: "4 hours",
    lessons: 8,
    progress: 0,
    status: "not-started",
    instructor: "David Chen",
    description: "Advanced putting strategies for competitive play.",
    skills: ["Green Reading", "Speed Control", "Breaking Putts", "Pressure Putting"],
    rating: 4.7,
    students: 156,
  },
  {
    id: 4,
    title: "Course Management Strategy",
    level: "Intermediate",
    duration: "5 hours",
    lessons: 9,
    progress: 45,
    status: "in-progress",
    instructor: "Lisa Rodriguez",
    description: "Learn strategic thinking and course management for lower scores.",
    skills: ["Course Strategy", "Risk Assessment", "Club Selection", "Mental Game"],
    rating: 4.6,
    students: 201,
  },
  {
    id: 5,
    title: "Mental Game Excellence",
    level: "Advanced",
    duration: "7 hours",
    lessons: 11,
    progress: 0,
    status: "not-started",
    instructor: "Dr. James Wilson",
    description: "Develop mental toughness and focus for peak performance.",
    skills: ["Visualization", "Pressure Management", "Focus Techniques", "Confidence Building"],
    rating: 4.8,
    students: 143,
  },
]

// Mock data for academic resources
const academicResources = [
  {
    id: 1,
    title: "Rules of Golf 2024 Official Guide",
    category: "Rules & Regulations",
    level: "All Levels",
    format: "PDF",
    pages: 156,
    rating: 4.9,
    downloads: 1234,
    description: "Complete official rules and regulations for competitive golf.",
  },
  {
    id: 2,
    title: "Swing Mechanics & Biomechanics",
    category: "Technical",
    level: "Advanced",
    format: "PDF",
    pages: 89,
    rating: 4.7,
    downloads: 892,
    description: "In-depth analysis of golf swing mechanics and body movement.",
  },
  {
    id: 3,
    title: "Course Strategy Handbook",
    category: "Strategy",
    level: "Intermediate",
    format: "Interactive",
    pages: 67,
    rating: 4.8,
    downloads: 756,
    description: "Strategic approaches to different course layouts and conditions.",
  },
  {
    id: 4,
    title: "Equipment Selection Guide",
    category: "Equipment",
    level: "Beginner",
    format: "PDF",
    pages: 45,
    rating: 4.6,
    downloads: 1089,
    description: "Comprehensive guide to selecting the right golf equipment.",
  },
  {
    id: 5,
    title: "Mental Training Workbook",
    category: "Psychology",
    level: "All Levels",
    format: "Workbook",
    pages: 78,
    rating: 4.8,
    downloads: 634,
    description: "Exercises and techniques for mental game improvement.",
  },
  {
    id: 6,
    title: "Golf Fitness & Conditioning",
    category: "Fitness",
    level: "All Levels",
    format: "Video Series",
    pages: 0,
    rating: 4.7,
    downloads: 567,
    description: "Physical conditioning program designed for golfers.",
  },
]

// Mock data for achievements
const achievements = [
  { id: 1, name: "First Steps", description: "Complete your first training module", earned: true, date: "2024-01-15" },
  { id: 2, name: "Dedicated Learner", description: "Complete 5 training modules", earned: true, date: "2024-02-20" },
  { id: 3, name: "Knowledge Seeker", description: "Download 10 academic resources", earned: true, date: "2024-02-28" },
  { id: 4, name: "Consistency Champion", description: "Train for 7 consecutive days", earned: false, date: null },
  { id: 5, name: "Master Student", description: "Complete an advanced level course", earned: false, date: null },
  { id: 6, name: "Resource Expert", description: "Access all resource categories", earned: true, date: "2024-03-10" },
]

export default function GolfAcademicTraining() {
  const [selectedModule, setSelectedModule] = useState<any>(null)
  const [resourceFilter, setResourceFilter] = useState("all")
  const [levelFilter, setLevelFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "not-started":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800 border-green-200"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Advanced":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getActionButton = (status: string, progress: number) => {
    switch (status) {
      case "completed":
        return (
          <Button variant="outline" size="sm" className="w-full">
            <RotateCcw className="w-4 h-4 mr-2" />
            Review
          </Button>
        )
      case "in-progress":
        return (
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
            <Play className="w-4 h-4 mr-2" />
            Continue
          </Button>
        )
      case "not-started":
        return (
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
            <Play className="w-4 h-4 mr-2" />
            Start
          </Button>
        )
      default:
        return null
    }
  }

  const filteredResources = academicResources.filter((resource) => {
    const matchesCategory =
      resourceFilter === "all" || resource.category.toLowerCase().includes(resourceFilter.toLowerCase())
    const matchesLevel = levelFilter === "all" || resource.level === levelFilter
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesLevel && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Header */}
      <div className="bg-white border-b border-emerald-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <GraduationCap className="w-6 h-6 text-emerald-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Golf Academic & Training Module</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="training" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="training" className="flex items-center space-x-2">
              <GraduationCap className="w-4 h-4" />
              <span>Training Programs</span>
            </TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>Academic Resources</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center space-x-2">
              <Trophy className="w-4 h-4" />
              <span>My Progress</span>
            </TabsTrigger>
          </TabsList>

          {/* Training Programs Tab */}
          <TabsContent value="training" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {trainingPrograms.map((program) => (
                <Card key={program.id} className="group hover:shadow-lg transition-all duration-300 border-emerald-100">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-lg group-hover:text-emerald-600 transition-colors">
                          {program.title}
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge className={getLevelColor(program.level)}>{program.level}</Badge>
                          <Badge className={getStatusColor(program.status)}>{program.status.replace("-", " ")}</Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-sm">{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4" />
                        <span>{program.lessons} lessons</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{program.students} students</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{program.rating}</span>
                      </div>
                    </div>

                    {program.progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{program.progress}%</span>
                        </div>
                        <Progress value={program.progress} className="h-2" />
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="text-sm">
                        <span className="font-medium text-gray-700">Instructor: </span>
                        <span className="text-emerald-600">{program.instructor}</span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {program.skills.slice(0, 3).map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {program.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{program.skills.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex space-x-2">
                        {getActionButton(program.status, program.progress)}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedModule(program)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{program.title}</DialogTitle>
                              <DialogDescription>Detailed information about this training program</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <h4 className="font-semibold">Course Details</h4>
                                  <div className="space-y-1 text-sm text-gray-600">
                                    <p>Duration: {program.duration}</p>
                                    <p>Lessons: {program.lessons}</p>
                                    <p>Level: {program.level}</p>
                                    <p>Students: {program.students}</p>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <h4 className="font-semibold">Instructor</h4>
                                  <div className="space-y-1 text-sm text-gray-600">
                                    <p>{program.instructor}</p>
                                    <div className="flex items-center space-x-1">
                                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                      <span>{program.rating} rating</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <h4 className="font-semibold">Skills You'll Learn</h4>
                                <div className="flex flex-wrap gap-2">
                                  {program.skills.map((skill, index) => (
                                    <Badge key={index} variant="outline">
                                      {skill}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="space-y-2">
                                <h4 className="font-semibold">Description</h4>
                                <p className="text-sm text-gray-600">{program.description}</p>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Academic Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            {/* Filters */}
            <Card className="border-emerald-100">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5" />
                  <span>Filter Resources</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search resources..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select value={resourceFilter} onValueChange={setResourceFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="rules">Rules & Regulations</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="strategy">Strategy</SelectItem>
                        <SelectItem value="equipment">Equipment</SelectItem>
                        <SelectItem value="psychology">Psychology</SelectItem>
                        <SelectItem value="fitness">Fitness</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Level</label>
                    <Select value={levelFilter} onValueChange={setLevelFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Levels" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setResourceFilter("all")
                        setLevelFilter("all")
                        setSearchTerm("")
                      }}
                      className="w-full"
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resources Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource) => (
                <Card
                  key={resource.id}
                  className="group hover:shadow-lg transition-all duration-300 border-emerald-100"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-lg group-hover:text-emerald-600 transition-colors">
                          {resource.title}
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge className={getLevelColor(resource.level)}>{resource.level}</Badge>
                          <Badge variant="outline" className="text-xs">
                            {resource.format}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-sm">{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>{resource.category}</span>
                      </div>
                      {resource.pages > 0 && (
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4" />
                          <span>{resource.pages} pages</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Download className="w-4 h-4" />
                        <span>{resource.downloads}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-emerald-100">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-emerald-100 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">3</p>
                      <p className="text-sm text-gray-600">Modules Completed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-emerald-100">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">24</p>
                      <p className="text-sm text-gray-600">Hours Trained</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-emerald-100">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-yellow-100 rounded-lg">
                      <Award className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">4</p>
                      <p className="text-sm text-gray-600">Badges Earned</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-emerald-100">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <TrendingUp className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">85%</p>
                      <p className="text-sm text-gray-600">Overall Progress</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Achievements */}
              <Card className="border-emerald-100">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Trophy className="w-5 h-5" />
                    <span>Achievements</span>
                  </CardTitle>
                  <CardDescription>Your learning milestones and accomplishments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className="flex items-center space-x-4 p-3 rounded-lg border border-gray-100"
                    >
                      <div className={`p-2 rounded-lg ${achievement.earned ? "bg-emerald-100" : "bg-gray-100"}`}>
                        <Award className={`w-5 h-5 ${achievement.earned ? "text-emerald-600" : "text-gray-400"}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-medium ${achievement.earned ? "text-gray-900" : "text-gray-500"}`}>
                          {achievement.name}
                        </h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-emerald-600 mt-1">
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      {achievement.earned && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="border-emerald-100">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Recent Activity</span>
                  </CardTitle>
                  <CardDescription>Your latest learning activities and progress</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">Completed Short Game Mastery</h4>
                        <p className="text-sm text-gray-600">Finished all 10 lessons with 95% score</p>
                        <p className="text-xs text-emerald-600 mt-1">2 days ago</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 p-3 rounded-lg bg-blue-50 border border-blue-100">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Play className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">Started Course Management Strategy</h4>
                        <p className="text-sm text-gray-600">Progress: 45% (4 of 9 lessons)</p>
                        <p className="text-xs text-blue-600 mt-1">5 days ago</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 p-3 rounded-lg bg-yellow-50 border border-yellow-100">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Download className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">Downloaded Rules Guide</h4>
                        <p className="text-sm text-gray-600">Rules of Golf 2024 Official Guide</p>
                        <p className="text-xs text-yellow-600 mt-1">1 week ago</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 p-3 rounded-lg bg-purple-50 border border-purple-100">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Award className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">Earned Knowledge Seeker Badge</h4>
                        <p className="text-sm text-gray-600">Downloaded 10 academic resources</p>
                        <p className="text-xs text-purple-600 mt-1">1 week ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Learning Goals */}
            <Card className="border-emerald-100">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Learning Goals</span>
                </CardTitle>
                <CardDescription>Track your progress towards your learning objectives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Complete 5 Training Modules</h4>
                      <span className="text-sm text-gray-600">3/5</span>
                    </div>
                    <Progress value={60} className="h-2" />
                    <p className="text-sm text-gray-600">Target: End of March 2024</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Master Advanced Techniques</h4>
                      <span className="text-sm text-gray-600">1/3</span>
                    </div>
                    <Progress value={33} className="h-2" />
                    <p className="text-sm text-gray-600">Target: End of April 2024</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Download All Resource Categories</h4>
                      <span className="text-sm text-emerald-600">6/6 ✓</span>
                    </div>
                    <Progress value={100} className="h-2" />
                    <p className="text-sm text-emerald-600">Completed!</p>
                  </div>
                </div>

                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  <Target className="w-4 h-4 mr-2" />
                  Set New Goal
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
