"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Bot,
  Car,
  Watch,
  Nfc,
  MapPin,
  Battery,
  Signal,
  Send,
  Settings,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Heart,
  Footprints,
  Radio,
  ScanLine,
  Plus,
  RefreshCw,
  Bell,
  BarChart3,
  MessageSquare,
  Cpu,
  Satellite,
  Route,
  Power,
  Shield,
  Eye,
  Download,
} from "lucide-react"

export default function TechManagementPage() {
  const [activeTab, setActiveTab] = useState("ai-assistant")
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: "assistant",
      message: "Hello! I'm your Smart Golf Course AI Assistant. How can I help you today?",
      timestamp: "10:30 AM",
    },
    { id: 2, type: "user", message: "What's the weather forecast for today?", timestamp: "10:31 AM" },
    {
      id: 3,
      type: "assistant",
      message:
        "Today's forecast: Sunny with temperatures reaching 75°F. Perfect conditions for golf! Humidity at 45%, light winds from the southwest at 8 mph. Great day for course maintenance activities.",
      timestamp: "10:31 AM",
    },
  ])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  // Sample data for autonomous carts
  const [carts] = useState([
    {
      id: "CART-001",
      battery: 85,
      status: "Active",
      task: "Mowing Fairway 3",
      location: "Hole 3",
      gpsSignal: "Strong",
      route: "Route A",
    },
    {
      id: "CART-002",
      battery: 92,
      status: "Active",
      task: "Fertilizing Green 7",
      location: "Hole 7",
      gpsSignal: "Strong",
      route: "Route B",
    },
    {
      id: "CART-003",
      battery: 67,
      status: "Charging",
      task: "Standby",
      location: "Maintenance Bay",
      gpsSignal: "Weak",
      route: "None",
    },
    {
      id: "CART-004",
      battery: 78,
      status: "Active",
      task: "Watering Tee Box 12",
      location: "Hole 12",
      gpsSignal: "Strong",
      route: "Route C",
    },
    {
      id: "CART-005",
      battery: 45,
      status: "Low Battery",
      task: "Returning to Base",
      location: "Hole 15",
      gpsSignal: "Medium",
      route: "Return",
    },
    {
      id: "CART-006",
      battery: 88,
      status: "Active",
      task: "Sand Trap Maintenance",
      location: "Hole 5",
      gpsSignal: "Strong",
      route: "Route D",
    },
  ])

  // Sample data for wearable devices
  const [wearableDevices] = useState([
    {
      id: "WATCH-001",
      user: "John Smith",
      type: "Smart Watch",
      battery: 78,
      status: "Connected",
      steps: 8420,
      heartRate: 72,
      location: "Maintenance Shed",
    },
    {
      id: "BAND-002",
      user: "Sarah Johnson",
      type: "Fitness Band",
      battery: 65,
      status: "Connected",
      steps: 12350,
      heartRate: 68,
      location: "Pro Shop",
    },
    {
      id: "WATCH-003",
      user: "Mike Wilson",
      type: "Smart Watch",
      battery: 92,
      status: "Connected",
      steps: 6780,
      heartRate: 75,
      location: "Hole 8",
    },
    {
      id: "BAND-004",
      user: "Lisa Brown",
      type: "Fitness Band",
      battery: 34,
      status: "Low Battery",
      steps: 9560,
      heartRate: 70,
      location: "Clubhouse",
    },
  ])

  // Sample NFC check-ins
  const [nfcCheckIns] = useState([
    { id: 1, name: "John Smith", location: "Equipment Storage", time: "09:15 AM", device: "NFC Card #1234" },
    { id: 2, name: "Sarah Johnson", location: "Pro Shop", time: "09:22 AM", device: "Smart Band #5678" },
    { id: 3, name: "Mike Wilson", location: "Maintenance Bay", time: "09:35 AM", device: "NFC Card #9012" },
    { id: 4, name: "Lisa Brown", location: "Clubhouse Entry", time: "09:41 AM", device: "Smart Watch #3456" },
    { id: 5, name: "Tom Davis", location: "Cart Storage", time: "09:58 AM", device: "NFC Card #7890" },
  ])

  const breadcrumbItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Tech Management", href: "/dashboard/tech-management" },
  ]

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const userMessage = {
      id: chatMessages.length + 1,
      type: "user" as const,
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setChatMessages((prev) => [...prev, userMessage])
    setNewMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I can help you with that! Let me check the current course conditions and provide you with the most up-to-date information.",
        "Based on the current sensor data, I recommend adjusting the irrigation schedule for optimal turf health.",
        "The weather conditions are perfect for maintenance activities. Would you like me to suggest an optimal schedule?",
        "I've analyzed the course performance data. Everything looks great! The greens are in excellent condition.",
        "For irrigation tips: Water early morning (5-7 AM) for best absorption. Avoid watering during peak sun hours.",
      ]

      const aiMessage = {
        id: chatMessages.length + 2,
        type: "assistant" as const,
        message: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }

      setChatMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 2000)
  }

  const quickReplies = [
    "What's the weather today?",
    "Check irrigation status",
    "Course conditions report",
    "Maintenance schedule",
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800"
      case "charging":
        return "bg-blue-100 text-blue-800"
      case "low battery":
        return "bg-red-100 text-red-800"
      case "connected":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getBatteryColor = (battery: number) => {
    if (battery > 70) return "text-green-600"
    if (battery > 30) return "text-yellow-600"
    return "text-red-600"
  }

  const getSignalColor = (signal: string) => {
    switch (signal.toLowerCase()) {
      case "strong":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "weak":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tech Management</h1>
            <p className="text-sm text-gray-600 mt-1">Manage AI Assistant, Autonomous Carts & Wearable Technology</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Cpu className="h-3 w-3 mr-1" />
              All Systems Online
            </Badge>
          </div>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="px-6 py-3 bg-white border-b border-gray-100">
      </div>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="ai-assistant" className="flex items-center gap-2">
              <Bot className="h-4 w-4" />
              Smart AI Assistant
            </TabsTrigger>
            <TabsTrigger value="cart-management" className="flex items-center gap-2">
              <Car className="h-4 w-4" />
              Autonomous Carts
            </TabsTrigger>
            <TabsTrigger value="wearable-tech" className="flex items-center gap-2">
              <Watch className="h-4 w-4" />
              Wearable Tech
            </TabsTrigger>
          </TabsList>

          {/* AI Assistant Tab */}
          <TabsContent value="ai-assistant" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* AI Stats */}
              <div className="lg:col-span-1 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-green-600" />
                      AI Assistant Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Status</span>
                      <Badge className="bg-green-100 text-green-800">Online</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Response Time</span>
                      <span className="text-sm font-medium">0.8s</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Queries Today</span>
                      <span className="text-sm font-medium">47</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Accuracy Rate</span>
                      <span className="text-sm font-medium">94.2%</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {quickReplies.map((reply, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="w-full justify-start text-left h-auto py-2 px-3"
                        onClick={() => setNewMessage(reply)}
                      >
                        <MessageSquare className="h-3 w-3 mr-2" />
                        {reply}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Chat Interface */}
              <div className="lg:col-span-2">
                <Card className="h-[600px] flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-green-600" />
                      Smart Golf Course AI Assistant
                    </CardTitle>
                    <CardDescription>
                      Ask me about course conditions, weather, irrigation, maintenance, or technical support
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ScrollArea className="flex-1 pr-4">
                      <div className="space-y-4">
                        {chatMessages.map((msg) => (
                          <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                            <div
                              className={`flex items-start gap-2 max-w-[80%] ${msg.type === "user" ? "flex-row-reverse" : ""}`}
                            >
                              <Avatar className="h-8 w-8">
                                {msg.type === "assistant" ? (
                                  <AvatarFallback className="bg-green-100 text-green-600">
                                    <Bot className="h-4 w-4" />
                                  </AvatarFallback>
                                ) : (
                                  <AvatarFallback className="bg-blue-100 text-blue-600">JD</AvatarFallback>
                                )}
                              </Avatar>
                              <div
                                className={`rounded-lg p-3 ${
                                  msg.type === "user" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-900"
                                }`}
                              >
                                <p className="text-sm">{msg.message}</p>
                                <p
                                  className={`text-xs mt-1 ${msg.type === "user" ? "text-green-100" : "text-gray-500"}`}
                                >
                                  {msg.timestamp}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="flex items-start gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-green-100 text-green-600">
                                  <Bot className="h-4 w-4" />
                                </AvatarFallback>
                              </Avatar>
                              <div className="bg-gray-100 rounded-lg p-3">
                                <div className="flex space-x-1">
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                  <div
                                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                    style={{ animationDelay: "0.1s" }}
                                  ></div>
                                  <div
                                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                    style={{ animationDelay: "0.2s" }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                    <div className="flex gap-2 mt-4">
                      <Input
                        placeholder="Ask me anything about your golf course..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage} disabled={!newMessage.trim() || isTyping}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Cart Management Tab */}
          <TabsContent value="cart-management" className="space-y-6">
            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Car className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Active Carts</p>
                      <p className="text-2xl font-bold text-gray-900">4</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Battery className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Avg Battery</p>
                      <p className="text-2xl font-bold text-gray-900">76%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Signal className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">GPS Signal</p>
                      <p className="text-2xl font-bold text-gray-900">Strong</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Route className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Active Routes</p>
                      <p className="text-2xl font-bold text-gray-900">4</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* GPS Tracking Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-green-600" />
                    Real-Time Fleet Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-green-50 rounded-lg h-64 overflow-hidden">
                    {/* Mock GPS Map */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200">
                      {/* Golf Course Layout */}
                      <div className="absolute top-4 left-4 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        1
                      </div>
                      <div className="absolute top-12 right-8 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
                        2
                      </div>
                      <div className="absolute bottom-16 left-8 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        3
                      </div>
                      <div className="absolute bottom-8 right-12 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
                        4
                      </div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        5
                      </div>
                      <div className="absolute top-8 left-1/3 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
                        6
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2 bg-white rounded px-2 py-1 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span>Active</span>
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span>Charging</span>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span>Low Battery</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cart Controls */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-green-600" />
                    Fleet Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="w-full">
                          <Route className="h-4 w-4 mr-2" />
                          Assign Route
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Assign New Route</DialogTitle>
                          <DialogDescription>Select a cart and assign a new maintenance route</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="cart-select">Select Cart</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose cart..." />
                              </SelectTrigger>
                              <SelectContent>
                                {carts.map((cart) => (
                                  <SelectItem key={cart.id} value={cart.id}>
                                    {cart.id} - {cart.status}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="route-select">Route</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose route..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="route-a">Route A - Fairway Mowing</SelectItem>
                                <SelectItem value="route-b">Route B - Green Maintenance</SelectItem>
                                <SelectItem value="route-c">Route C - Irrigation Check</SelectItem>
                                <SelectItem value="route-d">Route D - Sand Trap Care</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="priority">Priority</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Set priority..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="high">High Priority</SelectItem>
                                <SelectItem value="medium">Medium Priority</SelectItem>
                                <SelectItem value="low">Low Priority</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <Button className="w-full">Assign Route</Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full">
                          <Satellite className="h-4 w-4 mr-2" />
                          Remote Control
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Remote Cart Control</DialogTitle>
                          <DialogDescription>Control cart operations remotely</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Select Cart</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose cart..." />
                              </SelectTrigger>
                              <SelectContent>
                                {carts
                                  .filter((cart) => cart.status === "Active")
                                  .map((cart) => (
                                    <SelectItem key={cart.id} value={cart.id}>
                                      {cart.id} - {cart.task}
                                    </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline">
                              <Play className="h-4 w-4 mr-2" />
                              Start
                            </Button>
                            <Button variant="outline">
                              <Pause className="h-4 w-4 mr-2" />
                              Pause
                            </Button>
                          </div>
                          <Button variant="destructive" className="w-full">
                            <Power className="h-4 w-4 mr-2" />
                            Emergency Stop
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <Button variant="outline" className="w-full">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Maintenance Alert
                  </Button>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">System Status</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">GPS Connection</span>
                        <Badge className="bg-green-100 text-green-800">Strong</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Communication</span>
                        <Badge className="bg-green-100 text-green-800">Online</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Weather Sync</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cart Table */}
            <Card>
              <CardHeader>
                <CardTitle>Autonomous Cart Fleet</CardTitle>
                <CardDescription>Monitor and manage all autonomous maintenance carts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Cart ID</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Battery</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Current Task</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Location</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">GPS Signal</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {carts.map((cart) => (
                        <tr key={cart.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{cart.id}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Battery className={`h-4 w-4 ${getBatteryColor(cart.battery)}`} />
                              <span className={getBatteryColor(cart.battery)}>{cart.battery}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(cart.status)}>{cart.status}</Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{cart.task}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-gray-400" />
                              {cart.location}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Signal className={`h-4 w-4 ${getSignalColor(cart.gpsSignal)}`} />
                              <span className={getSignalColor(cart.gpsSignal)}>{cart.gpsSignal}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Settings className="h-3 w-3" />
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

          {/* Wearable Tech Tab */}
          <TabsContent value="wearable-tech" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Smart Watches & Bands */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Watch className="h-5 w-5 text-green-600" />
                    Smart Watches & Bands
                  </CardTitle>
                  <CardDescription>Monitor connected wearable devices and activity data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {wearableDevices.map((device) => (
                    <div key={device.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Watch className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{device.user}</p>
                            <p className="text-sm text-gray-600">{device.type}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(device.status)}>{device.status}</Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Battery className={`h-3 w-3 ${getBatteryColor(device.battery)}`} />
                          <span>{device.battery}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Footprints className="h-3 w-3 text-gray-400" />
                          <span>{device.steps.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Heart className="h-3 w-3 text-red-400" />
                          <span>{device.heartRate} BPM</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                        <MapPin className="h-3 w-3" />
                        <span>{device.location}</span>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline">
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Sync
                        </Button>
                        <Button size="sm" variant="outline">
                          <Bell className="h-3 w-3 mr-1" />
                          Alert
                        </Button>
                        <Button size="sm" variant="outline">
                          <BarChart3 className="h-3 w-3 mr-1" />
                          Analytics
                        </Button>
                      </div>
                    </div>
                  ))}

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Device
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Wearable Device</DialogTitle>
                        <DialogDescription>Register a new smart watch or fitness band</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="device-type">Device Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select device type..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="smartwatch">Smart Watch</SelectItem>
                              <SelectItem value="fitnessband">Fitness Band</SelectItem>
                              <SelectItem value="healthmonitor">Health Monitor</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="user-name">User Name</Label>
                          <Input placeholder="Enter user name..." />
                        </div>
                        <div>
                          <Label htmlFor="device-id">Device ID</Label>
                          <Input placeholder="Enter device ID..." />
                        </div>
                        <Button className="w-full">Register Device</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              {/* NFC Check-In */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Nfc className="h-5 w-5 text-green-600" />
                    NFC Check-In System
                  </CardTitle>
                  <CardDescription>Monitor NFC check-ins and manage access points</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* NFC Reader Simulation */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 bg-blue-100 rounded-full">
                        <ScanLine className="h-6 w-6 text-blue-600 animate-pulse" />
                      </div>
                      <p className="font-medium">NFC Reader Active</p>
                      <p className="text-sm text-gray-600">Tap device to check in</p>
                      <Button size="sm" variant="outline">
                        <Radio className="h-3 w-3 mr-1" />
                        Simulate Scan
                      </Button>
                    </div>
                  </div>

                  {/* Recent Check-ins */}
                  <div>
                    <h4 className="font-medium mb-3">Recent Check-ins</h4>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {nfcCheckIns.map((checkin) => (
                        <div key={checkin.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="p-1 bg-green-100 rounded">
                              <CheckCircle className="h-3 w-3 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{checkin.name}</p>
                              <p className="text-xs text-gray-600">{checkin.device}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{checkin.location}</p>
                            <p className="text-xs text-gray-600 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {checkin.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="flex-1">
                          <Plus className="h-3 w-3 mr-1" />
                          Register Device
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Register NFC Device</DialogTitle>
                          <DialogDescription>Add a new NFC card or device to the system</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="device-type">Device Type</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select type..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="nfc-card">NFC Card</SelectItem>
                                <SelectItem value="smart-band">Smart Band</SelectItem>
                                <SelectItem value="smart-watch">Smart Watch</SelectItem>
                                <SelectItem value="phone">Mobile Phone</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="user-name">User Name</Label>
                            <Input placeholder="Enter user name..." />
                          </div>
                          <div>
                            <Label htmlFor="device-id">Device ID</Label>
                            <Input placeholder="Scan or enter device ID..." />
                          </div>
                          <div>
                            <Label htmlFor="access-level">Access Level</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select access level..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="full">Full Access</SelectItem>
                                <SelectItem value="maintenance">Maintenance Areas</SelectItem>
                                <SelectItem value="clubhouse">Clubhouse Only</SelectItem>
                                <SelectItem value="limited">Limited Access</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <Button className="w-full">Register Device</Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button variant="outline" className="flex-1">
                      <Download className="h-3 w-3 mr-1" />
                      Export Log
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Wearable Tech Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Watch className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Connected Devices</p>
                      <p className="text-2xl font-bold text-gray-900">{wearableDevices.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Activity className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Active Users</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {wearableDevices.filter((d) => d.status === "Connected").length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Nfc className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Today's Check-ins</p>
                      <p className="text-2xl font-bold text-gray-900">{nfcCheckIns.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Shield className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Security Level</p>
                      <p className="text-2xl font-bold text-gray-900">High</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
