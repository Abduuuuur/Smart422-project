"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  GraduationCap,
  BookOpen,
  Users,
  Calendar,
  MapPin,
  Clock,
  Download,
  Upload,
  Play,
  FileText,
  Video,
  ExternalLink,
  Plus,
  Edit,
  Trash2,
  Eye,
  Building,
  Award,
  Mail,
  User,
  CheckCircle,
  AlertCircle,
  PlayCircle,
  Save,
  X,
} from "lucide-react"

const breadcrumbItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Agronomy University", href: "/dashboard/agronomy-university" },
]

export default function AgronomyUniversityPage() {
  const [activeTab, setActiveTab] = useState("formations")

  // Dialog states
  const [isFormationDialogOpen, setIsFormationDialogOpen] = useState(false)
  const [isClassDialogOpen, setIsClassDialogOpen] = useState(false)
  const [isTrainingDialogOpen, setIsTrainingDialogOpen] = useState(false)
  const [isSemiClassDialogOpen, setIsSemiClassDialogOpen] = useState(false)
  const [isNewsletterDialogOpen, setIsNewsletterDialogOpen] = useState(false)
  const [isCollaborationDialogOpen, setIsCollaborationDialogOpen] = useState(false)

  // Form states
  const [formationForm, setFormationForm] = useState({
    title: "",
    trainer: "",
    duration: "",
    startDate: "",
    endDate: "",
    maxParticipants: "",
    description: "",
    materials: null as File | null,
  })

  const [classForm, setClassForm] = useState({
    subject: "",
    instructor: "",
    schedule: "",
    type: "",
    duration: "",
    sessionDate: "",
    maxEnrolled: "",
    materials: null as File | null,
  })

  const [trainingForm, setTrainingForm] = useState({
    title: "",
    trainer: "",
    location: "",
    date: "",
    startTime: "",
    endTime: "",
    maxCapacity: "",
    equipment: "",
    description: "",
  })

  const [semiClassForm, setSemiClassForm] = useState({
    topic: "",
    mentor: "",
    date: "",
    startTime: "",
    endTime: "",
    format: "",
    maxParticipants: "",
    description: "",
  })

  const [newsletterForm, setNewsletterForm] = useState({
    title: "",
    description: "",
    file: null as File | null,
  })

  const [collaborationForm, setCollaborationForm] = useState({
    university: "",
    partnership: "",
    description: "",
    projects: [] as string[],
    contact: "",
    website: "",
    established: "",
  })

  // Formations data
  const formations = [
    {
      id: 1,
      title: "Advanced agronomy Management",
      trainer: "Dr. Sara alaoui",
      duration: "8 weeks",
      status: "Ongoing",
      progress: 65,
      startDate: "2024-01-15",
      endDate: "2024-03-15",
      participants: 24,
      materials: "advanced_agronomy_management.pdf",
      description: "Comprehensive course covering advanced techniques in agronomy management.",
    },
    {
      id: 2,
      title: "Sustainable Golf Course Design",
      trainer: "Prof. Mohammed qasimi",
      duration: "12 weeks",
      status: "Completed",
      progress: 100,
      startDate: "2023-10-01",
      endDate: "2023-12-20",
      participants: 18,
      materials: "sustainable_design.pdf",
      description: "Learn eco-friendly practices in turf care, soil management, and sustainable resource use to support environmentally responsible golf course maintenance..",
    },
    {
      id: 3,
      title: "Integrated Pest Management",
      trainer: "Dr. Rachid ghazzali",
      duration: "6 weeks",
      status: "Upcoming",
      progress: 0,
      startDate: "2024-02-01",
      endDate: "2024-03-15",
      participants: 0,
      materials: "ipm_course_outline.pdf",
      description: "Comprehensive IPM strategies for agronomic pest control and prevention.",
    },
  ]

  // Classes data
  const classes = [
    {
      id: 1,
      subject: "Soil Science Fundamentals",
      instructor: "Dr. Jamal azami",
      schedule: "Mondays 10:00 AM",
      type: "Live",
      duration: "90 min",
      nextSession: "2024-01-22",
      enrolled: 32,
      materials: "soil_science_week1.pdf",
    },
    {
      id: 2,
      subject: "Water Management Systems",
      instructor: "Prof. Lamyae assali",
      schedule: "Wednesdays 2:00 PM",
      type: "Recorded",
      duration: "75 min",
      lastRecorded: "2024-01-17",
      enrolled: 28,
      materials: "water_management_recording.mp4",
    },
    {
      id: 3,
      subject: "Plant Pathology",
      instructor: "Dr. Redwan bellali",
      schedule: "Fridays 9:00 AM",
      type: "Live",
      duration: "120 min",
      nextSession: "2024-01-26",
      enrolled: 25,
      materials: "plant_pathology_slides.pdf",
    },
  ]

  // Training sessions data
  const trainingSessions = [
    {
      id: 1,
      title: "Hands-on Irrigation System Maintenance",
      trainer: "Mohammed ismaili",
      location: "Practice Course - Zone A",
      date: "2024-01-25",
      time: "9:00 AM - 12:00 PM",
      attendees: 12,
      maxCapacity: 15,
      status: "Scheduled",
      equipment: "Tools provided",
    },
    {
      id: 2,
      title: "Turf Disease Identification Workshop",
      trainer: "Dr. Sara alaoui",
      location: "Main Course - Greens 1-6",
      date: "2024-01-30",
      time: "8:00 AM - 11:00 AM",
      attendees: 8,
      maxCapacity: 12,
      status: "Open",
      equipment: "Magnifying glass, sample bags",
    },
    {
      id: 3,
      title: "Equipment Calibration Training",
      trainer: "Tech Team",
      location: "Maintenance Facility",
      date: "2024-01-20",
      time: "1:00 PM - 4:00 PM",
      attendees: 15,
      maxCapacity: 15,
      status: "Completed",
      equipment: "Calibration tools included",
    },
  ]

  // Semi-classes data
  const semiClasses = [
    {
      id: 1,
      topic: "Sustainable Fertilizer Practices",
      mentor: "Dr. Imane brahimi",
      participants: 8,
      date: "2024-01-24",
      time: "3:00 PM - 4:30 PM",
      format: "Discussion Group",
      summary: "sustainable_fertilizer_discussion.pdf",
    },
    {
      id: 2,
      topic: "Climate Change Adaptation",
      mentor: "Prof. Morad chafi",
      participants: 6,
      date: "2024-01-26",
      time: "2:00 PM - 3:30 PM",
      format: "Case Study Review",
      summary: "climate_adaptation_cases.pdf",
    },
    {
      id: 3,
      topic: "Integrated Technology Solutions",
      mentor: "Dr. Jamal sakhi",
      participants: 10,
      date: "2024-01-29",
      time: "4:00 PM - 5:30 PM",
      format: "Tech Demo",
      summary: "tech_solutions_demo.pdf",
    },
  ]

  // Newsletter data
  const newsletters = [
    {
      id: 1,
      title: "Monthly Agronomy Update - January 2024",
      date: "2024-01-15",
      size: "2.4 MB",
      downloads: 156,
      file: "agronomy_update_jan2024.pdf",
    },
    {
      id: 2,
      title: "Research Highlights - Q4 2023",
      date: "2023-12-30",
      size: "3.1 MB",
      downloads: 203,
      file: "research_highlights_q4_2023.pdf",
    },
    {
      id: 3,
      title: "Best Practices Quarterly - Winter Edition",
      date: "2023-12-15",
      size: "1.8 MB",
      downloads: 178,
      file: "best_practices_winter_2023.pdf",
    },
  ]

  // Collaborations data
  const collaborations = [
    {
      id: 1,
      university: "UIR - Université Internationale de Rabat",
      logo: "/placeholder.svg?height=60&width=120",
      partnership: "Research & Development",
      description: "Joint research on sustainable turf management and water conservation techniques.",
      projects: ["Smart Irrigation Systems", "Drought-Resistant Grass Varieties"],
      contact: "research@uir.ac.ma",
      website: "https://www.uir.ac.ma",
      established: "2022",
    },
    {
      id: 2,
      university: "UM6P - Mohammed VI Polytechnic University",
      logo: "/placeholder.svg?height=60&width=120",
      partnership: "Training & Education",
      description: "Collaborative programs for advanced agronomy education and professional development.",
      projects: ["Agronomy Certification Program", "Field Research Internships"],
      contact: "partnerships@um6p.ma",
      website: "https://www.um6p.ma",
      established: "2023",
    },
    {
      id: 3,
      university: "Hassan II University",
      logo: "/placeholder.svg?height=60&width=120",
      partnership: "Knowledge Exchange",
      description: "Academic exchange program and joint publications on golf course management.",
      projects: ["Academic Exchange", "Research Publications"],
      contact: "international@uh2c.ac.ma",
      website: "https://www.uh2c.ac.ma",
      established: "2021",
    },
  ]

  // Form handlers
  const handleFormationSubmit = () => {
    console.log("Formation submitted:", formationForm)
    setIsFormationDialogOpen(false)
    // Reset form
    setFormationForm({
      title: "",
      trainer: "",
      duration: "",
      startDate: "",
      endDate: "",
      maxParticipants: "",
      description: "",
      materials: null,
    })
  }

  const handleClassSubmit = () => {
    console.log("Class submitted:", classForm)
    setIsClassDialogOpen(false)
    // Reset form
    setClassForm({
      subject: "",
      instructor: "",
      schedule: "",
      type: "",
      duration: "",
      sessionDate: "",
      maxEnrolled: "",
      materials: null,
    })
  }

  const handleTrainingSubmit = () => {
    console.log("Training submitted:", trainingForm)
    setIsTrainingDialogOpen(false)
    // Reset form
    setTrainingForm({
      title: "",
      trainer: "",
      location: "",
      date: "",
      startTime: "",
      endTime: "",
      maxCapacity: "",
      equipment: "",
      description: "",
    })
  }

  const handleSemiClassSubmit = () => {
    console.log("Semi-class submitted:", semiClassForm)
    setIsSemiClassDialogOpen(false)
    // Reset form
    setSemiClassForm({
      topic: "",
      mentor: "",
      date: "",
      startTime: "",
      endTime: "",
      format: "",
      maxParticipants: "",
      description: "",
    })
  }

  const handleNewsletterSubmit = () => {
    console.log("Newsletter submitted:", newsletterForm)
    setIsNewsletterDialogOpen(false)
    // Reset form
    setNewsletterForm({
      title: "",
      description: "",
      file: null,
    })
  }

  const handleCollaborationSubmit = () => {
    console.log("Collaboration submitted:", collaborationForm)
    setIsCollaborationDialogOpen(false)
    // Reset form
    setCollaborationForm({
      university: "",
      partnership: "",
      description: "",
      projects: [],
      contact: "",
      website: "",
      established: "",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "ongoing":
      case "live":
      case "scheduled":
        return "bg-green-100 text-green-700 border-green-200"
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "upcoming":
      case "open":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "recorded":
        return "bg-purple-100 text-purple-700 border-purple-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "ongoing":
      case "live":
        return <PlayCircle className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "upcoming":
      case "scheduled":
        return <Clock className="h-4 w-4" />
      case "recorded":
        return <Video className="h-4 w-4" />
      case "open":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumbs */}
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <GraduationCap className="h-8 w-8 mr-3 text-green-600" />
            Agronomy University
          </h1>
          <p className="text-gray-600">Empowering agronomy professionals with cutting-edge education and training</p>
        </div>
      </div>

      {/* Main Content */}
      
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="px-2 pt-2">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="formations" className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden sm:inline">Formations</span>
                </TabsTrigger>
                <TabsTrigger value="classes" className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  <span className="hidden sm:inline">Classes</span>
                </TabsTrigger>
                <TabsTrigger value="training" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Training</span>
                </TabsTrigger>
                <TabsTrigger value="semi-classes" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Semi-classes</span>
                </TabsTrigger>
                <TabsTrigger value="newsletter" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span className="hidden sm:inline">Newsletter</span>
                </TabsTrigger>
                <TabsTrigger value="collaborations" className="flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  <span className="hidden sm:inline">Partners</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Formations Tab */}
            <TabsContent value="formations" className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Educational Formations</h2>
                <Button variant="outline" size="sm" onClick={() => setIsFormationDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Formation
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {formations.map((formation) => (
                  <Card
                    key={formation.id}
                    className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-green-200"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-base mb-2">{formation.title}</CardTitle>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <User className="h-4 w-4" />
                            <span>{formation.trainer}</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className={getStatusColor(formation.status)}>
                          {formation.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{formation.description}</p>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{formation.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${formation.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{formation.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span>{formation.participants} enrolled</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 pt-2">
                        <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                          <Play className="h-4 w-4 mr-2" />
                          Access
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Classes Tab */}
            <TabsContent value="classes" className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Scheduled Classes</h2>
                <Button variant="outline" size="sm" onClick={() => setIsClassDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Class
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Schedule</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Enrolled</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classes.map((classItem) => (
                      <TableRow key={classItem.id} className="hover:bg-gray-50 transition-colors">
                        <TableCell>
                          <div>
                            <div className="font-medium">{classItem.subject}</div>
                            <div className="text-sm text-gray-500">{classItem.duration}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="/placeholder.svg?height=32&width=32" />
                              <AvatarFallback className="bg-green-100 text-green-700">
                                {classItem.instructor
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{classItem.instructor}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm font-medium">{classItem.schedule}</div>
                            <div className="text-xs text-gray-500">
                              {classItem.type === "Live"
                                ? `Next: ${classItem.nextSession}`
                                : `Last: ${classItem.lastRecorded}`}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(classItem.type)}
                            <Badge variant="secondary" className={getStatusColor(classItem.type)}>
                              {classItem.type}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-medium">{classItem.enrolled}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              {classItem.type === "Live" ? <Play className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Training Sessions Tab */}
            <TabsContent value="training" className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Training Sessions</h2>
                <Button variant="outline" size="sm" onClick={() => setIsTrainingDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Session
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {trainingSessions.map((session) => (
                  <Card key={session.id} className="hover:shadow-md transition-shadow duration-200">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-base">{session.title}</CardTitle>
                        <Badge variant="secondary" className={getStatusColor(session.status)}>
                          {session.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <User className="h-4 w-4 text-gray-400" />
                          <span>{session.trainer}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span>{session.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span>{session.date}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{session.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm">
                          <span className="font-medium">Capacity:</span>
                          <span className="ml-2">
                            {session.attendees}/{session.maxCapacity}
                          </span>
                        </div>
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: `${(session.attendees / session.maxCapacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Equipment:</span> {session.equipment}
                      </div>

                      <div className="flex items-center space-x-2 pt-2">
                        <Button
                          size="sm"
                          className="flex-1"
                          variant={session.status === "Completed" ? "outline" : "default"}
                          disabled={session.status === "Completed"}
                        >
                          {session.status === "Completed" ? "View Summary" : "Register"}
                        </Button>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Semi-classes Tab */}
            <TabsContent value="semi-classes" className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Discussion Groups & Semi-classes</h2>
                <Button variant="outline" size="sm" onClick={() => setIsSemiClassDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Group
                </Button>
              </div>

              <div className="space-y-4">
                {semiClasses.map((semiClass) => (
                  <Card key={semiClass.id} className="hover:shadow-md transition-shadow duration-200">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{semiClass.topic}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-gray-400" />
                              <span>{semiClass.mentor}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-gray-400" />
                              <span>{semiClass.participants} participants</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span>{semiClass.date}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span>{semiClass.time}</span>
                            </div>
                          </div>
                          <div className="mt-3">
                            <Badge variant="outline" className="text-xs">
                              {semiClass.format}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Summary
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            Join
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Newsletter Tab */}
            <TabsContent value="newsletter" className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Newsletter Archive</h2>
                <Button variant="outline" size="sm" onClick={() => setIsNewsletterDialogOpen(true)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Newsletter
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Date Published</TableHead>
                      <TableHead>File Size</TableHead>
                      <TableHead>Downloads</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {newsletters.map((newsletter) => (
                      <TableRow key={newsletter.id} className="hover:bg-gray-50 transition-colors">
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <FileText className="h-5 w-5 text-red-500" />
                            <span className="font-medium">{newsletter.title}</span>
                          </div>
                        </TableCell>
                        <TableCell>{new Date(newsletter.date).toLocaleDateString()}</TableCell>
                        <TableCell>{newsletter.size}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Download className="h-4 w-4 text-gray-400" />
                            <span>{newsletter.downloads}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Collaborations Tab */}
            <TabsContent value="collaborations" className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">University Partnerships</h2>
                <Button variant="outline" size="sm" onClick={() => setIsCollaborationDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Partnership
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {collaborations.map((collaboration) => (
                  <Card
                    key={collaboration.id}
                    className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-20 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Building className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-base mb-1">{collaboration.university}</CardTitle>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            {collaboration.partnership}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{collaboration.description}</p>

                      <div>
                        <h4 className="text-sm font-medium mb-2">Active Projects:</h4>
                        <div className="flex flex-wrap gap-2">
                          {collaboration.projects.map((project, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {project}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span>Since {collaboration.established}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Award className="h-4 w-4 text-gray-400" />
                          <span>Active Partnership</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Mail className="h-4 w-4 mr-2" />
                          Contact
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Website
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        

      {/* Formation Dialog */}
      <Dialog open={isFormationDialogOpen} onOpenChange={setIsFormationDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-green-600" />
              Create New Formation
            </DialogTitle>
            <DialogDescription>Set up a new educational formation with comprehensive course details</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="formation-title">Formation Title *</Label>
                <Input
                  id="formation-title"
                  placeholder="e.g., Advanced agronomy Management"
                  value={formationForm.title}
                  onChange={(e) => setFormationForm({ ...formationForm, title: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="formation-trainer">Trainer/Instructor *</Label>
                <Input
                  id="formation-trainer"
                  placeholder="e.g., Dr. Sarah Johnson"
                  value={formationForm.trainer}
                  onChange={(e) => setFormationForm({ ...formationForm, trainer: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="formation-duration">Duration *</Label>
                <Select onValueChange={(value) => setFormationForm({ ...formationForm, duration: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4 weeks">4 weeks</SelectItem>
                    <SelectItem value="6 weeks">6 weeks</SelectItem>
                    <SelectItem value="8 weeks">8 weeks</SelectItem>
                    <SelectItem value="12 weeks">12 weeks</SelectItem>
                    <SelectItem value="16 weeks">16 weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="formation-max-participants">Max Participants</Label>
                <Input
                  id="formation-max-participants"
                  type="number"
                  placeholder="e.g., 25"
                  value={formationForm.maxParticipants}
                  onChange={(e) => setFormationForm({ ...formationForm, maxParticipants: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="formation-start-date">Start Date *</Label>
                <Input
                  id="formation-start-date"
                  type="date"
                  value={formationForm.startDate}
                  onChange={(e) => setFormationForm({ ...formationForm, startDate: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="formation-end-date">End Date *</Label>
                <Input
                  id="formation-end-date"
                  type="date"
                  value={formationForm.endDate}
                  onChange={(e) => setFormationForm({ ...formationForm, endDate: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="formation-materials">Course Materials</Label>
                <Input
                  id="formation-materials"
                  type="file"
                  accept=".pdf,.pptx,.docx"
                  onChange={(e) => setFormationForm({ ...formationForm, materials: e.target.files?.[0] || null })}
                />
                <p className="text-xs text-gray-500 mt-1">PDF, PowerPoint, or Word documents</p>
              </div>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="formation-description">Course Description *</Label>
              <Textarea
                id="formation-description"
                placeholder="Provide a comprehensive description of the formation objectives, content, and learning outcomes..."
                className="min-h-24"
                value={formationForm.description}
                onChange={(e) => setFormationForm({ ...formationForm, description: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormationDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleFormationSubmit} className="bg-green-600 hover:bg-green-700">
              <Save className="h-4 w-4 mr-2" />
              Create Formation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Class Dialog */}
      <Dialog open={isClassDialogOpen} onOpenChange={setIsClassDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Video className="h-5 w-5 mr-2 text-blue-600" />
              Schedule New Class
            </DialogTitle>
            <DialogDescription>Create a new class session with scheduling and instructor details</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="class-subject">Subject *</Label>
                <Input
                  id="class-subject"
                  placeholder="e.g., Soil Science Fundamentals"
                  value={classForm.subject}
                  onChange={(e) => setClassForm({ ...classForm, subject: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="class-instructor">Instructor *</Label>
                <Input
                  id="class-instructor"
                  placeholder="e.g., Dr. James Wilson"
                  value={classForm.instructor}
                  onChange={(e) => setClassForm({ ...classForm, instructor: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="class-type">Class Type *</Label>
                <Select onValueChange={(value) => setClassForm({ ...classForm, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Live">Live Session</SelectItem>
                    <SelectItem value="Recorded">Recorded Session</SelectItem>
                    <SelectItem value="Hybrid">Hybrid (Live + Recorded)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="class-duration">Duration *</Label>
                <Select onValueChange={(value) => setClassForm({ ...classForm, duration: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="60 min">60 minutes</SelectItem>
                    <SelectItem value="90 min">90 minutes</SelectItem>
                    <SelectItem value="120 min">120 minutes</SelectItem>
                    <SelectItem value="150 min">150 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="class-schedule">Schedule *</Label>
                <Input
                  id="class-schedule"
                  placeholder="e.g., Mondays 10:00 AM"
                  value={classForm.schedule}
                  onChange={(e) => setClassForm({ ...classForm, schedule: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="class-session-date">Next Session Date</Label>
                <Input
                  id="class-session-date"
                  type="date"
                  value={classForm.sessionDate}
                  onChange={(e) => setClassForm({ ...classForm, sessionDate: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="class-max-enrolled">Max Enrollment</Label>
                <Input
                  id="class-max-enrolled"
                  type="number"
                  placeholder="e.g., 30"
                  value={classForm.maxEnrolled}
                  onChange={(e) => setClassForm({ ...classForm, maxEnrolled: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="class-materials">Class Materials</Label>
                <Input
                  id="class-materials"
                  type="file"
                  accept=".pdf,.pptx,.mp4,.docx"
                  onChange={(e) => setClassForm({ ...classForm, materials: e.target.files?.[0] || null })}
                />
                <p className="text-xs text-gray-500 mt-1">PDF, PowerPoint, Video, or Word documents</p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsClassDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleClassSubmit} className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              Schedule Class
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Training Session Dialog */}
      <Dialog open={isTrainingDialogOpen} onOpenChange={setIsTrainingDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-purple-600" />
              Create Training Session
            </DialogTitle>
            <DialogDescription>
              Set up a hands-on training session with location and equipment details
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="training-title">Session Title *</Label>
                <Input
                  id="training-title"
                  placeholder="e.g., Hands-on Irrigation System Maintenance"
                  value={trainingForm.title}
                  onChange={(e) => setTrainingForm({ ...trainingForm, title: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="training-trainer">Trainer *</Label>
                <Input
                  id="training-trainer"
                  placeholder="e.g., Mark Thompson"
                  value={trainingForm.trainer}
                  onChange={(e) => setTrainingForm({ ...trainingForm, trainer: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="training-location">Location *</Label>
                <Input
                  id="training-location"
                  placeholder="e.g., Practice Course - Zone A"
                  value={trainingForm.location}
                  onChange={(e) => setTrainingForm({ ...trainingForm, location: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="training-date">Date *</Label>
                <Input
                  id="training-date"
                  type="date"
                  value={trainingForm.date}
                  onChange={(e) => setTrainingForm({ ...trainingForm, date: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="training-start-time">Start Time *</Label>
                <Input
                  id="training-start-time"
                  type="time"
                  value={trainingForm.startTime}
                  onChange={(e) => setTrainingForm({ ...trainingForm, startTime: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="training-end-time">End Time *</Label>
                <Input
                  id="training-end-time"
                  type="time"
                  value={trainingForm.endTime}
                  onChange={(e) => setTrainingForm({ ...trainingForm, endTime: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="training-max-capacity">Max Capacity *</Label>
                <Input
                  id="training-max-capacity"
                  type="number"
                  placeholder="e.g., 15"
                  value={trainingForm.maxCapacity}
                  onChange={(e) => setTrainingForm({ ...trainingForm, maxCapacity: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="training-equipment">Equipment Provided</Label>
                <Input
                  id="training-equipment"
                  placeholder="e.g., Tools provided, safety gear included"
                  value={trainingForm.equipment}
                  onChange={(e) => setTrainingForm({ ...trainingForm, equipment: e.target.value })}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="training-description">Session Description</Label>
              <Textarea
                id="training-description"
                placeholder="Describe the training objectives, activities, and expected outcomes..."
                className="min-h-24"
                value={trainingForm.description}
                onChange={(e) => setTrainingForm({ ...trainingForm, description: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTrainingDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleTrainingSubmit} className="bg-purple-600 hover:bg-purple-700">
              <Save className="h-4 w-4 mr-2" />
              Create Session
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Semi-class Dialog */}
      <Dialog open={isSemiClassDialogOpen} onOpenChange={setIsSemiClassDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <User className="h-5 w-5 mr-2 text-orange-600" />
              Create Semi-class
            </DialogTitle>
            <DialogDescription>Set up a discussion group or small interactive session</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="semi-class-topic">Topic *</Label>
                <Input
                  id="semi-class-topic"
                  placeholder="e.g., Sustainable Fertilizer Practices"
                  value={semiClassForm.topic}
                  onChange={(e) => setSemiClassForm({ ...semiClassForm, topic: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="semi-class-mentor">Mentor/Facilitator *</Label>
                <Input
                  id="semi-class-mentor"
                  placeholder="e.g., Dr. Emily Rodriguez"
                  value={semiClassForm.mentor}
                  onChange={(e) => setSemiClassForm({ ...semiClassForm, mentor: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="semi-class-format">Format *</Label>
                <Select onValueChange={(value) => setSemiClassForm({ ...semiClassForm, format: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Discussion Group">Discussion Group</SelectItem>
                    <SelectItem value="Case Study Review">Case Study Review</SelectItem>
                    <SelectItem value="Tech Demo">Tech Demo</SelectItem>
                    <SelectItem value="Workshop">Workshop</SelectItem>
                    <SelectItem value="Q&A Session">Q&A Session</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="semi-class-max-participants">Max Participants</Label>
                <Input
                  id="semi-class-max-participants"
                  type="number"
                  placeholder="e.g., 10"
                  value={semiClassForm.maxParticipants}
                  onChange={(e) => setSemiClassForm({ ...semiClassForm, maxParticipants: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="semi-class-date">Date *</Label>
                <Input
                  id="semi-class-date"
                  type="date"
                  value={semiClassForm.date}
                  onChange={(e) => setSemiClassForm({ ...semiClassForm, date: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="semi-class-start-time">Start Time *</Label>
                <Input
                  id="semi-class-start-time"
                  type="time"
                  value={semiClassForm.startTime}
                  onChange={(e) => setSemiClassForm({ ...semiClassForm, startTime: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="semi-class-end-time">End Time *</Label>
                <Input
                  id="semi-class-end-time"
                  type="time"
                  value={semiClassForm.endTime}
                  onChange={(e) => setSemiClassForm({ ...semiClassForm, endTime: e.target.value })}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="semi-class-description">Session Description</Label>
              <Textarea
                id="semi-class-description"
                placeholder="Describe the discussion topics, objectives, and expected outcomes..."
                className="min-h-24"
                value={semiClassForm.description}
                onChange={(e) => setSemiClassForm({ ...semiClassForm, description: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSemiClassDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSemiClassSubmit} className="bg-orange-600 hover:bg-orange-700">
              <Save className="h-4 w-4 mr-2" />
              Create Semi-class
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Newsletter Dialog */}
      <Dialog open={isNewsletterDialogOpen} onOpenChange={setIsNewsletterDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Mail className="h-5 w-5 mr-2 text-red-600" />
              Upload Newsletter
            </DialogTitle>
            <DialogDescription>Upload a new newsletter to the archive</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="newsletter-title">Newsletter Title *</Label>
              <Input
                id="newsletter-title"
                placeholder="e.g., Monthly Agronomy Update - January 2024"
                value={newsletterForm.title}
                onChange={(e) => setNewsletterForm({ ...newsletterForm, title: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="newsletter-description">Description</Label>
              <Textarea
                id="newsletter-description"
                placeholder="Brief description of the newsletter content..."
                className="min-h-20"
                value={newsletterForm.description}
                onChange={(e) => setNewsletterForm({ ...newsletterForm, description: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="newsletter-file">PDF File *</Label>
              <Input
                id="newsletter-file"
                type="file"
                accept=".pdf"
                onChange={(e) => setNewsletterForm({ ...newsletterForm, file: e.target.files?.[0] || null })}
              />
              <p className="text-xs text-gray-500 mt-1">Only PDF files are accepted</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewsletterDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleNewsletterSubmit} className="bg-red-600 hover:bg-red-700">
              <Upload className="h-4 w-4 mr-2" />
              Upload Newsletter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Collaboration Dialog */}
      <Dialog open={isCollaborationDialogOpen} onOpenChange={setIsCollaborationDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2 text-indigo-600" />
              Add New Partnership
            </DialogTitle>
            <DialogDescription>Create a new university collaboration or partnership</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="collaboration-university">University Name *</Label>
                <Input
                  id="collaboration-university"
                  placeholder="e.g., UIR - Université Internationale de Rabat"
                  value={collaborationForm.university}
                  onChange={(e) => setCollaborationForm({ ...collaborationForm, university: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="collaboration-partnership">Partnership Type *</Label>
                <Select onValueChange={(value) => setCollaborationForm({ ...collaborationForm, partnership: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select partnership type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Research & Development">Research & Development</SelectItem>
                    <SelectItem value="Training & Education">Training & Education</SelectItem>
                    <SelectItem value="Knowledge Exchange">Knowledge Exchange</SelectItem>
                    <SelectItem value="Student Exchange">Student Exchange</SelectItem>
                    <SelectItem value="Joint Programs">Joint Programs</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="collaboration-contact">Contact Email *</Label>
                <Input
                  id="collaboration-contact"
                  type="email"
                  placeholder="e.g., partnerships@university.edu"
                  value={collaborationForm.contact}
                  onChange={(e) => setCollaborationForm({ ...collaborationForm, contact: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="collaboration-website">Website</Label>
                <Input
                  id="collaboration-website"
                  type="url"
                  placeholder="e.g., https://www.university.edu"
                  value={collaborationForm.website}
                  onChange={(e) => setCollaborationForm({ ...collaborationForm, website: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="collaboration-established">Year Established *</Label>
                <Input
                  id="collaboration-established"
                  type="number"
                  min="2000"
                  max="2024"
                  placeholder="e.g., 2023"
                  value={collaborationForm.established}
                  onChange={(e) => setCollaborationForm({ ...collaborationForm, established: e.target.value })}
                />
              </div>

              <div>
                <Label>Active Projects</Label>
                <div className="space-y-2">
                  <Input
                    placeholder="Enter project name and press Enter"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        const value = (e.target as HTMLInputElement).value.trim()
                        if (value && !collaborationForm.projects.includes(value)) {
                          setCollaborationForm({
                            ...collaborationForm,
                            projects: [...collaborationForm.projects, value],
                          })
                          ;(e.target as HTMLInputElement).value = ""
                        }
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-2">
                    {collaborationForm.projects.map((project, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {project}
                        <button
                          onClick={() => {
                            setCollaborationForm({
                              ...collaborationForm,
                              projects: collaborationForm.projects.filter((_, i) => i !== index),
                            })
                          }}
                          className="ml-1 text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="collaboration-description">Partnership Description *</Label>
              <Textarea
                id="collaboration-description"
                placeholder="Describe the partnership objectives, activities, and mutual benefits..."
                className="min-h-24"
                value={collaborationForm.description}
                onChange={(e) => setCollaborationForm({ ...collaborationForm, description: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCollaborationDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleCollaborationSubmit} className="bg-indigo-600 hover:bg-indigo-700">
              <Save className="h-4 w-4 mr-2" />
              Add Partnership
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
