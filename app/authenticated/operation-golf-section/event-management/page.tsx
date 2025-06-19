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
  Calendar,
  Clock,
  Plus,
  Edit,
  Eye,
  Trash2,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  ArrowLeft,
  MapPin,
  Users,
  Handshake,
  Upload,
  Download,
  ImageIcon,
  Building,
  DollarSign,
  Megaphone,
  Package,
  Award,
  CalendarIcon,
  FileText,
} from "lucide-react"
import Link from "next/link"

// Mock data for user's events
const mockUserEvents = [
  {
    id: 1,
    title: "Annual Golf Tournament",
    description:
      "Our biggest tournament of the year featuring professional and amateur players competing for the championship title. Join us for a day of competitive golf, networking, and celebration.",
    date: "2024-02-15",
    time: "08:00",
    endTime: "18:00",
    location: "Main Course - All 18 Holes",
    status: "upcoming",
    attendees: [
      { name: "John Smith", email: "john@example.com", status: "confirmed" },
      { name: "Sarah Johnson", email: "sarah@example.com", status: "confirmed" },
      { name: "Mike Wilson", email: "mike@example.com", status: "pending" },
      { name: "Emily Davis", email: "emily@example.com", status: "confirmed" },
    ],
    image: "/placeholder.svg?height=200&width=300",
    agenda: "tournament-agenda.pdf",
    documents: ["rules.pdf", "schedule.pdf"],
    createdDate: "2024-01-10",
    category: "Tournament",
    maxAttendees: 144,
  },
  {
    id: 2,
    title: "Corporate Golf Day",
    description: "Exclusive corporate event for business networking and team building activities.",
    date: "2024-02-20",
    time: "09:00",
    endTime: "17:00",
    location: "Front 9 + Clubhouse",
    status: "upcoming",
    attendees: [
      { name: "Robert Brown", email: "robert@example.com", status: "confirmed" },
      { name: "Lisa Chen", email: "lisa@example.com", status: "confirmed" },
    ],
    image: "/placeholder.svg?height=200&width=300",
    agenda: null,
    documents: [],
    createdDate: "2024-01-15",
    category: "Corporate",
    maxAttendees: 60,
  },
  {
    id: 3,
    title: "Charity Golf Classic",
    description: "Fundraising event to support local community charities with silent auction and dinner.",
    date: "2024-01-25",
    time: "10:00",
    endTime: "20:00",
    location: "Full Course + Event Hall",
    status: "past",
    attendees: [
      { name: "David Wilson", email: "david@example.com", status: "attended" },
      { name: "Maria Garcia", email: "maria@example.com", status: "attended" },
      { name: "James Taylor", email: "james@example.com", status: "no-show" },
    ],
    image: "/placeholder.svg?height=200&width=300",
    agenda: "charity-agenda.pdf",
    documents: ["results.pdf", "photos.zip"],
    createdDate: "2024-01-05",
    category: "Charity",
    maxAttendees: 100,
  },
  {
    id: 4,
    title: "Junior Golf Camp",
    description: "Week-long golf training camp for young players aged 8-16 with professional instruction.",
    date: "2024-01-20",
    time: "09:00",
    endTime: "15:00",
    location: "Practice Range + Short Course",
    status: "canceled",
    attendees: [],
    image: "/placeholder.svg?height=200&width=300",
    agenda: null,
    documents: [],
    createdDate: "2024-01-01",
    category: "Training",
    maxAttendees: 24,
  },
]

// Mock data for official partners/sponsors (read-only)
const officialPartners = [
  {
    id: 1,
    name: "TaylorMade Golf",
    logo: "/placeholder.svg?height=80&width=160",
    type: "equipment",
    description: "Official equipment sponsor providing golf clubs, balls, and accessories for all tournaments.",
    involvement: "Equipment Sponsor",
    website: "https://taylormade.com",
    established: "2020",
  },
  {
    id: 2,
    name: "Green Valley Bank",
    logo: "/placeholder.svg?height=80&width=160",
    type: "financial",
    description: "Primary financial sponsor supporting prize money and facility improvements.",
    involvement: "Title Sponsor",
    website: "https://greenvalleybank.com",
    established: "2019",
  },
  {
    id: 3,
    name: "Golf Digest",
    logo: "/placeholder.svg?height=80&width=160",
    type: "media",
    description: "Official media partner providing coverage and promotion for all major events.",
    involvement: "Media Partner",
    website: "https://golfdigest.com",
    established: "2021",
  },
  {
    id: 4,
    name: "Premium Catering Co",
    logo: "/placeholder.svg?height=80&width=160",
    type: "service",
    description: "Exclusive catering partner for all clubhouse events and tournaments.",
    involvement: "Catering Partner",
    website: "https://premiumcatering.com",
    established: "2020",
  },
  {
    id: 5,
    name: "Local Community Foundation",
    logo: "/placeholder.svg?height=80&width=160",
    type: "charity",
    description: "Charity partner for fundraising events and community outreach programs.",
    involvement: "Charity Partner",
    website: "https://communityfoundation.org",
    established: "2018",
  },
  {
    id: 6,
    name: "Golf Pro Magazine",
    logo: "/placeholder.svg?height=80&width=160",
    type: "media",
    description: "Professional golf publication featuring course events and player profiles.",
    involvement: "Publishing Partner",
    website: "https://golfpro.com",
    established: "2022",
  },
]

const partnerTypes = [
  { value: "all", label: "All Types", icon: Handshake, color: "gray" },
  { value: "financial", label: "Financial Sponsor", icon: DollarSign, color: "emerald" },
  { value: "equipment", label: "Equipment Sponsor", icon: Package, color: "blue" },
  { value: "media", label: "Media Partner", icon: Megaphone, color: "purple" },
  { value: "service", label: "Service Provider", icon: Building, color: "amber" },
  { value: "charity", label: "Charity Partner", icon: Award, color: "pink" },
]

export default function EventManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [partnerFilter, setPartnerFilter] = useState("all")
  const [isNewEventOpen, setIsNewEventOpen] = useState(false)
  const [isEventDetailsOpen, setIsEventDetailsOpen] = useState(false)
  const [isEditEventOpen, setIsEditEventOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [events, setEvents] = useState(mockUserEvents)

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "upcoming":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "past":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "canceled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "upcoming":
        return <CheckCircle className="w-3 h-3" />
      case "past":
        return <Clock className="w-3 h-3" />
      case "canceled":
        return <XCircle className="w-3 h-3" />
      default:
        return null
    }
  }

  const getPartnerTypeInfo = (type: string) => {
    return partnerTypes.find((pt) => pt.value === type) || partnerTypes[0]
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || event.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const filteredPartners = officialPartners.filter((partner) => {
    return partnerFilter === "all" || partner.type === partnerFilter
  })

  const handleViewEvent = (event: any) => {
    setSelectedEvent(event)
    setIsEventDetailsOpen(true)
  }

  const handleEditEvent = (event: any) => {
    setSelectedEvent(event)
    setIsEditEventOpen(true)
  }

  const handleCancelEvent = (eventId: number) => {
    setEvents((prev) => prev.map((event) => (event.id === eventId ? { ...event, status: "canceled" } : event)))
  }

  const isEventPast = (eventDate: string) => {
    return new Date(eventDate) < new Date()
  }

  const canEditEvent = (event: any) => {
    return event.status === "upcoming" && !isEventPast(event.date)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-brown-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-emerald-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="px-2 flex items-center space-x-4">
              
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">Event Management</h1>
                <p className="text-sm text-emerald-600">Manage your events and view official partners</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-emerald-100 text-emerald-800">
                <CalendarIcon className="w-3 h-3 mr-1" />
                {filteredEvents.length} Events
              </Badge>
              <Badge className="bg-amber-100 text-amber-800">
                <Handshake className="w-3 h-3 mr-1" />
                {officialPartners.length} Partners
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="events" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="events" className="flex items-center space-x-2">
              <CalendarIcon className="w-4 h-4" />
              <span>My Events</span>
            </TabsTrigger>
            <TabsTrigger value="partners" className="flex items-center space-x-2">
              <Handshake className="w-4 h-4" />
              <span>Official Partners & Sponsors</span>
            </TabsTrigger>
          </TabsList>

          {/* My Events Tab */}
          <TabsContent value="events" className="space-y-6">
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
                    <Label htmlFor="search">Search Events</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 w-4 h-4" />
                      <Input
                        id="search"
                        placeholder="Search by title"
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
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="past">Past</SelectItem>
                        <SelectItem value="canceled">Canceled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Dialog open={isNewEventOpen} onOpenChange={setIsNewEventOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                          <Plus className="w-4 h-4 mr-2" />
                          Create New Event
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Create New Event</DialogTitle>
                          <DialogDescription>Set up a new event with all the details</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                          <div>
                            <Label htmlFor="eventTitle">Event Title</Label>
                            <Input id="eventTitle" placeholder="Enter event title" className="border-emerald-200" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="eventDate">Date</Label>
                              <Input id="eventDate" type="date" className="border-emerald-200" />
                            </div>
                            <div>
                              <Label htmlFor="eventCategory">Category</Label>
                              <Select>
                                <SelectTrigger className="border-emerald-200">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Tournament">Tournament</SelectItem>
                                  <SelectItem value="Corporate">Corporate</SelectItem>
                                  <SelectItem value="Charity">Charity</SelectItem>
                                  <SelectItem value="Training">Training</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="startTime">Start Time</Label>
                              <Input id="startTime" type="time" className="border-emerald-200" />
                            </div>
                            <div>
                              <Label htmlFor="endTime">End Time</Label>
                              <Input id="endTime" type="time" className="border-emerald-200" />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="eventLocation">Location</Label>
                            <Input id="eventLocation" placeholder="Event location" className="border-emerald-200" />
                          </div>
                          <div>
                            <Label htmlFor="eventDescription">Description</Label>
                            <Textarea
                              id="eventDescription"
                              placeholder="Event description and details"
                              className="border-emerald-200"
                              rows={3}
                            />
                          </div>
                          <div>
                            <Label htmlFor="eventImage">Event Image (Optional)</Label>
                            <div className="border-2 border-dashed border-emerald-200 rounded-lg p-6 text-center">
                              <ImageIcon className="w-12 h-12 mx-auto text-emerald-400 mb-2" />
                              <p className="text-sm text-emerald-600 mb-2">Upload event image</p>
                              <Button variant="outline" className="border-emerald-200">
                                <Upload className="w-4 h-4 mr-2" />
                                Choose File
                              </Button>
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="eventAgenda">Agenda (Optional)</Label>
                            <div className="border-2 border-dashed border-emerald-200 rounded-lg p-4 text-center">
                              <FileText className="w-8 h-8 mx-auto text-emerald-400 mb-2" />
                              <p className="text-sm text-emerald-600 mb-2">Upload agenda document</p>
                              <Button variant="outline" size="sm" className="border-emerald-200">
                                <Upload className="w-3 h-3 mr-1" />
                                Upload PDF
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2 pt-4">
                          <Button
                            className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                            onClick={() => setIsNewEventOpen(false)}
                          >
                            Create Event
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setIsNewEventOpen(false)}
                            className="border-emerald-200"
                          >
                            Cancel
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Events Table/Cards */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CalendarIcon className="w-5 h-5 text-emerald-600" />
                  <span>My Events</span>
                </CardTitle>
                <CardDescription>Manage your scheduled events</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-emerald-100">
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Event</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Date & Time</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Location</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-emerald-800">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEvents.map((event) => (
                        <tr key={event.id} className="border-b border-emerald-50 hover:bg-emerald-25">
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium text-emerald-800">{event.title}</div>
                              <div className="text-sm text-emerald-600">{event.category}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-emerald-600" />
                              <div>
                                <div className="font-medium">{event.date}</div>
                                <div className="text-sm text-emerald-600">
                                  {event.time} - {event.endTime}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-emerald-600" />
                              <span className="text-sm">{event.location}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(event.status)}>
                              {getStatusIcon(event.status)}
                              <span className="ml-1 capitalize">{event.status}</span>
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewEvent(event)}
                                className="text-emerald-700 hover:text-emerald-800"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditEvent(event)}
                                disabled={!canEditEvent(event)}
                                className="text-emerald-700 hover:text-emerald-800"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    disabled={event.status === "canceled" || event.status === "past"}
                                    className="text-red-700 hover:text-red-800"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Cancel Event</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to cancel "{event.title}"? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Keep Event</AlertDialogCancel>
                                    <AlertDialogAction
                                      className="bg-red-600 hover:bg-red-700"
                                      onClick={() => handleCancelEvent(event.id)}
                                    >
                                      Cancel Event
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
                  {filteredEvents.map((event) => (
                    <Card key={event.id} className="border-emerald-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-medium text-emerald-800">{event.title}</h3>
                            <p className="text-sm text-emerald-600">{event.category}</p>
                          </div>
                          <Badge className={getStatusColor(event.status)}>
                            {getStatusIcon(event.status)}
                            <span className="ml-1 capitalize">{event.status}</span>
                          </Badge>
                        </div>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center space-x-2 text-sm">
                            <Calendar className="w-3 h-3 text-emerald-600" />
                            <span>{event.date}</span>
                            <Clock className="w-3 h-3 text-emerald-600 ml-2" />
                            <span>
                              {event.time} - {event.endTime}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <MapPin className="w-3 h-3 text-emerald-600" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-emerald-200 text-emerald-700"
                            onClick={() => handleViewEvent(event)}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-emerald-200 text-emerald-700"
                            onClick={() => handleEditEvent(event)}
                            disabled={!canEditEvent(event)}
                          >
                            <Edit className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="border-red-200 text-red-700"
                                disabled={event.status === "canceled" || event.status === "past"}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Cancel Event</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to cancel "{event.title}"?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Keep Event</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-red-600 hover:bg-red-700"
                                  onClick={() => handleCancelEvent(event.id)}
                                >
                                  Cancel Event
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredEvents.length === 0 && (
                  <div className="text-center py-12">
                    <CalendarIcon className="w-16 h-16 mx-auto text-emerald-300 mb-4" />
                    <h3 className="text-lg font-semibold text-emerald-800 mb-2">No Events Found</h3>
                    <p className="text-emerald-600 mb-4">
                      {searchTerm || filterStatus !== "all"
                        ? "Try adjusting your filters to see more events."
                        : "Create your first event to get started."}
                    </p>
                    <Button
                      className="bg-gradient-to-r from-emerald-600 to-emerald-700"
                      onClick={() => setIsNewEventOpen(true)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create New Event
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Official Partners & Sponsors Tab */}
          <TabsContent value="partners" className="space-y-6">
            {/* Partner Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-emerald-600" />
                  <span>Filter Partners</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                  {partnerTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <Button
                        key={type.value}
                        variant={partnerFilter === type.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPartnerFilter(type.value)}
                        className={`${
                          partnerFilter === type.value
                            ? "bg-emerald-600 text-white"
                            : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        <Icon className="w-3 h-3 mr-1" />
                        {type.label}
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Partners Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Handshake className="w-5 h-5 text-emerald-600" />
                  <span>Official Partners & Sponsors</span>
                </CardTitle>
                <CardDescription>Our trusted partners supporting Smart 422 events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPartners.map((partner) => {
                    const typeInfo = getPartnerTypeInfo(partner.type)
                    const Icon = typeInfo.icon
                    return (
                      <Card key={partner.id} className="border-emerald-200 hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4 mb-4">
                            <img
                              src={partner.logo || "/placeholder.svg"}
                              alt={partner.name}
                              className="w-16 h-8 object-contain"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold text-emerald-800">{partner.name}</h3>
                              <div className="flex items-center space-x-1">
                                <Icon className="w-3 h-3 text-emerald-600" />
                                <span className="text-xs text-emerald-600">{typeInfo.label}</span>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <span className="text-xs font-medium text-emerald-700">Role:</span>
                              <p className="text-sm text-gray-700">{partner.involvement}</p>
                            </div>
                            <div>
                              <span className="text-xs font-medium text-emerald-700">Description:</span>
                              <p className="text-sm text-gray-700">{partner.description}</p>
                            </div>
                            <div className="flex items-center justify-between text-xs text-emerald-600">
                              <span>Partner since {partner.established}</span>
                              {partner.website && (
                                <a
                                  href={partner.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:text-emerald-700 underline"
                                >
                                  Visit Website
                                </a>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {filteredPartners.length === 0 && (
                  <div className="text-center py-12">
                    <Handshake className="w-16 h-16 mx-auto text-emerald-300 mb-4" />
                    <h3 className="text-lg font-semibold text-emerald-800 mb-2">No Partners Found</h3>
                    <p className="text-emerald-600">Try selecting a different partner type to see more results.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Event Details Dialog */}
        <Dialog open={isEventDetailsOpen} onOpenChange={setIsEventDetailsOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Event Details</DialogTitle>
              <DialogDescription>Complete event information</DialogDescription>
            </DialogHeader>
            {selectedEvent && (
              <div className="space-y-6 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={selectedEvent.image || "/placeholder.svg"}
                      alt={selectedEvent.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-emerald-800">{selectedEvent.title}</h3>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={getStatusColor(selectedEvent.status)}>
                          {getStatusIcon(selectedEvent.status)}
                          <span className="ml-1 capitalize">{selectedEvent.status}</span>
                        </Badge>
                        <Badge className="bg-emerald-100 text-emerald-800">{selectedEvent.category}</Badge>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span>{selectedEvent.date}</span>
                        <Clock className="w-4 h-4 text-emerald-600 ml-4" />
                        <span>
                          {selectedEvent.time} - {selectedEvent.endTime}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-emerald-600" />
                        <span>{selectedEvent.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-emerald-600" />
                        <span>
                          {selectedEvent.attendees.length} / {selectedEvent.maxAttendees} attendees
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-emerald-800 mb-2">Description</h4>
                  <p className="text-gray-700">{selectedEvent.description}</p>
                </div>

                {selectedEvent.attendees.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-emerald-800 mb-3">Attendees</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedEvent.attendees.map((attendee: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-emerald-50 rounded">
                          <div>
                            <span className="font-medium text-emerald-800">{attendee.name}</span>
                            <span className="text-sm text-emerald-600 ml-2">{attendee.email}</span>
                          </div>
                          <Badge
                            className={
                              attendee.status === "confirmed" || attendee.status === "attended"
                                ? "bg-emerald-100 text-emerald-800"
                                : attendee.status === "pending"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-red-100 text-red-800"
                            }
                          >
                            {attendee.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-4">
                  {selectedEvent.agenda && (
                    <Button variant="outline" className="border-emerald-200 text-emerald-700">
                      <Download className="w-4 h-4 mr-2" />
                      Download Agenda
                    </Button>
                  )}
                  {selectedEvent.documents.length > 0 && (
                    <Button variant="outline" className="border-emerald-200 text-emerald-700">
                      <Download className="w-4 h-4 mr-2" />
                      Download Documents ({selectedEvent.documents.length})
                    </Button>
                  )}
                  {canEditEvent(selectedEvent) && (
                    <Button
                      className="bg-gradient-to-r from-emerald-600 to-emerald-700"
                      onClick={() => {
                        setIsEventDetailsOpen(false)
                        handleEditEvent(selectedEvent)
                      }}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Event
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Event Dialog */}
        <Dialog open={isEditEventOpen} onOpenChange={setIsEditEventOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
              <DialogDescription>Update event details</DialogDescription>
            </DialogHeader>
            {selectedEvent && (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div>
                  <Label htmlFor="editEventTitle">Event Title</Label>
                  <Input id="editEventTitle" defaultValue={selectedEvent.title} className="border-emerald-200" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="editEventDate">Date</Label>
                    <Input
                      id="editEventDate"
                      type="date"
                      defaultValue={selectedEvent.date}
                      className="border-emerald-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editEventCategory">Category</Label>
                    <Select defaultValue={selectedEvent.category}>
                      <SelectTrigger className="border-emerald-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tournament">Tournament</SelectItem>
                        <SelectItem value="Corporate">Corporate</SelectItem>
                        <SelectItem value="Charity">Charity</SelectItem>
                        <SelectItem value="Training">Training</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="editStartTime">Start Time</Label>
                    <Input
                      id="editStartTime"
                      type="time"
                      defaultValue={selectedEvent.time}
                      className="border-emerald-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editEndTime">End Time</Label>
                    <Input
                      id="editEndTime"
                      type="time"
                      defaultValue={selectedEvent.endTime}
                      className="border-emerald-200"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="editEventLocation">Location</Label>
                  <Input id="editEventLocation" defaultValue={selectedEvent.location} className="border-emerald-200" />
                </div>
                <div>
                  <Label htmlFor="editEventDescription">Description</Label>
                  <Textarea
                    id="editEventDescription"
                    defaultValue={selectedEvent.description}
                    className="border-emerald-200"
                    rows={3}
                  />
                </div>
              </div>
            )}
            <div className="flex space-x-2 pt-4">
              <Button
                className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700"
                onClick={() => setIsEditEventOpen(false)}
              >
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsEditEventOpen(false)} className="border-emerald-200">
                Cancel
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
