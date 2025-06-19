"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import {
  CalendarIcon,
  Clock,
  MapPin,
  Users,
  Trophy,
  TrendingUp,
  Star,
  Activity,
  Target,
  Zap,
  Heart,
  Timer,
  Award,
  BarChart3,
  Plus,
  X,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react"
import { format } from "date-fns"

// Mock data for available sports
const availableSports = [
  {
    id: 1,
    name: "Tennis",
    description: "Professional tennis courts with premium surfaces and lighting",
    icon: "🎾",
    image: "/placeholder.svg?height=200&width=300",
    availableCourts: 4,
    totalCourts: 6,
    popularity: 85,
    pricePerHour: 45,
    features: ["Professional Courts", "Night Lighting", "Equipment Rental", "Coaching Available"],
    peakHours: "6:00 AM - 10:00 AM, 5:00 PM - 9:00 PM",
    nextAvailable: "2:00 PM Today",
  },
  {
    id: 2,
    name: "Padel",
    description: "Modern padel courts with glass walls and premium playing surfaces",
    icon: "🏓",
    image: "/placeholder.svg?height=200&width=300",
    availableCourts: 2,
    totalCourts: 3,
    popularity: 92,
    pricePerHour: 35,
    features: ["Glass Wall Courts", "Premium Surface", "Equipment Included", "Group Lessons"],
    peakHours: "7:00 AM - 11:00 AM, 6:00 PM - 10:00 PM",
    nextAvailable: "4:30 PM Today",
  },
  {
    id: 3,
    name: "Swimming",
    description: "Olympic-size pool with lane swimming and aqua fitness programs",
    icon: "🏊",
    image: "/placeholder.svg?height=200&width=300",
    availableCourts: 8,
    totalCourts: 8,
    popularity: 78,
    pricePerHour: 25,
    features: ["Olympic Size Pool", "Lane Swimming", "Aqua Fitness", "Heated Water"],
    peakHours: "6:00 AM - 9:00 AM, 7:00 PM - 9:00 PM",
    nextAvailable: "Available Now",
  },
  {
    id: 4,
    name: "Fitness Center",
    description: "State-of-the-art gym with personal training and group classes",
    icon: "💪",
    image: "/placeholder.svg?height=200&width=300",
    availableCourts: 15,
    totalCourts: 20,
    popularity: 88,
    pricePerHour: 30,
    features: ["Modern Equipment", "Personal Training", "Group Classes", "Cardio Zone"],
    peakHours: "6:00 AM - 10:00 AM, 5:00 PM - 8:00 PM",
    nextAvailable: "Available Now",
  },
  {
    id: 5,
    name: "Squash",
    description: "Professional squash courts with climate control and viewing areas",
    icon: "🏸",
    image: "/placeholder.svg?height=200&width=300",
    availableCourts: 1,
    totalCourts: 2,
    popularity: 65,
    pricePerHour: 40,
    features: ["Climate Controlled", "Viewing Area", "Equipment Rental", "Tournament Ready"],
    peakHours: "12:00 PM - 2:00 PM, 6:00 PM - 8:00 PM",
    nextAvailable: "6:00 PM Today",
  },
  {
    id: 6,
    name: "Basketball",
    description: "Full-size basketball court for casual games and training",
    icon: "🏀",
    image: "/placeholder.svg?height=200&width=300",
    availableCourts: 1,
    totalCourts: 1,
    popularity: 72,
    pricePerHour: 50,
    features: ["Full Size Court", "Professional Hoops", "Team Bookings", "Scoreboard"],
    peakHours: "4:00 PM - 8:00 PM",
    nextAvailable: "8:00 PM Today",
  },
]

// Mock data for user bookings
const userBookings = [
  {
    id: 1,
    sport: "Tennis",
    date: "2024-01-20",
    time: "14:00",
    duration: 60,
    location: "Court 2",
    status: "confirmed",
    partner: "John Smith",
    price: 45,
    confirmationNumber: "TN-2024-001",
  },
  {
    id: 2,
    sport: "Padel",
    date: "2024-01-18",
    time: "19:00",
    duration: 90,
    location: "Court A",
    status: "completed",
    partner: "Sarah Johnson, Mike Wilson",
    price: 52.5,
    confirmationNumber: "PD-2024-002",
  },
  {
    id: 3,
    sport: "Swimming",
    date: "2024-01-22",
    time: "07:00",
    duration: 45,
    location: "Lane 3-4",
    status: "confirmed",
    partner: "Solo Session",
    price: 18.75,
    confirmationNumber: "SW-2024-003",
  },
  {
    id: 4,
    sport: "Fitness Center",
    date: "2024-01-15",
    time: "18:30",
    duration: 75,
    location: "Main Gym",
    status: "completed",
    partner: "Personal Trainer - Alex",
    price: 37.5,
    confirmationNumber: "FT-2024-004",
  },
  {
    id: 5,
    sport: "Tennis",
    date: "2024-01-12",
    time: "16:00",
    duration: 60,
    location: "Court 1",
    status: "canceled",
    partner: "Emma Davis",
    price: 45,
    confirmationNumber: "TN-2024-005",
  },
]

// Mock performance data
const performanceData = {
  totalSessions: 24,
  totalHours: 32.5,
  favoriteActivity: "Tennis",
  currentStreak: 5,
  monthlyGoal: 40,
  monthlyProgress: 32.5,
  sportsBreakdown: [
    { sport: "Tennis", sessions: 8, hours: 12, percentage: 37 },
    { sport: "Padel", sessions: 6, hours: 9, percentage: 28 },
    { sport: "Swimming", sessions: 5, hours: 6.25, percentage: 19 },
    { sport: "Fitness Center", sessions: 3, hours: 3.75, percentage: 12 },
    { sport: "Squash", sessions: 2, hours: 1.5, percentage: 4 },
  ],
  recentAchievements: [
    { title: "Tennis Enthusiast", description: "10 tennis sessions completed", icon: Trophy },
    { title: "Early Bird", description: "5 morning sessions this month", icon: Award },
    { title: "Consistency King", description: "5-day activity streak", icon: Target },
  ],
}

export default function SportsManagement() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [selectedSport, setSelectedSport] = useState<any>(null)
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "canceled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />
      case "completed":
        return <Trophy className="h-4 w-4" />
      case "canceled":
        return <X className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const getPopularityColor = (popularity: number) => {
    if (popularity >= 80) return "text-red-600"
    if (popularity >= 60) return "text-yellow-600"
    return "text-green-600"
  }

  const getAvailabilityStatus = (available: number, total: number) => {
    const percentage = (available / total) * 100
    if (percentage >= 50) return { status: "High", color: "text-green-600" }
    if (percentage >= 25) return { status: "Medium", color: "text-yellow-600" }
    return { status: "Low", color: "text-red-600" }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Header */}
      <div className="bg-white border-b border-emerald-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Activity className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sports Management</h1>
                <p className="text-sm text-gray-600">Manage your athletic activities and bookings</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                <Trophy className="h-3 w-3 mr-1" />
                {performanceData.totalSessions} Sessions
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="sports" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="sports" className="flex items-center space-x-2">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">Available Sports</span>
              <span className="sm:hidden">Sports</span>
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex items-center space-x-2">
              <CalendarIcon className="h-4 w-4" />
              <span className="hidden sm:inline">My Bookings</span>
              <span className="sm:hidden">Bookings</span>
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Performance</span>
              <span className="sm:hidden">Stats</span>
            </TabsTrigger>
          </TabsList>

          {/* Available Sports Tab */}
          <TabsContent value="sports" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Available Sports</h2>
                <p className="text-gray-600">Discover and book various sports activities</p>
              </div>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                {availableSports.length} Sports Available
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableSports.map((sport) => {
                const availability = getAvailabilityStatus(sport.availableCourts, sport.totalCourts)
                return (
                  <Card
                    key={sport.id}
                    className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md bg-white/80 backdrop-blur-sm"
                  >
                    <div className="relative">
                      <img
                        src={sport.image || "/placeholder.svg"}
                        alt={sport.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 text-gray-800 border-0">
                          {sport.icon} {sport.name}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <Badge className={`${availability.color} bg-white/90 border-0`}>
                          {availability.status} Availability
                        </Badge>
                      </div>
                    </div>

                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{sport.name}</CardTitle>
                        <div className="flex items-center space-x-1">
                          <Star className={`h-4 w-4 ${getPopularityColor(sport.popularity)}`} />
                          <span className="text-sm font-medium">{sport.popularity}%</span>
                        </div>
                      </div>
                      <CardDescription className="text-sm">{sport.description}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span>
                            {sport.availableCourts}/{sport.totalCourts} Available
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span>${sport.pricePerHour}/hour</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Next Available:</span>
                          <span className="font-medium text-emerald-600">{sport.nextAvailable}</span>
                        </div>
                        <Progress value={sport.popularity} className="h-2" />
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {sport.features.slice(0, 2).map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {sport.features.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{sport.features.length - 2} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex space-x-2 pt-2">
                        <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
                          <DialogTrigger asChild>
                            <Button
                              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                              onClick={() => setSelectedSport(sport)}
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Book Session
                            </Button>
                          </DialogTrigger>
                        </Dialog>

                        <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="flex-1" onClick={() => setSelectedSport(sport)}>
                              <CalendarIcon className="h-4 w-4 mr-2" />
                              Schedule
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* My Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">My Bookings</h2>
                <p className="text-gray-600">Manage your current and past sports reservations</p>
              </div>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                {userBookings.filter((b) => b.status === "confirmed").length} Active Bookings
              </Badge>
            </div>

            <div className="space-y-4">
              {userBookings.map((booking) => (
                <Card key={booking.id} className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-emerald-100 rounded-lg">
                          <Activity className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-3">
                            <h3 className="font-semibold text-lg">{booking.sport}</h3>
                            <Badge className={`${getStatusColor(booking.status)} border`}>
                              {getStatusIcon(booking.status)}
                              <span className="ml-1 capitalize">{booking.status}</span>
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-gray-600">
                            <div className="flex items-center space-x-2">
                              <CalendarIcon className="h-4 w-4" />
                              <span>{format(new Date(booking.date), "MMM dd, yyyy")}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4" />
                              <span>
                                {booking.time} ({booking.duration}min)
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-4 w-4" />
                              <span>{booking.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4" />
                              <span>{booking.partner}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-gray-600">Confirmation: {booking.confirmationNumber}</span>
                            <span className="font-medium text-emerald-600">${booking.price}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                        {booking.status === "confirmed" && (
                          <>
                            <Button variant="outline" size="sm">
                              <CalendarIcon className="h-4 w-4 mr-2" />
                              Add to Calendar
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                              <X className="h-4 w-4 mr-2" />
                              Cancel
                            </Button>
                          </>
                        )}
                        {booking.status === "completed" && (
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Book Again
                          </Button>
                        )}
                        {booking.status === "canceled" && (
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Rebook
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Performance Overview Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Performance Overview</h2>
                <p className="text-gray-600">Track your athletic progress and achievements</p>
              </div>
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                <TrendingUp className="h-3 w-3 mr-1" />
                {performanceData.currentStreak} Day Streak
              </Badge>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-md bg-gradient-to-br from-emerald-50 to-emerald-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-emerald-600">Total Sessions</p>
                      <p className="text-3xl font-bold text-emerald-900">{performanceData.totalSessions}</p>
                    </div>
                    <div className="p-3 bg-emerald-200 rounded-lg">
                      <Activity className="h-6 w-6 text-emerald-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">Total Hours</p>
                      <p className="text-3xl font-bold text-blue-900">{performanceData.totalHours}</p>
                    </div>
                    <div className="p-3 bg-blue-200 rounded-lg">
                      <Timer className="h-6 w-6 text-blue-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md bg-gradient-to-br from-amber-50 to-amber-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-amber-600">Favorite Sport</p>
                      <p className="text-xl font-bold text-amber-900">{performanceData.favoriteActivity}</p>
                    </div>
                    <div className="p-3 bg-amber-200 rounded-lg">
                      <Heart className="h-6 w-6 text-amber-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md bg-gradient-to-br from-purple-50 to-purple-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-600">Current Streak</p>
                      <p className="text-3xl font-bold text-purple-900">{performanceData.currentStreak}</p>
                    </div>
                    <div className="p-3 bg-purple-200 rounded-lg">
                      <Zap className="h-6 w-6 text-purple-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Progress */}
            <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-emerald-600" />
                  <span>Monthly Goal Progress</span>
                </CardTitle>
                <CardDescription>
                  {performanceData.monthlyProgress} of {performanceData.monthlyGoal} hours completed this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{Math.round((performanceData.monthlyProgress / performanceData.monthlyGoal) * 100)}%</span>
                  </div>
                  <Progress
                    value={(performanceData.monthlyProgress / performanceData.monthlyGoal) * 100}
                    className="h-3"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Sports Breakdown */}
            <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-emerald-600" />
                  <span>Activity Breakdown</span>
                </CardTitle>
                <CardDescription>Your participation across different sports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.sportsBreakdown.map((sport, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{sport.sport}</span>
                        <div className="flex items-center space-x-4">
                          <span>{sport.sessions} sessions</span>
                          <span>{sport.hours}h</span>
                          <span className="text-emerald-600 font-medium">{sport.percentage}%</span>
                        </div>
                      </div>
                      <Progress value={sport.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-emerald-600" />
                  <span>Recent Achievements</span>
                </CardTitle>
                <CardDescription>Your latest milestones and accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {performanceData.recentAchievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-lg"
                    >
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <achievement.icon className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{achievement.title}</p>
                        <p className="text-xs text-gray-600">{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Dialog */}
      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Book {selectedSport?.name} Session</DialogTitle>
            <DialogDescription>
              Schedule your {selectedSport?.name.toLowerCase()} session with preferred time and details.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="08:00">8:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="14:00">2:00 PM</SelectItem>
                    <SelectItem value="16:00">4:00 PM</SelectItem>
                    <SelectItem value="18:00">6:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="90">1.5 hours</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="players">Players</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Number of players" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Solo</SelectItem>
                    <SelectItem value="2">2 Players</SelectItem>
                    <SelectItem value="3">3 Players</SelectItem>
                    <SelectItem value="4">4 Players</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Special Requests</Label>
              <Textarea id="notes" placeholder="Any special requests or notes..." className="resize-none" />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setBookingDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700">Confirm Booking</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Dialog */}
      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedSport?.name} Schedule & Availability</DialogTitle>
            <DialogDescription>
              View current availability and peak hours for {selectedSport?.name.toLowerCase()}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium">Current Availability</h4>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">
                    {selectedSport?.availableCourts} of {selectedSport?.totalCourts} courts available
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Next Available</h4>
                <p className="text-sm text-emerald-600 font-medium">{selectedSport?.nextAvailable}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Peak Hours</h4>
              <p className="text-sm text-gray-600">{selectedSport?.peakHours}</p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Features & Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {selectedSport?.features.map((feature: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Pricing</h4>
              <p className="text-lg font-semibold text-emerald-600">${selectedSport?.pricePerHour}/hour</p>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setScheduleDialogOpen(false)}>
              Close
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700"
              onClick={() => {
                setScheduleDialogOpen(false)
                setBookingDialogOpen(true)
              }}
            >
              Book Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
