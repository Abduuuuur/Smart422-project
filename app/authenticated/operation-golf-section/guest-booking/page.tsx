"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  Calendar,
  Clock,
  Plus,
  Edit,
  Trash2,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowLeft,
  Users,
  Footprints,
  Flag,
  Route,
  Timer,
  TrendingUp,
  Download,
  Activity,
  Target,
  Building,
} from "lucide-react"
import Link from "next/link"

// Mock data for guest bookings
const mockGuestBookings = [
  {
    id: 1,
    guestName: "Nawfal Badou",
    guestEmail: "nawfal@gmail.com",
    bookingDate: "2024-01-20",
    teeTime: "09:30",
    courseArea: "Front 9",
    status: "confirmed",
    notes: "First time playing golf",
    bookedOn: "2024-01-15",
  },
  {
    id: 2,
    guestName: "Abderrazzaq jalil",
    guestEmail: "jalil@gmail.com",
    bookingDate: "2024-01-22",
    teeTime: "14:00",
    courseArea: "Back 9",
    status: "pending",
    notes: "Corporate client visit",
    bookedOn: "2024-01-16",
  },
  {
    id: 3,
    guestName: "Morad qadiri",
    guestEmail: "morad@gmail.com",
    bookingDate: "2024-01-18",
    teeTime: "11:00",
    courseArea: "Full Course",
    status: "cancelled",
    notes: "Weather concerns",
    bookedOn: "2024-01-12",
  },
  
]

// Mock data for walking sessions
const mockWalkingSessions = [
  {
    id: 1,
    date: "2024-01-15",
    startTime: "07:00",
    endTime: "08:30",
    duration: 90,
    distance: 3.2,
    route: "Perimeter Trail",
    courseArea: "Full Course",
    notes: "Beautiful morning walk, saw deer",
    status: "completed",
    steps: 4200,
    calories: 280,
  },
  {
    id: 2,
    date: "2024-01-17",
    startTime: "06:30",
    endTime: "07:45",
    duration: 75,
    distance: 2.8,
    route: "Front 9 Path",
    courseArea: "Front 9",
    notes: "Quick morning exercise",
    status: "completed",
    steps: 3800,
    calories: 240,
  },
  {
    id: 3,
    date: "2024-01-19",
    startTime: "17:00",
    endTime: "18:15",
    duration: 75,
    distance: 2.5,
    route: "Sunset Loop",
    courseArea: "Back 9",
    notes: "Evening walk with great sunset views",
    status: "completed",
    steps: 3500,
    calories: 220,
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
]

const walkingRoutes = [
  { name: "Perimeter Trail", distance: "3.2 km", difficulty: "Easy", duration: "90 min" },
  { name: "Front 9 Path", distance: "2.8 km", difficulty: "Easy", duration: "75 min" },
  { name: "Back 9 Path", distance: "2.5 km", difficulty: "Easy", duration: "70 min" },
  { name: "Sunset Loop", distance: "2.5 km", difficulty: "Easy", duration: "75 min" },
  { name: "Nature Trail", distance: "4.1 km", difficulty: "Moderate", duration: "120 min" },
  { name: "Championship Route", distance: "5.2 km", difficulty: "Challenging", duration: "150 min" },
]

export default function GuestBookingWalkingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isNewGuestBookingOpen, setIsNewGuestBookingOpen] = useState(false)
  const [isNewWalkOpen, setIsNewWalkOpen] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [isEditBookingOpen, setIsEditBookingOpen] = useState(false)
  const [guestBookings, setGuestBookings] = useState(mockGuestBookings)
  const [walkingSessions, setWalkingSessions] = useState(mockWalkingSessions)

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "scheduled":
        return "bg-purple-100 text-purple-800 border-purple-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return <CheckCircle className="w-3 h-3" />
      case "pending":
        return <AlertCircle className="w-3 h-3" />
      case "cancelled":
        return <XCircle className="w-3 h-3" />
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      case "scheduled":
        return <Clock className="w-3 h-3" />
      default:
        return null
    }
  }

  const filteredBookings = guestBookings.filter((booking) => {
    const matchesSearch =
      booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.guestEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || booking.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const completedWalks = walkingSessions.filter((session) => session.status === "completed")
  const totalWalks = completedWalks.length
  const totalGuests = guestBookings.length
  const averageDistance =
    completedWalks.length > 0
      ? (completedWalks.reduce((sum, session) => sum + (session.distance || 0), 0) / completedWalks.length).toFixed(1)
      : "0"
  const totalDistance = completedWalks.reduce((sum, session) => sum + (session.distance || 0), 0).toFixed(1)
  const totalCalories = completedWalks.reduce((sum, session) => sum + (session.calories || 0), 0)

  const handleEditBooking = (booking: any) => {
    setSelectedBooking(booking)
    setIsEditBookingOpen(true)
  }

  const handleCancelBooking = (bookingId: number) => {
    setGuestBookings((prev) =>
      prev.map((booking) => (booking.id === bookingId ? { ...booking, status: "cancelled" } : booking)),
    )
  }

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg ">
        <div className="container mx-auto px-4 py-4">
          <div className="px-2 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              
             

              <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <Building className="w-6 h-6 text-green-600"/>
         Guest Booking & Walking Management
        </h1>
        <p className="text-gray-600">Manage your guest reservations and walking sessions</p>
    </div> 

              
            </div>
            
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-3">
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="bookings" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Guest Bookings</span>
            </TabsTrigger>
            <TabsTrigger value="walking" className="flex items-center space-x-2">
              <Footprints className="w-4 h-4" />
              <span>Walking Sessions</span>
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Summary & Stats</span>
            </TabsTrigger>
          </TabsList>

          {/* Guest Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            {/* Filters and Search */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-emerald-600" />
                  <span>Filters & Search</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="search">Search Guests</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 w-4 h-4" />
                      <Input
                        id="search"
                        placeholder="Search by name or email"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-emerald-200 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="border-emerald-200 focus:border-emerald-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Dialog open={isNewGuestBookingOpen} onOpenChange={setIsNewGuestBookingOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                          <Plus className="w-4 h-4 mr-2" />
                          Book a New Guest
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Book New Guest</DialogTitle>
                          <DialogDescription>Create a new guest reservation</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="guestName">Guest Name</Label>
                            <Input id="guestName" placeholder="Enter guest name" className="border-emerald-200" />
                          </div>
                          <div>
                            <Label htmlFor="guestEmail">Guest Email</Label>
                            <Input
                              id="guestEmail"
                              type="email"
                              placeholder="guest@example.com"
                              className="border-emerald-200"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="bookingDate">Date</Label>
                              <Input id="bookingDate" type="date" className="border-emerald-200" />
                            </div>
                            <div>
                              <Label htmlFor="teeTime">Tee Time</Label>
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
                          <div>
                            <Label htmlFor="courseArea">Course Area</Label>
                            <Select>
                              <SelectTrigger className="border-emerald-200">
                                <SelectValue placeholder="Select area" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Front 9">Front 9</SelectItem>
                                <SelectItem value="Back 9">Back 9</SelectItem>
                                <SelectItem value="Full Course">Full Course</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="notes">Notes (Optional)</Label>
                            <Textarea
                              id="notes"
                              placeholder="Special requests or notes"
                              className="border-emerald-200"
                            />
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                              onClick={() => setIsNewGuestBookingOpen(false)}
                            >
                              Book Guest
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => setIsNewGuestBookingOpen(false)}
                              className="border-emerald-200"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guest Bookings List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-emerald-600" />
                  <span>My Guest Bookings</span>
                </CardTitle>
                <CardDescription>Manage your guest reservations</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-emerald-100">
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Guest</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Date & Time</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Course Area</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-emerald-50 hover:bg-emerald-25">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src="/placeholder.svg" />
                                <AvatarFallback>
                                  {booking.guestName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-emerald-800">{booking.guestName}</div>
                                <div className="text-xs text-emerald-600">{booking.guestEmail}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-emerald-600" />
                              <div>
                                <div className="font-medium">{booking.bookingDate}</div>
                                <div className="text-sm text-emerald-600">{booking.teeTime}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Flag className="w-4 h-4 text-emerald-600" />
                              <span>{booking.courseArea}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(booking.status)}>
                              {getStatusIcon(booking.status)}
                              <span className="ml-1 capitalize">{booking.status}</span>
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditBooking(booking)}
                                disabled={booking.status === "cancelled"}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm" disabled={booking.status === "cancelled"}>
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Cancel Guest Booking</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to cancel {booking.guestName}'s booking for{" "}
                                      {booking.bookingDate} at {booking.teeTime}?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                                    <AlertDialogAction
                                      className="bg-red-600 hover:bg-red-700"
                                      onClick={() => handleCancelBooking(booking.id)}
                                    >
                                      Cancel Booking
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden space-y-4">
                  {filteredBookings.map((booking) => (
                    <Card key={booking.id} className="border-emerald-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src="/placeholder.svg" />
                              <AvatarFallback>
                                {booking.guestName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-emerald-800">{booking.guestName}</div>
                              <div className="text-sm text-emerald-600">{booking.guestEmail}</div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {getStatusIcon(booking.status)}
                            <span className="ml-1 capitalize">{booking.status}</span>
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className="flex items-center space-x-2 text-sm">
                            <Calendar className="w-3 h-3 text-emerald-600" />
                            <span>{booking.bookingDate}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <Clock className="w-3 h-3 text-emerald-600" />
                            <span>{booking.teeTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm mb-3">
                          <Flag className="w-3 h-3 text-emerald-600" />
                          <span>{booking.courseArea}</span>
                        </div>
                        {booking.notes && (
                          <div className="text-sm text-gray-600 mb-3 p-2 bg-emerald-50 rounded">
                            <strong>Notes:</strong> {booking.notes}
                          </div>
                        )}
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-emerald-200"
                            onClick={() => handleEditBooking(booking)}
                            disabled={booking.status === "cancelled"}
                          >
                            <Edit className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 border-red-200 text-red-700"
                                disabled={booking.status === "cancelled"}
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Cancel
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Cancel Guest Booking</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to cancel {booking.guestName}'s booking?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-red-600 hover:bg-red-700"
                                  onClick={() => handleCancelBooking(booking.id)}
                                >
                                  Cancel Booking
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Walking Sessions Tab */}
          <TabsContent value="walking" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-emerald-800">My Walking Sessions</h2>
              <Dialog open={isNewWalkOpen} onOpenChange={setIsNewWalkOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                    <Plus className="w-4 h-4 mr-2" />
                    Start New Walk
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Plan New Walk</DialogTitle>
                    <DialogDescription>Schedule a new walking session</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="walkDate">Date</Label>
                      <Input id="walkDate" type="date" className="border-emerald-200" />
                    </div>
                    <div>
                      <Label htmlFor="walkTime">Start Time</Label>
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
                    <div>
                      <Label htmlFor="walkRoute">Route</Label>
                      <Select>
                        <SelectTrigger className="border-emerald-200">
                          <SelectValue placeholder="Select route" />
                        </SelectTrigger>
                        <SelectContent>
                          {walkingRoutes.map((route) => (
                            <SelectItem key={route.name} value={route.name}>
                              <div className="flex flex-col">
                                <span>{route.name}</span>
                                <span className="text-xs text-emerald-600">
                                  {route.distance} • {route.duration} • {route.difficulty}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="walkNotes">Notes (Optional)</Label>
                      <Textarea id="walkNotes" placeholder="Walking goals or notes" className="border-emerald-200" />
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                        onClick={() => setIsNewWalkOpen(false)}
                      >
                        Schedule Walk
                      </Button>
                      <Button variant="outline" onClick={() => setIsNewWalkOpen(false)} className="border-emerald-200">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Walking Sessions Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Footprints className="w-5 h-5 text-emerald-600" />
                  <span>Walking Timeline</span>
                </CardTitle>
                <CardDescription>Your past and upcoming walking sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {walkingSessions.map((session, index) => (
                    <div key={session.id} className="relative">
                      {/* Timeline line */}
                      {index < walkingSessions.length - 1 && (
                        <div className="absolute left-6 top-12 w-0.5 h-16 bg-emerald-200"></div>
                      )}

                      <div className="flex items-start space-x-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            session.status === "completed"
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-amber-100 text-amber-600"
                          }`}
                        >
                          {session.status === "completed" ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : (
                            <Clock className="w-6 h-6" />
                          )}
                        </div>

                        <Card className="flex-1 border-emerald-200">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-emerald-600" />
                                <span className="font-medium text-emerald-800">{session.date}</span>
                                <span className="text-sm text-emerald-600">
                                  {session.startTime}
                                  {session.endTime && ` - ${session.endTime}`}
                                </span>
                              </div>
                              <Badge className={getStatusColor(session.status)}>
                                {getStatusIcon(session.status)}
                                <span className="ml-1 capitalize">{session.status}</span>
                              </Badge>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                              <div className="flex items-center space-x-2">
                                <Route className="w-4 h-4 text-emerald-600" />
                                <div>
                                  <div className="text-sm font-medium">{session.route}</div>
                                  <div className="text-xs text-emerald-600">{session.courseArea}</div>
                                </div>
                              </div>

                              {session.duration && (
                                <div className="flex items-center space-x-2">
                                  <Timer className="w-4 h-4 text-emerald-600" />
                                  <div>
                                    <div className="text-sm font-medium">{session.duration} min</div>
                                    <div className="text-xs text-emerald-600">Duration</div>
                                  </div>
                                </div>
                              )}

                              {session.distance && (
                                <div className="flex items-center space-x-2">
                                  <Target className="w-4 h-4 text-emerald-600" />
                                  <div>
                                    <div className="text-sm font-medium">{session.distance} km</div>
                                    <div className="text-xs text-emerald-600">Distance</div>
                                  </div>
                                </div>
                              )}

                              {session.calories && (
                                <div className="flex items-center space-x-2">
                                  <Activity className="w-4 h-4 text-emerald-600" />
                                  <div>
                                    <div className="text-sm font-medium">{session.calories} cal</div>
                                    <div className="text-xs text-emerald-600">Burned</div>
                                  </div>
                                </div>
                              )}
                            </div>

                            {session.notes && (
                              <div className="text-sm text-gray-600 p-2 bg-emerald-50 rounded">
                                <strong>Notes:</strong> {session.notes}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Summary & Stats Tab */}
          <TabsContent value="stats" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-emerald-800">Summary & Stats</h2>
              <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Footprints className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{totalWalks}</div>
                  <div className="text-sm text-emerald-600">Total Walks</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{totalGuests}</div>
                  <div className="text-sm text-emerald-600">Guests Invited</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{averageDistance} km</div>
                  <div className="text-sm text-emerald-600">Avg Walk Distance</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-800">{totalCalories}</div>
                  <div className="text-sm text-emerald-600">Total Calories</div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Walking Summary</CardTitle>
                  <CardDescription>Your walking activity overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Total Distance</span>
                      <span className="font-semibold text-emerald-800">{totalDistance} km</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Total Time</span>
                      <span className="font-semibold text-emerald-800">
                        {completedWalks.reduce((sum, session) => sum + (session.duration || 0), 0)} minutes
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Average Speed</span>
                      <span className="font-semibold text-emerald-800">
                        {completedWalks.length > 0
                          ? (
                              Number.parseFloat(totalDistance) /
                                (completedWalks.reduce((sum, session) => sum + (session.duration || 0), 0) / 60) || 0
                            ).toFixed(1)
                          : "0"}{" "}
                        km/h
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Favorite Route</span>
                      <span className="font-semibold text-emerald-800">Perimeter Trail</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Guest Booking Summary</CardTitle>
                  <CardDescription>Your guest invitation overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Confirmed Bookings</span>
                      <span className="font-semibold text-emerald-800">
                        {guestBookings.filter((b) => b.status === "confirmed").length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Pending Bookings</span>
                      <span className="font-semibold text-emerald-800">
                        {guestBookings.filter((b) => b.status === "pending").length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Cancelled Bookings</span>
                      <span className="font-semibold text-emerald-800">
                        {guestBookings.filter((b) => b.status === "cancelled").length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700">Most Popular Area</span>
                      <span className="font-semibold text-emerald-800">Front 9</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Edit Booking Dialog */}
        <Dialog open={isEditBookingOpen} onOpenChange={setIsEditBookingOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Guest Booking</DialogTitle>
              <DialogDescription>Update booking details</DialogDescription>
            </DialogHeader>
            {selectedBooking && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="editGuestName">Guest Name</Label>
                  <Input id="editGuestName" defaultValue={selectedBooking.guestName} className="border-emerald-200" />
                </div>
                <div>
                  <Label htmlFor="editGuestEmail">Guest Email</Label>
                  <Input
                    id="editGuestEmail"
                    type="email"
                    defaultValue={selectedBooking.guestEmail}
                    className="border-emerald-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="editBookingDate">Date</Label>
                    <Input
                      id="editBookingDate"
                      type="date"
                      defaultValue={selectedBooking.bookingDate}
                      className="border-emerald-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editTeeTime">Tee Time</Label>
                    <Select defaultValue={selectedBooking.teeTime}>
                      <SelectTrigger className="border-emerald-200">
                        <SelectValue />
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
                <div>
                  <Label htmlFor="editCourseArea">Course Area</Label>
                  <Select defaultValue={selectedBooking.courseArea}>
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Front 9">Front 9</SelectItem>
                      <SelectItem value="Back 9">Back 9</SelectItem>
                      <SelectItem value="Full Course">Full Course</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="editNotes">Notes</Label>
                  <Textarea id="editNotes" defaultValue={selectedBooking.notes} className="border-emerald-200" />
                </div>
                <div className="flex space-x-2">
                  <Button
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                    onClick={() => setIsEditBookingOpen(false)}
                  >
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditBookingOpen(false)} className="border-emerald-200">
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
