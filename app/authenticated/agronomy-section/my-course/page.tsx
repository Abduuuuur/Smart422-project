"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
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
  User,
  Edit,
  MapPin,
  Upload,
  Camera,
  DrillIcon as Drone,
  History,
  Map,
  Bug,
  Droplets,
  Thermometer,
  Calendar,
  Mountain,
  Truck,
  Play,
  RotateCcw,
  Download,
  Eye,
  Settings,
  Plus,
  Trash2,
  X,
  Save,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react"

export default function MyCoursePage() {
  const [activeNavItem, setActiveNavItem] = useState("My Course")
  const [activeSection, setActiveSection] = useState("facility")
  const [activeGeospatialTab, setActiveGeospatialTab] = useState("drone")
  
  // Dialog states
  const [editFacilityOpen, setEditFacilityOpen] = useState(false)
  const [newBoundaryOpen, setNewBoundaryOpen] = useState(false)
  const [addSensorOpen, setAddSensorOpen] = useState(false)
  const [addEquipmentOpen, setAddEquipmentOpen] = useState(false)
  const [uploadTopoOpen, setUploadTopoOpen] = useState(false)
  const [configureIrrigationOpen, setConfigureIrrigationOpen] = useState(false)

  // Form states
  const [facilityForm, setFacilityForm] = useState({
    courseName: "Rabat Golf Club",
    totalSize: "6,847 yards / 6,260 meters",
    par: "72",
    location: "Rabat, Maroc",
    holes: "18 Championship Holes",
    established: "1952",
    greensGrass: "Bentgrass",
    fairwaysGrass: "Bermuda",
    roughGrass: "Zoysia",
    courseRating: "74.2 / 142 Slope"
  })

  const [boundaryForm, setBoundaryForm] = useState({
    name: "",
    type: "",
    description: "",
    color: "#3B82F6"
  })

  const [sensorForm, setSensorForm] = useState({
    type: "",
    location: "",
    description: "",
    threshold: "",
    frequency: ""
  })

  const [equipmentForm, setEquipmentForm] = useState({
    name: "",
    type: "",
    serialNumber: "",
    location: "",
    assignedTo: ""
  })

  const [irrigationForm, setIrrigationForm] = useState({
    zone: "",
    area: "",
    schedule: "",
    duration: "",
    waterPressure: "",
    nozzleType: ""
  })

  const navigationItems = [
    { name: "Dashboard", icon: Home },
    { name: "My Course", icon: MapPin },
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

  const courseSections = [
    { id: "facility", name: "Facility Info", icon: Building },
    { id: "geospatial", name: "Geospatial Data", icon: Map },
    { id: "boundaries", name: "Draw & Edit Boundaries", icon: Edit },
    { id: "diseases", name: "Analyze Diseases & Pests", icon: Bug },
    { id: "sensors", name: "Sensors Location", icon: Thermometer },
    { id: "irrigation", name: "Irrigation Plans", icon: Droplets },
    { id: "topographic", name: "Topographic Plans", icon: Mountain },
    { id: "machines", name: "Machine & Carts Tracker", icon: Truck },
  ]

  const sensors = [
    { id: 1, type: "Moisture", location: "Green 1", status: "Active", value: "65%", battery: 85 },
    { id: 2, type: "Temperature", location: "Fairway 3", status: "Active", value: "72°F", battery: 92 },
    { id: 3, type: "pH Level", location: "Green 7", status: "Warning", value: "6.2", battery: 45 },
    { id: 4, type: "Moisture", location: "Tee Box 12", status: "Active", value: "58%", battery: 78 },
    { id: 5, type: "Light", location: "Practice Range", status: "Offline", value: "N/A", battery: 12 },
  ]

  const machines = [
    { id: 1, name: "Mower #1", type: "Greens Mower", status: "Active", location: "Green 4", battery: 78 },
    { id: 2, name: "Cart #15", type: "Golf Cart", status: "In Use", location: "Hole 8", battery: 65 },
    { id: 3, name: "Sprayer #2", type: "Fertilizer", status: "Maintenance", location: "Equipment Shed", battery: 0 },
    { id: 4, name: "Cart #23", type: "Golf Cart", status: "Available", location: "Pro Shop", battery: 95 },
  ]

  const irrigationZones = [
    { zone: "Zone 1", area: "Greens 1-6", schedule: "Daily 5:00 AM", duration: "15 min", status: "Active" },
    { zone: "Zone 2", area: "Fairways 1-9", schedule: "Mon/Wed/Fri 4:00 AM", duration: "45 min", status: "Active" },
    { zone: "Zone 3", area: "Tee Boxes", schedule: "Daily 6:00 AM", duration: "10 min", status: "Scheduled" },
    {
      zone: "Zone 4",
      area: "Practice Range",
      schedule: "Tue/Thu/Sat 5:30 AM",
      duration: "30 min",
      status: "Maintenance",
    },
  ]

  const renderSectionContent = () => {
    switch (activeSection) {
      case "facility":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Facility Information</h2>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-brown-50 to-white">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="text-xs font-medium text-gray-700">Course Name</label>
                      <p className="text-2xl font-semibold text-gray-900">Rabat Golf Club</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700">Total Size</label>
                      <p className="text-gray-600">6,847 yards / 6,260 meters</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700">Par</label>
                      <p className="text-gray-600">72</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="text-xs font-medium text-gray-700">Location</label>
                      <p className="text-gray-600">Rabat, Maroc</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700">Number of Holes</label>
                      <p className="text-gray-600">18 Championship Holes</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700">Established</label>
                      <p className="text-gray-600">1952</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="text-xs font-medium text-gray-700">Grass Type</label>
                      <div className="space-y-2">
                        <p className="text-gray-600">Greens: Bentgrass</p>
                        <p className="text-gray-600">Fairways: Bermuda</p>
                        <p className="text-gray-600">Rough: Zoysia</p>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700">Course Rating</label>
                      <p className="text-gray-600">74.2 / 142 Slope</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <Dialog open={editFacilityOpen} onOpenChange={setEditFacilityOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-brown-600 hover:bg-brown-700 text-white">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Facility Info
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <Edit className="h-5 w-5 text-brown-600" />
                          Edit Facility Information
                        </DialogTitle>
                        <DialogDescription>
                          Update your golf course facility details and specifications.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="courseName">Course Name</Label>
                            <Input
                              id="courseName"
                              value={facilityForm.courseName}
                              onChange={(e) => setFacilityForm({...facilityForm, courseName: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="totalSize">Total Size</Label>
                            <Input
                              id="totalSize"
                              value={facilityForm.totalSize}
                              onChange={(e) => setFacilityForm({...facilityForm, totalSize: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="par">Par</Label>
                            <Input
                              id="par"
                              value={facilityForm.par}
                              onChange={(e) => setFacilityForm({...facilityForm, par: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input
                              id="location"
                              value={facilityForm.location}
                              onChange={(e) => setFacilityForm({...facilityForm, location: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="holes">Number of Holes</Label>
                            <Input
                              id="holes"
                              value={facilityForm.holes}
                              onChange={(e) => setFacilityForm({...facilityForm, holes: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="established">Established</Label>
                            <Input
                              id="established"
                              value={facilityForm.established}
                              onChange={(e) => setFacilityForm({...facilityForm, established: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Grass Types</Label>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="greensGrass" className="text-sm">Greens</Label>
                              <Input
                                id="greensGrass"
                                value={facilityForm.greensGrass}
                                onChange={(e) => setFacilityForm({...facilityForm, greensGrass: e.target.value})}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="fairwaysGrass" className="text-sm">Fairways</Label>
                              <Input
                                id="fairwaysGrass"
                                value={facilityForm.fairwaysGrass}
                                onChange={(e) => setFacilityForm({...facilityForm, fairwaysGrass: e.target.value})}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="roughGrass" className="text-sm">Rough</Label>
                              <Input
                                id="roughGrass"
                                value={facilityForm.roughGrass}
                                onChange={(e) => setFacilityForm({...facilityForm, roughGrass: e.target.value})}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="courseRating">Course Rating</Label>
                          <Input
                            id="courseRating"
                            value={facilityForm.courseRating}
                            onChange={(e) => setFacilityForm({...facilityForm, courseRating: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => setEditFacilityOpen(false)}>
                          Cancel
                        </Button>
                        <Button className="bg-brown-600 hover:bg-brown-700">
                          <Save className="w-4 h-4 mr-2" />
                          Save Changes
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "geospatial":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Geospatial Data</h2>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-8">
                <Tabs value={activeGeospatialTab} onValueChange={setActiveGeospatialTab}>
                  <TabsList className="grid w-full grid-cols-3 mb-8">
                    <TabsTrigger value="drone" className="flex items-center space-x-2">
                      <Drone className="w-4 h-4" />
                      <span>Drone Data</span>
                    </TabsTrigger>
                    <TabsTrigger value="gps" className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>GPS Data</span>
                    </TabsTrigger>
                    <TabsTrigger value="history" className="flex items-center space-x-2">
                      <History className="w-4 h-4" />
                      <span>History</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="drone">
                    <div className="space-y-8">
                      <div className="bg-gray-100 rounded-xl h-80 flex items-center justify-center border-2 border-dashed border-gray-300">
                        <div className="text-center ">
                          <Map className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                          <p className="text-base text-gray-600 mb-4 text-sm">Interactive course map will display here</p>
                          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 ">
                            <Upload className="w-5 h-5 mr-2" />
                            Upload Drone Data
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-6 text-sm">
                        <Card className="p-6 bg-white border shadow-sm">
                          <h4 className="font-semibold text-gray-900 mb-3 text-sm">Last Scan</h4>
                          <p className="text-gray-600">March 15, 2024</p>
                          <p className="text-gray-600">Coverage: 98%</p>
                        </Card>
                        <Card className="p-6 bg-white border shadow-sm">
                          <h4 className="font-semibold text-gray-900 mb-3">Resolution</h4>
                          <p className="text-gray-600">2.5 cm/pixel</p>
                          <p className="text-gray-600">RGB + NIR</p>
                        </Card>
                        <Card className="p-6 bg-white border shadow-sm">
                          <h4 className="font-semibold text-gray-900 mb-3">File Size</h4>
                          <p className="text-gray-600">2.4 GB</p>
                          <p className="text-gray-600">GeoTIFF Format</p>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="gps">
                    <div className="space-y-8">
                      <div className="bg-gray-100 rounded-xl h-80 flex items-center justify-center border-2 border-dashed border-gray-300">
                        <div className="text-center">
                          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                          <p className="text-base text-gray-600 mb-4">GPS coordinate mapping display</p>
                          <Button variant="outline" className="px-6 py-3">
                            <Download className="w-5 h-5 mr-2" />
                            Export GPS Data
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-8">
                        <Card className="p-6 bg-white border shadow-sm">
                          <h4 className="font-semibold text-sm text-gray-900 mb-4">Boundary Points</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                              <span>Total Points:</span>
                              <span className="font-medium">247</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Accuracy:</span>
                              <span className="font-medium">±0.5m</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Last Updated:</span>
                              <span className="font-medium">Mar 10, 2024</span>
                            </div>
                          </div>
                        </Card>
                        <Card className="p-6 bg-white border shadow-sm">
                          <h4 className="font-semibold text-gray-900 mb-4 text-sm">Coordinate System</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                              <span>Datum:</span>
                              <span className="font-medium">WGS84</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Zone:</span>
                              <span className="font-medium">UTM 17N</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Format:</span>
                              <span className="font-medium">Decimal Degrees</span>
                            </div>
                          </div>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="history">
                    <div className="space-y-4">
                      {[
                        { date: "March 15, 2024", type: "Drone Survey", status: "Completed", size: "2.4 GB" },
                        { date: "March 1, 2024", type: "GPS Mapping", status: "Completed", size: "45 MB" },
                        { date: "February 20, 2024", type: "Drone Survey", status: "Completed", size: "2.1 GB" },
                        { date: "February 5, 2024", type: "Boundary Update", status: "Completed", size: "12 MB" },
                      ].map((item, index) => (
                        <Card
                          key={index}
                          className="p-6 bg-white border shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                {item.type.includes("Drone") ? (
                                  <Drone className="w-6 h-6 text-blue-600" />
                                ) : (
                                  <MapPin className="w-6 h-6 text-blue-600" />
                                )}
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 text-sm">{item.type}</p>
                                <p className="text-gray-600 text-sm">{item.date}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4">
                              <Badge className="bg-green-100 text-green-800 text-sm">{item.status}</Badge>
                              <span className="text-gray-600 text-sm">{item.size}</span>
                              <Button variant="outline">
                                <Eye className="w-4 h-4 mr-2" />
                                View
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )

      case "boundaries":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Draw, Upload & Edit Boundaries</h2>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-white">
              <CardContent className="p-8">
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h4 className="text-md font-semibold text-gray-900">Boundary Editor</h4>
                    <div className="flex space-x-3">
                      <Button variant="outline">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload KML
                      </Button>
                      <Dialog open={newBoundaryOpen} onOpenChange={setNewBoundaryOpen}>
                        <DialogTrigger asChild>
                          <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                            <Plus className="w-4 h-4 mr-2" />
                            New Boundary
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Edit className="h-5 w-5 text-purple-600" />
                              Create New Boundary
                            </DialogTitle>
                            <DialogDescription>
                              Define a new boundary area for your golf course mapping.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                              <Label htmlFor="boundaryName">Boundary Name</Label>
                              <Input
                                id="boundaryName"
                                placeholder="e.g., Green 1, Fairway 3, Practice Area"
                                value={boundaryForm.name}
                                onChange={(e) => setBoundaryForm({...boundaryForm, name: e.target.value})}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="boundaryType">Boundary Type</Label>
                              <Select value={boundaryForm.type} onValueChange={(value) => setBoundaryForm({...boundaryForm, type: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select boundary type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="green">Green</SelectItem>
                                  <SelectItem value="fairway">Fairway</SelectItem>
                                  <SelectItem value="tee">Tee Box</SelectItem>
                                  <SelectItem value="rough">Rough</SelectItem>
                                  <SelectItem value="bunker">Bunker</SelectItem>
                                  <SelectItem value="water">Water Hazard</SelectItem>
                                  <SelectItem value="practice">Practice Area</SelectItem>
                                  <SelectItem value="maintenance">Maintenance Area</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="boundaryDescription">Description</Label>
                              <Textarea
                                id="boundaryDescription"
                                placeholder="Describe the boundary area and any special considerations..."
                                value={boundaryForm.description}
                                onChange={(e) => setBoundaryForm({...boundaryForm, description: e.target.value})}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="boundaryColor">Boundary Color</Label>
                              <div className="flex items-center gap-3">
                                <input
                                  type="color"
                                  value={boundaryForm.color}
                                  onChange={(e) => setBoundaryForm({...boundaryForm, color: e.target.value})}
                                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                                />
                                <span className="text-sm text-gray-600">Choose a color for the boundary display</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-end gap-3">
                            <Button variant="outline" onClick={() => setNewBoundaryOpen(false)}>
                              Cancel
                            </Button>
                            <Button className="bg-purple-600 hover:bg-purple-700">
                              <Save className="w-4 h-4 mr-2" />
                              Create Boundary
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-xl h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center text-sm">
                      <Edit className="w-20 h-20 text-gray-400 mx-auto mb-6" />
                      <p className="text-base text-gray-600 mb-4">Interactive map with drawing tools</p>
                      <p className="text-sm text-gray-500">
                        Click and drag to draw boundaries, upload files, or edit existing areas
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
                      <div className="w-5 h-5 border-2 border-gray-400 "></div>
                      <span>Rectangle</span>
                    </Button>
                    <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
                      <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
                      <span>Circle</span>
                    </Button>
                    <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
                      <Edit className="w-5 h-5" />
                      <span>Polygon</span>
                    </Button>
                    <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
                      <Trash2 className="w-5 h-5" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "diseases":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between text-sm">
              <h2 className="text-lg font-bold text-gray-900">Analyze Diseases & Pests</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 ">
              <Card className="shadow-lg border-0 bg-gradient-to-br from-red-50 to-white">
                <CardContent className="p-8">
                  <h4 className="text-md font-semibold text-gray-900 mb-6">Upload Images for Analysis</h4>
                  <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-gray-300 mb-6">
                    <div className="text-center">
                      <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-base text-gray-600 mb-4 text-sm">Drop images here or click to upload</p>
                      <Button className="bg-red-600 hover:bg-red-700 text-white">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Images
                      </Button>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Supported formats: JPG, PNG, TIFF</p>
                    <p>Max file size: 10MB per image</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg border-0 bg-white">
                <CardContent className="p-8">
                  <h4 className="text-md font-semibold text-gray-900 mb-6">Recent Analysis Results</h4>
                  <div className="space-y-4">
                    {[
                      { area: "Green 4", issue: "Brown Patch", severity: "High", date: "Mar 15" },
                      { area: "Fairway 7", issue: "Grub Damage", severity: "Medium", date: "Mar 12" },
                      { area: "Tee Box 3", issue: "Dollar Spot", severity: "Low", date: "Mar 10" },
                    ].map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{result.area}</p>
                          <p className="text-gray-600 text-sm">{result.issue}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              result.severity === "High"
                                ? "bg-red-100 text-red-800"
                                : result.severity === "Medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                            }
                          >
                            {result.severity}
                          </Badge>
                          <p className="text-xs text-gray-500 mt-1">{result.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      case "sensors":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Sensors Location</h2>
              <div className="flex items-center space-x-4">
                <Badge className="bg-teal-100 text-teal-800 ">{sensors.length} Active</Badge>
                <Dialog open={addSensorOpen} onOpenChange={setAddSensorOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Sensor
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Thermometer className="h-5 w-5 text-teal-600" />
                        Add New Sensor
                      </DialogTitle>
                      <DialogDescription>
                        Configure a new sensor for monitoring course conditions.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="sensorType">Sensor Type</Label>
                        <Select value={sensorForm.type} onValueChange={(value) => setSensorForm({...sensorForm, type: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select sensor type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="moisture">Moisture Sensor</SelectItem>
                            <SelectItem value="temperature">Temperature Sensor</SelectItem>
                            <SelectItem value="ph">pH Level Sensor</SelectItem>
                            <SelectItem value="light">Light Sensor</SelectItem>
                            <SelectItem value="wind">Wind Speed Sensor</SelectItem>
                            <SelectItem value="rainfall">Rainfall Sensor</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sensorLocation">Location</Label>
                        <Input
                          id="sensorLocation"
                          placeholder="e.g., Green 1, Fairway 3, Tee Box 12"
                          value={sensorForm.location}
                          onChange={(e) => setSensorForm({...sensorForm, location: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sensorDescription">Description</Label>
                        <Textarea
                          id="sensorDescription"
                          placeholder="Describe the sensor placement and monitoring purpose..."
                          value={sensorForm.description}
                          onChange={(e) => setSensorForm({...sensorForm, description: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="sensorThreshold">Alert Threshold</Label>
                          <Input
                            id="sensorThreshold"
                            placeholder="e.g., 30% moisture"
                            value={sensorForm.threshold}
                            onChange={(e) => setSensorForm({...sensorForm, threshold: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sensorFrequency">Reading Frequency</Label>
                          <Select value={sensorForm.frequency} onValueChange={(value) => setSensorForm({...sensorForm, frequency: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select frequency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="5min">Every 5 minutes</SelectItem>
                              <SelectItem value="15min">Every 15 minutes</SelectItem>
                              <SelectItem value="30min">Every 30 minutes</SelectItem>
                              <SelectItem value="1hour">Every hour</SelectItem>
                              <SelectItem value="6hours">Every 6 hours</SelectItem>
                              <SelectItem value="daily">Daily</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button variant="outline" onClick={() => setAddSensorOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="bg-teal-600 hover:bg-teal-700">
                        <Save className="w-4 h-4 mr-2" />
                        Add Sensor
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              {sensors.map((sensor) => (
                <Card
                  key={sensor.id}
                  className="shadow-lg border-0 bg-gradient-to-br from-teal-50 to-white hover:shadow-xl transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {sensor.type === "Moisture" && <Droplets className="w-6 h-6 text-blue-600" />}
                        {sensor.type === "Temperature" && <Thermometer className="w-6 h-6 text-red-600" />}
                        {sensor.type === "pH Level" && <div className="w-6 h-6 bg-purple-600 rounded-full"></div>}
                        {sensor.type === "Light" && <div className="w-6 h-6 bg-yellow-600 rounded-full"></div>}
                        <span className="font-semibold text-gray-900">{sensor.type}</span>
                      </div>
                      <Badge
                        className={
                          sensor.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : sensor.status === "Warning"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {sensor.status}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">{sensor.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium">{sensor.value}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Battery:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={sensor.battery} className="w-20 h-2" />
                          <span className="font-medium text-sm">{sensor.battery}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case "irrigation":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Irrigation Plans</h2>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule
                </Button>
                <Dialog open={configureIrrigationOpen} onOpenChange={setConfigureIrrigationOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                      <Settings className="w-4 h-4 mr-2" />
                      Configure
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Settings className="h-5 w-5 text-cyan-600" />
                        Configure Irrigation System
                      </DialogTitle>
                      <DialogDescription>
                        Set up irrigation zones, schedules, and water management parameters.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="irrigationZone">Zone Name</Label>
                          <Input
                            id="irrigationZone"
                            placeholder="e.g., Zone 1, Greens Area"
                            value={irrigationForm.zone}
                            onChange={(e) => setIrrigationForm({...irrigationForm, zone: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="irrigationArea">Coverage Area</Label>
                          <Input
                            id="irrigationArea"
                            placeholder="e.g., Greens 1-6, Fairways 1-9"
                            value={irrigationForm.area}
                            onChange={(e) => setIrrigationForm({...irrigationForm, area: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="irrigationSchedule">Schedule</Label>
                          <Select value={irrigationForm.schedule} onValueChange={(value) => setIrrigationForm({...irrigationForm, schedule: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select schedule" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="daily-5am">Daily 5:00 AM</SelectItem>
                              <SelectItem value="daily-6am">Daily 6:00 AM</SelectItem>
                              <SelectItem value="mon-wed-fri">Mon/Wed/Fri 4:00 AM</SelectItem>
                              <SelectItem value="tue-thu-sat">Tue/Thu/Sat 5:30 AM</SelectItem>
                              <SelectItem value="custom">Custom Schedule</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="irrigationDuration">Duration</Label>
                          <Input
                            id="irrigationDuration"
                            placeholder="e.g., 15 min, 45 min"
                            value={irrigationForm.duration}
                            onChange={(e) => setIrrigationForm({...irrigationForm, duration: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="irrigationPressure">Water Pressure</Label>
                          <Input
                            id="irrigationPressure"
                            placeholder="e.g., 40 PSI"
                            value={irrigationForm.waterPressure}
                            onChange={(e) => setIrrigationForm({...irrigationForm, waterPressure: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="irrigationNozzle">Nozzle Type</Label>
                          <Select value={irrigationForm.nozzleType} onValueChange={(value) => setIrrigationForm({...irrigationForm, nozzleType: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select nozzle type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="spray">Spray Nozzle</SelectItem>
                              <SelectItem value="rotor">Rotor Nozzle</SelectItem>
                              <SelectItem value="drip">Drip Irrigation</SelectItem>
                              <SelectItem value="bubbler">Bubbler</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Zone Status</Label>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <input type="radio" id="status-active" name="status" value="active" defaultChecked />
                            <Label htmlFor="status-active">Active</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="radio" id="status-scheduled" name="status" value="scheduled" />
                            <Label htmlFor="status-scheduled">Scheduled</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="radio" id="status-maintenance" name="status" value="maintenance" />
                            <Label htmlFor="status-maintenance">Maintenance</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button variant="outline" onClick={() => setConfigureIrrigationOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="bg-cyan-600 hover:bg-cyan-700">
                        <Save className="w-4 h-4 mr-2" />
                        Save Configuration
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-cyan-50 to-white">
              <CardContent className="p-8">
                <div className="overflow-x-auto text-sm">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-4 font-semibold text-gray-700">Zone</th>
                        <th className="text-left py-4 font-semibold text-gray-700">Area</th>
                        <th className="text-left py-4 font-semibold text-gray-700">Schedule</th>
                        <th className="text-left py-4 font-semibold text-gray-700">Duration</th>
                        <th className="text-left py-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left py-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {irrigationZones.map((zone, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <td className="py-4 font-medium text-gray-900">{zone.zone}</td>
                          <td className="py-4 text-gray-600">{zone.area}</td>
                          <td className="py-4 text-gray-600">{zone.schedule}</td>
                          <td className="py-4 text-gray-600">{zone.duration}</td>
                          <td className="py-4">
                            <Badge
                              className={
                                zone.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : zone.status === "Scheduled"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {zone.status}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Play className="w-4 h-4" />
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
          </div>
        )

      case "topographic":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Topographic Plans</h2>
              <div className="flex items-center space-x-4">
                <Dialog open={uploadTopoOpen} onOpenChange={setUploadTopoOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Topo Map
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Mountain className="h-5 w-5 text-orange-600" />
                        Upload Topographic Map
                      </DialogTitle>
                      <DialogDescription>
                        Upload topographic data for elevation analysis and course planning.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="topoFile">Map File</Label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600 mb-2">Drop your topographic file here or click to browse</p>
                          <Button variant="outline" size="sm">
                            Choose File
                          </Button>
                          <p className="text-xs text-gray-500 mt-2">Supported: GeoTIFF, DEM, SHP, KML</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="topoName">Map Name</Label>
                        <Input
                          id="topoName"
                          placeholder="e.g., Course Topography 2024"
                          value={uploadTopoOpen ? "" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="topoDescription">Description</Label>
                        <Textarea
                          id="topoDescription"
                          placeholder="Describe the topographic data and its source..."
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="topoResolution">Resolution</Label>
                          <Input
                            id="topoResolution"
                            placeholder="e.g., 1m, 5m"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="topoDate">Survey Date</Label>
                          <Input
                            id="topoDate"
                            type="date"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button variant="outline" onClick={() => setUploadTopoOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="bg-orange-600 hover:bg-orange-700">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Map
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-white">
              <CardContent className="p-8">
                <div className="space-y-8">
                  <div className="bg-gray-100 rounded-xl h-80 flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center ">
                      <Mountain className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                      <p className="text-base text-gray-600 mb-4">Topographic map visualization</p>
                      <p className="text-sm text-gray-500">Contour lines, elevation data, and slope analysis</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-6 text-sm">
                    <Card className="p-6 bg-white border shadow-sm text-center">
                      <p className="text-3xl font-bold text-orange-600 mb-2">342ft</p>
                      <p className="text-gray-600">Highest Point</p>
                    </Card>
                    <Card className="p-6 bg-white border shadow-sm text-center">
                      <p className="text-3xl font-bold text-orange-600 mb-2">298ft</p>
                      <p className="text-gray-600">Lowest Point</p>
                    </Card>
                    <Card className="p-6 bg-white border shadow-sm text-center">
                      <p className="text-3xl font-bold text-orange-600 mb-2">44ft</p>
                      <p className="text-gray-600">Total Relief</p>
                    </Card>
                    <Card className="p-6 bg-white border shadow-sm text-center">
                      <p className="text-3xl font-bold text-orange-600 mb-2">3.2%</p>
                      <p className="text-gray-600">Avg Slope</p>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "machines":
        return (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Machine & Carts Tracker</h2>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
                <Dialog open={addEquipmentOpen} onOpenChange={setAddEquipmentOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Equipment
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Truck className="h-5 w-5 text-indigo-600" />
                        Add New Equipment
                      </DialogTitle>
                      <DialogDescription>
                        Register new equipment or golf carts for tracking and management.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="equipmentName">Equipment Name</Label>
                        <Input
                          id="equipmentName"
                          placeholder="e.g., Mower #1, Cart #15, Sprayer #2"
                          value={equipmentForm.name}
                          onChange={(e) => setEquipmentForm({...equipmentForm, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="equipmentType">Equipment Type</Label>
                        <Select value={equipmentForm.type} onValueChange={(value) => setEquipmentForm({...equipmentForm, type: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select equipment type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="greens-mower">Greens Mower</SelectItem>
                            <SelectItem value="fairway-mower">Fairway Mower</SelectItem>
                            <SelectItem value="rough-mower">Rough Mower</SelectItem>
                            <SelectItem value="golf-cart">Golf Cart</SelectItem>
                            <SelectItem value="sprayer">Fertilizer Sprayer</SelectItem>
                            <SelectItem value="aerator">Aerator</SelectItem>
                            <SelectItem value="roller">Roller</SelectItem>
                            <SelectItem value="utility-vehicle">Utility Vehicle</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="equipmentSerial">Serial Number</Label>
                        <Input
                          id="equipmentSerial"
                          placeholder="Equipment serial number"
                          value={equipmentForm.serialNumber}
                          onChange={(e) => setEquipmentForm({...equipmentForm, serialNumber: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="equipmentLocation">Current Location</Label>
                        <Input
                          id="equipmentLocation"
                          placeholder="e.g., Equipment Shed, Green 4, Pro Shop"
                          value={equipmentForm.location}
                          onChange={(e) => setEquipmentForm({...equipmentForm, location: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="equipmentAssigned">Assigned To</Label>
                        <Input
                          id="equipmentAssigned"
                          placeholder="Staff member responsible"
                          value={equipmentForm.assignedTo}
                          onChange={(e) => setEquipmentForm({...equipmentForm, assignedTo: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button variant="outline" onClick={() => setAddEquipmentOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="bg-indigo-600 hover:bg-indigo-700">
                        <Save className="w-4 h-4 mr-2" />
                        Add Equipment
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-indigo-50 to-white mb-8">
              <CardContent className="p-8">
                <div className="bg-gray-100 rounded-xl h-80 flex items-center justify-center border-2 border-dashed border-gray-300 mb-8">
                  <div className="text-center">
                    <Truck className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                    <p className="text-base text-gray-600 mb-4">Live tracking map display</p>
                    <p className="text-sm text-gray-500">Real-time location of all equipment and golf carts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {machines.map((machine) => (
                <Card
                  key={machine.id}
                  className="shadow-lg border-0 bg-white hover:shadow-xl transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Truck className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{machine.name}</p>
                          <p className="text-gray-600 text-sm">{machine.type}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          machine.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : machine.status === "In Use"
                              ? "bg-blue-100 text-blue-800"
                              : machine.status === "Available"
                                ? "bg-gray-100 text-gray-800"
                                : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {machine.status}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">{machine.location}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Battery:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={machine.battery} className="w-24 h-2" />
                          <span className="font-medium">{machine.battery}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex ">
      {/* Sidebar */}
      
        {/* User Profile in Sidebar */}
        

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Gradient Border at Top */}

        {/* Top Bar with Breadcrumbs */}
        

        {/* Course Sections Navigation */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-2">
            <div className="flex flex-wrap gap-2">
              {courseSections.map((section) => {
                const Icon = section.icon
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center space-x-1.5 px-3 py-2.5 text-[11px] font-bold whitespace-nowrap border-b-2 transition-all duration-300 ${
                      activeSection === section.id
                        ? "border-green-600 text-green-600 bg-green-50"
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

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-5">{renderSectionContent()}</div>
        </div>

        {/* Footer */}
        
      </div>
    </div>
  )
}
