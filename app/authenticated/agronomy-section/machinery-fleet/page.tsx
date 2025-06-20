"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Truck,
  Wrench,
  MapPin,
  Settings,
  AlertTriangle,
  Clock,
  Plus,
  Download,
  Search,
  CalendarIcon,
  User,
  Package,
  Fuel,
  Battery,
  Activity,
  Map,
  BarChart3,
  TrendingUp,
  Eye,
  Edit,
} from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

// Mock data
const machines = [
  {
    id: 1,
    name: "Tractor John Deere X950R",
    type: "Tractor",
    status: "Active",
    lastUsed: "2024-01-15",
    nextTask: "Tonte Zone 3",
    operator: "Imad el bhiri",
    fuel: 85,
    battery: null,
  },
  {
    id: 2,
    name: "Mower Toro Groundsmaster",
    type: "Mower",
    status: "Under Maintenance",
    lastUsed: "2024-01-14",
    nextTask: "Maintenance scheduled",
    operator: null,
    fuel: 45,
    battery: null,
  },
  {
    id: 3,
    name: "Electric card E-Z-GO",
    type: "Card",
    status: "Active",
    lastUsed: "2024-01-15",
    nextTask: "Equipment transport",
    operator: "Mariam ismaili",
    fuel: null,
    battery: 92,
  },
  {
    id: 4,
    name: "Amazon Sprayer",
    type: "Sprayer",
    status: "Idle",
    lastUsed: "2024-01-12",
    nextTask: "Fungicide treatment",
    operator: null,
    fuel: 70,
    battery: null,
  },
  
]

const maintenanceRecords = [
  {
    id: 1,
    machineId: 1,
    type: "Revision",
    date: "2024-01-10",
    nextDue: "2024-04-10",
    status: "Completed",
    cost: "4500 DH",
    notes: "Oil and filter change",
  },
  {
    id: 2,
    machineId: 2,
    type: "Repair",
    date: "2024-01-14",
    nextDue: "2024-01-20",
    status: "In Progress",
    cost: "2800 DH",
    notes: "Replacing the cutting blade",
  },
  {
    id: 3,
    machineId: 3,
    type: "Inspection",
    date: "2024-01-08",
    nextDue: "2024-02-08",
    status: "Scheduled",
    cost: "1200 DH",
    notes: "Battery and brake check",
  },
  {
    id: 4,
    machineId: 4,
    type: "Repair",
    date: "2024-01-05",
    nextDue: "2024-03-05",
    status: "Overdue",
    cost: "3800 DH",
    notes: "Spray system maintenance",
  },
]

const spareParts = [
  {
    id: 1,
    name: 'Lame de coupe 42"',
    machine: "Mower Toro",
    status: "Available",
    quantity: 3,
    lastUsed: "2024-01-10",
    cost: "850 DH",
  },
  {
    id: 2,
    name: "Oil filter",
    machine: "Tractor John Deere",
    status: "Missing",
    quantity: 0,
    lastUsed: "2024-01-08",
    cost: "250 DH",
  },
  {
    id: 3,
    name: "Battery 12V",
    machine: "Electric card",
    status: "En Commande",
    quantity: 2,
    lastUsed: "2024-01-12",
    cost: "1800 DH",
  },
  {
    id: 4,
    name: "Spray nozzle",
    machine: "Sprayer",
    status: "Available",
    quantity: 8,
    lastUsed: "2024-01-05",
    cost: "150 DH",
  },
  {
    id: 5,
    name: "Transmission belt",
    machine: "Aerator",
    status: "Available",
    quantity: 1,
    lastUsed: "2024-01-14",
    cost: "450 DH",
  },
]

const assignments = [
  {
    id: 1,
    machineId: 1,
    task: "Tonte fairways 1-9",
    operator: "Issam balli",
    duration: "4h",
    startTime: "08:00",
    endTime: "12:00",
    status: "In Progress",
  },
  {
    id: 2,
    machineId: 3,
    task: "Transport matériel",
    operator: "Mariam bouadi",
    duration: "2h",
    startTime: "14:00",
    endTime: "16:00",
    status: "Scheduled",
  },
  {
    id: 3,
    machineId: 5,
    task: "Aeration greens",
    operator: "Ismail rachidi",
    duration: "6h",
    startTime: "07:00",
    endTime: "13:00",
    status: "In Progress",
  },
]

export default function MachineryFleetPage() {
  const [selectedMachine, setSelectedMachine] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [date, setDate] = useState<Date>()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Active</Badge>
      case "Under Maintenance":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Maintenance</Badge>
      case "Idle":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-200">Idle</Badge>
      case "Completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Finished</Badge>
      case "In Progress":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">In progress</Badge>
      case "Scheduled":
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">Programmed</Badge>
      case "Overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Late</Badge>
      case "Disponible":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Available</Badge>
      case "Manquant":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Missing</Badge>
      case "En Commande":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">On Order</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedMachine === "all" || machine.type === selectedMachine
    const matchesStatus = selectedStatus === "all" || machine.status === selectedStatus
    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-green-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Truck className="w-6 h-6 text-green-600" />
                Machinery Fleet
              </h1>
              <p className="text-gray-600 mt-1">Complete management of your fleet of machines</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add machine
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add machine</DialogTitle>
                        <DialogDescription>Add a new machine </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="machine">Machine name</Label>
                          <Input placeholder="Machine name..." />

                        </div>
                        <div>
                          <Label htmlFor="type">Machine type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="revision">Tractor</SelectItem>
                              <SelectItem value="reparation">Mower</SelectItem>
                              <SelectItem value="inspection">Aerator</SelectItem>
                              <SelectItem value="Cart">Cart</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="date">Buying date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !date && "text-muted-foreground",
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Select a date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label htmlFor="notes">Notes</Label>
                          <Input placeholder="Description de la maintenance..." />
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">Plan</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Active machines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">3</div>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +1 since yesterday
              </p>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">Under Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-900">1</div>
              <p className="text-xs text-yellow-600 flex items-center gap-1">
                <Wrench className="w-3 h-3" />
                 Toro mower
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Assigned Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">3</div>
              <p className="text-xs text-blue-600 flex items-center gap-1">
                <Clock className="w-3 h-3" />2 in progress
              </p>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700">Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-900">2</div>
              <p className="text-xs text-red-600 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Overdue maintenance
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="machines" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-green-50 border border-green-200">
            <TabsTrigger value="machines" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Truck className="w-4 h-4 mr-2" />
              Machines
            </TabsTrigger>
            <TabsTrigger
              value="maintenance"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
            >
              <Wrench className="w-4 h-4 mr-2" />
              Maintenance
            </TabsTrigger>
            <TabsTrigger
              value="assignments"
              className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
            >
              <User className="w-4 h-4 mr-2" />
              Assignations
            </TabsTrigger>
            <TabsTrigger value="parts" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Pieces
            </TabsTrigger>
            <TabsTrigger value="gps" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <MapPin className="w-4 h-4 mr-2" />
              GPS Tracker
            </TabsTrigger>
            <TabsTrigger value="patterns" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Patterns
            </TabsTrigger>
          </TabsList>

          {/* Machine List & Status */}
          <TabsContent value="machines" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="w-5 h-5 text-green-600" />
                      List of Machines
                    </CardTitle>
                    <CardDescription>Management and monitoring of all your machines</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Rechercher..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select value={selectedMachine} onValueChange={setSelectedMachine}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">all types</SelectItem>
                        <SelectItem value="Tracteur">Tractor</SelectItem>
                        <SelectItem value="Tondeuse">Mower</SelectItem>
                        <SelectItem value="Cart">Card</SelectItem>
                        <SelectItem value="Pulvérisateur">sprayer</SelectItem>
                        <SelectItem value="Aérateur">Aerator</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All statuses</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Under Maintenance">Maintenance</SelectItem>
                        <SelectItem value="Idle">Idle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Machine</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Use</TableHead>
                      <TableHead>Next Task</TableHead>
                      <TableHead>Operator</TableHead>
                      <TableHead>Fuel/Batteriy</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMachines.map((machine) => (
                      <TableRow key={machine.id}>
                        <TableCell className="font-medium">{machine.name}</TableCell>
                        <TableCell>{machine.type}</TableCell>
                        <TableCell>{getStatusBadge(machine.status)}</TableCell>
                        <TableCell>{machine.lastUsed}</TableCell>
                        <TableCell>{machine.nextTask}</TableCell>
                        <TableCell>{machine.operator || "-"}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {machine.fuel && (
                              <div className="flex items-center gap-1">
                                <Fuel className="w-4 h-4 text-blue-500" />
                                <span className="text-sm">{machine.fuel}%</span>
                              </div>
                            )}
                            {machine.battery && (
                              <div className="flex items-center gap-1">
                                <Battery className="w-4 h-4 text-green-500" />
                                <span className="text-sm">{machine.battery}%</span>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MapPin className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Maintenance Tracking */}
          <TabsContent value="maintenance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-green-600" />
                    Maintenance Follow-up
                  </CardTitle>
                  <CardDescription>Maintenance history and planning</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {maintenanceRecords.map((record) => (
                      <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <div className="font-medium">{record.type}</div>
                          <div className="text-sm text-gray-600">
                            {machines.find((m) => m.id === record.machineId)?.name}
                          </div>
                          <div className="text-xs text-gray-500">{record.date}</div>
                        </div>
                        <div className="text-right space-y-1">
                          {getStatusBadge(record.status)}
                          <div className="text-sm font-medium">{record.cost}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                     Maintenance Alerts
                  </CardTitle>
                  <CardDescription>Upcoming and overdue maintenance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 text-red-800 font-medium mb-2">
                        <AlertTriangle className="w-4 h-4" />
                        Overdue maintenance
                      </div>
                      <div className="text-sm text-red-700">Amazon Sprayer - Scheduled for revision on 03/05/2024</div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center gap-2 text-yellow-800 font-medium mb-2">
                        <Clock className="w-4 h-4" />Coming this week
                      </div>
                      <div className="text-sm text-yellow-700">Toro Lawn Mower - Repair scheduled for 01/20/2024</div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 text-blue-800 font-medium mb-2">
                        <CalendarIcon className="w-4 h-4" />
                        Prochainement
                      </div>
                      <div className="text-sm text-blue-700">Electric Cart - Inspection for 08/02/2024</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Planifier Maintenance</CardTitle>
                    <CardDescription>Ajouter une nouvelle maintenance</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Plus className="w-4 h-4 mr-2" />
                        New Maintenance
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Schedule Maintenance</DialogTitle>
                        <DialogDescription>Add new maintenance for a machine</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="machine">Machine</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionner une machine" />
                            </SelectTrigger>
                            <SelectContent>
                              {machines.map((machine) => (
                                <SelectItem key={machine.id} value={machine.id.toString()}>
                                  {machine.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="type">Maintenance type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="revision">Revision</SelectItem>
                              <SelectItem value="reparation">Repair</SelectItem>
                              <SelectItem value="inspection">Inspection</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="date">Expected Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !date && "text-muted-foreground",
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Select a date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label htmlFor="notes">Notes</Label>
                          <Input placeholder="Description de la maintenance..." />
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">Plan</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
            </Card>
          </TabsContent>

          {/* Assigned to Work */}
          <TabsContent value="assignments" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-green-600" />
                      Work Assignations 
                    </CardTitle>
                    <CardDescription>Machines assigned to current and upcoming tasks</CardDescription>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    New Assignation
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {assignments.map((assignment) => (
                    <Card key={assignment.id} className="border-l-4 border-l-green-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">
                            {machines.find((m) => m.id === assignment.machineId)?.name}
                          </CardTitle>
                          {getStatusBadge(assignment.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <div className="text-sm font-medium text-gray-700">Task</div>
                          <div className="text-sm">{assignment.task}</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-700">Operator</div>
                          <div className="text-sm flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-500" />
                            {assignment.operator}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm font-medium text-gray-700">Duration</div>
                            <div className="text-sm">{assignment.duration}</div>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-700">Hourly</div>
                            <div className="text-sm">
                              {assignment.startTime} - {assignment.endTime}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <MapPin className="w-4 h-4 mr-2" />
                            Locate
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Spare Parts Management */}
          <TabsContent value="parts" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-green-600" />
                      Spare Parts Management
                    </CardTitle>
                    <CardDescription>Inventory and tracking of spare parts</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filtrer par statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">all</SelectItem>
                        <SelectItem value="Disponible">Available</SelectItem>
                        <SelectItem value="Manquant">Missing</SelectItem>
                        <SelectItem value="En Commande">On order</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button className="bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Piece
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Piece</TableHead>
                      <TableHead>Machine</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Last use</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {spareParts.map((part) => (
                      <TableRow key={part.id}>
                        <TableCell className="font-medium">{part.name}</TableCell>
                        <TableCell>{part.machine}</TableCell>
                        <TableCell>{getStatusBadge(part.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span>{part.quantity}</span>
                            {part.quantity === 0 && <AlertTriangle className="w-4 h-4 text-red-500" />}
                          </div>
                        </TableCell>
                        <TableCell>{part.lastUsed}</TableCell>
                        <TableCell className="font-medium">{part.cost}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            {part.status === "Manquant" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-green-600 border-green-600 hover:bg-green-50"
                              >
                                Order
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Quick Stats for Parts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Available Pieces</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-900">12</div>
                  <p className="text-xs text-green-600">In stock</p>
                </CardContent>
              </Card>

              <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-red-700">Missing Parts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-900">1</div>
                  <p className="text-xs text-red-600">To order</p>
                </CardContent>
              </Card>

              <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-yellow-700">To order</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-900">2</div>
                  <p className="text-xs text-yellow-600">In transit</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* GPS Tracker */}
          <TabsContent value="gps" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-green-600" />
                      Real-Time GPS Location
                    </CardTitle>
                    <CardDescription>Current position of all machines and carts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center border-2 border-dashed border-green-300">
                      <div className="text-center space-y-4">
                        <Map className="w-16 h-16 text-green-600 mx-auto" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-700">Interactive GPS Map</h3>
                          <p className="text-gray-500">Real-time visualization of positions</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span>Active machines (3)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span>In Maintenance (1)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span>Electiric carts (1)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                            <span>Idle (1)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Active machines</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {machines
                      .filter((m) => m.status === "Active")
                      .map((machine) => (
                        <div key={machine.id} className="p-3 border rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="font-medium text-sm">{machine.name}</div>
                            <Button variant="ghost" size="sm">
                              <MapPin className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="space-y-1 text-xs text-gray-600">
                            <div className="flex items-center gap-2">
                              <Activity className="w-3 h-3" />
                              <span>{machine.nextTask}</span>
                            </div>
                            {machine.fuel && (
                              <div className="flex items-center gap-2">
                                <Fuel className="w-3 h-3 text-blue-500" />
                                <span>Fuel: {machine.fuel}%</span>
                              </div>
                            )}
                            {machine.battery && (
                              <div className="flex items-center gap-2">
                                <Battery className="w-3 h-3 text-green-500" />
                                <span>Battery: {machine.battery}%</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Checks</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <MapPin className="w-4 h-4 mr-2" />
                      Center on all machines
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Activity className="w-4 h-4 mr-2" />
                      View trip history
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Settings className="w-4 h-4 mr-2" />
                      GPS settings
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Maintenance & Application Patterns */}
          <TabsContent value="patterns" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    Maintenance Patterns
                  </CardTitle>
                  <CardDescription>Maintenance programs and cycles</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium">Weekly Cycle</div>
                        <Badge className="bg-green-100 text-green-800">Actif</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Monday: Tractors</span>
                          <span className="text-gray-500">2 machines</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Wednesday: mowers</span>
                          <span className="text-gray-500">1 machine</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Friday: Carts</span>
                          <span className="text-gray-500">1 machine</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium">Preventive Maintenance</div>
                        <Badge className="bg-blue-100 text-blue-800">scheduled</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Revision 100h</span>
                          <span className="text-gray-500">all machines</span>
                        </div>
                        <div className="flex justify-between">
                          <span>oil change</span>
                          <span className="text-gray-500">50h</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Map className="w-5 h-5 text-green-600" />
                    Application Patterns
                  </CardTitle>
                  <CardDescription>Mowing, spraying and aeration</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium">Mowing Pattern</div>
                        <Badge className="bg-green-100 text-green-800">Daily</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Greens</span>
                          <span className="text-gray-500">2x/day</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fairways</span>
                          <span className="text-gray-500">3x/weeks</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Roughs</span>
                          <span className="text-gray-500">1x/weeks</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium">Spray Pattern</div>
                        <Badge className="bg-yellow-100 text-yellow-800">Seasonal</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Fungicide</span>
                          <span className="text-gray-500">2x/months</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Herbicide</span>
                          <span className="text-gray-500">1x/months</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fertilizer</span>
                          <span className="text-gray-500">4x/year</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Effectiveness of Patterns</CardTitle>
                <CardDescription>Performance analysis and optimizations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">94%</div>
                    <div className="text-sm text-gray-600">Mowing Efficiency</div>
                    <div className="text-xs text-gray-500 mt-1">+2% this month</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-2">87%</div>
                    <div className="text-sm text-gray-600">Respect Planning</div>
                    <div className="text-xs text-gray-500 mt-1">-1% this month</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600 mb-2">12h</div>
                    <div className="text-sm text-gray-600">Time saved</div>
                    <div className="text-xs text-gray-500 mt-1">This week</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
