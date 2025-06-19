"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  ArrowLeft,
  Calendar,
  Clock,
  Plus,
  Eye,
  Target,
  Timer,
  TrendingUp,
  CheckCircle,
  XCircle,
  BarChart3,
  Activity,
  Award,
  BookOpen,
  X,
} from "lucide-react"
import Link from "next/link"

// Mock data for user's driving range sessions
const mockSessions = [
  {
    id: 1,
    date: "2024-01-25",
    time: "08:00",
    duration: 90,
    ballsUsed: 120,
    clubType: "Driver",
    bay: "Bay 5",
    status: "upcoming",
    notes: "Focus on swing tempo and follow-through",
    coach: null,
    goals: ["Improve distance", "Work on accuracy"],
    weather: "Sunny",
  },
  {
    id: 2,
    date: "2024-01-22",
    time: "16:30",
    duration: 75,
    ballsUsed: 100,
    clubType: "Irons",
    bay: "Bay 3",
    status: "completed",
    notes: "Worked on 7-iron consistency",
    coach: "Mike Johnson",
    goals: ["Iron accuracy", "Ball striking"],
    weather: "Partly cloudy",
    performance: {
      accuracy: 78,
      distance: 85,
      consistency: 72,
    },
  },
  {
    id: 3,
    date: "2024-01-20",
    time: "10:00",
    duration: 60,
    ballsUsed: 80,
    clubType: "Wedges",
    bay: "Bay 7",
    status: "completed",
    notes: "Short game practice session",
    coach: null,
    goals: ["Short game", "Chipping accuracy"],
    weather: "Overcast",
    performance: {
      accuracy: 82,
      distance: 70,
      consistency: 88,
    },
  },
  {
    id: 4,
    date: "2024-01-18",
    time: "14:00",
    duration: 45,
    ballsUsed: 60,
    clubType: "Driver",
    bay: "Bay 2",
    status: "completed",
    notes: "Quick practice before tournament",
    coach: null,
    goals: ["Tournament prep", "Confidence building"],
    weather: "Sunny",
    performance: {
      accuracy: 75,
      distance: 92,
      consistency: 80,
    },
  },
  {
    id: 5,
    date: "2024-01-15",
    time: "09:30",
    duration: 120,
    ballsUsed: 150,
    clubType: "Mixed",
    bay: "Bay 1",
    status: "completed",
    notes: "Full bag practice session",
    coach: "Sarah Williams",
    goals: ["Full swing review", "Equipment testing"],
    weather: "Windy",
    performance: {
      accuracy: 80,
      distance: 88,
      consistency: 85,
    },
  },
  {
    id: 6,
    date: "2024-01-12",
    time: "11:00",
    duration: 30,
    ballsUsed: 40,
    clubType: "Putting",
    bay: "Practice Green",
    status: "missed",
    notes: "Putting practice session",
    coach: null,
    goals: ["Putting accuracy"],
    weather: "Rainy",
  },
]

// Mock data for performance tracking
const performanceData = {
  totalHours: 42.5,
  totalSessions: 28,
  averageSessionTime: 78,
  totalBalls: 2840,
  favoriteClub: "Driver",
  bestAccuracy: 88,
  improvementTrend: "+12%",
  currentStreak: 5,
}

// Mock data for training goals
const trainingGoals = [
  {
    id: 1,
    goal: "Improve driver accuracy to 80%",
    progress: 75,
    target: 80,
    deadline: "2024-02-15",
    status: "in-progress",
  },
  {
    id: 2,
    goal: "Increase average distance by 10 yards",
    progress: 6,
    target: 10,
    deadline: "2024-03-01",
    status: "in-progress",
  },
  {
    id: 3,
    goal: "Practice short game 3x per week",
    progress: 100,
    target: 100,
    deadline: "2024-01-31",
    status: "completed",
  },
]

const timeSlots = [
  "06:00",
  "06:30",
  "07:00",
  "07:30",
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
]

const clubTypes = ["Driver", "Fairway Woods", "Irons", "Wedges", "Putting", "Mixed"]

const bayOptions = ["No Preference", "Bay 1", "Bay 2", "Bay 3", "Bay 4", "Bay 5", "Bay 6", "Bay 7"]

export default function DrivingRangeManagementPage() {
  const [isNewSessionOpen, setIsNewSessionOpen] = useState(false)
  const [isSessionDetailsOpen, setIsSessionDetailsOpen] = useState(false)
  const [isGoalDialogOpen, setIsGoalDialogOpen] = useState(false)
  const [selectedSession, setSelectedSession] = useState<any>(null)
  const [sessions, setSessions] = useState(mockSessions)
  const [newGoal, setNewGoal] = useState("")

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "upcoming":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "missed":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      case "upcoming":
        return <Clock className="w-3 h-3" />
      case "missed":
        return <XCircle className="w-3 h-3" />
      default:
        return null
    }
  }

  const getGoalStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-emerald-100 text-emerald-800"
      case "in-progress":
        return "bg-amber-100 text-amber-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleViewSession = (session: any) => {
    setSelectedSession(session)
    setIsSessionDetailsOpen(true)
  }

  const handleCancelSession = (sessionId: number) => {
    setSessions((prev) => prev.filter((session) => session.id !== sessionId))
  }

  const completedSessions = sessions.filter((s) => s.status === "completed")
  const upcomingSessions = sessions.filter((s) => s.status === "upcoming")

  const averageAccuracy =
    completedSessions.length > 0
      ? Math.round(
          completedSessions.reduce((sum, s) => sum + (s.performance?.accuracy || 0), 0) / completedSessions.length,
        )
      : 0

  const averageDistance =
    completedSessions.length > 0
      ? Math.round(
          completedSessions.reduce((sum, s) => sum + (s.performance?.distance || 0), 0) / completedSessions.length,
        )
      : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-brown-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-emerald-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-emerald-600 hover:text-emerald-700">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">Driving Range Management</h1>
                <p className="text-sm text-emerald-600">Track your practice sessions and improve your game</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-emerald-100 text-emerald-800">
                <Target className="w-3 h-3 mr-1" />
                {sessions.length} Sessions
              </Badge>
              <Badge className="bg-amber-100 text-amber-800">
                <Timer className="w-3 h-3 mr-1" />
                {performanceData.totalHours}h Total
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="sessions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="sessions" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>My Sessions</span>
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Performance Summary</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Training Goals</span>
            </TabsTrigger>
          </TabsList>

          {/* My Sessions Tab */}
          <TabsContent value="sessions" className="space-y-6">
            {/* Book New Session */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-emerald-800">My Practice Sessions</h2>
              <Dialog open={isNewSessionOpen} onOpenChange={setIsNewSessionOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                    <Plus className="w-4 h-4 mr-2" />
                    Book New Session
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Book New Practice Session</DialogTitle>
                    <DialogDescription>Schedule your next driving range session</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="sessionDate">Date</Label>
                        <Input id="sessionDate" type="date" className="border-emerald-200" />
                      </div>
                      <div>
                        <Label htmlFor="sessionTime">Preferred Time</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="duration">Estimated Duration (minutes)</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="45">45 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="75">1 hour 15 minutes</SelectItem>
                            <SelectItem value="90">1 hour 30 minutes</SelectItem>
                            <SelectItem value="120">2 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="clubFocus">Club Focus</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select club type" />
                          </SelectTrigger>
                          <SelectContent>
                            {clubTypes.map((club) => (
                              <SelectItem key={club} value={club}>
                                {club}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="preferredBay">Preferred Bay</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select bay" />
                          </SelectTrigger>
                          <SelectContent>
                            {bayOptions.map((bay) => (
                              <SelectItem key={bay} value={bay}>
                                {bay}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="coach">Request Coach (Optional)</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select coach" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No Coach</SelectItem>
                            <SelectItem value="mike">Mike Johnson</SelectItem>
                            <SelectItem value="sarah">Sarah Williams</SelectItem>
                            <SelectItem value="david">David Chen</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="sessionGoals">Session Goals</Label>
                      <Textarea
                        id="sessionGoals"
                        placeholder="What do you want to focus on during this session?"
                        className="border-emerald-200"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="sessionNotes">Additional Notes</Label>
                      <Textarea
                        id="sessionNotes"
                        placeholder="Any special requests or notes for your session"
                        className="border-emerald-200"
                        rows={2}
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2 pt-4">
                    <Button
                      className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                      onClick={() => setIsNewSessionOpen(false)}
                    >
                      Book Session
                    </Button>
                    <Button variant="outline" onClick={() => setIsNewSessionOpen(false)} className="border-emerald-200">
                      Cancel
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Sessions Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  <span>Session History</span>
                </CardTitle>
                <CardDescription>Your driving range practice sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sessions.map((session, index) => (
                    <div key={session.id} className="relative">
                      {/* Timeline line */}
                      {index < sessions.length - 1 && (
                        <div className="absolute left-6 top-16 w-0.5 h-16 bg-emerald-200"></div>
                      )}

                      <div className="flex items-start space-x-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            session.status === "completed"
                              ? "bg-emerald-100 text-emerald-600"
                              : session.status === "upcoming"
                                ? "bg-amber-100 text-amber-600"
                                : "bg-red-100 text-red-600"
                          }`}
                        >
                          {session.status === "completed" ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : session.status === "upcoming" ? (
                            <Clock className="w-6 h-6" />
                          ) : (
                            <XCircle className="w-6 h-6" />
                          )}
                        </div>

                        <Card className="flex-1 border-emerald-200">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-emerald-600" />
                                <span className="font-medium text-emerald-800">{session.date}</span>
                                <Clock className="w-4 h-4 text-emerald-600 ml-4" />
                                <span className="text-emerald-600">{session.time}</span>
                              </div>
                              <Badge className={getStatusColor(session.status)}>
                                {getStatusIcon(session.status)}
                                <span className="ml-1 capitalize">{session.status}</span>
                              </Badge>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                              <div className="flex items-center space-x-2">
                                <Timer className="w-4 h-4 text-emerald-600" />
                                <div>
                                  <div className="text-sm font-medium">{session.duration} min</div>
                                  <div className="text-xs text-emerald-600">Duration</div>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Target className="w-4 h-4 text-emerald-600" />
                                <div>
                                  <div className="text-sm font-medium">{session.ballsUsed} balls</div>
                                  <div className="text-xs text-emerald-600">Balls Used</div>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Activity className="w-4 h-4 text-emerald-600" />
                                <div>
                                  <div className="text-sm font-medium">{session.clubType}</div>
                                  <div className="text-xs text-emerald-600">Club Focus</div>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Award className="w-4 h-4 text-emerald-600" />
                                <div>
                                  <div className="text-sm font-medium">{session.bay}</div>
                                  <div className="text-xs text-emerald-600">Location</div>
                                </div>
                              </div>
                            </div>

                            {session.performance && (
                              <div className="grid grid-cols-3 gap-4 mb-3 p-3 bg-emerald-50 rounded-lg">
                                <div className="text-center">
                                  <div className="text-lg font-semibold text-emerald-800">
                                    {session.performance.accuracy}%
                                  </div>
                                  <div className="text-xs text-emerald-600">Accuracy</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-lg font-semibold text-emerald-800">
                                    {session.performance.distance}%
                                  </div>
                                  <div className="text-xs text-emerald-600">Distance</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-lg font-semibold text-emerald-800">
                                    {session.performance.consistency}%
                                  </div>
                                  <div className="text-xs text-emerald-600">Consistency</div>
                                </div>
                              </div>
                            )}

                            {session.notes && (
                              <div className="text-sm text-gray-600 mb-3 p-2 bg-gray-50 rounded">
                                <strong>Notes:</strong> {session.notes}
                              </div>
                            )}

                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-emerald-600">
                                {session.coach && <span>Coach: {session.coach}</span>}
                                <span>Weather: {session.weather}</span>
                              </div>
                              <div className="flex space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewSession(session)}
                                  className="text-emerald-700 hover:text-emerald-800"
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                {session.status === "upcoming" && (
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button variant="ghost" size="sm" className="text-red-700 hover:text-red-800">
                                        <X className="w-4 h-4" />
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Cancel Session</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to cancel your session on {session.date} at{" "}
                                          {session.time}?
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Keep Session</AlertDialogCancel>
                                        <AlertDialogAction
                                          className="bg-red-600 hover:bg-red-700"
                                          onClick={() => handleCancelSession(session.id)}
                                        >
                                          Cancel Session
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Summary Tab */}
          <TabsContent value="performance" className="space-y-6">
            {/* Performance Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Timer className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{performanceData.totalHours}h</div>
                  <div className="text-sm text-emerald-600">Total Practice Time</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{performanceData.totalSessions}</div>
                  <div className="text-sm text-emerald-600">Total Sessions</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{averageAccuracy}%</div>
                  <div className="text-sm text-emerald-600">Average Accuracy</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{performanceData.improvementTrend}</div>
                  <div className="text-sm text-emerald-600">Improvement Trend</div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Practice Summary</CardTitle>
                  <CardDescription>Your overall practice statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Average Session Time</span>
                      <span className="font-semibold text-emerald-800">
                        {performanceData.averageSessionTime} minutes
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Total Balls Hit</span>
                      <span className="font-semibold text-emerald-800">
                        {performanceData.totalBalls.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Favorite Club</span>
                      <span className="font-semibold text-emerald-800">{performanceData.favoriteClub}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Best Accuracy Score</span>
                      <span className="font-semibold text-emerald-800">{performanceData.bestAccuracy}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Current Streak</span>
                      <span className="font-semibold text-emerald-800">{performanceData.currentStreak} sessions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Performance</CardTitle>
                  <CardDescription>Your last 5 completed sessions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {completedSessions.slice(0, 5).map((session) => (
                      <div key={session.id} className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                        <div>
                          <div className="font-medium text-emerald-800">{session.date}</div>
                          <div className="text-sm text-emerald-600">
                            {session.clubType} • {session.duration}min
                          </div>
                        </div>
                        {session.performance && (
                          <div className="text-right">
                            <div className="text-sm font-medium text-emerald-800">
                              {session.performance.accuracy}% accuracy
                            </div>
                            <div className="text-xs text-emerald-600">{session.performance.distance}% distance</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Practice Log */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                  <span>Practice Log</span>
                </CardTitle>
                <CardDescription>Track your swing focus and training notes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex space-x-2">
                    <Input placeholder="Add a practice note or observation..." className="flex-1 border-emerald-200" />
                    <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Note
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="p-3 bg-emerald-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-emerald-800">Jan 22, 2024</span>
                        <span className="text-xs text-emerald-600">Iron Practice</span>
                      </div>
                      <p className="text-sm text-gray-700">
                        Focused on ball-first contact with 7-iron. Much better consistency today.
                      </p>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-emerald-800">Jan 20, 2024</span>
                        <span className="text-xs text-emerald-600">Short Game</span>
                      </div>
                      <p className="text-sm text-gray-700">
                        Wedge practice went well. Need to work on distance control for 50-yard shots.
                      </p>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-emerald-800">Jan 18, 2024</span>
                        <span className="text-xs text-emerald-600">Driver</span>
                      </div>
                      <p className="text-sm text-gray-700">
                        Great session before tournament. Feeling confident with driver swing.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Training Goals Tab */}
          <TabsContent value="goals" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-emerald-800">Training Goals</h2>
              <Dialog open={isGoalDialogOpen} onOpenChange={setIsGoalDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Goal
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Training Goal</DialogTitle>
                    <DialogDescription>Set a new practice goal to track your progress</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="goalDescription">Goal Description</Label>
                      <Textarea
                        id="goalDescription"
                        placeholder="Describe your training goal..."
                        value={newGoal}
                        onChange={(e) => setNewGoal(e.target.value)}
                        className="border-emerald-200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="goalDeadline">Target Date</Label>
                      <Input id="goalDeadline" type="date" className="border-emerald-200" />
                    </div>
                    <div>
                      <Label htmlFor="goalCategory">Category</Label>
                      <Select>
                        <SelectTrigger className="border-emerald-200">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="accuracy">Accuracy</SelectItem>
                          <SelectItem value="distance">Distance</SelectItem>
                          <SelectItem value="consistency">Consistency</SelectItem>
                          <SelectItem value="technique">Technique</SelectItem>
                          <SelectItem value="frequency">Practice Frequency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex space-x-2 pt-4">
                    <Button
                      className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                      onClick={() => setIsGoalDialogOpen(false)}
                    >
                      Add Goal
                    </Button>
                    <Button variant="outline" onClick={() => setIsGoalDialogOpen(false)} className="border-emerald-200">
                      Cancel
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trainingGoals.map((goal) => (
                <Card key={goal.id} className="border-emerald-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className={getGoalStatusColor(goal.status)}>
                        {goal.status === "completed" ? (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        ) : (
                          <Clock className="w-3 h-3 mr-1" />
                        )}
                        {goal.status.replace("-", " ")}
                      </Badge>
                      <span className="text-sm text-emerald-600">Due: {goal.deadline}</span>
                    </div>

                    <h3 className="font-medium text-emerald-800 mb-3">{goal.goal}</h3>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-emerald-600">Progress</span>
                        <span className="font-medium">
                          {goal.progress}/{goal.target}
                        </span>
                      </div>
                      <div className="w-full bg-emerald-100 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((goal.progress / goal.target) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-emerald-600 text-center">
                        {Math.round((goal.progress / goal.target) * 100)}% Complete
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Session Details Dialog */}
        <Dialog open={isSessionDetailsOpen} onOpenChange={setIsSessionDetailsOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Session Details</DialogTitle>
              <DialogDescription>Complete session information</DialogDescription>
            </DialogHeader>
            {selectedSession && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-emerald-800 mb-2">Session Info</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Date:</span>
                          <span>{selectedSession.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Time:</span>
                          <span>{selectedSession.time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Duration:</span>
                          <span>{selectedSession.duration} minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Location:</span>
                          <span>{selectedSession.bay}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Weather:</span>
                          <span>{selectedSession.weather}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-emerald-800 mb-2">Practice Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Club Focus:</span>
                          <span>{selectedSession.clubType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-emerald-600">Balls Used:</span>
                          <span>{selectedSession.ballsUsed}</span>
                        </div>
                        {selectedSession.coach && (
                          <div className="flex justify-between">
                            <span className="text-emerald-600">Coach:</span>
                            <span>{selectedSession.coach}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {selectedSession.performance && (
                  <div>
                    <h4 className="font-semibold text-emerald-800 mb-3">Performance Metrics</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-emerald-800">
                          {selectedSession.performance.accuracy}%
                        </div>
                        <div className="text-sm text-emerald-600">Accuracy</div>
                      </div>
                      <div className="text-center p-4 bg-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-emerald-800">
                          {selectedSession.performance.distance}%
                        </div>
                        <div className="text-sm text-emerald-600">Distance</div>
                      </div>
                      <div className="text-center p-4 bg-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-emerald-800">
                          {selectedSession.performance.consistency}%
                        </div>
                        <div className="text-sm text-emerald-600">Consistency</div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedSession.goals && selectedSession.goals.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-emerald-800 mb-2">Session Goals</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSession.goals.map((goal: string, index: number) => (
                        <Badge key={index} className="bg-emerald-100 text-emerald-800">
                          {goal}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSession.notes && (
                  <div>
                    <h4 className="font-semibold text-emerald-800 mb-2">Notes</h4>
                    <p className="text-gray-700 p-3 bg-gray-50 rounded-lg">{selectedSession.notes}</p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
