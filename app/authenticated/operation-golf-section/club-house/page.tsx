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
import {
  Home,
  Users,
  Wifi,
  Thermometer,
  CheckCircle,
  Clock,
  MapPin,
  Utensils,
  Waves,
  Key,
  Armchair,
  CalendarIcon,
  QrCode,
  Smartphone,
  Star,
  Eye,
  X,
  RotateCcw,
  Sparkles,
  Coffee,
  Dumbbell,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

// Mock data for clubhouse status
const clubhouseStatus = {
  isOpen: true,
  openUntil: "10:00 PM",
  occupancy: 45,
  maxCapacity: 120,
  zones: [
    { name: "Main Lounge", status: "available", occupancy: 12, capacity: 40, icon: Armchair },
    { name: "Locker Rooms", status: "available", occupancy: 8, capacity: 30, icon: Key },
    { name: "Fitness Center", status: "busy", occupancy: 18, capacity: 20, icon: Dumbbell },
    { name: "Spa & Wellness", status: "available", occupancy: 3, capacity: 15, icon: Waves },
    { name: "Restaurant", status: "available", occupancy: 24, capacity: 60, icon: Utensils },
    { name: "Business Center", status: "available", occupancy: 2, capacity: 10, icon: Wifi },
  ],
  temperature: 72,
  recommendations: [
    "Spa treatments available with 30% off until 6 PM",
    "Happy hour at the restaurant until 7 PM",
    "Quiet study area available in business center",
  ],
}

// Mock data for hospitality services
const hospitalityServices = [
  {
    id: 1,
    name: "Fine Dining Restaurant",
    description: "Award-winning cuisine with panoramic course views",
    category: "dining",
    availability: "Available",
    rating: 4.8,
    price: "DH",
    features: ["Outdoor Seating", "Wine Pairing", "Private Dining"],
    icon: Utensils,
    image: "/resto.jpeg?height=200&width=300",
  },
  {
    id: 2,
    name: "Luxury Spa Services",
    description: "Full-service spa with massage, facials, and wellness treatments",
    category: "wellness",
    availability: "Limited",
    rating: 4.9,
    price: "DH",
    features: ["Hot Stone Massage", "Aromatherapy", "Couples Treatments"],
    icon: Waves,
    image: "/spa.jpg?height=200&width=300",
  },
 
  {
    id: 3,
    name: "Coffee & Light Bites",
    description: "Artisan coffee and fresh pastries",
    category: "dining",
    availability: "Available",
    rating: 4.5,
    price: "DH",
    features: ["Fresh Pastries", "Specialty Coffee", "Grab & Go"],
    icon: Coffee,
    image: "/coffee.jpg?height=200&width=300",
  },
  {
    id: 6,
    name: "Fitness Center",
    description: "State-of-the-art equipment and personal training",
    category: "fitness",
    availability: "Busy",
    rating: 4.7,
    price: "DH",
    features: ["Personal Training", "Group Classes", "Modern Equipment"],
    icon: Dumbbell,
    image: "/Fitness.jpg?height=200&width=300",
  },
]

// Mock data for reservations
const myReservations = [
  {
    id: 1,
    service: "Fine Dining Restaurant",
    date: "2024-01-20",
    time: "7:30 PM",
    location: "Main Dining Room",
    status: "confirmed",
    guests: 4,
    specialRequests: "Window table preferred",
    confirmationNumber: "RES-2024-001",
  },
  {
    id: 2,
    service: "Luxury Spa Services",
    date: "2024-01-18",
    time: "2:00 PM",
    location: "Spa Suite 3",
    status: "completed",
    duration: "90 minutes",
    treatment: "Deep Tissue Massage",
    confirmationNumber: "SPA-2024-045",
  },
  {
    id: 3,
    service: "Executive Lounge",
    date: "2024-01-22",
    time: "9:00 AM",
    location: "Business Center",
    status: "confirmed",
    duration: "4 hours",
    purpose: "Client Meeting",
    confirmationNumber: "LNG-2024-012",
  },
  {
    id: 4,
    service: "Premium Locker Service",
    date: "2024-01-15",
    time: "6:00 AM",
    location: "Men's Locker Room",
    status: "completed",
    lockerNumber: "A-47",
    confirmationNumber: "LCK-2024-089",
  },
]

export default function ClubhouseManagement() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const [selectedService, setSelectedService] = useState<any>(null)
  const [reservationForm, setReservationForm] = useState({
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  })

  const handleCheckIn = () => {
    setIsCheckedIn(true)
    setTimeout(() => setIsCheckedIn(false), 3000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "busy":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "full":
        return "bg-red-100 text-red-800 border-red-200"
      case "confirmed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "completed":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "canceled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Available":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "Limited":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Busy":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Full":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Header */}
      <div className="bg-white border-b border-emerald-100 sticky top-0 z-40 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Club House Management</h1>
                <p className="text-sm text-gray-600">Smart hospitality at your fingertips</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                <CheckCircle className="w-3 h-3 mr-1" />
                Member
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="access" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="access" className="flex items-center space-x-2">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Smart Access</span>
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Services</span>
            </TabsTrigger>
            <TabsTrigger value="reservations" className="flex items-center space-x-2">
              <CalendarIcon className="w-4 h-4" />
              <span className="hidden sm:inline">My Reservations</span>
            </TabsTrigger>
          </TabsList>

          {/* Smart Clubhouse Access */}
          <TabsContent value="access" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Status Card */}
              <div className="lg:col-span-2">
                <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center space-x-2">
                          <Home className="w-5 h-5 text-emerald-600" />
                          <span>Clubhouse Status</span>
                        </CardTitle>
                        <CardDescription>Real-time facility information</CardDescription>
                      </div>
                      <Badge
                        className={cn(
                          "px-3 py-1",
                          clubhouseStatus.isOpen
                            ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                            : "bg-red-100 text-red-800 border-red-200",
                        )}
                      >
                        {clubhouseStatus.isOpen ? "Open" : "Closed"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Occupancy Info */}
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-emerald-100">
                      <div className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="font-medium text-gray-900">Current Occupancy</p>
                          <p className="text-sm text-gray-600">Open until {clubhouseStatus.openUntil}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-emerald-600">
                          {clubhouseStatus.occupancy}/{clubhouseStatus.maxCapacity}
                        </p>
                        <p className="text-sm text-gray-600">
                          {Math.round((clubhouseStatus.occupancy / clubhouseStatus.maxCapacity) * 100)}% capacity
                        </p>
                      </div>
                    </div>

                    {/* Temperature & Comfort */}
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-emerald-100">
                      <div className="flex items-center space-x-3">
                        <Thermometer className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="font-medium text-gray-900">Climate Control</p>
                          <p className="text-sm text-gray-600">Optimal comfort maintained</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-emerald-600">{clubhouseStatus.temperature}°F</p>
                        <p className="text-sm text-gray-600">Perfect conditions</p>
                      </div>
                    </div>

                    {/* Check-in Options */}
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-900">Quick Check-In</h4>
                      <div className="flex space-x-3">
                        <Button
                          onClick={handleCheckIn}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                          disabled={isCheckedIn}
                        >
                          {isCheckedIn ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Checked In!
                            </>
                          ) : (
                            <>
                              <Smartphone className="w-4 h-4 mr-2" />
                              NFC Check-In
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setShowQRCode(!showQRCode)}
                          className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        >
                          <QrCode className="w-4 h-4 mr-2" />
                          QR Code
                        </Button>
                      </div>

                      {showQRCode && (
                        <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                          <div className="w-32 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                            <QrCode className="w-16 h-16 text-gray-400" />
                          </div>
                          <p className="text-sm text-gray-600">Scan to check into clubhouse</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Smart Recommendations */}
              <div className="space-y-4">
                <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-white">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-amber-800">
                      <Sparkles className="w-5 h-5" />
                      <span>Smart Recommendations</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {clubhouseStatus.recommendations.map((rec, index) => (
                      <div key={index} className="p-3 bg-white rounded-lg border border-amber-100">
                        <p className="text-sm text-gray-700">{rec}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Zone Status Grid */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Facility Zones</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {clubhouseStatus.zones.map((zone, index) => {
                  const IconComponent = zone.icon
                  return (
                    <Card key={index} className="border-gray-200 hover:border-emerald-300 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                              <IconComponent className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{zone.name}</h4>
                              <p className="text-sm text-gray-600">
                                {zone.occupancy}/{zone.capacity} occupied
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(zone.status)}>{zone.status}</Badge>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `{(zone.occupancy / zone.capacity)DH * 100}%` }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </TabsContent>

          {/* Hospitality Services */}
          <TabsContent value="services" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Available Services</h3>
                <p className="text-gray-600">Discover and book premium clubhouse amenities</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {hospitalityServices.map((service) => {
                const IconComponent = service.icon
                return (
                  <Card
                    key={service.id}
                    className="border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="aspect-video bg-gray-100 rounded-t-lg relative overflow-hidden">
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3">
                        <Badge className={getAvailabilityColor(service.availability)}>{service.availability}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <IconComponent className="w-5 h-5 text-emerald-600" />
                          <h4 className="font-semibold text-gray-900">{service.name}</h4>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-amber-400 fill-current" />
                          <span className="text-sm font-medium text-gray-700">{service.rating}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3">{service.description}</p>

                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-emerald-600">{service.price}</span>
                        <div className="flex flex-wrap gap-1">
                          {service.features.slice(0, 2).map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                              onClick={() => setSelectedService(service)}
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle className="flex items-center space-x-2">
                                <IconComponent className="w-5 h-5 text-emerald-600" />
                                <span>{service.name}</span>
                              </DialogTitle>
                              <DialogDescription>{service.description}</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                                <img
                                  src={service.image || "/placeholder.svg"}
                                  alt={service.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="space-y-2">
                                <h4 className="font-medium">Features & Amenities</h4>
                                <div className="flex flex-wrap gap-2">
                                  {service.features.map((feature, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {feature}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-1">
                                  <Star className="w-4 h-4 text-amber-400 fill-current" />
                                  <span className="font-medium">{service.rating}</span>
                                  <span className="text-sm text-gray-600">rating</span>
                                </div>
                                <Badge className={getAvailabilityColor(service.availability)}>
                                  {service.availability}
                                </Badge>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                              disabled={service.availability === "Full"}
                            >
                              Reserve
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Reserve {service.name}</DialogTitle>
                              <DialogDescription>Book your preferred time and date for this service</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="date">Date</Label>
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <Button
                                        variant="outline"
                                        className={cn(
                                          "w-full justify-start text-left font-normal",
                                          !selectedDate && "text-muted-foreground",
                                        )}
                                      >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                                      </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                      <Calendar
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={setSelectedDate}
                                        initialFocus
                                      />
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
                                      <SelectItem value="9:00">9:00 AM</SelectItem>
                                      <SelectItem value="10:00">10:00 AM</SelectItem>
                                      <SelectItem value="11:00">11:00 AM</SelectItem>
                                      <SelectItem value="12:00">12:00 PM</SelectItem>
                                      <SelectItem value="13:00">1:00 PM</SelectItem>
                                      <SelectItem value="14:00">2:00 PM</SelectItem>
                                      <SelectItem value="15:00">3:00 PM</SelectItem>
                                      <SelectItem value="16:00">4:00 PM</SelectItem>
                                      <SelectItem value="17:00">5:00 PM</SelectItem>
                                      <SelectItem value="18:00">6:00 PM</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>

                              {service.category === "dining" && (
                                <div className="space-y-2">
                                  <Label htmlFor="guests">Number of Guests</Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select guests" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="1">1 Guest</SelectItem>
                                      <SelectItem value="2">2 Guests</SelectItem>
                                      <SelectItem value="3">3 Guests</SelectItem>
                                      <SelectItem value="4">4 Guests</SelectItem>
                                      <SelectItem value="5">5 Guests</SelectItem>
                                      <SelectItem value="6">6+ Guests</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              )}

                              <div className="space-y-2">
                                <Label htmlFor="requests">Special Requests</Label>
                                <Textarea
                                  id="requests"
                                  placeholder="Any special requirements or preferences..."
                                  className="resize-none"
                                />
                              </div>

                              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                                Confirm Reservation
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* My Reservations */}
          <TabsContent value="reservations" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">My Reservations</h3>
                <p className="text-gray-600">Manage your clubhouse bookings and history</p>
              </div>
            </div>

            <div className="space-y-4">
              {myReservations.map((reservation) => (
                <Card key={reservation.id} className="border-gray-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{reservation.service}</h4>
                          <Badge className={getStatusColor(reservation.status)}>{reservation.status}</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <CalendarIcon className="w-4 h-4" />
                            <span>
                              {reservation.date} at {reservation.time}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{reservation.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>
                              {reservation.duration && `{reservation.duration}DH`}
                              {reservation.guests && `{reservation.guests}DH guests`}
                              {reservation.treatment && reservation.treatment}
                              {reservation.lockerNumber && `Locker {reservation.lockerNumber}DH`}
                            </span>
                          </div>
                        </div>

                        {(reservation.specialRequests || reservation.purpose) && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Notes: </span>
                              {reservation.specialRequests || reservation.purpose}
                            </p> 
                          </div>
                        )}

                        <div className="mt-3 text-xs text-gray-500">Confirmation: {reservation.confirmationNumber}</div>
                      </div>

                      {reservation.status === "confirmed" && (
                        <div className="flex space-x-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                          >
                            <RotateCcw className="w-4 h-4 mr-1" />
                            Modify
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-700 border-red-200 hover:bg-red-50">
                            <X className="w-4 h-4 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      )}

                      {reservation.status === "completed" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="ml-4 text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                        >
                          <RotateCcw className="w-4 h-4 mr-1" />
                          Book Again
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {myReservations.length === 0 && (
              <Card className="border-gray-200">
                <CardContent className="p-12 text-center">
                  <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Reservations Yet</h3>
                  <p className="text-gray-600 mb-4">
                    Start exploring our premium services and make your first reservation.
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Browse Services</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
