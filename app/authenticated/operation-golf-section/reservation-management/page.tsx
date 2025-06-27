"use client"

import type React from "react"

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
  Calendar,
  Clock,
  Flag,
  Plus,
  Edit,
  Trash2,
  Filter,
  Search,
  MapPin,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Lock,
  MoreHorizontal,
  ArrowLeft,
  Award,
  User,
} from "lucide-react"
import Link from "next/link"

// Mock data
const mockReservations = [
  {
    id: 1,
    playerName: "Morad morad",
    email: "morad@gmail.com",
    date: "2024-01-15",
    time: "08:00",
    duration: 4,
    holes: 18,
    status: "confirmed",
    zone: "Front 9",
    membershipLevel: "Premium",
    notes: "Birthday celebration round",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    playerName: "Sara benani",
    email: "sarah@gmail.com",
    date: "2024-01-15",
    time: "09:30",
    duration: 3,
    holes: 18,
    status: "pending",
    zone: "Back 9",
    membershipLevel: "Standard",
    notes: "Corporate event",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    playerName: "Mohamed nabil",
    email: "mohamed@gmail.com",
    date: "2024-01-15",
    time: "11:00",
    duration: 4,
    holes: 18,
    status: "confirmed",
    zone: "Front 9",
    membershipLevel: "VIP",
    notes: "",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    playerName: "Ali rasmi",
    email: "Ali@exagmail.com",
    date: "2024-01-15",
    time: "14:00",
    duration: 3,
    holes: 9,
    status: "cancelled",
    zone: "Back 9",
    membershipLevel: "Standard",
    notes: "Weather concerns",
    avatar: "/placeholder.svg?height=40&width=40",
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

export default function ReservationManagementPage() {
  const [selectedDate, setSelectedDate] = useState("2024-01-15")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterZone, setFilterZone] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [isNewReservationOpen, setIsNewReservationOpen] = useState(false)
  const [draggedReservation, setDraggedReservation] = useState<number | null>(null)
  const [reservations, setReservations] = useState(mockReservations)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-3 h-3" />
      case "pending":
        return <AlertCircle className="w-3 h-3" />
      case "cancelled":
        return <XCircle className="w-3 h-3" />
      default:
        return null
    }
  }

  const getMembershipColor = (level: string) => {
    switch (level) {
      case "VIP":
        return "ring-2 ring-amber-400"
      case "Premium":
        return "ring-2 ring-emerald-400"
      default:
        return "ring-2 ring-gray-300"
    }
  }

  const filteredReservations = reservations.filter((reservation) => {
    const matchesDate = reservation.date === selectedDate
    const matchesStatus = filterStatus === "all" || reservation.status === filterStatus
    const matchesZone = filterZone === "all" || reservation.zone === filterZone
    const matchesSearch =
      reservation.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.email.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesDate && matchesStatus && matchesZone && matchesSearch
  })

  const handleDragStart = (reservationId: number) => {
    setDraggedReservation(reservationId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, newTime: string) => {
    e.preventDefault()
    if (draggedReservation) {
      setReservations((prev) => prev.map((res) => (res.id === draggedReservation ? { ...res, time: newTime } : res)))
      setDraggedReservation(null)
    }
  }

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg ">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">

              <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
         <User className="w-6 h-6 text-green-600"/>
         Reservation Management
        </h1>
        <p className="text-gray-600">Manage tee times and player reservations</p>
    </div> 


          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-2">
        {/* Filters and Search */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-emerald-600" />
              <span>Filters & Search</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="border-emerald-200 focus:border-emerald-500"
                />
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
              <div>
                <Label htmlFor="zone">Course Zone</Label>
                <Select value={filterZone} onValueChange={setFilterZone}>
                  <SelectTrigger className="border-emerald-200 focus:border-emerald-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Zones</SelectItem>
                    <SelectItem value="Front 9">Front 9</SelectItem>
                    <SelectItem value="Back 9">Back 9</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="search">Search Player</Label>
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
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="schedule" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="schedule" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Tee Time Schedule</span>
            </TabsTrigger>
            <TabsTrigger value="avatars" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Avatar Management</span>
            </TabsTrigger>
          </TabsList>

          {/* Tee Time Schedule Tab */}
          <TabsContent value="schedule" className="space-y-6">
            {/* New Reservation Button */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Tee Time Schedule</h2>
              <Dialog open={isNewReservationOpen} onOpenChange={setIsNewReservationOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                    <Plus className="w-4 h-4 mr-2" />
                    New Reservation
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Book New Reservation</DialogTitle>
                    <DialogDescription>Create a new tee time reservation</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="playerName">Player Name</Label>
                      <Input id="playerName" placeholder="Enter player name" className="border-emerald-200" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="player@example.com" className="border-emerald-200" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="reservationDate">Date</Label>
                        <Input id="reservationDate" type="date" className="border-emerald-200" />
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
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="holes">Number of Holes</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select holes" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="9">9 Holes</SelectItem>
                            <SelectItem value="18">18 Holes</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="zone">Course Zone</Label>
                        <Select>
                          <SelectTrigger className="border-emerald-200">
                            <SelectValue placeholder="Select zone" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Front 9">Front 9</SelectItem>
                            <SelectItem value="Back 9">Back 9</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="notes">Notes (Optional)</Label>
                      <Textarea id="notes" placeholder="Special requests or notes" className="border-emerald-200" />
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                        onClick={() => setIsNewReservationOpen(false)}
                      >
                        Book Reservation
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setIsNewReservationOpen(false)}
                        className="border-emerald-200"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Schedule Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-emerald-600" />
                  <span>Daily Schedule - {selectedDate}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  {timeSlots.map((time) => {
                    const reservation = filteredReservations.find((r) => r.time === time)
                    return (
                      <div
                        key={time}
                        className={`flex items-center justify-between p-4 rounded-lg border-2 border-dashed transition-all duration-200 ${
                          reservation
                            ? "border-emerald-200 bg-emerald-50"
                            : "border-gray-200 bg-gray-50 hover:border-emerald-300 hover:bg-emerald-25"
                        }`}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, time)}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-sm font-medium text-emerald-800 w-16">{time}</div>
                          {reservation ? (
                            <div
                              className="flex items-center space-x-3 cursor-move"
                              draggable
                              onDragStart={() => handleDragStart(reservation.id)}
                            >
                              <Avatar className={`w-8 h-8 ${getMembershipColor(reservation.membershipLevel)}`}>
                                <AvatarImage src={reservation.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {reservation.playerName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-emerald-800">{reservation.playerName}</div>
                                <div className="text-xs text-emerald-600">
                                  {reservation.holes} holes • {reservation.zone}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="text-sm text-gray-500 italic">Available slot</div>
                          )}
                        </div>
                        {reservation && (
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(reservation.status)}>
                              {getStatusIcon(reservation.status)}
                              <span className="ml-1 capitalize">{reservation.status}</span>
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Reservations Table */}
            <Card>
              <CardHeader>
                <CardTitle>Reservation Details</CardTitle>
                <CardDescription>Detailed view of all reservations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-emerald-100">
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Player</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Time</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Details</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReservations.map((reservation) => (
                        <tr key={reservation.id} className="border-b border-emerald-50 hover:bg-emerald-25">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <Avatar className={`w-8 h-8 ${getMembershipColor(reservation.membershipLevel)}`}>
                                <AvatarImage src={reservation.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {reservation.playerName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-emerald-800">{reservation.playerName}</div>
                                <div className="text-xs text-emerald-600">{reservation.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-emerald-600" />
                              <span className="font-medium">{reservation.time}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm">
                              <div className="flex items-center space-x-1 mb-1">
                                <Flag className="w-3 h-3 text-emerald-600" />
                                <span>{reservation.holes} holes</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-3 h-3 text-emerald-600" />
                                <span>{reservation.zone}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(reservation.status)}>
                              {getStatusIcon(reservation.status)}
                              <span className="ml-1 capitalize">{reservation.status}</span>
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Avatar Management Tab */}
          <TabsContent value="avatars" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Avatar Timeline</h2>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="border-emerald-200">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                  Available
                </Badge>
                <Badge variant="outline" className="border-amber-200">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                  Pending
                </Badge>
                <Badge variant="outline" className="border-red-200">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                  Booked
                </Badge>
              </div>
            </div>

            {/* Avatar Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-emerald-600" />
                  <span>Player Timeline - {selectedDate}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Desktop Timeline */}
                  <div className="hidden md:block">
                    <div className="grid grid-cols-12 gap-2 mb-4">
                      {timeSlots.slice(0, 12).map((time) => (
                        <div key={time} className="text-xs text-center text-emerald-600 font-medium">
                          {time}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-12 gap-2 mb-6">
                      {timeSlots.slice(0, 12).map((time) => {
                        const reservation = filteredReservations.find((r) => r.time === time)
                        return (
                          <div
                            key={time}
                            className={`h-16 rounded-lg border-2 border-dashed flex items-center justify-center transition-all duration-200 ${
                              reservation
                                ? "border-emerald-300 bg-emerald-100"
                                : "border-gray-200 bg-gray-50 hover:border-emerald-300"
                            }`}
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, time)}
                          >
                            {reservation ? (
                              <div
                                className="group relative cursor-move"
                                draggable
                                onDragStart={() => handleDragStart(reservation.id)}
                              >
                                <Avatar
                                  className={`w-10 h-10 ${getMembershipColor(reservation.membershipLevel)} transition-transform group-hover:scale-110`}
                                >
                                  <AvatarImage src={reservation.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="text-xs">
                                    {reservation.playerName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                {/* Hover tooltip */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                                  <div className="bg-emerald-800 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                                    <div className="font-medium">{reservation.playerName}</div>
                                    <div>{reservation.membershipLevel} Member</div>
                                    {reservation.notes && <div className="italic">{reservation.notes}</div>}
                                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-emerald-800"></div>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <Plus className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        )
                      })}
                    </div>

                    {/* Afternoon slots */}
                    <div className="grid grid-cols-12 gap-2 mb-4">
                      {timeSlots.slice(12).map((time) => (
                        <div key={time} className="text-xs text-center text-emerald-600 font-medium">
                          {time}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-12 gap-2">
                      {timeSlots.slice(12).map((time) => {
                        const reservation = filteredReservations.find((r) => r.time === time)
                        return (
                          <div
                            key={time}
                            className={`h-16 rounded-lg border-2 border-dashed flex items-center justify-center transition-all duration-200 ${
                              reservation
                                ? "border-emerald-300 bg-emerald-100"
                                : "border-gray-200 bg-gray-50 hover:border-emerald-300"
                            }`}
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, time)}
                          >
                            {reservation ? (
                              <div
                                className="group relative cursor-move"
                                draggable
                                onDragStart={() => handleDragStart(reservation.id)}
                              >
                                <Avatar
                                  className={`w-10 h-10 ${getMembershipColor(reservation.membershipLevel)} transition-transform group-hover:scale-110`}
                                >
                                  <AvatarImage src={reservation.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="text-xs">
                                    {reservation.playerName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                {/* Hover tooltip */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                                  <div className="bg-emerald-800 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                                    <div className="font-medium">{reservation.playerName}</div>
                                    <div>{reservation.membershipLevel} Member</div>
                                    {reservation.notes && <div className="italic">{reservation.notes}</div>}
                                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-emerald-800"></div>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <Plus className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Mobile Stacked List */}
                  <div className="md:hidden space-y-3">
                    {filteredReservations.map((reservation) => (
                      <Card key={reservation.id} className="border-emerald-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Avatar className={`w-12 h-12 ${getMembershipColor(reservation.membershipLevel)}`}>
                                <AvatarImage src={reservation.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {reservation.playerName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-emerald-800">{reservation.playerName}</div>
                                <div className="text-sm text-emerald-600">
                                  {reservation.time} • {reservation.membershipLevel}
                                </div>
                                <div className="text-xs text-emerald-500">
                                  {reservation.holes} holes • {reservation.zone}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className={getStatusColor(reservation.status)}>
                                {getStatusIcon(reservation.status)}
                                <span className="ml-1 capitalize">{reservation.status}</span>
                              </Badge>
                              <Button variant="ghost" size="sm">
                                <Lock className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          {reservation.notes && (
                            <div className="mt-3 p-2 bg-emerald-50 rounded text-sm text-emerald-700">
                              <strong>Notes:</strong> {reservation.notes}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Admin Tools */}
            
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
