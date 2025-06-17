"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  LogOut,
  BarChart3,
  Users,
  Building,
  TrendingUp,
  UserCheck,
  DollarSign,
  Package,
  FileText,
  GraduationCap,
  Home,
  ChevronRight,
  Droplets,
  Leaf,
  Bug,
  Calendar,
  Plus,
  Edit,
  History,
  Download,
  Eye,
  Save,
  Upload,
  Camera,
  Trash2,
  Clock,
  MapPin,
  Activity,
  Filter,
  Settings,
} from "lucide-react"

export default function ProgrammeBuilderPage() {
  const [activeNavItem, setActiveNavItem] = useState("Programme Builder")
  const [activeSection, setActiveSection] = useState("irrigation")
  const [activeSubSection, setActiveSubSection] = useState("irrigation")

  const navigationItems = [
    { name: "Dashboard", icon: Home },
    { name: "My Course", icon: MapPin },
    { name: "Programme Builder", icon: Calendar },
    { name: "Performance planner", icon: BarChart3 },
    { name: "Management", icon: Users },
    { name: "Clubhouse", icon: Building },
    { name: "Marketing & sales", icon: TrendingUp },
    { name: "Human Resources", icon: UserCheck },
    { name: "Financial Management", icon: DollarSign },
    { name: "Inventory", icon: Package },
    { name: "Reports", icon: FileText },
    { name: "University", icon: GraduationCap },
  ]

  const programmeSections = [
    { id: "irrigation", name: "Irrigation Programme", icon: Droplets, color: "blue" },
    { id: "fertilisation", name: "Fertilisation Programme", icon: Leaf, color: "green" },
    { id: "application", name: "Application Programme", icon: Bug, color: "red" },
    { id: "summary", name: "Summary & Analysis", icon: BarChart3, color: "purple" },
  ]

  const subSections = [
    { id: "proposed", name: "Proposed Programme", icon: Activity },
    { id: "create", name: "Create Programme", icon: Plus },
    { id: "edit", name: "Edit Programme", icon: Edit },
    { id: "history", name: "History", icon: History },
    { id: "report", name: "Report", icon: FileText },
  ]

  // Sample data
  const irrigationZones = [
    {
      zone: "Zone 1",
      area: "Greens 1-6",
      schedule: "Daily 5:00 AM",
      duration: "15 min",
      status: "Active",
      efficiency: 92,
    },
    {
      zone: "Zone 2",
      area: "Fairways 1-9",
      schedule: "Mon/Wed/Fri 4:00 AM",
      duration: "45 min",
      status: "Active",
      efficiency: 88,
    },
    {
      zone: "Zone 3",
      area: "Tee Boxes",
      schedule: "Daily 6:00 AM",
      duration: "10 min",
      status: "Scheduled",
      efficiency: 95,
    },
    {
      zone: "Zone 4",
      area: "Practice Range",
      schedule: "Tue/Thu/Sat 5:30 AM",
      duration: "30 min",
      status: "Maintenance",
      efficiency: 76,
    },
  ]

  const sensorData = [
    { location: "Green 1", ph: 6.8, nitrogen: 45, phosphorus: 32, potassium: 28, moisture: 65, status: "Good" },
    { location: "Green 4", ph: 5.9, nitrogen: 38, phosphorus: 28, potassium: 35, moisture: 58, status: "Low pH" },
    { location: "Fairway 7", ph: 7.2, nitrogen: 52, phosphorus: 35, potassium: 42, moisture: 72, status: "Good" },
    { location: "Tee Box 3", ph: 6.5, nitrogen: 41, phosphorus: 30, potassium: 38, moisture: 61, status: "Good" },
  ]

  const pestDetections = [
    {
      date: "2024-03-15",
      location: "Green 4",
      pest: "Brown Patch",
      severity: "High",
      confidence: 94,
      treatment: "Fungicide",
    },
    {
      date: "2024-03-12",
      location: "Fairway 7",
      pest: "Grub Damage",
      severity: "Medium",
      confidence: 87,
      treatment: "Insecticide",
    },
    {
      date: "2024-03-10",
      location: "Tee Box 3",
      pest: "Dollar Spot",
      severity: "Low",
      confidence: 76,
      treatment: "Preventive",
    },
  ]

  const programmes = [
    { id: 1, name: "Spring Irrigation Plan", type: "Irrigation", created: "2024-03-01", status: "Active", zones: 4 },
    { id: 2, name: "Summer Fertilisation", type: "Fertilisation", created: "2024-02-28", status: "Draft", areas: 12 },
    { id: 3, name: "Pest Control Q1", type: "Application", created: "2024-02-25", status: "Completed", treatments: 8 },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-50 to-blue-100 border-blue-200 text-blue-800",
      green: "from-green-50 to-green-100 border-green-200 text-green-800",
      red: "from-red-50 to-red-100 border-red-200 text-red-800",
      purple: "from-purple-50 to-purple-100 border-purple-200 text-purple-800",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const renderSubSectionContent = () => {
    if (activeSection === "irrigation") {
      switch (activeSubSection) {
        case "proposed":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Generate AI Irrigation Plan</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form Section */}
                <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-md flex items-center">
                      <Activity className="w-5 h-5 mr-2 text-blue-600" />
                      Tell AI What You Need
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <Label htmlFor="course-size">Course Size (acres)</Label>
                      <Input id="course-size" type="number" placeholder="e.g., 150" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="season">Season/Period</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md text-sm">
                        <option>Spring (March-May)</option>
                        <option>Summer (June-August)</option>
                        <option>Fall (September-November)</option>
                        <option>Winter (December-February)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="water-budget">Water Budget (gallons/day)</Label>
                      <Input id="water-budget" type="number" placeholder="e.g., 10000" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="priority-areas">Priority Areas</Label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked />
                          <span className="text-sm">Greens (18 holes)</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked />
                          <span className="text-sm">Tee Boxes</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Fairways</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Practice Range</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2 ">
                      <Label htmlFor="soil-type">Soil Type</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md text-sm">
                        <option>Sandy</option>
                        <option>Clay</option>
                        <option>Loam</option>
                        <option>Mixed</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="weather-conditions">Current Weather Conditions</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md text-sm">
                        <option>Hot & Dry</option>
                        <option>Moderate</option>
                        <option>Cool & Wet</option>
                        <option>Variable</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="special-requirements">Special Requirements</Label>
                      <Textarea
                        id="special-requirements"
                        placeholder="e.g., Water conservation priority, specific problem areas, tournament preparation..."
                        rows={3}
                      />
                    </div>

                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Activity className="w-4 h-4 mr-2" />
                      Generate AI Irrigation Plan
                    </Button>
                  </CardContent>
                </Card>

                {/* Preview/Results Section */}
                <Card className="bg-gradient-to-br from-gray-50 to-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-md flex items-center">
                      <Eye className="w-5 h-5 mr-2 text-gray-600" />
                      AI Generated Plan Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Droplets className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-gray-600 mb-4 text-sm">
                        Fill out the form and click "Generate" to see your AI-optimized irrigation plan
                      </p>
                      <div className="space-y-2 text-sm text-gray-500">
                        <p>• Optimized watering schedules</p>
                        <p>• Zone-specific recommendations</p>
                        <p>• Water efficiency calculations</p>
                        <p>• Weather-based adjustments</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )

        case "create":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Create Irrigation Programme</h3>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Save Programme
                </Button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Programme Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="programme-name">Programme Name</Label>
                          <Input id="programme-name" placeholder="e.g., Summer Irrigation Plan" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="start-date">Start Date</Label>
                          <Input id="start-date" type="date" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Describe the irrigation programme..." />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Zone Configuration</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {irrigationZones.map((zone, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <div className="grid grid-cols-4 gap-4">
                              <div className="space-y-2">
                                <Label>Zone</Label>
                                <Input value={zone.zone} readOnly />
                              </div>
                              <div className="space-y-2">
                                <Label>Start Time</Label>
                                <Input type="time" defaultValue="05:00" />
                              </div>
                              <div className="space-y-2">
                                <Label>Duration (min)</Label>
                                <Input type="number" defaultValue="15" />
                              </div>
                              <div className="space-y-2">
                                <Label>Frequency</Label>
                                <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                                  <option>Daily</option>
                                  <option>Every 2 days</option>
                                  <option>Weekly</option>
                                  <option>Custom</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Season Template</Label>
                        <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                          <option>Spring</option>
                          <option>Summer</option>
                          <option>Fall</option>
                          <option>Winter</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label>Water Budget</Label>
                        <Input placeholder="e.g., 10,000 gallons/day" />
                      </div>
                      <div className="space-y-2">
                        <Label>Priority Areas</Label>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Greens</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Tee Boxes</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" />
                            <span className="text-sm">Fairways</span>
                          </label>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Weather Integration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Auto-adjust for rain</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Temperature compensation</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" />
                        <span className="text-sm">Wind speed adjustment</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )

        case "edit":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Edit Irrigation Programmes</h3>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Programme
                </Button>
              </div>
              <div className="grid gap-4">
                {programmes
                  .filter((p) => p.type === "Irrigation")
                  .map((programme) => (
                    <Card key={programme.id} className="hover:shadow-md transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                              <Droplets className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{programme.name}</h4>
                              <p className="text-sm text-gray-600">Created: {programme.created}</p>
                              <p className="text-sm text-gray-600">{programme.zones} zones configured</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <Badge
                              className={
                                programme.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-800"
                              }
                            >
                              {programme.status}
                            </Badge>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          )

        case "history":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Irrigation Programme History</h3>
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      {
                        date: "2024-03-15",
                        action: "Programme Modified",
                        programme: "Spring Irrigation Plan",
                        user: "M. Badou",
                        details: "Updated Zone 3 duration from 10 to 15 minutes",
                      },
                      {
                        date: "2024-03-10",
                        action: "Programme Activated",
                        programme: "Spring Irrigation Plan",
                        user: "System",
                        details: "Automatic activation based on weather conditions",
                      },
                      {
                        date: "2024-03-05",
                        action: "Programme Created",
                        programme: "Spring Irrigation Plan",
                        user: "M. Badou",
                        details: "New irrigation programme for spring season",
                      },
                      {
                        date: "2024-02-28",
                        action: "Programme Completed",
                        programme: "Winter Maintenance",
                        user: "System",
                        details: "Winter irrigation programme completed successfully",
                      },
                    ].map((entry, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{entry.action}</h4>
                            <span className="text-sm text-gray-500">{entry.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">Programme: {entry.programme}</p>
                          <p className="text-sm text-gray-600 mb-1">By: {entry.user}</p>
                          <p className="text-sm text-gray-500">{entry.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )

        case "report":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Irrigation Programme Report</h3>
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
                    <div className="text-sm text-gray-600">Active Zones</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">8,400</div>
                    <div className="text-sm text-gray-600">Gallons/Day</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">89%</div>
                    <div className="text-sm text-gray-600">Efficiency</div>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Programme Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3">Zone</th>
                          <th className="text-left py-3">Area</th>
                          <th className="text-left py-3">Schedule</th>
                          <th className="text-left py-3">Duration</th>
                          <th className="text-left py-3">Water Usage</th>
                          <th className="text-left py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {irrigationZones.map((zone, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-3 font-medium">{zone.zone}</td>
                            <td className="py-3">{zone.area}</td>
                            <td className="py-3">{zone.schedule}</td>
                            <td className="py-3">{zone.duration}</td>
                            <td className="py-3">2,100 gal</td>
                            <td className="py-3">
                              <Badge
                                className={
                                  zone.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                                }
                              >
                                {zone.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
      }
    }

    if (activeSection === "fertilisation") {
      switch (activeSubSection) {
        case "proposed":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Generate AI Fertilisation Plan</h3>
                <Badge className="bg-green-100 text-green-800">AI Assistant</Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form Section */}
                <Card className="bg-gradient-to-br from-green-50 to-white border-green-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Activity className="w-5 h-5 mr-2 text-green-600" />
                      Tell AI What You Need
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="grass-type">Grass Type</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Bermuda</option>
                        <option>Bentgrass</option>
                        <option>Zoysia</option>
                        <option>Fescue</option>
                        <option>Mixed</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="soil-ph">Current Soil pH (if known)</Label>
                      <Input id="soil-ph" type="number" step="0.1" placeholder="e.g., 6.5" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="last-fertilization">Last Fertilization</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Less than 1 month ago</option>
                        <option>1-2 months ago</option>
                        <option>3-6 months ago</option>
                        <option>More than 6 months ago</option>
                        <option>Never/Unknown</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="growth-goals">Growth Goals</Label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Promote rapid growth</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked />
                          <span className="text-sm">Maintain healthy color</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Improve root development</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Disease resistance</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="problem-areas">Problem Areas</Label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Yellow/pale areas</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Thin/bare spots</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Slow growth areas</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">High traffic wear</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget-range">Budget Range</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Under $5,000</option>
                        <option>$5,000 - $10,000</option>
                        <option>$10,000 - $20,000</option>
                        <option>$20,000+</option>
                        <option>No specific budget</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="application-method">Preferred Application Method</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Granular spreader</option>
                        <option>Liquid spray</option>
                        <option>Injection system</option>
                        <option>No preference</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="special-notes">Additional Notes</Label>
                      <Textarea
                        id="special-notes"
                        placeholder="e.g., Organic preferred, specific nutrient deficiencies, upcoming events..."
                        rows={3}
                      />
                    </div>

                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      <Activity className="w-4 h-4 mr-2" />
                      Generate AI Fertilisation Plan
                    </Button>
                  </CardContent>
                </Card>

                {/* Preview/Results Section */}
                <Card className="bg-gradient-to-br from-gray-50 to-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Eye className="w-5 h-5 mr-2 text-gray-600" />
                      AI Generated Plan Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Leaf className="w-8 h-8 text-green-600" />
                      </div>
                      <p className="text-gray-600 mb-4">
                        Fill out the form and click "Generate" to see your AI-optimized fertilisation plan
                      </p>
                      <div className="space-y-2 text-sm text-gray-500">
                        <p>• Customized nutrient recommendations</p>
                        <p>• Application timing schedule</p>
                        <p>• Product suggestions & quantities</p>
                        <p>• Cost estimates & alternatives</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )

        case "create":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Create Fertilisation Programme</h3>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Save Programme
                </Button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Programme Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Programme Name</Label>
                          <Input placeholder="e.g., Spring Fertilisation Plan" />
                        </div>
                        <div className="space-y-2">
                          <Label>Application Period</Label>
                          <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                            <option>Spring (Mar-May)</option>
                            <option>Summer (Jun-Aug)</option>
                            <option>Fall (Sep-Nov)</option>
                            <option>Winter (Dec-Feb)</option>
                          </select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Application Schedule</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { area: "Greens", product: "16-4-8 Balanced", rate: "1 lb/1000 sq ft", frequency: "Monthly" },
                          {
                            area: "Fairways",
                            product: "Nitrogen Boost",
                            rate: "1.5 lbs/1000 sq ft",
                            frequency: "Bi-monthly",
                          },
                          {
                            area: "Tee Boxes",
                            product: "Slow Release",
                            rate: "0.8 lbs/1000 sq ft",
                            frequency: "Quarterly",
                          },
                        ].map((app, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <div className="grid grid-cols-4 gap-4">
                              <div className="space-y-2">
                                <Label>Area</Label>
                                <Input value={app.area} />
                              </div>
                              <div className="space-y-2">
                                <Label>Product</Label>
                                <Input value={app.product} />
                              </div>
                              <div className="space-y-2">
                                <Label>Application Rate</Label>
                                <Input value={app.rate} />
                              </div>
                              <div className="space-y-2">
                                <Label>Frequency</Label>
                                <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                                  <option>Weekly</option>
                                  <option>Bi-weekly</option>
                                  <option>Monthly</option>
                                  <option>Quarterly</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Nutrient Targets</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Nitrogen (N) %</Label>
                        <Input type="number" placeholder="16" />
                      </div>
                      <div className="space-y-2">
                        <Label>Phosphorus (P) %</Label>
                        <Input type="number" placeholder="4" />
                      </div>
                      <div className="space-y-2">
                        <Label>Potassium (K) %</Label>
                        <Input type="number" placeholder="8" />
                      </div>
                      <div className="space-y-2">
                        <Label>Target pH Range</Label>
                        <div className="grid grid-cols-2 gap-2">
                          <Input placeholder="6.0" />
                          <Input placeholder="7.0" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Application Method</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="method" defaultChecked />
                          <span className="text-sm">Granular Spreader</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="method" />
                          <span className="text-sm">Liquid Spray</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="method" />
                          <span className="text-sm">Injection System</span>
                        </label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )

        case "edit":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Edit Fertilisation Programmes</h3>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Programme
                </Button>
              </div>
              <div className="grid gap-4">
                {programmes
                  .filter((p) => p.type === "Fertilisation")
                  .map((programme) => (
                    <Card key={programme.id} className="hover:shadow-md transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                              <Leaf className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{programme.name}</h4>
                              <p className="text-sm text-gray-600">Created: {programme.created}</p>
                              <p className="text-sm text-gray-600">{programme.areas} areas configured</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <Badge
                              className={
                                programme.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-800"
                              }
                            >
                              {programme.status}
                            </Badge>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          )

        case "history":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Fertilisation Programme History</h3>
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      {
                        date: "2024-03-14",
                        action: "Application Completed",
                        programme: "Summer Fertilisation",
                        user: "Ground Crew",
                        details: "Applied nitrogen boost to fairways 1-9",
                      },
                      {
                        date: "2024-03-10",
                        action: "Programme Modified",
                        programme: "Summer Fertilisation",
                        user: "M. Badou",
                        details: "Adjusted application rate for greens from 0.8 to 1.0 lb/1000 sq ft",
                      },
                      {
                        date: "2024-03-01",
                        action: "Programme Created",
                        programme: "Summer Fertilisation",
                        user: "M. Badou",
                        details: "New fertilisation programme for summer season",
                      },
                      {
                        date: "2024-02-25",
                        action: "Soil Test Completed",
                        programme: "Spring Preparation",
                        user: "Lab Analysis",
                        details: "Soil analysis results integrated into programme recommendations",
                      },
                    ].map((entry, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{entry.action}</h4>
                            <span className="text-sm text-gray-500">{entry.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">Programme: {entry.programme}</p>
                          <p className="text-sm text-gray-600 mb-1">By: {entry.user}</p>
                          <p className="text-sm text-gray-500">{entry.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )

        case "report":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Fertilisation Programme Report</h3>
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">12</div>
                    <div className="text-sm text-gray-600">Applications</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">850</div>
                    <div className="text-sm text-gray-600">lbs Applied</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
                    <div className="text-sm text-gray-600">Coverage</div>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Application Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3">Area</th>
                          <th className="text-left py-3">Product</th>
                          <th className="text-left py-3">Rate</th>
                          <th className="text-left py-3">Last Applied</th>
                          <th className="text-left py-3">Next Due</th>
                          <th className="text-left py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            area: "Greens",
                            product: "16-4-8 Balanced",
                            rate: "1 lb/1000 sq ft",
                            last: "2024-03-10",
                            next: "2024-04-10",
                            status: "On Schedule",
                          },
                          {
                            area: "Fairways",
                            product: "Nitrogen Boost",
                            rate: "1.5 lbs/1000 sq ft",
                            last: "2024-03-05",
                            next: "2024-04-05",
                            status: "On Schedule",
                          },
                          {
                            area: "Tee Boxes",
                            product: "Slow Release",
                            rate: "0.8 lbs/1000 sq ft",
                            last: "2024-02-28",
                            next: "2024-05-28",
                            status: "Upcoming",
                          },
                        ].map((app, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-3 font-medium">{app.area}</td>
                            <td className="py-3">{app.product}</td>
                            <td className="py-3">{app.rate}</td>
                            <td className="py-3">{app.last}</td>
                            <td className="py-3">{app.next}</td>
                            <td className="py-3">
                              <Badge className="bg-green-100 text-green-800">{app.status}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
      }
    }

    if (activeSection === "application") {
      switch (activeSubSection) {
        case "proposed":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Generate AI Treatment Plan</h3>
                <Badge className="bg-red-100 text-red-800">AI Assistant</Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form Section */}
                <Card className="bg-gradient-to-br from-red-50 to-white border-red-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Activity className="w-5 h-5 mr-2 text-red-600" />
                      Tell AI What You Need
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="upload-images">Upload Problem Area Images</Label>
                      <div className="border-2 border-dashed border-red-300 rounded-lg p-6 text-center">
                        <Camera className="w-8 h-8 text-red-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600 mb-2">Upload photos for AI analysis</p>
                        <Button variant="outline" size="sm">
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Images
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="visible-symptoms">Visible Symptoms</Label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Brown/dead patches</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Yellow/discolored areas</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Visible insects/grubs</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Fungal growth/spots</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Wilting/stress signs</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="affected-areas">Affected Areas</Label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Greens</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Fairways</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Tee boxes</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span className="text-sm">Rough areas</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="severity">Problem Severity</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Mild (small spots)</option>
                        <option>Moderate (noticeable areas)</option>
                        <option>Severe (large affected areas)</option>
                        <option>Critical (widespread damage)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="recent-weather">Recent Weather Conditions</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Hot & humid</option>
                        <option>Cool & wet</option>
                        <option>Dry conditions</option>
                        <option>Variable/mixed</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="treatment-preference">Treatment Preference</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Most effective (any method)</option>
                        <option>Organic/natural preferred</option>
                        <option>Chemical treatment acceptable</option>
                        <option>Preventive approach</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="urgency">Treatment Urgency</Label>
                      <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                        <option>Immediate (within days)</option>
                        <option>Soon (within 1-2 weeks)</option>
                        <option>Planned (within month)</option>
                        <option>Preventive (future planning)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additional-info">Additional Information</Label>
                      <Textarea
                        id="additional-info"
                        placeholder="e.g., Previous treatments tried, specific concerns, course events coming up..."
                        rows={3}
                      />
                    </div>

                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      <Activity className="w-4 h-4 mr-2" />
                      Generate AI Treatment Plan
                    </Button>
                  </CardContent>
                </Card>

                {/* Preview/Results Section */}
                <Card className="bg-gradient-to-br from-gray-50 to-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Eye className="w-5 h-5 mr-2 text-gray-600" />
                      AI Generated Plan Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Bug className="w-8 h-8 text-red-600" />
                      </div>
                      <p className="text-gray-600 mb-4">
                        Fill out the form and click "Generate" to see your AI-optimized treatment plan
                      </p>
                      <div className="space-y-2 text-sm text-gray-500">
                        <p>• Problem identification & diagnosis</p>
                        <p>• Targeted treatment recommendations</p>
                        <p>• Application timing & methods</p>
                        <p>• Prevention strategies</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )

        case "create":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Create Application Programme</h3>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Save Programme
                </Button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Upload Detection Images</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">Upload images for AI pest/disease detection</p>
                        <Button variant="outline">
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Files
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Treatment Applications</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { area: "Green 4", issue: "Brown Patch", product: "Fungicide", rate: "2 oz/1000 sq ft" },
                          {
                            area: "Fairway 7",
                            issue: "Grub Damage",
                            product: "Insecticide",
                            rate: "1.5 oz/1000 sq ft",
                          },
                        ].map((app, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <div className="grid grid-cols-4 gap-4">
                              <div className="space-y-2">
                                <Label>Area</Label>
                                <Input value={app.area} />
                              </div>
                              <div className="space-y-2">
                                <Label>Issue</Label>
                                <Input value={app.issue} />
                              </div>
                              <div className="space-y-2">
                                <Label>Product Type</Label>
                                <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                                  <option>Fungicide</option>
                                  <option>Insecticide</option>
                                  <option>Herbicide</option>
                                  <option>Biocontrol</option>
                                </select>
                              </div>
                              <div className="space-y-2">
                                <Label>Application Rate</Label>
                                <Input value={app.rate} />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Application Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Weather Conditions</Label>
                        <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                          <option>Calm, No Wind</option>
                          <option>Light Breeze</option>
                          <option>Avoid Windy Days</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label>Application Time</Label>
                        <select className="w-full h-9 px-3 border border-gray-200 rounded-md">
                          <option>Early Morning</option>
                          <option>Evening</option>
                          <option>Overcast Days</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label>Safety Precautions</Label>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Course closure required</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">PPE mandatory</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" />
                            <span className="text-sm">Irrigation delay</span>
                          </label>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )

        case "edit":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Edit Application Programmes</h3>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Programme
                </Button>
              </div>
              <div className="grid gap-4">
                {programmes
                  .filter((p) => p.type === "Application")
                  .map((programme) => (
                    <Card key={programme.id} className="hover:shadow-md transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                              <Bug className="w-6 h-6 text-red-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{programme.name}</h4>
                              <p className="text-sm text-gray-600">Created: {programme.created}</p>
                              <p className="text-sm text-gray-600">{programme.treatments} treatments configured</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <Badge
                              className={
                                programme.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : programme.status === "Completed"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-gray-100 text-gray-800"
                              }
                            >
                              {programme.status}
                            </Badge>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          )

        case "history":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Application Programme History</h3>
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      {
                        date: "2024-03-15",
                        action: "Treatment Applied",
                        programme: "Pest Control Q1",
                        user: "Ground Crew",
                        details: "Fungicide application completed on Green 4 for brown patch",
                      },
                      {
                        date: "2024-03-12",
                        action: "Pest Detection",
                        programme: "Pest Control Q1",
                        user: "AI System",
                        details: "Grub damage detected on Fairway 7, treatment scheduled",
                      },
                      {
                        date: "2024-03-10",
                        action: "Programme Modified",
                        programme: "Pest Control Q1",
                        user: "M. Badou",
                        details: "Added preventive treatment for Tee Box 3",
                      },
                      {
                        date: "2024-02-25",
                        action: "Programme Created",
                        programme: "Pest Control Q1",
                        user: "M. Badou",
                        details: "New pest control programme for Q1 season",
                      },
                    ].map((entry, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{entry.action}</h4>
                            <span className="text-sm text-gray-500">{entry.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">Programme: {entry.programme}</p>
                          <p className="text-sm text-gray-600 mb-1">By: {entry.user}</p>
                          <p className="text-sm text-gray-500">{entry.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )

        case "report":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Application Programme Report</h3>
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">8</div>
                    <div className="text-sm text-gray-600">Treatments</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">3</div>
                    <div className="text-sm text-gray-600">Active Issues</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">96%</div>
                    <div className="text-sm text-gray-600">Success Rate</div>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Treatment Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3">Location</th>
                          <th className="text-left py-3">Issue</th>
                          <th className="text-left py-3">Treatment</th>
                          <th className="text-left py-3">Applied</th>
                          <th className="text-left py-3">Effectiveness</th>
                          <th className="text-left py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pestDetections.map((detection, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-3 font-medium">{detection.location}</td>
                            <td className="py-3">{detection.pest}</td>
                            <td className="py-3">{detection.treatment}</td>
                            <td className="py-3">{detection.date}</td>
                            <td className="py-3">{detection.confidence}%</td>
                            <td className="py-3">
                              <Badge
                                className={
                                  detection.severity === "High"
                                    ? "bg-red-100 text-red-800"
                                    : detection.severity === "Medium"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-green-100 text-green-800"
                                }
                              >
                                {detection.severity}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
      }
    }

    if (activeSection === "summary") {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Programme Summary & Analysis</h3>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Calendar View
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-6 text-center">
                <Droplets className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-600 mb-1">8,400</div>
                <div className="text-sm text-gray-600">Gallons/Day</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-6 text-center">
                <Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-600 mb-1">12</div>
                <div className="text-sm text-gray-600">Applications</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-red-50 to-red-100">
              <CardContent className="p-6 text-center">
                <Bug className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-red-600 mb-1">3</div>
                <div className="text-sm text-gray-600">Treatments</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-600 mb-1">92%</div>
                <div className="text-sm text-gray-600">Efficiency</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Programme Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Performance charts will display here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: "Tomorrow", action: "Zone 1 Irrigation", type: "irrigation", time: "5:00 AM" },
                    { date: "Mar 18", action: "Fairway Fertilisation", type: "fertilisation", time: "6:00 AM" },
                    { date: "Mar 20", action: "Pest Treatment Green 4", type: "application", time: "7:00 AM" },
                    { date: "Mar 22", action: "Zone 3 Irrigation", type: "irrigation", time: "5:00 AM" },
                  ].map((action, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          action.type === "irrigation"
                            ? "bg-blue-100"
                            : action.type === "fertilisation"
                              ? "bg-green-100"
                              : "bg-red-100"
                        }`}
                      >
                        {action.type === "irrigation" && <Droplets className="w-5 h-5 text-blue-600" />}
                        {action.type === "fertilisation" && <Leaf className="w-5 h-5 text-green-600" />}
                        {action.type === "application" && <Bug className="w-5 h-5 text-red-600" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{action.action}</p>
                        <p className="text-sm text-gray-600">
                          {action.date} at {action.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )
    }

    return (
      <div className="text-center py-12">
        <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">Select a programme section to get started</p>
      </div>
    )
  }

  return (
    <div className="flex">
      {/* Sidebar */}
      
        {/* User Profile in Sidebar */}
        
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Gradient Border at Top */}
        {/* Top Bar with Breadcrumbs */}
        

        {/* Programme Sections Navigation */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6">
            <div className="flex space-x-1 overflow-x-auto">
              {programmeSections.map((section) => {
                const Icon = section.icon
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(section.id)
                      setActiveSubSection(section.id === "summary" ? "summary" : "proposed")
                    }}
                    className={`flex items-center space-x-1.5 px-3 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-all duration-300 ${
                      activeSection === section.id
                        ? `border-${section.color}-600 text-${section.color}-600 bg-${section.color}-50`
                        : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{section.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        {/* Sub-sections Navigation - New Card-based Design */}
        {activeSection !== "summary" && (
          <div className="bg-white border-b border-gray-200">
            <div className="px-4 py-2">
              <div className="flex items-center space-x-4">
                {subSections.map((subSection) => {
                  const Icon = subSection.icon
                  const isActive = activeSubSection === subSection.id
                  return (
                    <button
                      key={subSection.id}
                      onClick={() => setActiveSubSection(subSection.id)}
                      className={`flex flex-col items-center space-y-2 px-4 py-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 min-w-[100px] ${
                        isActive
                          ? "border-green-500 bg-green-50 text-green-700 shadow-md"
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isActive ? "bg-green-100" : "bg-gray-100"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-medium text-center leading-tight">{subSection.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">{renderSubSectionContent()}</div>
        </div>

        {/* Footer */}
        
      </div>
    </div>
  )
}
